import AppShell from '../components/AppShell'
import SpecimenCard from '../components/SpecimenCard'
import { SPECIMENS } from '../data/specimens'

export default function Catalogue() {
  return (
    <AppShell title="Catalogue d’éprouvettes">
      <h2 className="text-xl font-semibold text-maroon">Catalogue d’éprouvettes</h2>
      <p className="mt-1.5 max-w-xl text-sm text-ink-soft">
        Éprouvettes montées et disponibles pour un essai. Cliquez sur une fiche
        pour manipuler sa géométrie 3D et voir ses photos.
      </p>

      {SPECIMENS.length === 0 ? (
        <div className="mt-8 flex h-40 items-center justify-center rounded-xl border border-dashed border-line text-sm text-ink-soft/60">
          Aucune éprouvette enregistrée pour l’instant.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIMENS.map((specimen) => (
            <SpecimenCard key={specimen.id} specimen={specimen} />
          ))}
        </div>
      )}
    </AppShell>
  )
}