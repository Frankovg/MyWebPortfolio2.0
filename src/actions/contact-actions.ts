'use server'

import { sendMail } from '@/lib/mailer'
import { isTurnstileEnabled, verifyTurnstile } from '@/lib/turnstile'

type SubmitContactFormProps = {
  email: string
  subject: string
  text: string
  honeypot?: string
  turnstileToken?: string
}

type SubmitContactFormResult = {
  messageId?: string
  error?: 'turnstile_failed' | 'send_failed'
}

export async function submitContactForm(
  data: SubmitContactFormProps,
): Promise<SubmitContactFormResult> {
  if (data.honeypot) {
    return { messageId: 'sent' }
  }

  if (isTurnstileEnabled()) {
    const result = await verifyTurnstile(data.turnstileToken || '')
    if (!result.success) {
      return { error: 'turnstile_failed' }
    }
  }

  const result = await sendMail({
    email: data.email,
    subject: data.subject,
    text: data.text,
  })

  if (result?.messageId) {
    return { messageId: result.messageId }
  }

  return { error: 'send_failed' }
}
