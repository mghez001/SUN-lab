import { resolveFileUrl } from '../lib/api'

/**
 * Affiche l'état d'un essai : message "en cours", erreur, ou le résultat
 * complet (graphique + résumé + rapport). Partagé entre la page Résultats
 * (l'essai courant) et la fiche détail accessible depuis Mes essais.
 */
export default function ResultView({ run }) {
  if (run.status === 'running') {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-gold/40 bg-gold-soft/40 px-6 py-8 text-sm text-ink">
        <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
        Essai en cours…
      </div>
    )
  }

  if (run.status === 'error') {
    return (
      <div className="rounded-xl border border-line bg-white p-6">
        <p role="alert" className="border-l-2 border-alert pl-3 text-sm text-alert">
          {run.error}
        </p>
      </div>
    )
  }

  const result = run.result
  if (!result) return null

  return (
    <div className="space-y-4">
      {result.graphique_png && (
        <img
          src={resolveFileUrl(result.graphique_png)}
          alt={`Résultat du benchmark — ${result.nom_piece}`}
          className="w-full rounded-xl border border-line"
        />
      )}

      {result.resume?.length > 0 && (
        <ul className="space-y-1 rounded-lg bg-paper-alt p-4 text-xs text-ink-soft">
          {result.resume.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {result.graphique_png && (
          <a
            href={resolveFileUrl(result.graphique_png)}
            download
            className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-maroon-dark"
          >
            Télécharger l’image (PNG)
            <span aria-hidden="true">↓</span>
          </a>
        )}

         {result.rapport_csv && (
            <a
              href={resolveFileUrl(result.rapport_csv)}
              download
              className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-maroon-dark"
            >
              Télécharger le rapport détaillé (CSV)
              <span aria-hidden="true">↓</span>
            </a>
          )}
      </div>
    </div>
  )
}