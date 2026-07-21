import { Link } from 'react-router-dom'
import { STATUS_LABELS } from '../data/specimens'

const STATUS_DOT = {
  available: 'bg-emerald-600',
  'in-use': 'bg-gold',
  maintenance: 'bg-ink-soft/50',
}

export default function SpecimenCard({ specimen }) {
  const thumbnail = specimen.photos[0]

  return (
    <Link
      to={`/catalogue/${specimen.id}`}
      className="group overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="aspect-[4/3] overflow-hidden bg-paper-alt">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={`Rendu de l’éprouvette ${specimen.name}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-ink-soft/50">
            Pas de visuel
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-ink">{specimen.name}</h3>
          <span className="flex items-center gap-1.5 whitespace-nowrap text-[11px] text-ink-soft">
            <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[specimen.status]}`} />
            {STATUS_LABELS[specimen.status]}
          </span>
        </div>
        <p className="mt-1 text-xs text-ink-soft">{specimen.geometryType}</p>
        <p className="mt-2 text-xs font-medium text-maroon">{specimen.material}</p>
      </div>
    </Link>
  )
}