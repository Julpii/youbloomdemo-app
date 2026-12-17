import { describe, expect, it } from 'vitest'
import { getInitials } from '../utils/getInitials'

describe('getInitials', () => {
  it.each([
    ['Leanne Graham', 'LG'],
    ['Mrs. Dennis Schulist', 'DS'],
    ['Nicholas Runolfsdottir V', 'NR'],
    ['Clementina DuBuque', 'CD'],
    ['Madonna', 'M'],
    ['  ana   maria  lopez ', 'AL'],
    ['', '?'],
  ])('turns %j into %j', (name, expected) => {
    expect(getInitials(name)).toBe(expected)
  })
})
