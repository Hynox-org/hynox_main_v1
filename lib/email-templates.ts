import { escapeHtml } from '@/lib/brevo'

type SpecRow = {
  index: string
  label: string
  value: string
  href?: string
  mono?: boolean
}

type DispatchAction = {
  label: string
  href: string
  primary?: boolean
}

type DispatchEmailInput = {
  channel: string
  code: string
  refId: string
  timestamp?: Date
  eyebrow?: string
  headline: string
  subline: string
  senderName: string
  senderEmail: string
  senderPhone: string
  specsHeading?: string
  specs: SpecRow[]
  payloadHeading?: string
  payloadLabel: string
  payloadMeta?: string
  payloadBody: string
  actionsHeading?: string
  actions?: DispatchAction[]
  footerNote: string
}

const HYNOX_WHATSAPP_URL = 'https://wa.me/918870524355'
const HYNOX_SITE_URL = 'https://hynox.in'

const MONO_FONT = "ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono','Courier New',monospace"
const SANS_FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif"
const SERIF_FONT = "Georgia,'Times New Roman',serif"

function formatIstTimestamp(date: Date): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(date) + ' IST'
  )
}

function buildReferenceId(prefix: string, date: Date): string {
  const iso = date.toISOString().replace(/[-:T.Z]/g, '')
  return `HYX-${prefix}-${iso.slice(2, 8)}-${iso.slice(8, 12)}`
}

function buildWhatsappChatUrl(phone: string): string | null {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 8 ? `https://wa.me/${digits}` : null
}

function renderDispatchEmail(input: DispatchEmailInput): string {
  const now = input.timestamp ?? new Date()
  const timestamp = formatIstTimestamp(now)
  const waUrl = buildWhatsappChatUrl(input.senderPhone)
  const replyMailto = `mailto:${encodeURIComponent(input.senderEmail)}?subject=${encodeURIComponent(`Re: ${input.headline}`)}`
  const eyebrow = input.eyebrow ?? `INBOUND DISPATCH // ${input.code}`
  const specsHeading = input.specsHeading ?? '01 // RECORD SPECIFICATIONS'
  const payloadHeading = input.payloadHeading ?? '02 // PAYLOAD CONTENT'
  const payloadMeta = input.payloadMeta ?? `${input.payloadBody.length} CHARS`
  const actionsHeading = input.actionsHeading ?? '03 // RESPONSE ACTIONS'
  const actions: DispatchAction[] = input.actions ?? [
    { label: 'REPLY BY EMAIL →', href: replyMailto, primary: true },
    ...(waUrl ? [{ label: 'WHATSAPP CHAT →', href: waUrl }] : []),
  ]

  const actionsHtml = actions
    .map((action, idx) => {
      const paddingRight = idx < actions.length - 1 ? 'padding-right:10px;' : ''
      const style = action.primary
        ? `display:inline-block;padding:12px 18px;background-color:#087f5b;border:1px solid #087f5b;font-family:${MONO_FONT};font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;text-decoration:none;`
        : `display:inline-block;padding:12px 18px;background-color:#ffffff;border:1px solid #111111;font-family:${MONO_FONT};font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#111111;text-decoration:none;`
      return `<td style="${paddingRight}"><a href="${escapeHtml(action.href)}" style="${style}">${escapeHtml(action.label)}</a></td>`
    })
    .join('')

  const specRowsHtml = input.specs
    .map((row, idx) => {
      const bg = idx % 2 === 0 ? '#ffffff' : '#fafaf8'
      const valueFont = row.mono ? MONO_FONT : SANS_FONT
      const safeValue = escapeHtml(row.value)
      const renderedValue = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color:#087f5b;text-decoration:none;border-bottom:1px solid #087f5b;word-break:break-word;">${safeValue}</a>`
        : `<span style="color:#111111;word-break:break-word;">${safeValue}</span>`

      return `
        <tr>
          <td style="padding:11px 16px;background-color:${bg};border-bottom:1px solid #d9dad6;border-right:1px solid #d9dad6;width:36%;vertical-align:top;font-family:${MONO_FONT};font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#666762;">
            <span style="color:#087f5b;">${escapeHtml(row.index)}</span>&nbsp;&nbsp;${escapeHtml(row.label)}
          </td>
          <td style="padding:11px 16px;background-color:${bg};border-bottom:1px solid #d9dad6;vertical-align:top;font-family:${valueFont};font-size:13px;line-height:1.5;color:#111111;">
            ${renderedValue}
          </td>
        </tr>`
    })
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(input.headline)}</title>
</head>
<body style="margin:0;padding:0;background-color:#eeeeeb;font-family:${SANS_FONT};color:#111111;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#eeeeeb;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#f7f7f5;border:1px solid #111111;">

          <!-- Top System Bar -->
          <tr>
            <td style="background-color:#10170e;padding:16px 24px;border-bottom:1px solid #111111;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <span style="font-family:${SANS_FONT};font-size:21px;font-weight:800;letter-spacing:-0.06em;color:#f7f7f5;">HYNOX<span style="color:#087f5b;">.</span></span>
                    <span style="display:inline-block;margin-left:10px;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:#939f88;">SOFTWARE &amp; BRANDING</span>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:4px 8px;border:1px solid #087f5b;background-color:#16241b;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:#f7f7f5;">
                      <span style="display:inline-block;width:6px;height:6px;background-color:#087f5b;margin-right:6px;vertical-align:middle;"></span>${escapeHtml(input.code)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Telemetry Strip -->
          <tr>
            <td style="background-color:#ffffff;border-bottom:1px solid #d9dad6;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding:10px 16px;border-right:1px solid #d9dad6;width:34%;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.08em;color:#777873;text-transform:uppercase;">
                    REF<br /><span style="color:#111111;font-size:11px;">${escapeHtml(input.refId)}</span>
                  </td>
                  <td style="padding:10px 16px;border-right:1px solid #d9dad6;width:36%;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.08em;color:#777873;text-transform:uppercase;">
                    TIMESTAMP<br /><span style="color:#111111;font-size:11px;">${escapeHtml(timestamp)}</span>
                  </td>
                  <td style="padding:10px 16px;width:30%;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.08em;color:#777873;text-transform:uppercase;">
                    SOURCE<br /><span style="color:#087f5b;font-size:11px;">${escapeHtml(input.channel)}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Editorial Heading -->
          <tr>
            <td style="padding:28px 24px 22px;border-bottom:1px solid #d9dad6;background-color:#f7f7f5;">
              <p style="margin:0 0 10px;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#087f5b;">
                ${escapeHtml(eyebrow)}
              </p>
              <h1 style="margin:0 0 8px;font-family:${SANS_FONT};font-size:26px;font-weight:500;letter-spacing:-0.04em;line-height:1.15;color:#111111;">
                ${escapeHtml(input.headline)}
              </h1>
              <p style="margin:0;font-family:${SERIF_FONT};font-style:italic;font-size:15px;line-height:1.5;color:#666762;">
                ${escapeHtml(input.subline)}
              </p>
            </td>
          </tr>

          <!-- Specification Matrix -->
          <tr>
            <td style="padding:20px 24px 0;">
              <p style="margin:0 0 10px;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#777873;">
                ${escapeHtml(specsHeading)}
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #111111;border-left:1px solid #d9dad6;border-right:1px solid #d9dad6;">
                ${specRowsHtml}
              </table>
            </td>
          </tr>

          <!-- Payload Frame -->
          <tr>
            <td style="padding:22px 24px 0;">
              <p style="margin:0 0 10px;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#777873;">
                ${escapeHtml(payloadHeading)}
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #111111;background-color:#ffffff;">
                <tr>
                  <td style="padding:9px 14px;background-color:#10170e;border-bottom:1px solid #111111;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="font-family:${MONO_FONT};font-size:10px;letter-spacing:0.1em;text-transform:uppercase;color:#f7f7f5;">
                          ${escapeHtml(input.payloadLabel)}
                        </td>
                        <td align="right" style="font-family:${MONO_FONT};font-size:10px;letter-spacing:0.1em;color:#939f88;">
                          ${escapeHtml(payloadMeta)}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px 16px;font-family:${SANS_FONT};font-size:14px;line-height:1.7;color:#111111;white-space:pre-wrap;word-break:break-word;">${escapeHtml(input.payloadBody)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Dispatch Actions -->
          <tr>
            <td style="padding:22px 24px 26px;">
              <p style="margin:0 0 10px;font-family:${MONO_FONT};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#777873;">
                ${escapeHtml(actionsHeading)}
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  ${actionsHtml}
                </tr>
              </table>
            </td>
          </tr>

          <!-- System Footer -->
          <tr>
            <td style="padding:14px 24px;border-top:1px solid #d9dad6;background-color:#ffffff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-family:${MONO_FONT};font-size:10px;letter-spacing:0.06em;color:#777873;line-height:1.6;">
                    ${escapeHtml(input.footerNote)}
                  </td>
                  <td align="right" style="font-family:${MONO_FONT};font-size:10px;letter-spacing:0.08em;color:#777873;white-space:nowrap;">
                    HYNOX.IN
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export function buildContactEmail(input: {
  name: string
  email: string
  phone: string
  service: string
  message: string
}) {
  const now = new Date()
  const refId = buildReferenceId('REQ', now)
  const subject = `[${refId}] ${input.service} — ${input.name}`
  const textContent = [
    `HYNOX // INBOUND PROJECT ENQUIRY [${refId}]`,
    '--------------------------------------------------',
    `SERVICE : ${input.service}`,
    `NAME    : ${input.name}`,
    `EMAIL   : ${input.email}`,
    `PHONE   : ${input.phone}`,
    '--------------------------------------------------',
    'PROJECT BRIEF:',
    input.message,
  ].join('\n')

  const htmlContent = renderDispatchEmail({
    channel: 'hynox.in/contact',
    code: 'CONTACT / ENQUIRY',
    refId,
    timestamp: now,
    headline: `${input.service} — ${input.name}`,
    subline: 'New software or digital services enquiry logged from the contact endpoint.',
    senderName: input.name,
    senderEmail: input.email,
    senderPhone: input.phone,
    specs: [
      { index: '01', label: 'Client Name', value: input.name },
      { index: '02', label: 'Email', value: input.email, href: `mailto:${input.email}`, mono: true },
      { index: '03', label: 'Phone', value: input.phone, href: `tel:${input.phone.replace(/\s+/g, '')}`, mono: true },
      { index: '04', label: 'Service Scope', value: input.service },
    ],
    payloadLabel: 'BRIEF.TXT',
    payloadBody: input.message,
    footerNote: `REPLY-TO HEADER ROUTED TO ${input.email}`,
  })

  return { refId, subject, textContent, htmlContent }
}

export function buildContactConfirmationEmail(input: {
  refId: string
  name: string
  email: string
  phone: string
  service: string
  message: string
  inboxEmail: string
}) {
  const now = new Date()
  const subject = `[${input.refId}] We received your enquiry — HYNOX`
  const textContent = [
    `Hi ${input.name},`,
    '',
    `Thanks for reaching out to HYNOX. We have received your enquiry [${input.refId}] regarding ${input.service}.`,
    'Our team will review your project brief and get back to you shortly.',
    '',
    '--------------------------------------------------',
    `REFERENCE : ${input.refId}`,
    `SERVICE   : ${input.service}`,
    `PHONE     : ${input.phone}`,
    '--------------------------------------------------',
    'YOUR MESSAGE:',
    input.message,
    '',
    `Need to add details? Reply to this email or write to ${input.inboxEmail}.`,
    'HYNOX — hynox.in',
  ].join('\n')

  const htmlContent = renderDispatchEmail({
    channel: 'hynox.in/contact',
    code: 'RECEIVED / ENQUIRY',
    refId: input.refId,
    timestamp: now,
    eyebrow: 'CONFIRMATION // ENQUIRY LOGGED',
    headline: `Thanks for reaching out, ${input.name}.`,
    subline: 'We have received your project enquiry and our team will respond shortly.',
    senderName: input.name,
    senderEmail: input.inboxEmail,
    senderPhone: input.phone,
    specsHeading: '01 // SUBMISSION SUMMARY',
    specs: [
      { index: '01', label: 'Reference ID', value: input.refId, mono: true },
      { index: '02', label: 'Service Scope', value: input.service },
      { index: '03', label: 'Contact Email', value: input.email, mono: true },
      { index: '04', label: 'Phone', value: input.phone, mono: true },
      { index: '05', label: 'Status', value: 'Received — pending team review' },
    ],
    payloadHeading: '02 // COPY OF YOUR BRIEF',
    payloadLabel: 'YOUR_BRIEF.TXT',
    payloadMeta: 'CONFIRMED',
    payloadBody: input.message,
    actionsHeading: '03 // NEXT STEPS',
    actions: [
      { label: 'VISIT HYNOX.IN →', href: HYNOX_SITE_URL, primary: true },
      { label: 'WHATSAPP US →', href: HYNOX_WHATSAPP_URL },
    ],
    footerNote: `NEED TO ADD DETAILS? REPLY TO THIS EMAIL (${input.inboxEmail})`,
  })

  return { subject, textContent, htmlContent }
}

export function buildCareerApplicationEmail(input: {
  roleTitle: string
  name: string
  email: string
  phone: string
  portfolio: string
  coverLetter: string
  resumeFilename: string
}) {
  const now = new Date()
  const refId = buildReferenceId('APP', now)
  const subject = `[${refId}] Application: ${input.roleTitle} — ${input.name}`
  const textContent = [
    `HYNOX // CANDIDATE APPLICATION [${refId}]`,
    '--------------------------------------------------',
    `ROLE      : ${input.roleTitle}`,
    `CANDIDATE : ${input.name}`,
    `EMAIL     : ${input.email}`,
    `PHONE     : ${input.phone}`,
    `PORTFOLIO : ${input.portfolio || 'Not provided'}`,
    `RESUME    : ${input.resumeFilename} (attached)`,
    '--------------------------------------------------',
    'STATEMENT / COVER LETTER:',
    input.coverLetter || 'No cover letter provided.',
  ].join('\n')

  const specs: SpecRow[] = [
    { index: '01', label: 'Target Role', value: input.roleTitle },
    { index: '02', label: 'Applicant', value: input.name },
    { index: '03', label: 'Email', value: input.email, href: `mailto:${input.email}`, mono: true },
    { index: '04', label: 'Phone', value: input.phone, href: `tel:${input.phone.replace(/\s+/g, '')}`, mono: true },
    {
      index: '05',
      label: 'Portfolio',
      value: input.portfolio || 'Not provided',
      ...(input.portfolio ? { href: input.portfolio } : {}),
      mono: Boolean(input.portfolio),
    },
    { index: '06', label: 'Attachment', value: input.resumeFilename, mono: true },
  ]

  const htmlContent = renderDispatchEmail({
    channel: 'hynox.in/careers',
    code: 'CAREERS / TALENT',
    refId,
    timestamp: now,
    headline: `${input.roleTitle} — ${input.name}`,
    subline: 'Candidate dossier and resume attachment submitted via the careers intake.',
    senderName: input.name,
    senderEmail: input.email,
    senderPhone: input.phone,
    specs,
    payloadLabel: 'COVER_LETTER.TXT',
    payloadBody: input.coverLetter || 'No cover letter provided.',
    footerNote: `ATTACHMENT INCLUDED: ${input.resumeFilename} // REPLY-TO: ${input.email}`,
  })

  return { refId, subject, textContent, htmlContent }
}

export function buildCareerConfirmationEmail(input: {
  refId: string
  roleTitle: string
  name: string
  email: string
  phone: string
  portfolio: string
  coverLetter: string
  resumeFilename: string
  inboxEmail: string
}) {
  const now = new Date()
  const subject = `[${input.refId}] Application received: ${input.roleTitle} — HYNOX`
  const textContent = [
    `Hi ${input.name},`,
    '',
    `Thanks for applying for the ${input.roleTitle} role at HYNOX.`,
    `We have received your application [${input.refId}] and resume (${input.resumeFilename}).`,
    'Our hiring team will review your profile and reach out if there is a fit.',
    '',
    '--------------------------------------------------',
    `REFERENCE : ${input.refId}`,
    `ROLE      : ${input.roleTitle}`,
    `EMAIL     : ${input.email}`,
    `PHONE     : ${input.phone}`,
    `PORTFOLIO : ${input.portfolio || 'Not provided'}`,
    `RESUME    : ${input.resumeFilename}`,
    '--------------------------------------------------',
    'WHAT HAPPENS NEXT:',
    'Our team reviews every application carefully. If your experience matches what we are looking for, we will contact you by email or phone.',
    '',
    `Questions? Reply to this email or write to ${input.inboxEmail}.`,
    'HYNOX — hynox.in',
  ].join('\n')

  const specs: SpecRow[] = [
    { index: '01', label: 'Reference ID', value: input.refId, mono: true },
    { index: '02', label: 'Applied Role', value: input.roleTitle },
    { index: '03', label: 'Contact Email', value: input.email, mono: true },
    { index: '04', label: 'Phone', value: input.phone, mono: true },
    {
      index: '05',
      label: 'Portfolio',
      value: input.portfolio || 'Not provided',
      ...(input.portfolio ? { href: input.portfolio } : {}),
      mono: Boolean(input.portfolio),
    },
    { index: '06', label: 'Resume File', value: input.resumeFilename, mono: true },
  ]

  const htmlContent = renderDispatchEmail({
    channel: 'hynox.in/careers',
    code: 'RECEIVED / TALENT',
    refId: input.refId,
    timestamp: now,
    eyebrow: 'CONFIRMATION // APPLICATION LOGGED',
    headline: `Application received, ${input.name}.`,
    subline: `Thank you for applying for ${input.roleTitle} at HYNOX. Our team will review your profile shortly.`,
    senderName: input.name,
    senderEmail: input.inboxEmail,
    senderPhone: input.phone,
    specsHeading: '01 // APPLICATION SUMMARY',
    specs,
    payloadHeading: '02 // WHAT HAPPENS NEXT',
    payloadLabel: 'STATUS.TXT',
    payloadMeta: 'CONFIRMED',
    payloadBody: input.coverLetter
      ? `Your application and resume (${input.resumeFilename}) are in our review queue. If your profile is a good fit for ${input.roleTitle}, we will reach out directly by email or phone.\n\nYour submitted note:\n${input.coverLetter}`
      : `Your application and resume (${input.resumeFilename}) are in our review queue. If your profile is a good fit for ${input.roleTitle}, we will reach out directly by email or phone.`,
    actionsHeading: '03 // EXPLORE HYNOX',
    actions: [
      { label: 'VISIT HYNOX.IN →', href: HYNOX_SITE_URL, primary: true },
      { label: 'EXPLORE CAREERS →', href: `${HYNOX_SITE_URL}/careers` },
    ],
    footerNote: `QUESTIONS ABOUT YOUR APPLICATION? REPLY TO ${input.inboxEmail}`,
  })

  return { subject, textContent, htmlContent }
}
