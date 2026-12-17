import { vi } from 'vitest'
import { users } from './fixtures/users'

// Minimal stand-ins for what fetch() resolves with.
export const okResponse = (data) => ({ ok: true, status: 200, json: () => Promise.resolve(data) })
export const errorResponse = (status) => ({ ok: false, status, json: () => Promise.resolve({}) })

/** Replaces the global fetch for one test. setup.js restores it afterwards. */
export function stubFetch(implementation) {
  const fetchMock = vi.fn(implementation)
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

/** A promise you resolve by hand, to hold a request "in flight" and look at the loading state. */
export function deferred() {
  let resolve
  let reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

/**
 * A tiny fake of the JSONPlaceholder users endpoints, for stubFetch():
 *   /users      -> the whole list
 *   /users/:id  -> one user, or 404 with an empty object (like the real service)
 */
export function usersApi(url) {
  const path = new URL(url).pathname
  if (path === '/users') return Promise.resolve(okResponse(users))

  const match = path.match(/^\/users\/(\d+)$/)
  const user = match && users.find((candidate) => candidate.id === Number(match[1]))
  return Promise.resolve(user ? okResponse(user) : errorResponse(404))
}
