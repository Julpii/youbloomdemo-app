// Mock authentication. There is no backend: one number is accepted, as the assessment describes.

export const MOCK_PHONE_NUMBER = '+254712345678'

/** Expects an already validated and normalised number. */
export function verifyPhone(phone) {
  if (phone === MOCK_PHONE_NUMBER) {
    return { ok: true }
  }
  return {
    ok: false,
    error: `That number isn't registered. In this demo, use ${MOCK_PHONE_NUMBER}.`,
  }
}
