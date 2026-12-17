import { describe, expect, it } from 'vitest'
import { users } from '../test-utils/fixtures/users'
import { filterUsers } from '../utils/filterUsers'

const names = (list) => list.map((user) => user.name)

describe('filterUsers', () => {
  it('returns everyone for an empty or whitespace-only query', () => {
    expect(filterUsers(users, '')).toHaveLength(10)
    expect(filterUsers(users, '   ')).toHaveLength(10)
  })

  it('matches names regardless of letter case', () => {
    expect(names(filterUsers(users, 'leanne'))).toEqual(['Leanne Graham'])
    expect(names(filterUsers(users, 'LEANNE'))).toEqual(['Leanne Graham'])
    expect(names(filterUsers(users, 'lEaNnE'))).toEqual(['Leanne Graham'])
  })

  it('matches partial words anywhere in the name', () => {
    expect(names(filterUsers(users, 'clement'))).toEqual(['Clementine Bauch', 'Clementina DuBuque'])
  })

  it('matches email addresses and organisation names', () => {
    expect(names(filterUsers(users, '@april.biz'))).toEqual(['Leanne Graham'])
    expect(names(filterUsers(users, 'keebler'))).toEqual(['Chelsey Dietrich'])
  })

  it('ignores spaces around the query', () => {
    expect(names(filterUsers(users, '  ervin  '))).toEqual(['Ervin Howell'])
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterUsers(users, 'zzzz')).toEqual([])
  })
})
