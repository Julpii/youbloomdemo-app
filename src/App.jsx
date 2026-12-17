import { Navigate, Route, Routes } from 'react-router-dom'
import GuestRoute from './components/GuestRoute'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import DetailPage from './pages/DetailPage'
import LoginPage from './pages/LoginPage'
import MainPage from './pages/MainPage'

export default function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/users" element={<MainPage />} />
          <Route path="/users/:id" element={<DetailPage />} />
        </Route>
      </Route>

      {/* "/" and any unknown address: go to the list (the guards send logged-out visitors to /login) */}
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  )
}
