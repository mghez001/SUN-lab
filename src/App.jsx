import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Catalogue from './pages/Catalogue'
import SpecimenDetail from './pages/SpecimenDetail'
import NewRun from './pages/NewRun'
import Results from './pages/Results'
import ResultDetail from './pages/ResultDetail'
import MyRuns from './pages/MyRuns'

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
      <Route
        path="/nouvel-essai"
        element={
          <ProtectedRoute>
            <NewRun />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resultats"
        element={
          <ProtectedRoute>
            <Results />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resultats/:runId"
        element={
          <ProtectedRoute>
            <ResultDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mes-essais"
        element={
          <ProtectedRoute>
            <MyRuns />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}