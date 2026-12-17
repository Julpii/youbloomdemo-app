import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { clearUsersCache } from '../services/api'

// jsdom has no layout, so scrolling is a no-op we can spy on.
window.scrollTo = vi.fn()

// Every test starts clean: unmounted components, empty storage, real fetch, empty list cache.
afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
  clearUsersCache()
  window.scrollTo.mockClear()
})
