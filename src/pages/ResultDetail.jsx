import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AppShell from '../components/AppShell'
import ResultView from '../components/ResultView'
import { getRun } from '../lib/api'
import { useRuns } from '../context/RunContext'
import { SPECIMENS } from '../data/specimens'

function specimenName(id) {
  return SPECIMENS.find((s) => s.id === id)?.name ?? id
}

export default function ResultDetail() {
  const { runId } = useParams()
  const { activeRun, history, historyLoading } = useRuns()

  // L'essai actif est déjà suivi en direct par RunContext ; un essai passé
  // est déjà dans l'historique chargé. On ne refait un fetch que pour un
  // lien direct vers un essai que le contexte ne connaît pas encore.
  const fromContext =
    activeRun?.run_id === runId ? activeRun : history.find((r) => r.run_id === runId)

  const [fallback, setFallback] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (fromContext || historyLoading) return
    let cancelled = false
    getRun(runId)
      .then((data) => !cancelled && setFallback(data))
      .catch(() => !cancelled && setNotFound(true))
    return () => {
      cancelled = true
    }
  }, [fromContext, historyLoading, runId])

  const run = fromContext ?? fallback

  if (notFound) {
    return (
      <AppShell title="Résultats">
        <p className="text-sm text-ink-soft">Cet essai n’existe plus.</p>
        <Link to="/mes-essais" className="mt-3 inline-block text-sm font-medium text-maroon hover:text-maroon-dark">
          ← Mes essais
        </Link>
      </AppShell>
    )
  }

  return (
    <AppShell title="Résultats">
      <Link
        to="/mes-essais"
        className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-maroon"
      >
        <span aria-hidden="true">←</span>
        Mes essais
      </Link>

      {run && (
        <>
          <h2 className="mt-4 text-xl font-semibold text-maroon">
            {run.label || specimenName(run.specimen_id)}
          </h2>
          <div className="mt-6 max-w-3xl">
            <ResultView run={run} />
          </div>
        </>
      )}
    </AppShell>
  )
}