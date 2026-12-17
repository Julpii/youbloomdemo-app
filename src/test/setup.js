import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { clearUsersCache } from '../services/api'

// Every test starts clean: unmounted components, empty storage, real fetch, empty list cache.
afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
  clearUsersCache()
})
