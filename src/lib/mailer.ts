import 'server-only'
import { createTransport } from 'nodemailer'
import SMTPTransport from 'nodemailer/lib/smtp-transport'

import { sleep } from '@/lib/utils'
import { emailSchema } from '@/lib/validations'
import { handleError } from '@/utils/handle-error'

// Server-only on purpose: this must never be a Server Action, otherwise anyone could
// call it directly and send mail from our account, bypassing Turnstile and the honeypot.

const SMTP_SERVER_USERNAME = process.env.SMTP_SERVER_USERNAME
const SMTP_SERVER_PASSWORD = process.env.SMTP_SERVER_PASSWORD
const SITE_MAIL_RECEIVER = process.env.SITE_MAIL_RECEIVER

const transporter = createTransport({
  service: 'gmail',
  auth: {
    user: SMTP_SERVER_USERNAME,
    pass: SMTP_SERVER_PASSWORD,
  },
})

type SendMailProps = {
  email: string
  subject: string
  text: string
  html?: string
}

// Sends a message to the site owner (SITE_MAIL_RECEIVER); the recipient is not configurable
export async function sendMail(mail: SendMailProps) {
  if (process.env.NODE_ENV === 'development') {
    await sleep(1000)
  }

  const validateEmail = emailSchema.safeParse(mail)
  if (!validateEmail.success) {
    console.error('Invalid mail data.', validateEmail.error)
    return
  }

  const { email, subject, text, html } = validateEmail.data

  let isVerified: boolean
  try {
    isVerified = await transporter.verify()
  } catch (error) {
    handleError(error, 'Something Went Wrong')
    return
  }

  let info: SMTPTransport.SentMessageInfo | undefined
  if (isVerified) {
    info = await transporter.sendMail({
      from: email,
      to: SITE_MAIL_RECEIVER,
      subject: subject,
      text: text,
      html: html ? html : '',
    })
    console.warn('Message Sent', info.messageId)
    console.warn('Mail sent to', SITE_MAIL_RECEIVER)
  }

  return info
}
