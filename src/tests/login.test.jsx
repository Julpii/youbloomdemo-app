import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test-utils/renderApp'

async function submitPhone(user, value) {
  const input = screen.getByLabelText('Phone number')
  if (value) await user.type(input, value)
  await user.click(screen.getByRole('button', { name: 'Log in' }))
}

describe('Login page', () => {
  it('has a labelled phone field and a log in button', () => {
    renderApp('/login')
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument()
    expect(screen.getByLabelText('Phone number')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Log in' })).toBeInTheDocument()
  })

  it('rejects an empty phone number and puts focus back on the field', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await submitPhone(user, '')

    expect(screen.getByText('Enter your phone number.')).toBeInTheDocument()
    expect(screen.getByLabelText('Phone number')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Phone number')).toHaveFocus()
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument()
  })

  it('links the error message to the field, so screen readers read it with the input', async () => {
    const user = userEvent.setup()
    renderApp('/login')
    const input = screen.getByLabelText('Phone number')
    expect(input).toHaveAccessibleDescription('Include your country code, for example +254 for Kenya.')

    await submitPhone(user, '0712345678')

    expect(input).toHaveAccessibleDescription(/start with a country code, for example \+254\..*include your country code/i)
  })

  it('rejects a number without a country code', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await submitPhone(user, '0712345678')

    expect(screen.getByText(/start with a country code/i)).toBeInTheDocument()
    expect(localStorage.getItem('youbloom:isAuthenticated')).toBeNull()
  })

  it('rejects a well-formed number that is not the demo number', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await submitPhone(user, '+254700000000')

    expect(screen.getByText(/isn't registered/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument()
  })

  it('clears the error as soon as the input becomes valid', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await submitPhone(user, 'abc')
    expect(screen.getByText(/start with a country code/i)).toBeInTheDocument()

    const input = screen.getByLabelText('Phone number')
    await user.clear(input)
    await user.type(input, '+254712345678')

    expect(screen.queryByText(/start with a country code/i)).not.toBeInTheDocument()
    expect(input).toHaveAttribute('aria-invalid', 'false')
  })

  it('logs in with the demo number and shows the main page', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await submitPhone(user, '+254712345678')

    expect(await screen.findByRole('heading', { name: /community profiles/i })).toBeInTheDocument()
    expect(localStorage.getItem('youbloom:isAuthenticated')).toBe('true')
  })

  it('accepts the demo number typed with spaces', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await submitPhone(user, '+254 712 345 678')

    expect(await screen.findByRole('heading', { name: /community profiles/i })).toBeInTheDocument()
  })
})
