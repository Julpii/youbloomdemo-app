import { describe, expect, it } from 'vitest'
import { ApiError, fetchUsers, getCachedUsers } from '../services/api'
import { users } from '../test/fixtures/users'
import { errorResponse, okResponse, stubFetch } from '../test/mockFetch'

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
