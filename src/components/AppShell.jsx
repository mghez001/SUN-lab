import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = [
  { label: 'Vue d’ensemble', to: '/dashboard', enabled: true },
  { label: 'Nouvel essai', to: '/nouvel-essai', enabled: false },
  { label: 'Mes essais', to: '/mes-essais', enabled: false },
  { label: 'Catalogue d’éprouvettes', to: '/catalogue', enabled: true },
  { label: 'Résultats', to: '/resultats', enabled: false },
]

function NavItem({ item }) {
  if (!item.enabled) {
    return (
      <div className="mx-3 flex cursor-not-allowed items-center justify-between rounded-lg px-3 py-2.5 text-sm text-ink-soft/40">
        <span>{item.label}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft/30">
          Bientôt
        </span>
      </div>
    )
  }

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `mx-3 flex items-center rounded-lg border-l-2 px-3 py-2.5 text-sm transition-colors ${
          isActive
            ? 'border-maroon bg-white font-medium text-maroon shadow-sm'
            : 'border-transparent text-ink-soft hover:text-ink'
        }`
      }
    >
      {item.label}
    </NavLink>
  )
}

export default function AppShell({ title, statusLabel = 'Banc de traction · en veille', children }) {
  const { operator, signOut } = useAuth()

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Sidebar */}
      <aside className="flex w-64 flex-shrink-0 flex-col border-r border-line bg-paper-alt">
        <div className="px-6 py-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-maroon" />
            <span className="text-sm font-semibold tracking-wide text-maroon">SUN-DIC</span>
          </div>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.15em] text-ink-soft">
            Virtual lab
          </p>
        </div>

        <nav className="flex-1 space-y-1 py-2">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.label} item={item} />
          ))}
        </nav>

        <div className="border-t border-line px-6 py-4">
          <p className="text-[11px] uppercase tracking-wide text-ink-soft">Opérateur</p>
          <p className="mt-1 text-sm text-ink">{operator}</p>
          <button
            type="button"
            onClick={signOut}
            className="mt-3 text-xs text-ink-soft underline decoration-line underline-offset-4 hover:text-maroon"
          >
            Se déconnecter
          </button>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line px-8 py-4">
          <h1 className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft">
            {title}
          </h1>
          <div className="flex items-center gap-2 text-[13px] text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-ink-soft/40" />
            {statusLabel}
          </div>
        </header>

        <main className="flex-1 px-8 py-10">{children}</main>
      </div>
    </div>
  )
}