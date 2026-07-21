import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Reticle from '../components/Reticle'
import SpeckleField from '../components/SpeckleField'

function useLiveReadout() {
  const [frame, setFrame] = useState(421)
  const [corr, setCorr] = useState(0.9997)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const id = setInterval(() => {
      setFrame((f) => f + 1)
      setCorr(() => Number((0.997 + Math.random() * 0.0029).toFixed(4)))
    }, 2200)
    return () => clearInterval(id)
  }, [])

  return { frame, corr }
}

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { frame, corr } = useLiveReadout()

  const [operatorId, setOperatorId] = useState('')
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const idInputRef = useRef(null)

  useEffect(() => {
    idInputRef.current?.focus()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    // Simulated latency so the flow feels like it's talking to a real
    // auth endpoint — swap for a real request when the backend exists.
    setTimeout(() => {
      const result = signIn(operatorId, passcode)
      if (result.ok) {
        const dest = location.state?.from ?? '/dashboard'
        navigate(dest, { replace: true })
      } else {
        setError(result.error)
        setSubmitting(false)
      }
    }, 250)
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* Left — viewfinder / brand panel, gold-and-white on Confident Maroon,
          per SU's own logo colour rule for dark backgrounds */}
      <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden bg-maroon-900 px-8 py-8 md:min-h-screen md:w-[52%] md:px-14 md:py-12">
        <SpeckleField className="pointer-events-none absolute inset-0 h-full w-full text-gold" />

        <div className="relative z-10 flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-gold" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            SUN-DIC · Virtual lab
          </span>
        </div>

        <div className="relative z-10 mx-auto hidden w-full max-w-sm md:block">
          <Reticle tone="gold" className="aspect-square w-full rounded-xl border border-white/10 bg-black/10 p-5 backdrop-blur-sm">
            <div className="flex h-full flex-col justify-between text-[11px] text-white/70">
              <div className="flex items-center justify-between">
                <span className="font-mono tracking-[0.15em]">specimen dic-047</span>
                <span className="flex items-center gap-1.5 font-mono text-gold">
                  <span className="h-1.5 w-1.5 animate-live-pulse rounded-full bg-gold" />
                  live
                </span>
              </div>
              <div className="self-center text-center text-white/30">
                <span className="text-3xl">+</span>
              </div>
              <div className="flex items-end justify-between font-mono">
                <span>frame&nbsp;{String(frame).padStart(4, '0')}</span>
                <span>corr&nbsp;{corr.toFixed(4)}</span>
              </div>
            </div>
          </Reticle>
        </div>

        <div className="relative z-10 max-w-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold/90">
            Accès distant au banc de traction
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Configurez un essai, suivez son exécution et récupérez les images de
            corrélation, sans être physiquement au laboratoire.
          </p>
          <p className="mt-6 text-xs text-white/45">
            Stellenbosch University — Dept. of Mechanical &amp; Mechatronic Engineering
          </p>
        </div>
      </div>

      {/* Right — sign-in form, gold-and-maroon on white per SU's light-background rule */}
      <div className="flex flex-1 items-center justify-center bg-paper px-6 py-12 md:px-14">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold text-maroon">Connexion opérateur</h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            Identifiez-vous pour accéder au laboratoire virtuel.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label
                htmlFor="operatorId"
                className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
              >
                Identifiant opérateur
              </label>
              <input
                ref={idInputRef}
                id="operatorId"
                name="operatorId"
                type="text"
                autoComplete="username"
                placeholder="admin"
                value={operatorId}
                onChange={(e) => setOperatorId(e.target.value)}
                className="mt-2 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/40 outline-none focus-visible:border-maroon"
              />
            </div>

            <div>
              <label
                htmlFor="passcode"
                className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
              >
                Code d&rsquo;accès
              </label>
              <input
                id="passcode"
                name="passcode"
                type="password"
                autoComplete="current-password"
                placeholder="••••"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="mt-2 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/40 outline-none focus-visible:border-maroon"
              />
            </div>

            {error && (
              <p role="alert" className="border-l-2 border-alert pl-3 text-sm text-alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-60"
            >
              {submitting ? 'Vérification…' : 'Se connecter'}
              {!submitting && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="mt-8 text-xs text-ink-soft/70">
            Accès prototype — compte opérateur unique pour la phase de démonstration.
          </p>
        </div>
      </div>
    </div>
  )
}