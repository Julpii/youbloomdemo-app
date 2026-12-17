import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App (Stage 1 smoke test)', () => {
  it('renders the setup check screen', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /youbloom/i })).toBeInTheDocument()
  })
})
