export const ALLOWED_COUNTRY_CODES = ['+91', '+1', '+44', '+971', '+65'] as const
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PHONE_REGEX = /^[0-9 ()+\-]{7,20}$/

const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email'
const DEFAULT_TO_EMAIL = 'thehynoxofficial@gmail.com'

export type BrevoAttachment = {
  name: string
  content: string
}

export type BrevoEmailInput = {
  to?: { email: string; name?: string }[]
  subject: string
  textContent: string
  htmlContent: string
  replyTo?: { email: string; name?: string }
  attachments?: BrevoAttachment[]
  fallbackContactEmail?: string
}

/** Returns the configured HYNOX inbox email address. */
export function getInboxEmail(): string {
  return process.env.BREVO_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL
}

export type BrevoSendResult =
  | { ok: true; messageId: string }
  | { ok: false; status: number; error: string }

/** Verifies same-origin POST requests when an Origin header is present. */
export function isValidOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  return !origin || origin === new URL(request.url).origin
}

/** Escapes HTML special characters before embedding user input in email markup. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function parseSender(rawSender: string, fallbackName: string): { email: string; name: string } {
  const match = rawSender.trim().match(/^(.+?)\s*<([^<>]+)>$/)
  if (match) {
    return { name: match[1].replace(/^["']|["']$/g, '').trim() || fallbackName, email: match[2].trim() }
  }
  return { name: fallbackName, email: rawSender.trim() }
}

/** Sends a transactional email via the Brevo v3 SMTP email REST API. */
export async function sendBrevoEmail(input: BrevoEmailInput): Promise<BrevoSendResult> {
  const apiKey = process.env.BREVO_API_KEY?.trim()
  const rawSender = (process.env.BREVO_SENDER_EMAIL || process.env.CAREERS_FROM_EMAIL || '').trim()
  const senderName = process.env.BREVO_SENDER_NAME?.trim() || 'HYNOX'
  const toEmail = getInboxEmail()
  const recipients = input.to?.length ? input.to : [{ email: toEmail, name: 'HYNOX' }]
  const fallbackContact = input.fallbackContactEmail || toEmail

  if (!apiKey || !rawSender) {
    return {
      ok: false,
      status: 503,
      error: `Online submissions are not configured yet. Please email ${fallbackContact} directly.`,
    }
  }

  const sender = parseSender(rawSender, senderName)
  if (!EMAIL_REGEX.test(sender.email)) {
    return {
      ok: false,
      status: 503,
      error: `Email sender configuration is invalid. Please email ${fallbackContact} directly.`,
    }
  }

  const payload: Record<string, unknown> = {
    sender,
    to: recipients,
    subject: input.subject,
    textContent: input.textContent,
    htmlContent: input.htmlContent,
  }

  if (input.replyTo) {
    payload.replyTo = input.replyTo
  }
  if (input.attachments?.length) {
    payload.attachment = input.attachments
  }

  const response = await fetch(BREVO_ENDPOINT, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'api-key': apiKey,
      'content-type': 'application/json',
    },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '')
    console.error('Brevo API error:', response.status, errorBody)
    return {
      ok: false,
      status: 502,
      error: `Unable to deliver your message right now. Please try again or email ${fallbackContact}.`,
    }
  }

  const result = (await response.json()) as { messageId?: string }
  if (!result.messageId) {
    console.error('Brevo API missing messageId:', result)
    return {
      ok: false,
      status: 502,
      error: `We could not confirm delivery. Please contact ${fallbackContact}.`,
    }
  }

  return { ok: true, messageId: result.messageId }
}
