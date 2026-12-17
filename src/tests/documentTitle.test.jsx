import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderApp } from '../test-utils/renderApp'
import { deferred, okResponse, stubFetch, usersApi } from '../test-utils/mockFetch'
import { users } from '../test-utils/fixtures/users'

// The title is set in an effect, which React runs just after the screen updates.
// So after waiting for something to appear we also wait for the title, instead of assuming it is ready.
const expectTitle = (title) => waitFor(() => expect(document.title).toBe(title))

describe('Page titles', () => {
  beforeEach(() => {
    document.title = 'unset'
  })

  it('names the login page', async () => {
    renderApp('/login')
    await expectTitle('Log in | youbloom')
  })

  it('names the main page', async () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    stubFetch(usersApi)
    renderApp('/users')

    await screen.findByRole('list')
    await expectTitle('Community profiles | youbloom')
  })

  it('names a profile page after the person, and changes it when you move on', async () => {
    const user = userEvent.setup()
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    stubFetch(usersApi)
    renderApp('/users')

    await user.click(await screen.findByRole('link', { name: /ervin howell/i }))
    await screen.findByRole('heading', { level: 1, name: 'Ervin Howell' })
    await expectTitle('Ervin Howell | youbloom')

    await user.click(screen.getByRole('link', { name: /back to profiles/i }))
    await screen.findByRole('list')
    await expectTitle('Community profiles | youbloom')
  })

  it('says when a profile is loading, then names it', async () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    const request = deferred()
    stubFetch(() => request.promise)
    renderApp('/users/2')

    await expectTitle('Loading profile | youbloom')

    request.resolve(okResponse(users[1]))
    await screen.findByRole('heading', { level: 1, name: 'Ervin Howell' })
    await expectTitle('Ervin Howell | youbloom')
  })

  it('says so when a profile is not found', async () => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
    stubFetch(usersApi)
    renderApp('/users/999')

    await screen.findByRole('heading', { level: 1, name: 'Profile not found' })
    await expectTitle('Profile not found | youbloom')
  })
})
