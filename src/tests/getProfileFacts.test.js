import { describe, expect, it } from 'vitest'
import { users } from '../test-utils/fixtures/users'
import { getProfileFacts } from '../utils/getProfileFacts'

describe('getProfileFacts', () => {
  const groups = getProfileFacts(users[0])
  const valueOf = (groupTitle, label) =>
    groups.find((group) => group.title === groupTitle).facts.find((fact) => fact.label === label).value

  it('organises a profile into Contact, Organisation and Location', () => {
    expect(groups.map((group) => group.title)).toEqual(['Contact', 'Organisation', 'Location'])
  })

  it('puts the right values under the right labels', () => {
    expect(valueOf('Contact', 'Email')).toBe('Sincere@april.biz')
    expect(valueOf('Organisation', 'Name')).toBe('Romaguera-Crona')
    expect(valueOf('Location', 'City')).toBe('Gwenborough')
  })

  it('joins the street and suite, and the coordinates, into readable lines', () => {
    expect(valueOf('Location', 'Address')).toBe('Kulas Light, Apt. 556')
    expect(valueOf('Location', 'Coordinates')).toBe('-37.3159, 81.1496')
  })
})
