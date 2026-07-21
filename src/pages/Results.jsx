import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell'
import ResultView from '../components/ResultView'
import { useRuns } from '../context/RunContext'
import { SPECIMENS } from '../data/specimens'

function specimenName(id) {
  return SPECIMENS.find((s) => s.id === id)?.name ?? id
}

export default function Results() {
  const { activeRun, history, historyLoading } = useRuns()

  // L'essai en cours prime ; sinon on retombe sur le dernier connu.
  const run = activeRun ?? history[0] ?? null

  return (
    <AppShell title="Résultats">
      <h2 className="text-xl font-semibold text-maroon">Résultats</h2>

      {historyLoading && !run && <p className="mt-8 text-sm text-ink-soft">Chargement…</p>}

      {!historyLoading && !run && (
        <div className="mt-8 flex h-40 items-center justify-center rounded-xl border border-dashed border-line text-sm text-ink-soft/60">
          Aucun essai pour l’instant —{' '}
          <Link to="/nouvel-essai" className="ml-1 font-medium text-maroon hover:text-maroon-dark">
            en lancer un
          </Link>
        </div>
      )}

      {run && (
        <>
          <p className="mt-1.5 text-sm text-ink-soft">
            {run.label || specimenName(run.specimen_id)}
          </p>
          <div className="mt-6 max-w-3xl">
            <ResultView run={run} />
          </div>
        </>
      )}
    </AppShell>
  )
}