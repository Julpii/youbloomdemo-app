import { describe, expect, it } from 'vitest'
import { normalizePhone, validatePhone } from '../utils/validatePhone'

describe('normalizePhone', () => {
  it('removes spaces, dashes, dots and brackets', () => {
    expect(normalizePhone(' +254 (712) 345-678 ')).toBe('+254712345678')
    expect(normalizePhone('+254.712.345.678')).toBe('+254712345678')
  })
})

describe('validatePhone', () => {
  it('accepts a number with a country code', () => {
    expect(validatePhone('+254712345678')).toEqual({ valid: true, phone: '+254712345678' })
  })

  it('accepts formatting characters and returns the cleaned number', () => {
    expect(validatePhone('+254 712 345 678')).toEqual({ valid: true, phone: '+254712345678' })
  })

  it.each([
    ['', 'Enter your phone number.'],
    ['   ', 'Enter your phone number.'],
    ['254712345678', 'Start with a country code, for example +254.'],
    ['0712345678', 'Start with a country code, for example +254.'],
    ['+0712345678', 'Start with a country code, for example +254.'],
    ['+254abc12345', 'Use digits only after the country code.'],
    ['+2547', 'Enter the full number with country code (8 to 15 digits).'],
    ['+2547123456789012', 'Enter the full number with country code (8 to 15 digits).'],
  ])('rejects %j with a helpful message', (input, expectedError) => {
    expect(validatePhone(input)).toEqual({ valid: false, error: expectedError })
  })
})
