import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useFetch } from '../hooks/useFetch'

describe('useFetch', () => {
  it('goes from loading to data', async () => {
    const fetcher = vi.fn(() => Promise.resolve(['a', 'b']))
    const { result } = renderHook(() => useFetch(fetcher))

    expect(result.current.isLoading).toBe(true)
    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.data).toEqual(['a', 'b'])
    expect(result.current.error).toBeNull()
  })

  it('reports an error, and retry() runs the request again', async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValueOnce(new Error('boom'))
      .mockResolvedValueOnce('recovered')
    const { result } = renderHook(() => useFetch(fetcher))

    await waitFor(() => expect(result.current.error).toEqual(new Error('boom')))
    expect(result.current.isLoading).toBe(false)

    act(() => result.current.retry())
    expect(result.current.isLoading).toBe(true)

    await waitFor(() => expect(result.current.data).toBe('recovered'))
    expect(result.current.error).toBeNull()
  })

  it('cancels the request when the component unmounts', () => {
    let receivedSignal
    const fetcher = (signal) => {
      receivedSignal = signal
      return new Promise(() => {}) // never finishes
    }
    const { unmount } = renderHook(() => useFetch(fetcher))

    expect(receivedSignal.aborted).toBe(false)
    unmount()
    expect(receivedSignal.aborted).toBe(true)
  })

  it('does not fetch when skip is true', () => {
    const fetcher = vi.fn(() => Promise.resolve('x'))
    const { result } = renderHook(() => useFetch(fetcher, { skip: true }))

    expect(fetcher).not.toHaveBeenCalled()
    expect(result.current.isLoading).toBe(false)
  })
})
