// All network access lives here, so pages never build URLs or parse responses themselves.

const BASE_URL = 'https://jsonplaceholder.typicode.com'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// Wraps fetch so that every failure becomes an ApiError with a message that is safe to show to people.
async function request(path, signal) {
  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error // the caller cancelled on purpose; not a failure
    throw new ApiError("Couldn't reach the server. Check your connection and try again.")
  }

  if (!response.ok) {
    throw new ApiError(`The server responded with an error (${response.status}).`, response.status)
  }

  try {
    return await response.json()
  } catch {
    throw new ApiError('The server sent a response we could not read.')
  }
}

// The list is fetched once per visit and kept here, so going list -> detail -> list does not hit the
// network again. (A page refresh clears it, which is what we want for a demo.)
let cachedUsers = null

export function getCachedUsers() {
  return cachedUsers
}

export function clearUsersCache() {
  cachedUsers = null
}

export async function fetchUsers(signal) {
  const users = await request('/users', signal)
  if (!Array.isArray(users)) {
    throw new ApiError('The server sent a response we could not read.')
  }
  cachedUsers = users
  return users
}
