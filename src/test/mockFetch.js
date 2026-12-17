import { vi } from 'vitest'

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
