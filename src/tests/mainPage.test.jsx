import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderApp } from '../test-utils/renderApp'
import { users } from '../test-utils/fixtures/users'
import { deferred, errorResponse, okResponse, stubFetch } from '../test-utils/mockFetch'

const listItems = () => within(screen.getByRole('list')).getAllByRole('listitem')
const searchBox = () => screen.getByRole('searchbox', { name: 'Search profiles' })

async function renderLoadedMainPage() {
  const fetchMock = stubFetch(() => Promise.resolve(okResponse(users)))
  renderApp('/users')
  await screen.findByRole('list')
  return fetchMock
}

describe('Main page', () => {
  beforeEach(() => {
    localStorage.setItem('youbloom:isAuthenticated', 'true')
  })

  it('shows a loading state while the request is in flight, then the profiles', async () => {
    const request = deferred()
    stubFetch(() => request.promise)
    renderApp('/users')

    expect(screen.getByText('Loading profiles…')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /leanne graham/i })).not.toBeInTheDocument()

    request.resolve(okResponse(users))

    expect(await screen.findByRole('link', { name: /leanne graham/i })).toBeInTheDocument()
    expect(screen.queryByText('Loading profiles…')).not.toBeInTheDocument()
    expect(listItems()).toHaveLength(10)
  })

  it('fetches from the real JSONPlaceholder endpoint', async () => {
    const fetchMock = await renderLoadedMainPage()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][0]).toBe('https://jsonplaceholder.typicode.com/users')
  })

  it('says plainly that the profiles are sample data', async () => {
    await renderLoadedMainPage()
    expect(screen.getByText(/placeholder records from jsonplaceholder, not real people/i)).toBeInTheDocument()
  })

  it('filters as the user types, ignoring letter case', async () => {
    const user = userEvent.setup()
    await renderLoadedMainPage()

    await user.type(searchBox(), 'LeAnNe')

    expect(listItems()).toHaveLength(1)
    expect(within(listItems()[0]).getByText('Leanne Graham')).toBeInTheDocument()
    expect(screen.getByText('1 of 10 profiles')).toBeInTheDocument()
  })

  it('updates the list on every keystroke, not only on submit', async () => {
    const user = userEvent.setup()
    await renderLoadedMainPage()

    await user.type(searchBox(), 'clement')
    expect(listItems()).toHaveLength(2) // Clementine + Clementina

    await user.type(searchBox(), 'ine')
    expect(listItems()).toHaveLength(1) // just Clementine
  })

  it('searches by email and by organisation too', async () => {
    const user = userEvent.setup()
    await renderLoadedMainPage()

    await user.type(searchBox(), 'keebler')
    expect(within(listItems()[0]).getByText('Chelsey Dietrich')).toBeInTheDocument()

    await user.clear(searchBox())
    await user.type(searchBox(), '@april.biz')
    expect(within(listItems()[0]).getByText('Leanne Graham')).toBeInTheDocument()
  })

  it('shows an empty state when nothing matches, and "Show all profiles" brings the list back', async () => {
    const user = userEvent.setup()
    await renderLoadedMainPage()

    await user.type(searchBox(), 'zzzz')

    expect(screen.getByRole('heading', { name: 'No matches' })).toBeInTheDocument()
    expect(screen.getByText(/nothing matches “zzzz”/i)).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Show all profiles' }))

    expect(searchBox()).toHaveValue('')
    expect(listItems()).toHaveLength(10)
  })

  it('has a clear button inside the field that resets the search and keeps focus there', async () => {
    const user = userEvent.setup()
    await renderLoadedMainPage()
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()

    await user.type(searchBox(), 'ervin')
    expect(listItems()).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(searchBox()).toHaveValue('')
    expect(searchBox()).toHaveFocus()
    expect(listItems()).toHaveLength(10)
  })

  it('links each profile to its own detail address', async () => {
    await renderLoadedMainPage()

    expect(screen.getByRole('link', { name: /leanne graham/i })).toHaveAttribute('href', '/users/1')
    expect(screen.getByRole('link', { name: /clementine bauch/i })).toHaveAttribute('href', '/users/3')
    expect(screen.getByRole('link', { name: /nicholas runolfsdottir/i })).toHaveAttribute('href', '/users/8')
  })

  it('opens the right profile when a row is clicked, and returns without fetching again', async () => {
    const user = userEvent.setup()
    const fetchMock = await renderLoadedMainPage()

    await user.click(screen.getByRole('link', { name: /clementine bauch/i }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Clementine Bauch' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /back to profiles/i }))

    expect(await screen.findByRole('list')).toBeInTheDocument()
    expect(listItems()).toHaveLength(10)
    expect(fetchMock).toHaveBeenCalledTimes(1) // the list came from the cache
  })

  describe('when the request fails', () => {
    it('explains a network failure and offers to try again', async () => {
      stubFetch(() => Promise.reject(new TypeError('Failed to fetch')))
      renderApp('/users')

      const alert = await screen.findByRole('alert')
      expect(within(alert).getByText(/couldn't load the profiles/i)).toBeInTheDocument()
      expect(within(alert).getByText(/couldn't reach the server/i)).toBeInTheDocument()
      expect(within(alert).getByRole('button', { name: /try again/i })).toBeInTheDocument()
      expect(screen.queryByRole('list')).not.toBeInTheDocument()
    })

    it('disables the search box, since there is nothing to search', async () => {
      stubFetch(() => Promise.reject(new TypeError('Failed to fetch')))
      renderApp('/users')

      await screen.findByRole('alert')
      expect(searchBox()).toBeDisabled()
    })

    it('reports a server error with its status code', async () => {
      stubFetch(() => Promise.resolve(errorResponse(500)))
      renderApp('/users')

      expect(await screen.findByText('The server responded with an error (500).')).toBeInTheDocument()
    })

    it('recovers when "Try again" succeeds', async () => {
      const user = userEvent.setup()
      let calls = 0
      const fetchMock = stubFetch(() => {
        calls += 1
        return calls === 1 ? Promise.reject(new TypeError('Failed to fetch')) : Promise.resolve(okResponse(users))
      })
      renderApp('/users')

      await user.click(await screen.findByRole('button', { name: /try again/i }))

      expect(await screen.findByRole('list')).toBeInTheDocument()
      expect(listItems()).toHaveLength(10)
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
      expect(searchBox()).toBeEnabled()
      expect(fetchMock).toHaveBeenCalledTimes(2)
    })
  })
})
