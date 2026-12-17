import { renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useAuth } from '../hooks/useAuth'
import { renderApp } from '../test-utils/renderApp'
import { stubFetch, usersApi } from '../test-utils/mockFetch'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('When browser storage is blocked (some private-browsing modes)', () => {
  it('still works: you simply start logged out', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })

    renderApp('/users')

    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument()
  })

  it('still lets you log in and use the app for the session', async () => {
    const user = userEvent.setup()
    stubFetch(usersApi)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    renderApp('/login')

    await user.type(screen.getByLabelText('Phone number'), '+254712345678')
    await user.click(screen.getByRole('button', { name: 'Log in' }))

    expect(await screen.findByRole('heading', { name: /community profiles/i })).toBeInTheDocument()
  })
})

describe('useAuth', () => {
  it('explains the mistake if it is used outside <AuthProvider>', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {}) // React logs the thrown error too

    expect(() => renderHook(() => useAuth())).toThrow('useAuth must be used inside <AuthProvider>')
  })
})
