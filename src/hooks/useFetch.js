import { useCallback, useEffect, useState } from 'react'

/**
 * Runs an async function and tracks its progress: { data, error, isLoading, retry }.
 *
 * - `fetcher(signal)` must be a stable function (module-level or wrapped in useCallback).
 * - The AbortSignal is cancelled when the component unmounts or the request changes,
 *   so a slow response can never update a component that is gone.
 * - `skip: true` means "don't fetch" (used when the data is already cached).
 * - `retry()` runs the request again after a failure.
 *
 * How "loading" works: we store which request a result belongs to. If the stored result is not
 * for the current request (first render, a retry, or a different fetcher), we are loading.
 * This is worked out while rendering, so no state has to be reset inside the effect.
 */
export function useFetch(fetcher, { skip = false } = {}) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null) // { fetcher, attempt, data, error }

  useEffect(() => {
    if (skip) return undefined

    const controller = new AbortController()

    fetcher(controller.signal).then(
      (data) => setResult({ fetcher, attempt, data, error: null }),
      (error) => {
        if (controller.signal.aborted) return // cleaned up already; ignore
        setResult({ fetcher, attempt, data: null, error })
      },
    )

    return () => controller.abort()
  }, [fetcher, skip, attempt])

  const retry = useCallback(() => setAttempt((count) => count + 1), [])

  const isCurrent = result !== null && result.fetcher === fetcher && result.attempt === attempt

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    isLoading: !skip && !isCurrent,
    retry,
  }
}
