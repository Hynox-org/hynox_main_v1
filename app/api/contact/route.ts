import {
  ALLOWED_COUNTRY_CODES,
  EMAIL_REGEX,
  PHONE_REGEX,
  getInboxEmail,
  isValidOrigin,
  sendBrevoEmail,
} from '@/lib/brevo'
import { CONTACT_SERVICES } from '@/lib/contact-options'
import { buildContactConfirmationEmail, buildContactEmail } from '@/lib/email-templates'

export const runtime = 'nodejs'
const fail = (error: string, status = 400) => Response.json({ error }, { status })

export async function POST(request: Request) {
  if (!isValidOrigin(request)) return fail('Invalid request origin.', 403)

  try {
    const body = (await request.json()) as Record<string, unknown>
    const text = (key: string) => (typeof body[key] === 'string' ? body[key].trim() : '')

    const name = text('name')
    const email = text('email')
    const country = text('country')
    const phone = text('phone')
    const service = text('service')
    const message = text('message')

    if (
      !name ||
      name.length > 100 ||
      /[\r\n]/.test(name) ||
      !EMAIL_REGEX.test(email) ||
      email.length > 254 ||
      !PHONE_REGEX.test(phone) ||
      !ALLOWED_COUNTRY_CODES.includes(country as (typeof ALLOWED_COUNTRY_CODES)[number])
    ) {
      return fail('Please check your name, email and phone number.')
    }

    if (!CONTACT_SERVICES.includes(service as (typeof CONTACT_SERVICES)[number])) {
      return fail('Please select a service.')
    }

    if (!message || message.length > 3000) {
      return fail('Please enter a project message (up to 3000 characters).')
    }

    const emailContent = buildContactEmail({
      name,
      email,
      phone: `${country} ${phone}`,
      service,
      message,
    })

    const result = await sendBrevoEmail({
      subject: emailContent.subject,
      textContent: emailContent.textContent,
      htmlContent: emailContent.htmlContent,
      replyTo: { email, name },
    })

    if (!result.ok) {
      return fail(result.error, result.status)
    }

    const inboxEmail = getInboxEmail()
    const confirmationEmail = buildContactConfirmationEmail({
      refId: emailContent.refId,
      name,
      email,
      phone: `${country} ${phone}`,
      service,
      message,
      inboxEmail,
    })

    const confirmationResult = await sendBrevoEmail({
      to: [{ email, name }],
      ...confirmationEmail,
      replyTo: { email: inboxEmail, name: 'HYNOX' },
    }).catch(err => {
      console.error('Contact confirmation email error:', err)
      return null
    })

    if (confirmationResult && !confirmationResult.ok) {
      console.error('Contact confirmation email failed:', confirmationResult.status, confirmationResult.error)
    }

    return Response.json({ success: true })
  } catch {
    return fail('Unable to send your message right now. Please try again or email thehynoxofficial@gmail.com.', 500)
  }
}
