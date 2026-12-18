import {
  ALLOWED_COUNTRY_CODES,
  EMAIL_REGEX,
  PHONE_REGEX,
  escapeHtml,
  isValidOrigin,
  sendBrevoEmail,
} from '@/lib/brevo'
import { CONTACT_SERVICES } from '@/lib/contact-options'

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

    const textContent = [
      `Service: ${service}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${country} ${phone}`,
      '',
      'Message:',
      message,
    ].join('\n')

    const htmlContent = `
      <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111;">
        <h2 style="margin:0 0 12px;">New Project Enquiry — ${escapeHtml(service)}</h2>
        <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin:4px 0;"><strong>Phone:</strong> ${escapeHtml(`${country} ${phone}`)}</p>
        <p style="margin:4px 0;"><strong>Service:</strong> ${escapeHtml(service)}</p>
        <hr style="margin:16px 0;border:0;border-top:1px solid #d9dad6;" />
        <p style="margin:0 0 6px;"><strong>Message:</strong></p>
        <p style="margin:0;white-space:pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `.trim()

    const result = await sendBrevoEmail({
      subject: `Enquiry: ${service} — ${name}`,
      replyTo: { email, name },
      textContent,
      htmlContent,
    })

    if (!result.ok) {
      return fail(result.error, result.status)
    }

    return Response.json({ success: true })
  } catch {
    return fail('Unable to send your message right now. Please try again or email thehynoxofficial@gmail.com.', 500)
  }
}
