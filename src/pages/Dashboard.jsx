import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRuns } from '../context/RunContext'
import AppShell from '../components/AppShell'
import Reticle from '../components/Reticle'
import { SPECIMENS } from '../data/specimens'

function specimenName(id) {
  return SPECIMENS.find((s) => s.id === id)?.name ?? id
}

export default function Dashboard() {
  const { operator } = useAuth()
  const { activeRun, history } = useRuns()

  const running = activeRun?.status === 'running'
  const lastRun = history[0]

  const stats = [
    { label: 'Essais au total', value: String(history.length) },
    { label: 'Dernière géométrie', value: lastRun ? specimenName(lastRun.specimen_id) : '—' },
    { label: 'Statut du banc', value: running ? 'Essai en cours' : 'Disponible' },
  ]

  return (
    <AppShell title="Vue d’ensemble" statusLabel={running ? 'Banc de traction · essai en cours' : 'Banc de traction · en veille'}>
      <h2 className="text-xl font-semibold text-maroon">Bienvenue, {operator}.</h2>
      <p className="mt-1.5 max-w-xl text-sm text-ink-soft">
        Vue d’ensemble du laboratoire virtuel.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line bg-white px-5 py-5 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
              {stat.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-ink">{stat.value}</p>
          </div>
        ))}
      </div>

      <Reticle tone="gold" className="mt-10 max-w-xl rounded-xl bg-maroon-900 p-6">
        {running ? (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
              En ce moment
            </p>
            <h3 className="mt-2 text-lg font-semibold text-white">Un essai est en cours</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Suivez sa progression et consultez le résultat dès qu’il est prêt.
            </p>
            <Link
              to="/resultats"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-white"
            >
              Voir l’essai en cours
              <span aria-hidden="true">→</span>
            </Link>
          </>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
              Prochaine action
            </p>
            <h3 className="mt-2 text-lg font-semibold text-white">Lancer un essai</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Choisissez une éprouvette dans le catalogue et configurez votre essai simulé.
            </p>
            <Link
              to="/nouvel-essai"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-white"
            >
              Nouvel essai
              <span aria-hidden="true">→</span>
            </Link>
          </>
        )}
      </Reticle>
    </AppShell>
  )
}