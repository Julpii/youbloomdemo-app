import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import { verifyPhone } from '../services/auth'

const STORAGE_KEY = 'youbloom:isAuthenticated'

// localStorage can throw (private mode, blocked storage), so every access is guarded.
function readStoredLogin() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function writeStoredLogin(isLoggedIn) {
  try {
    if (isLoggedIn) {
      localStorage.setItem(STORAGE_KEY, 'true')
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignore: the user stays logged in for this session, just not after a refresh.
  }
}

export function AuthProvider({ children }) {
  // Reading storage in the initial-state function means a refresh keeps you logged in,
  // and the first render already knows the answer (no flash of the login page).
  const [isAuthenticated, setIsAuthenticated] = useState(readStoredLogin)

  const login = useCallback((phone) => {
    const result = verifyPhone(phone)
    if (result.ok) {
      writeStoredLogin(true)
      setIsAuthenticated(true)
    }
    return result
  }, [])

  const logout = useCallback(() => {
    writeStoredLogin(false)
    setIsAuthenticated(false)
  }, [])

  const value = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
