import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import Button from './Button'
import Wordmark from './Wordmark'
import { useAuth } from '../hooks/useAuth'

// Shared frame for the protected pages: top bar, page content, footer.
export default function Layout() {
  const { logout } = useAuth()
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const previousPathname = useRef(pathname)

  // When the address changes (list -> profile -> list) a single-page app does not reload, so the
  // browser would keep the old scroll position and leave keyboard focus on a link that is gone.
  // Reset both: scroll to the top and move focus to the page content, so Tab continues from there.
  // (Comparing with the previous address means the very first page load is left alone.)
  useEffect(() => {
    if (previousPathname.current === pathname) return
    previousPathname.current = pathname
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="surface-dark bg-ink text-paper">
        <div className="mx-auto flex min-h-16 max-w-280 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2 sm:px-8 lg:px-12">
          <Link to="/users" aria-label="youbloom, back to community profiles" className="min-w-0 rounded-inner">
            <Wordmark />
          </Link>
          <Button variant="ghost" onClick={logout}>
            <LogOut size={18} strokeWidth={2} aria-hidden="true" />
            Log out
          </Button>
        </div>
      </header>

      <main ref={mainRef} tabIndex={-1} className="page-in flex-1 focus:outline-none">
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
