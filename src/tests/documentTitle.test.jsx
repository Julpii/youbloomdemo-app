import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderApp } from '../test-utils/renderApp'
import { deferred, okResponse, stubFetch, usersApi } from '../test-utils/mockFetch'
import { users } from '../test-utils/fixtures/users'

describe('Page titles', () => {
  beforeEach(() => {
    document.title = 'unset'
  })

  it('names the login page', () => {
    renderApp('/login')
    expect(document.title).toBe('Log in | youbloom')
  })

  it('names the main page', async () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    stubFetch(usersApi)
    renderApp('/users')

    await screen.findByRole('list')
    expect(document.title).toBe('Community profiles | youbloom')
  })

  it('names a profile page after the person, and changes it when you move on', async () => {
    const user = userEvent.setup()
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    stubFetch(usersApi)
    renderApp('/users')

    await user.click(await screen.findByRole('link', { name: /ervin howell/i }))
    await screen.findByRole('heading', { level: 1, name: 'Ervin Howell' })
    expect(document.title).toBe('Ervin Howell | youbloom')

    await user.click(screen.getByRole('link', { name: /back to profiles/i }))
    await screen.findByRole('list')
    expect(document.title).toBe('Community profiles | youbloom')
  })

  it('says when a profile is loading, then names it', async () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    const request = deferred()
    stubFetch(() => request.promise)
    renderApp('/users/2')

    expect(document.title).toBe('Loading profile | youbloom')

    request.resolve(okResponse(users[1]))
    await screen.findByRole('heading', { level: 1, name: 'Ervin Howell' })
    expect(document.title).toBe('Ervin Howell | youbloom')
  })

  it('says so when a profile is not found', async () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    stubFetch(usersApi)
    renderApp('/users/999')

    await screen.findByRole('heading', { level: 1, name: 'Profile not found' })
    expect(document.title).toBe('Profile not found | youbloom')
  })
})
