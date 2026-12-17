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

// Sample profiles are numbered 1, 2, 3 ... Anything else (letters, 0, -1, 1.5) can never exist,
// so we answer "not found" right away instead of asking the server.
function isValidUserId(id) {
  return /^[1-9]\d*$/.test(id)
}

// Looks in the list we already fetched, so opening a profile from the list needs no request.
export function getCachedUser(id) {
  if (cachedUsers === null || !isValidUserId(id)) return null
  return cachedUsers.find((user) => user.id === Number(id)) ?? null
}

// Used when the list is not cached: a refresh on /users/3, or a link opened directly.
export async function fetchUserById(id, signal) {
  if (!isValidUserId(id)) {
    throw new ApiError(`No profile has the ID "${id}".`, 404)
  }
  const user = await request(`/users/${id}`, signal)
  if (user === null || typeof user !== 'object' || Array.isArray(user) || user.id === undefined) {
    // JSONPlaceholder answers an unknown ID with 404, but be safe if it ever sends an empty object.
    throw new ApiError(`No profile has the ID "${id}".`, 404)
  }
  return user
}
