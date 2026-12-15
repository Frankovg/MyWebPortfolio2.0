const mockTransportSendMail = jest.fn()
const mockTransportVerify = jest.fn()
const mockHandleError = jest.fn()

jest.mock('server-only', () => ({}))

jest.mock('nodemailer', () => ({
  createTransport: () => ({
    sendMail: (...args: unknown[]) => mockTransportSendMail(...args),
    verify: (...args: unknown[]) => mockTransportVerify(...args),
  }),
}))

jest.mock('@/utils/handle-error', () => ({
  handleError: (...args: unknown[]) => mockHandleError(...args),
}))

import { sendMail } from '../mailer'

const validMail = {
  email: 'john.doe@email.com',
  subject: 'Mensaje de john.doe@email.com',
  text: 'Name: John Doe\n Message: Hello, this is a test message.',
}

describe('sendMail', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    jest.spyOn(console, 'warn').mockImplementation(() => {})
    jest.spyOn(console, 'error').mockImplementation(() => {})
    mockTransportSendMail.mockResolvedValue({ messageId: 'abc' })
  })

  it('sends the mail without a separate SMTP verification', async () => {
    const info = await sendMail(validMail)

    expect(info?.messageId).toBe('abc')
    expect(mockTransportSendMail).toHaveBeenCalledTimes(1)
    expect(mockTransportVerify).not.toHaveBeenCalled()
  })

  it('returns undefined and reports the error when the SMTP send fails', async () => {
    const error = Object.assign(new Error('Invalid login'), { code: 'EAUTH' })
    mockTransportSendMail.mockRejectedValue(error)

    await expect(sendMail(validMail)).resolves.toBeUndefined()
    expect(mockHandleError).toHaveBeenCalledWith(error, expect.any(String))
  })

  it('does not send invalid mail data', async () => {
    const info = await sendMail({ ...validMail, email: 'not-an-email' })

    expect(info).toBeUndefined()
    expect(mockTransportSendMail).not.toHaveBeenCalled()
  })
})
