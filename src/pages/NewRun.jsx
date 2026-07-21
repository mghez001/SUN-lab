import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import AppShell from '../components/AppShell'
import { useRuns } from '../context/RunContext'
import { SPECIMENS } from '../data/specimens'

function BenchStatusBanner({ activeRun }) {
  if (activeRun?.status === 'running') {
    const specimen = SPECIMENS.find((s) => s.id === activeRun.specimen_id)
    return (
      <div className="flex items-center gap-2 rounded-lg border border-gold/40 bg-gold-soft/40 px-4 py-2.5 text-sm text-ink">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        Banc occupé — essai en cours{specimen ? ` sur ${specimen.name}` : ''}. Vous pouvez
        préparer votre essai, il faudra juste attendre pour le lancer.
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink-soft">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
      Banc disponible
    </div>
  )
}

export default function NewRun() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { activeRun, launchRun } = useRuns()

  const [selectedId, setSelectedId] = useState(searchParams.get('specimen') ?? null)
  const [deplacement, setDeplacement] = useState('')
  const [subsetSize, setSubsetSize] = useState('')
  const [stepSize, setStepSize] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const [stage, setStage] = useState('form') // 'form' | 'confirm'
  const [launching, setLaunching] = useState(false)
  const [launchError, setLaunchError] = useState(null)

  const selectedSpecimen = SPECIMENS.find((s) => s.id === selectedId) ?? null
  const busy = activeRun?.status === 'running'

  function handleSelect(id) {
    setSelectedId(id)
    setStage('form')
  }

  function handleReview(e) {
    e.preventDefault()
    setStage('confirm')
  }

  async function handleConfirm() {
    setLaunching(true)
    setLaunchError(null)
    try {
      await launchRun(selectedId, {
        deplacementImpose: deplacement.trim() === '' ? null : Number(deplacement),
        subsetSize: subsetSize.trim() === '' ? null : Number(subsetSize),
        stepSize: stepSize.trim() === '' ? null : Number(stepSize),
      })
      navigate('/resultats')
    } catch (err) {
      setLaunchError(err.message)
      setLaunching(false)
    }
  }

  return (
    <AppShell title="Nouvel essai">
      <h2 className="text-xl font-semibold text-maroon">Nouvel essai</h2>
      <p className="mt-1.5 max-w-xl text-sm text-ink-soft">
        Choisissez une éprouvette, ajustez les paramètres si besoin, puis lancez
        l’essai simulé. Le suivi et les résultats se consultent ensuite dans
        l’onglet Résultats.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Colonne gauche — statut du banc + sélection de la pièce */}
        <div className="lg:col-span-2">
          <BenchStatusBanner activeRun={activeRun} />

          <p className="mb-2 mt-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
            Éprouvette
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {SPECIMENS.map((specimen) => (
              <SpecimenThumb
                key={specimen.id}
                specimen={specimen}
                selected={specimen.id === selectedId}
                onSelect={() => handleSelect(specimen.id)}
              />
            ))}
          </div>
        </div>

        {/* Colonne droite — le panneau de paramètres, fixé en haut */}
        <div className="lg:sticky lg:top-8 lg:self-start">
          {!selectedSpecimen && (
            <div className="rounded-xl border border-dashed border-line px-6 py-8 text-center text-sm text-ink-soft/60">
              Sélectionnez une éprouvette pour configurer l’essai.
            </div>
          )}

          {selectedSpecimen && stage === 'form' && (
            <form onSubmit={handleReview} className="rounded-xl border border-line bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                Paramètres — {selectedSpecimen.name}
              </p>

              <div className="mt-4">
                <label htmlFor="deplacement" className="block text-xs text-ink-soft">
                  Déplacement imposé (mm)
                </label>
                <input
                  id="deplacement"
                  type="number"
                  step="0.01"
                  placeholder="valeur par défaut de la config"
                  value={deplacement}
                  onChange={(e) => setDeplacement(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus-visible:border-maroon"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="mt-4 text-xs font-medium text-ink-soft hover:text-maroon"
              >
                {showAdvanced ? '− Masquer' : '+ Paramètres avancés (SUN-DIC)'}
              </button>

              {showAdvanced && (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="subsetSize" className="block text-xs text-ink-soft">
                      Subset size (px)
                    </label>
                    <input
                      id="subsetSize"
                      type="number"
                      step="1"
                      placeholder="défaut"
                      value={subsetSize}
                      onChange={(e) => setSubsetSize(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus-visible:border-maroon"
                    />
                  </div>
                  <div>
                    <label htmlFor="stepSize" className="block text-xs text-ink-soft">
                      Step size (px)
                    </label>
                    <input
                      id="stepSize"
                      type="number"
                      step="1"
                      placeholder="défaut"
                      value={stepSize}
                      onChange={(e) => setStepSize(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus-visible:border-maroon"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 w-full rounded-lg bg-maroon px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
              >
                Vérifier et lancer
              </button>
            </form>
          )}

          {selectedSpecimen && stage === 'confirm' && (
            <div className="rounded-xl border border-maroon/30 bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-maroon">
                Confirmer l’essai
              </p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Éprouvette</dt>
                  <dd className="font-medium text-ink">{selectedSpecimen.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Déplacement imposé</dt>
                  <dd className="font-medium text-ink">
                    {deplacement.trim() === '' ? 'valeur par défaut' : `${deplacement} mm`}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subset size</dt>
                  <dd className="font-medium text-ink">
                    {subsetSize.trim() === '' ? 'valeur par défaut' : `${subsetSize} px`}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Step size</dt>
                  <dd className="font-medium text-ink">
                    {stepSize.trim() === '' ? 'valeur par défaut' : `${stepSize} px`}
                  </dd>
                </div>
              </dl>

              {busy && (
                <p className="mt-4 text-xs text-gold">
                  Le banc est occupé — l’essai partira dès qu’il se libère, mais la
                  demande peut être refusée si vous lancez pile au même moment
                  qu’un autre essai.
                </p>
              )}

              {launchError && (
                <p role="alert" className="mt-4 border-l-2 border-alert pl-3 text-sm text-alert">
                  {launchError}
                </p>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStage('form')}
                  className="rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink-soft hover:text-ink"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={launching}
                  className="flex-1 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-dark disabled:opacity-50"
                >
                  {launching ? 'Lancement…' : 'Confirmer et lancer'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}

function SpecimenThumb({ specimen, selected, onSelect }) {
  const [imageFailed, setImageFailed] = useState(false)
  const thumbnail = specimen.photos[0]

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`overflow-hidden rounded-xl border-2 bg-white text-left shadow-sm transition-shadow hover:shadow-md ${
        selected ? 'border-maroon' : 'border-transparent'
      }`}
    >
      <div className="aspect-[4/3] overflow-hidden bg-paper-alt">
        {thumbnail && !imageFailed ? (
          <img
            src={thumbnail}
            alt={`Rendu de l’éprouvette ${specimen.name}`}
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-ink-soft/50">
            Pas de visuel
          </div>
        )}
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-ink">{specimen.name}</p>
        <p className="mt-0.5 text-xs text-ink-soft">{specimen.geometryType}</p>
      </div>
    </button>
  )
}