const mockSendMail = jest.fn()
const mockVerifyTurnstile = jest.fn()
const mockIsTurnstileEnabled = jest.fn()

jest.mock('@/lib/mailer', () => ({
  sendMail: (...args: unknown[]) => mockSendMail(...args),
}))

jest.mock('@/lib/turnstile', () => ({
  isTurnstileEnabled: () => mockIsTurnstileEnabled(),
  verifyTurnstile: (...args: unknown[]) => mockVerifyTurnstile(...args),
}))

import { submitContactForm } from '../contact-actions'

const validData = {
  email: 'john.doe@email.com',
  subject: 'Mensaje de john.doe@email.com',
  text: 'Name: John Doe\n  Email: john.doe@email.com\n Message: Hello, this is a test message.',
  turnstileToken: 'token',
}

describe('submitContactForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockIsTurnstileEnabled.mockReturnValue(true)
    mockVerifyTurnstile.mockResolvedValue({ success: true })
    mockSendMail.mockResolvedValue({ messageId: 'abc' })
  })

  it('sends the mail when the data is valid', async () => {
    const result = await submitContactForm(validData)

    expect(result).toEqual({ messageId: 'abc' })
    expect(mockSendMail).toHaveBeenCalledWith({
      email: validData.email,
      subject: validData.subject,
      text: validData.text,
    })
  })

  it('rejects an invalid email without verifying Turnstile or sending', async () => {
    const result = await submitContactForm({ ...validData, email: 'not-an-email' })

    expect(result).toEqual({ error: 'invalid_data' })
    expect(mockVerifyTurnstile).not.toHaveBeenCalled()
    expect(mockSendMail).not.toHaveBeenCalled()
  })

  it('rejects a text that is too short', async () => {
    const result = await submitContactForm({ ...validData, text: 'short' })

    expect(result).toEqual({ error: 'invalid_data' })
    expect(mockSendMail).not.toHaveBeenCalled()
  })

  it('accepts a max-length form message wrapped with name and email', async () => {
    const text = `Name: ${'a'.repeat(50)} ${'b'.repeat(50)}\n  Email: ${validData.email}\n Message: ${'m'.repeat(1000)}`
    const result = await submitContactForm({ ...validData, text })

    expect(result).toEqual({ messageId: 'abc' })
  })

  it('returns turnstile_failed when verification fails', async () => {
    mockVerifyTurnstile.mockResolvedValue({ success: false })

    const result = await submitContactForm(validData)

    expect(result).toEqual({ error: 'turnstile_failed' })
    expect(mockSendMail).not.toHaveBeenCalled()
  })

  it('silently accepts honeypot submissions without sending', async () => {
    const result = await submitContactForm({ ...validData, honeypot: 'bot' })

    expect(result).toEqual({ messageId: 'sent' })
    expect(mockSendMail).not.toHaveBeenCalled()
  })

  it('returns send_failed when the mailer does not return a message id', async () => {
    mockSendMail.mockResolvedValue(undefined)

    const result = await submitContactForm(validData)

    expect(result).toEqual({ error: 'send_failed' })
  })
})
