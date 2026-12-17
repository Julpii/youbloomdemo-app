import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

// The reverse of ProtectedRoute: someone who is already logged in has no reason to see /login.
export default function GuestRoute() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/users" replace /> : <Outlet />
}
