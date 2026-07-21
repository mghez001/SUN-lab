import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell'
import { useRuns } from '../context/RunContext'
import { SPECIMENS } from '../data/specimens'

const STATUS_LABEL = {
  running: 'En cours',
  done: 'Terminé',
  error: 'Erreur',
}

const STATUS_DOT = {
  running: 'bg-gold',
  done: 'bg-emerald-600',
  error: 'bg-alert',
}

function specimenName(id) {
  return SPECIMENS.find((s) => s.id === id)?.name ?? id
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function MyRuns() {
  const { history, historyLoading, deleteRun, renameRun, clearHistory } = useRuns()

  async function handleClear() {
    if (!window.confirm('Supprimer tout l’historique des essais ? Cette action est irréversible.')) {
      return
    }
    await clearHistory()
  }

  async function handleDelete(runId) {
    if (!window.confirm('Supprimer cet essai de l’historique ?')) return
    await deleteRun(runId)
  }

  async function handleRename(run) {
    const current = run.label || specimenName(run.specimen_id)
    const next = window.prompt('Nouveau nom pour cet essai :', current)
    if (!next || !next.trim() || next.trim() === current) return
    await renameRun(run.run_id, next.trim())
  }

  return (
    <AppShell title="Mes essais">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-maroon">Mes essais</h2>
          <p className="mt-1.5 max-w-xl text-sm text-ink-soft">
            Historique des essais lancés, du plus récent au plus ancien.
          </p>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-sm font-medium text-ink-soft hover:text-alert"
          >
            Vider l’historique
          </button>
        )}
      </div>

      {historyLoading && <p className="mt-8 text-sm text-ink-soft">Chargement…</p>}

      {!historyLoading && history.length === 0 && (
        <div className="mt-8 flex h-40 items-center justify-center rounded-xl border border-dashed border-line text-sm text-ink-soft/60">
          Aucun essai pour l’instant —{' '}
          <Link to="/nouvel-essai" className="ml-1 font-medium text-maroon hover:text-maroon-dark">
            en lancer un
          </Link>
        </div>
      )}

      {history.length > 0 && (
        <ul className="mt-6 divide-y divide-line rounded-xl border border-line bg-white">
          {history.map((run) => (
            <li key={run.run_id} className="flex items-center justify-between gap-4 px-5 py-4">
              <Link to={`/resultats/${run.run_id}`} className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink hover:text-maroon">
                  {run.label || specimenName(run.specimen_id)}
                </p>
                <p className="mt-0.5 text-xs text-ink-soft">{formatDate(run.started_at)}</p>
              </Link>

              <span className="flex items-center gap-1.5 whitespace-nowrap text-xs text-ink-soft">
                <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[run.status]}`} />
                {STATUS_LABEL[run.status]}
              </span>

              <div className="flex items-center gap-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleRename(run)}
                  className="text-xs font-medium text-ink-soft hover:text-maroon"
                >
                  Renommer
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(run.run_id)}
                  className="text-xs font-medium text-ink-soft hover:text-alert"
                >
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  )
}