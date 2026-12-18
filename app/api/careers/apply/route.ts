import { roles } from '@/lib/careers'

export const runtime = 'nodejs'
const fail = (error: string, status = 400) => Response.json({ error }, { status })

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return fail('Invalid request origin.', 403)
  if (Number(request.headers.get('content-length')) > 4 * 1024 * 1024 + 64000) return fail('Your resume must be 4 MB or smaller.', 413)
  try {
    const data = await request.formData()
    const text = (key: string) => typeof data.get(key) === 'string' ? String(data.get(key)).trim() : ''
    const role = roles.find(item => item.slug === text('role'))
    const name = text('name'), email = text('email'), phone = text('phone'), country = text('country')
    if (!role || !name || name.length > 100 || /[\r\n]/.test(name) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !/^[0-9 ()+\-]{7,20}$/.test(phone) || !['+91', '+1', '+44', '+971', '+65'].includes(country)) return fail('Please check your role, name, email and phone number.')
    if (text('consent') !== 'on') return fail('Please confirm that HYNOX can receive your application details.')
    const resume = data.get('resume')
    if (!(resume instanceof File) || !resume.size || resume.size > 4 * 1024 * 1024 || !/\.(pdf|doc|docx)$/i.test(resume.name)) return fail('Attach a PDF, DOC or DOCX resume, up to 4 MB.')
    const portfolio = text('portfolio'), coverLetter = text('coverLetter')
    if (coverLetter.length > 5000 || portfolio.length > 1000) return fail('Your portfolio link or cover letter is too long.')
    if (portfolio) {
      try { if (!['http:', 'https:'].includes(new URL(portfolio).protocol)) return fail('Enter a valid portfolio URL.') }
      catch { return fail('Enter a valid portfolio URL.') }
    }
    const key = process.env.RESEND_API_KEY, from = process.env.CAREERS_FROM_EMAIL
    if (!key || !from) return fail('Online applications are not available yet. Please email your resume to thehynoxofficial@gmail.com with the role title.', 503)
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        from,
        to: ['thehynoxofficial@gmail.com'],
        reply_to: email,
        subject: `Application: ${role.title} — ${name}`,
        text: `Role: ${role.title}\nName: ${name}\nEmail: ${email}\nPhone: ${country} ${phone}\nPortfolio: ${portfolio || 'Not provided'}\n\nCover letter:\n${coverLetter || 'Not provided'}`,
        attachments: [{ filename: `resume.${resume.name.split('.').pop()?.toLowerCase()}`, content: Buffer.from(await resume.arrayBuffer()).toString('base64') }],
      }),
    })
    if (!response.ok) return fail('Your application could not be sent. Please try again or email your resume to thehynoxofficial@gmail.com.', 502)
    const result = await response.json()
    if (!result.id) return fail('We could not confirm your application. Please contact the HYNOX team.', 502)
    return Response.json({ success: true })
  } catch {
    return fail('Unable to send your application. Please try again or email thehynoxofficial@gmail.com.', 500)
  }
}
