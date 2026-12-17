import { describe, expect, it } from 'vitest'
import { ApiError, fetchUserById, fetchUsers, getCachedUser, getCachedUsers } from '../services/api'
import { users } from '../test-utils/fixtures/users'
import { errorResponse, okResponse, stubFetch, usersApi } from '../test-utils/mockFetch'

describe('fetchUsers', () => {
  it('requests the JSONPlaceholder users endpoint and returns the list', async () => {
    const fetchMock = stubFetch(() => Promise.resolve(okResponse(users)))

    await expect(fetchUsers()).resolves.toEqual(users)

    expect(fetchMock).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users', { signal: undefined })
  })

  it('keeps the list in the cache after a successful request', async () => {
    stubFetch(() => Promise.resolve(okResponse(users)))
    expect(getCachedUsers()).toBeNull()

    await fetchUsers()

    expect(getCachedUsers()).toEqual(users)
  })

  it('turns an HTTP error into an ApiError with the status, and does not cache anything', async () => {
    stubFetch(() => Promise.resolve(errorResponse(500)))

    await expect(fetchUsers()).rejects.toMatchObject({
      name: 'ApiError',
      status: 500,
      message: 'The server responded with an error (500).',
    })
    expect(getCachedUsers()).toBeNull()
  })

  it('turns a network failure into a readable ApiError', async () => {
    stubFetch(() => Promise.reject(new TypeError('Failed to fetch')))

    const error = await fetchUsers().catch((caught) => caught)

    expect(error).toBeInstanceOf(ApiError)
    expect(error.message).toMatch(/couldn't reach the server/i)
  })

  it('lets an abort through unchanged, because cancelling is not a failure', async () => {
    stubFetch(() => Promise.reject(new DOMException('Aborted', 'AbortError')))

    await expect(fetchUsers()).rejects.toMatchObject({ name: 'AbortError' })
  })

  it('rejects a response that is not a list', async () => {
    stubFetch(() => Promise.resolve(okResponse({ message: 'surprise' })))

    await expect(fetchUsers()).rejects.toBeInstanceOf(ApiError)
    expect(getCachedUsers()).toBeNull()
  })

  it('rejects a response that is not valid JSON', async () => {
    stubFetch(() => Promise.resolve({ ok: true, status: 200, json: () => Promise.reject(new SyntaxError('bad json')) }))

    await expect(fetchUsers()).rejects.toMatchObject({ message: 'The server sent a response we could not read.' })
  })
})

describe('getCachedUser', () => {
  it('finds a profile in the cached list, with the id given as text (as it comes from the address)', async () => {
    stubFetch(usersApi)
    await fetchUsers()

    expect(getCachedUser('3')).toMatchObject({ id: 3, name: 'Clementine Bauch' })
  })

  it('returns null before the list was fetched, and for ids that are not in it', async () => {
    expect(getCachedUser('3')).toBeNull()

    stubFetch(usersApi)
    await fetchUsers()

    expect(getCachedUser('999')).toBeNull()
    expect(getCachedUser('abc')).toBeNull()
  })
})

describe('fetchUserById', () => {
  it('requests that single user from the real endpoint', async () => {
    const fetchMock = stubFetch(usersApi)

    await expect(fetchUserById('5')).resolves.toMatchObject({ id: 5, name: 'Chelsey Dietrich' })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][0]).toBe('https://jsonplaceholder.typicode.com/users/5')
  })

  it('turns an unknown id into a 404 ApiError', async () => {
    stubFetch(usersApi)

    await expect(fetchUserById('999')).rejects.toMatchObject({ name: 'ApiError', status: 404 })
  })

  it('treats an empty object from the server as "not found" too', async () => {
    stubFetch(() => Promise.resolve(okResponse({})))

    await expect(fetchUserById('7')).rejects.toMatchObject({ status: 404 })
  })

  it.each(['abc', '0', '-1', '1.5', '', '3abc', '1e3', ' 3', '03'])(
    'rejects the impossible id %j as 404 without calling the server',
    async (id) => {
      const fetchMock = stubFetch(usersApi)

      await expect(fetchUserById(id)).rejects.toMatchObject({ status: 404 })

      expect(fetchMock).not.toHaveBeenCalled()
    },
  )

  it('passes network failures through as readable errors', async () => {
    stubFetch(() => Promise.reject(new TypeError('Failed to fetch')))

    await expect(fetchUserById('2')).rejects.toMatchObject({ message: expect.stringMatching(/couldn't reach the server/i) })
  })
})
