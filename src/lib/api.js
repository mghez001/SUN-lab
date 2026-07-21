// Le backend Python tourne en local, sur le port par défaut d'uvicorn.
// À ajuster si vous changez le port ou hébergez ailleurs plus tard.
const API_BASE = 'http://localhost:8000'

async function parseErrorOrThrow(res) {
  if (res.ok) return res
  const body = await res.json().catch(() => ({}))
  throw new Error(body.detail || `Erreur ${res.status}`)
}

export async function startRun(specimenId, deplacementImpose) {
  const res = await fetch(`${API_BASE}/runs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      specimen_id: specimenId,
      deplacement_impose: deplacementImpose,
    }),
  })
  await parseErrorOrThrow(res)
  return res.json()
}

export async function getRun(runId) {
  const res = await fetch(`${API_BASE}/runs/${runId}`)
  await parseErrorOrThrow(res)
  return res.json()
}

// Le backend renvoie des chemins du style "/files/benchmark_Dog_Bone.png" —
// relatifs au serveur Python, pas au site. On les préfixe ici.
export function resolveFileUrl(path) {
  if (!path) return null
  return `${API_BASE}${path}`
}