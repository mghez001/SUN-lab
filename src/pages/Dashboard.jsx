import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AppShell from '../components/AppShell'
import Reticle from '../components/Reticle'

const STATS = [
  { label: 'Essais ce mois', value: '0' },
  { label: 'File d’attente', value: '—' },
  { label: 'Dernier essai', value: '—' },
  { label: 'Statut du banc', value: 'En veille' },
]

export default function Dashboard() {
  const { operator } = useAuth()

  return (
    <AppShell title="Vue d’ensemble">
      <h2 className="text-xl font-semibold text-maroon">Bienvenue, {operator}.</h2>
      <p className="mt-1.5 max-w-xl text-sm text-ink-soft">
        Vue d’ensemble du laboratoire virtuel. Le pilotage du banc et la file
        d’attente arrivent en phase 2 — pour l’instant, cet écran affiche la
        structure prévue avec des données de démonstration.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line bg-white px-5 py-5 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
              {stat.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-ink">{stat.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-soft/60">
        Données de démonstration — connectées au backend en phase 2.
      </p>

      <Reticle
        tone="gold"
        className="mt-10 max-w-xl rounded-xl bg-maroon-900 p-6"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
          Prochaine étape
        </p>
        <h3 className="mt-2 text-lg font-semibold text-white">
          Catalogue d’éprouvettes
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          Parcourir les éprouvettes montées et disponibles pour un essai —
          géométrie, matériau et statut de chacune.
        </p>
        <Link
          to="/catalogue"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-white"
        >
          Ouvrir le catalogue
          <span aria-hidden="true">→</span>
        </Link>
      </Reticle>
    </AppShell>
  )
}