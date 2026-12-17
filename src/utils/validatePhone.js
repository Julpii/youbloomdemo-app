// Phone number validation for the login form.
// Pure function (no React, no storage), so it is easy to unit test.

const MIN_DIGITS = 8 // shortest plausible international number
const MAX_DIGITS = 15 // E.164 maximum

/** Removes characters people commonly type or paste: spaces, dashes, dots and brackets. */
export function normalizePhone(rawValue) {
  return rawValue.trim().replace(/[\s\-.()]/g, '')
}

/**
 * Checks the *format* of a phone number.
 * Returns { valid: true, phone } with the cleaned number, or { valid: false, error } with a message to show.
 * Whether the number is allowed to log in is a separate question (see services/auth.js).
 */
export function validatePhone(rawValue) {
  const phone = normalizePhone(rawValue)

  if (phone === '') {
    return { valid: false, error: 'Enter your phone number.' }
  }

  if (!phone.startsWith('+')) {
    return { valid: false, error: 'Start with a country code, for example +254.' }
  }

  const digits = phone.slice(1)

  if (!/^\d+$/.test(digits)) {
    return { valid: false, error: 'Use digits only after the country code.' }
  }

  // Country codes never begin with 0 (so "+0712..." is a local number with a stray plus sign).
  if (digits.startsWith('0')) {
    return { valid: false, error: 'Start with a country code, for example +254.' }
  }

  if (digits.length < MIN_DIGITS || digits.length > MAX_DIGITS) {
    return {
      valid: false,
      error: `Enter the full number with country code (${MIN_DIGITS} to ${MAX_DIGITS} digits).`,
    }
  }

  return { valid: true, phone }
}
