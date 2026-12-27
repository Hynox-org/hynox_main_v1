import { roles } from '@/lib/careers'
import {
  ALLOWED_COUNTRY_CODES,
  EMAIL_REGEX,
  PHONE_REGEX,
  getInboxEmail,
  isValidOrigin,
  sendBrevoEmail,
} from '@/lib/brevo'
import { buildCareerApplicationEmail, buildCareerConfirmationEmail } from '@/lib/email-templates'

export const runtime = 'nodejs'
const fail = (error: string, status = 400) => Response.json({ error }, { status })

export async function POST(request: Request) {
  if (!isValidOrigin(request)) return fail('Invalid request origin.', 403)
  if (Number(request.headers.get('content-length')) > 4 * 1024 * 1024 + 64000) {
    return fail('Your resume must be 4 MB or smaller.', 413)
  }

  try {
    const data = await request.formData()
    const text = (key: string) => (typeof data.get(key) === 'string' ? String(data.get(key)).trim() : '')
    const role = roles.find(item => item.slug === text('role'))
    const name = text('name')
    const email = text('email')
    const phone = text('phone')
    const country = text('country')

    if (
      !role ||
      !name ||
      name.length > 100 ||
      /[\r\n]/.test(name) ||
      !EMAIL_REGEX.test(email) ||
      email.length > 254 ||
      !PHONE_REGEX.test(phone) ||
      !ALLOWED_COUNTRY_CODES.includes(country as (typeof ALLOWED_COUNTRY_CODES)[number])
    ) {
      return fail('Please check your role, name, email and phone number.')
    }

    if (text('consent') !== 'on') {
      return fail('Please confirm that HYNOX can receive your application details.')
    }

    const resume = data.get('resume')
    if (
      !(resume instanceof File) ||
      !resume.size ||
      resume.size > 4 * 1024 * 1024 ||
      !/\.(pdf|doc|docx)$/i.test(resume.name)
    ) {
      return fail('Attach a PDF, DOC or DOCX resume, up to 4 MB.')
    }

    const portfolio = text('portfolio')
    const coverLetter = text('coverLetter')
    if (coverLetter.length > 5000 || portfolio.length > 1000) {
      return fail('Your portfolio link or cover letter is too long.')
    }
    if (portfolio) {
      try {
        if (!['http:', 'https:'].includes(new URL(portfolio).protocol)) {
          return fail('Enter a valid portfolio URL.')
        }
      } catch {
        return fail('Enter a valid portfolio URL.')
      }
    }

    const ext = resume.name.split('.').pop()?.toLowerCase() || 'pdf'
    const safeApplicant = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'candidate'
    const resumeFilename = `${safeApplicant}-resume.${ext}`
    const base64Resume = Buffer.from(await resume.arrayBuffer()).toString('base64')

    const emailContent = buildCareerApplicationEmail({
      roleTitle: role.title,
      name,
      email,
      phone: `${country} ${phone}`,
      portfolio,
      coverLetter,
      resumeFilename,
    })

    const result = await sendBrevoEmail({
      subject: emailContent.subject,
      textContent: emailContent.textContent,
      htmlContent: emailContent.htmlContent,
      replyTo: { email, name },
      attachments: [{ name: resumeFilename, content: base64Resume }],
    })

    if (!result.ok) {
      return fail(result.error, result.status)
    }

    const inboxEmail = getInboxEmail()
    const confirmationEmail = buildCareerConfirmationEmail({
      refId: emailContent.refId,
      roleTitle: role.title,
      name,
      email,
      phone: `${country} ${phone}`,
      portfolio,
      coverLetter,
      resumeFilename,
      inboxEmail,
    })

    const confirmationResult = await sendBrevoEmail({
      to: [{ email, name }],
      ...confirmationEmail,
      replyTo: { email: inboxEmail, name: 'HYNOX' },
    }).catch(err => {
      console.error('Career confirmation email error:', err)
      return null
    })

    if (confirmationResult && !confirmationResult.ok) {
      console.error('Career confirmation email failed:', confirmationResult.status, confirmationResult.error)
    }

    return Response.json({ success: true })
  } catch {
    return fail('Unable to send your application. Please try again or email thehynoxofficial@gmail.com.', 500)
  }
}
