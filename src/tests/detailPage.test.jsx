import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderApp } from '../test-utils/renderApp'
import { deferred, errorResponse, okResponse, stubFetch, usersApi } from '../test-utils/mockFetch'
import { users } from '../test-utils/fixtures/users'

const profileHeading = (name) => screen.findByRole('heading', { level: 1, name })
const fact = (label) => screen.getByText(label, { selector: 'dt' }).nextElementSibling
const requestedUrls = (fetchMock) => fetchMock.mock.calls.map(([url]) => url)

describe('Detail page', () => {
  beforeEach(() => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
  })

  describe('opened from the list', () => {
    it('shows the profile that was clicked, using the data we already have', async () => {
      const user = userEvent.setup()
      const fetchMock = stubFetch(usersApi)
      renderApp('/users')

      await user.click(await screen.findByRole('link', { name: /chelsey dietrich/i }))

      expect(await profileHeading('Chelsey Dietrich')).toBeInTheDocument()
      expect(fact('Email')).toHaveTextContent('Lucio_Hettinger@annie.ca')
      expect(fact('Name')).toHaveTextContent('Keebler LLC')
      expect(fact('City')).toHaveTextContent('Roscoeview')
      // Only the list was ever requested: no extra call for the single profile.
      expect(requestedUrls(fetchMock)).toEqual(['https://jsonplaceholder.typicode.com/users'])
    })

    it('opens the correct person for different rows', async () => {
      const user = userEvent.setup()
      stubFetch(usersApi)
      renderApp('/users')

      await user.click(await screen.findByRole('link', { name: /kurtis weissnat/i }))

      expect(await profileHeading('Kurtis Weissnat')).toBeInTheDocument()
      expect(fact('Phone')).toHaveTextContent('210.067.6132')
    })

    it('goes back to the list with the "Back to profiles" button, without fetching again', async () => {
      const user = userEvent.setup()
      const fetchMock = stubFetch(usersApi)
      renderApp('/users')
      await user.click(await screen.findByRole('link', { name: /glenna reichert/i }))
      await profileHeading('Glenna Reichert')

      await user.click(screen.getByRole('link', { name: /back to profiles/i }))

      expect(await screen.findByRole('heading', { name: /community profiles/i })).toBeInTheDocument()
      expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(10)
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })
  })

  describe('opened directly (a refresh or a shared link)', () => {
    it('fetches only that one profile, showing a loading state first', async () => {
      const request = deferred()
      const fetchMock = stubFetch(() => request.promise)
      renderApp('/users/4')

      // Even while loading, the page has a level-one heading (screen readers rely on it).
      expect(screen.getByRole('heading', { level: 1, name: 'Loading profile…' })).toBeInTheDocument()

      request.resolve(okResponse(users[3]))

      expect(await profileHeading('Patricia Lebsack')).toBeInTheDocument()
      expect(screen.queryByText('Loading profile…')).not.toBeInTheDocument()
      expect(requestedUrls(fetchMock)).toEqual(['https://jsonplaceholder.typicode.com/users/4'])
    })

    it('can still return to the list, which then loads normally', async () => {
      const user = userEvent.setup()
      const fetchMock = stubFetch(usersApi)
      renderApp('/users/4')
      await profileHeading('Patricia Lebsack')

      await user.click(screen.getByRole('link', { name: /back to profiles/i }))

      expect(await screen.findByRole('list')).toBeInTheDocument()
      expect(requestedUrls(fetchMock)).toEqual([
        'https://jsonplaceholder.typicode.com/users/4',
        'https://jsonplaceholder.typicode.com/users',
      ])
    })
  })

  describe('moving between pages', () => {
    it('scrolls to the top and moves focus to the page content after opening a profile', async () => {
      const user = userEvent.setup()
      stubFetch(usersApi)
      renderApp('/users')
      await user.click(await screen.findByRole('link', { name: /ervin howell/i }))
      await profileHeading('Ervin Howell')

      // Scroll and focus are reset in an effect, which runs just after the new page appears.
      await waitFor(() => expect(window.scrollTo).toHaveBeenCalledWith(0, 0))
      await waitFor(() => expect(screen.getByRole('main')).toHaveFocus())

      // Tab continues from the top of the content: the first control is "Back to profiles".
      await user.tab()
      expect(screen.getByRole('link', { name: /back to profiles/i })).toHaveFocus()
    })

    it('leaves focus and scroll alone on the first page load', async () => {
      stubFetch(usersApi)
      renderApp('/users/2')
      await profileHeading('Ervin Howell')

      expect(window.scrollTo).not.toHaveBeenCalled()
      expect(screen.getByRole('main')).not.toHaveFocus()
    })
  })

  describe('with an ID that does not exist', () => {
    it('shows "Profile not found" for an ID the server answers with 404', async () => {
      const fetchMock = stubFetch(usersApi)
      renderApp('/users/999')

      expect(await profileHeading('Profile not found')).toBeInTheDocument()
      expect(screen.getByRole('alert')).toHaveTextContent(/no sample profile has the id “999”/i)
      expect(screen.queryByRole('button', { name: /try again/i })).not.toBeInTheDocument()
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    it('shows "Profile not found" for a nonsense ID without calling the server at all', async () => {
      const fetchMock = stubFetch(usersApi)
      renderApp('/users/abc')

      expect(await profileHeading('Profile not found')).toBeInTheDocument()
      expect(fetchMock).not.toHaveBeenCalled()
    })

    it('still offers a way back to the list', async () => {
      const user = userEvent.setup()
      stubFetch(usersApi)
      renderApp('/users/0')
      await profileHeading('Profile not found')

      await user.click(screen.getByRole('link', { name: /back to profiles/i }))

      expect(await screen.findByRole('list')).toBeInTheDocument()
    })
  })

  describe('when the request fails', () => {
    it('explains the problem, and "Try again" recovers', async () => {
      const user = userEvent.setup()
      let calls = 0
      stubFetch((url) => {
        calls += 1
        return calls === 1 ? Promise.reject(new TypeError('Failed to fetch')) : usersApi(url)
      })
      renderApp('/users/2')

      expect(await profileHeading('Profile unavailable')).toBeInTheDocument()
      expect(screen.getByRole('alert')).toHaveTextContent(/couldn't reach the server/i)

      await user.click(screen.getByRole('button', { name: /try again/i }))

      expect(await profileHeading('Ervin Howell')).toBeInTheDocument()
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })

    it('shows the status for a server error', async () => {
      stubFetch(() => Promise.resolve(errorResponse(500)))
      renderApp('/users/2')

      expect(await profileHeading('Profile unavailable')).toBeInTheDocument()
      expect(screen.getByRole('alert')).toHaveTextContent('The server responded with an error (500).')
    })
  })

  describe('content', () => {
    it('says clearly that the profile is sample data', async () => {
      stubFetch(usersApi)
      renderApp('/users/1')

      await profileHeading('Leanne Graham')

      expect(screen.getByText(/placeholder record from jsonplaceholder, not a real person/i)).toBeInTheDocument()
    })

    it('presents every fact under a labelled group', async () => {
      stubFetch(usersApi)
      renderApp('/users/1')
      await profileHeading('Leanne Graham')

      for (const group of ['Contact', 'Organisation', 'Location']) {
        expect(screen.getByRole('heading', { level: 2, name: group })).toBeInTheDocument()
      }
      expect(fact('Website')).toHaveTextContent('hildegard.org')
      expect(fact('Address')).toHaveTextContent('Kulas Light, Apt. 556')
      expect(fact('Coordinates')).toHaveTextContent('-37.3159, 81.1496')
    })

    it('is protected: a logged-out visitor is sent to login', () => {
      localStorage.clear()
      stubFetch(usersApi)
      renderApp('/users/1')

      expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument()
    })
  })
})
