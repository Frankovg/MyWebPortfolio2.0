'use server'

import { sendMail } from '@/lib/mailer'
import { isTurnstileEnabled, verifyTurnstile } from '@/lib/turnstile'
import { emailSchema } from '@/lib/validations'

type SubmitContactFormProps = {
  email: string
  subject: string
  text: string
  honeypot?: string
  turnstileToken?: string
}

type SubmitContactFormResult = {
  messageId?: string
  error?: 'invalid_data' | 'turnstile_failed' | 'send_failed'
}

export async function submitContactForm(
  data: SubmitContactFormProps,
): Promise<SubmitContactFormResult> {
  if (data.honeypot) {
    return { messageId: 'sent' }
  }

  // Validate before spending a Turnstile verification or an SMTP round-trip
  const validatedMail = emailSchema.safeParse({
    email: data.email,
    subject: data.subject,
    text: data.text,
  })
  if (!validatedMail.success) {
    return { error: 'invalid_data' }
  }

  if (isTurnstileEnabled()) {
    const result = await verifyTurnstile(data.turnstileToken || '')
    if (!result.success) {
      return { error: 'turnstile_failed' }
    }
  }

  const result = await sendMail(validatedMail.data)

  if (result?.messageId) {
    return { messageId: result.messageId }
  }

  return { error: 'send_failed' }
}
