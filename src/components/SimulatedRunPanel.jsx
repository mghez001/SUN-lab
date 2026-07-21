import { useEffect, useRef, useState } from 'react'
import { getRun, resolveFileUrl, startRun } from '../lib/api'

const POLL_INTERVAL_MS = 2000

export default function SimulatedRunPanel({ specimenId }) {
  const [deplacement, setDeplacement] = useState('')
  const [run, setRun] = useState(null) // { run_id, status, result, error }
  const [submitting, setSubmitting] = useState(false)
  const [launchError, setLaunchError] = useState(null)
  const pollRef = useRef(null)

  useEffect(() => () => clearInterval(pollRef.current), [])

  function pollRun(runId) {
    pollRef.current = setInterval(async () => {
      try {
        const data = await getRun(runId)
        setRun(data)
        if (data.status === 'done' || data.status === 'error') {
          clearInterval(pollRef.current)
        }
      } catch (err) {
        setLaunchError(err.message)
        clearInterval(pollRef.current)
      }
    }, POLL_INTERVAL_MS)
  }

  async function handleLaunch(e) {
    e.preventDefault()
    setSubmitting(true)
    setLaunchError(null)
    setRun(null)
    try {
      const value = deplacement.trim() === '' ? null : Number(deplacement)
      const { run_id, status } = await startRun(specimenId, value)
      setRun({ run_id, status })
      pollRun(run_id)
    } catch (err) {
      setLaunchError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const isRunning = run?.status === 'running'
  const result = run?.status === 'done' ? run.result : null

  return (
    <div className="mt-10 rounded-xl border border-line bg-white p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
        Essai simulé
      </p>
      <p className="mt-1 text-xs text-ink-soft/70">
        Lance le pipeline de benchmark sur cette géométrie, en local — avant
        que la vraie machine ne soit branchée.
      </p>

      <form onSubmit={handleLaunch} className="mt-4 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="deplacement" className="block text-xs text-ink-soft">
            Déplacement imposé (mm)
          </label>
          <input
            id="deplacement"
            type="number"
            step="0.01"
            placeholder="valeur par défaut du config"
            value={deplacement}
            onChange={(e) => setDeplacement(e.target.value)}
            className="mt-1 w-52 rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus-visible:border-maroon"
          />
        </div>
        <button
          type="submit"
          disabled={submitting || isRunning}
          className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-50"
        >
          {isRunning ? 'Essai en cours…' : 'Lancer l’essai'}
        </button>
      </form>

      {launchError && (
        <p role="alert" className="mt-4 border-l-2 border-alert pl-3 text-sm text-alert">
          Impossible de contacter le serveur d’essais : {launchError}
        </p>
      )}

      {run?.status === 'running' && (
        <p className="mt-4 text-sm text-ink-soft">
          Pipeline en cours d’exécution — ça peut prendre jusqu’à quelques minutes…
        </p>
      )}

      {run?.status === 'error' && (
        <p role="alert" className="mt-4 border-l-2 border-alert pl-3 text-sm text-alert">
          {run.error}
        </p>
      )}

      {result && (
        <div className="mt-5 space-y-4">
          {result.graphique_png && (
            <img
              src={resolveFileUrl(result.graphique_png)}
              alt={`Résultat du benchmark — ${result.nom_piece}`}
              className="w-full rounded-lg border border-line"
            />
          )}

          {result.resume?.length > 0 && (
            <ul className="space-y-1 rounded-lg bg-paper-alt p-4 text-xs text-ink-soft">
              {result.resume.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}

          {result.rapport_csv && (
            <a
              href={resolveFileUrl(result.rapport_csv)}
              download
              className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-maroon-dark"
            >
              Télécharger le rapport détaillé (CSV)
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
      )}
    </div>
  )
}