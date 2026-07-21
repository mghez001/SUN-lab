import { Link, Navigate, useParams } from 'react-router-dom'
import AppShell from '../components/AppShell'
import { getSpecimen, STATUS_LABELS } from '../data/specimens'

export default function SpecimenDetail() {
  const { id } = useParams()
  const specimen = getSpecimen(id)

  if (!specimen) {
    return <Navigate to="/catalogue" replace />
  }

  return (
    <AppShell title="Catalogue d’éprouvettes">
      <Link
        to="/catalogue"
        className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-maroon"
      >
        <span aria-hidden="true">←</span>
        Catalogue
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-maroon">{specimen.name}</h2>
          <p className="mt-1 text-sm text-ink-soft">{specimen.geometryType}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          {STATUS_LABELS[specimen.status]}
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* 3D geometry — draggable to orbit, scroll/pinch to zoom */}
        <div className="lg:col-span-2">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
            Géométrie 3D — cliquer-glisser pour tourner
          </p>
          <div className="overflow-hidden rounded-xl border border-line bg-paper-alt">
            {/* eslint-disable-next-line react/no-unknown-property */}
            <model-viewer
              src={specimen.model}
              alt={`Modèle 3D de l’éprouvette ${specimen.name}`}
              camera-controls
              touch-action="pan-y"
              auto-rotate
              auto-rotate-delay="1500"
              rotation-per-second="18deg"
              shadow-intensity="0.8"
              exposure="1"
              camera-orbit="35deg 65deg auto"
              style={{ width: '100%', height: '560px', backgroundColor: 'transparent' }}
            />
          </div>
        </div>

        {/* Metadata */}
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
            Caractéristiques
          </p>
          <dl className="divide-y divide-line rounded-xl border border-line bg-white">
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-sm text-ink-soft">Matériau</dt>
              <dd className="text-sm font-medium text-ink">{specimen.material}</dd>
            </div>
            {specimen.standard && (
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-sm text-ink-soft">Norme</dt>
                <dd className="text-sm font-medium text-ink">{specimen.standard}</dd>
              </div>
            )}
            {specimen.dimensions.map((dim) => (
              <div key={dim.label} className="flex items-center justify-between px-4 py-3">
                <dt className="text-sm text-ink-soft">{dim.label}</dt>
                <dd className="text-sm font-medium text-ink">
                  {dim.value}&nbsp;{dim.unit}
                </dd>
              </div>
            ))}
          </dl>

          {specimen.step && (
            <a
              href={specimen.step}
              download
              className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:border-maroon hover:text-maroon"
            >
              Télécharger la géométrie (STEP)
              <span aria-hidden="true">↓</span>
            </a>
          )}

          <Link
            to={`/nouvel-essai?specimen=${specimen.id}`}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
          >
            Lancer un essai avec cette pièce
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </AppShell>
  )
}