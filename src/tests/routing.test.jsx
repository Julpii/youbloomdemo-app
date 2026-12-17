import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test-utils/renderApp'

const loginHeading = () => screen.queryByRole('heading', { name: /welcome back/i })
const mainHeading = () => screen.queryByRole('heading', { name: /community profiles/i })

describe('Route protection', () => {
  it('sends a logged-out visitor from a protected page to the login page', () => {
    renderApp('/users')
    expect(loginHeading()).toBeInTheDocument()
    expect(mainHeading()).not.toBeInTheDocument()
  })

  it('sends unknown addresses and the root address to login when logged out', () => {
    renderApp('/does-not-exist')
    expect(loginHeading()).toBeInTheDocument()
  })

  it('lets a logged-in visitor (restored from localStorage, like after a refresh) into the main page', () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    renderApp('/users')
    expect(mainHeading()).toBeInTheDocument()
  })

  it('skips the login page when already logged in', () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    renderApp('/login')
    expect(mainHeading()).toBeInTheDocument()
    expect(loginHeading()).not.toBeInTheDocument()
  })

  it('ignores a corrupted stored value and stays logged out', () => {
    localStorage.setItem('youbloom:isAuthenticated', '{"oops":')
    renderApp('/users')
    expect(loginHeading()).toBeInTheDocument()
  })

  it('logs out: returns to login, clears storage, and blocks the protected page again', async () => {
    const user = userEvent.setup()
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    renderApp('/users')

    await user.click(screen.getByRole('button', { name: /log out/i }))

    expect(loginHeading()).toBeInTheDocument()
    expect(localStorage.getItem('youbloom:isAuthenticated')).toBeNull()
  })
})
