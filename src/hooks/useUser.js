import { useCallback } from 'react'
import { fetchUserById, getCachedUser } from '../services/api'
import { useFetch } from './useFetch'

// One profile for the detail page.
// If the list was already loaded, the profile is taken from it and no request is made.
// Otherwise (page refresh, direct link) it is fetched on its own.
export function useUser(id) {
  const cachedUser = getCachedUser(id)
  const fetchUser = useCallback((signal) => fetchUserById(id, signal), [id])
  const { data, error, isLoading, retry } = useFetch(fetchUser, { skip: cachedUser !== null })

  return {
    user: cachedUser ?? data,
    error: cachedUser ? null : error,
    isLoading: cachedUser ? false : isLoading,
    retry,
  }
}
