import { Link, Outlet } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import Button from './Button'
import Wordmark from './Wordmark'
import { useAuth } from '../hooks/useAuth'

// Shared frame for the protected pages: top bar, page content, footer.
export default function Layout() {
  const { logout } = useAuth()

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="surface-dark bg-ink text-paper">
        <div className="mx-auto flex h-16 max-w-280 items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/users" aria-label="youbloom, back to community profiles" className="rounded-inner">
            <Wordmark />
          </Link>
          <Button variant="ghost" onClick={logout}>
            <LogOut size={18} strokeWidth={2} aria-hidden="true" />
            Log out
          </Button>
        </div>
      </header>

      <main className="page-in flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-280 px-5 py-6 text-sm text-muted sm:px-8 lg:px-12">
          Built as a React technical assessment for youbloom. All profiles are sample data from
          JSONPlaceholder.
        </p>
      </footer>
    </div>
  )
}
