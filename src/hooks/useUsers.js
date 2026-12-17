import { fetchUsers, getCachedUsers } from '../services/api'
import { useFetch } from './useFetch'

// The user list for the main page. If we already have it, use it without showing a loading state.
export function useUsers() {
  const cachedUsers = getCachedUsers()
  const { data, error, isLoading, retry } = useFetch(fetchUsers, { skip: cachedUsers !== null })

  return {
    users: cachedUsers ?? data,
    error: cachedUsers ? null : error,
    isLoading: cachedUsers ? false : isLoading,
    retry,
  }
}
