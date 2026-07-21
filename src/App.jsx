import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Catalogue from './pages/Catalogue'
import SpecimenDetail from './pages/SpecimenDetail'

function IndexRoute() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexRoute />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/catalogue"
        element={
          <ProtectedRoute>
            <Catalogue />
          </ProtectedRoute>
        }
      />
      <Route
        path="/catalogue/:id"
        element={
          <ProtectedRoute>
            <SpecimenDetail />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}