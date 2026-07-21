import { createContext, useCallback, useContext, useState } from 'react'

const AuthContext = createContext(null)

// --- Prototype-only credentials ---------------------------------------
// Single hard-coded operator account for the Phase 1 MVP demo.
// This has zero real security and must be replaced by a real backend
// (session/token auth) before the Virtual Lab talks to real hardware.
const OPERATOR_ID = 'admin'
const PASSCODE = '1234'
// ------------------------------------------------------------------------

const STORAGE_KEY = 'sundic_operator'

export function AuthProvider({ children }) {
  const [operator, setOperator] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  })

  const signIn = useCallback((operatorId, passcode) => {
    const normalized = operatorId.trim().toLowerCase()
    if (normalized === OPERATOR_ID && passcode === PASSCODE) {
      setOperator(normalized)
      try {
        sessionStorage.setItem(STORAGE_KEY, normalized)
      } catch {
        /* sessionStorage unavailable — session simply won't survive a refresh */
      }
      return { ok: true }
    }
    return { ok: false, error: "Identifiant ou code d'accès incorrect." }
  }, [])

  const signOut = useCallback(() => {
    setOperator(null)
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      /* noop */
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{ operator, isAuthenticated: Boolean(operator), signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside an <AuthProvider>')
  return ctx
}
