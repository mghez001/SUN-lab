// Le backend Python tourne en local, sur le port par défaut d'uvicorn.
// À ajuster si vous changez le port ou hébergez ailleurs plus tard.
const API_BASE = 'http://localhost:8000'

async function parseErrorOrThrow(res) {
  if (res.ok) return res
  const body = await res.json().catch(() => ({}))
  throw new Error(body.detail || `Erreur ${res.status}`)
}

export async function getStatus() {
  const res = await fetch(`${API_BASE}/status`)
  await parseErrorOrThrow(res)
  return res.json()
}

export async function startRun(specimenId, { deplacementImpose, subsetSize, stepSize } = {}) {
  const res = await fetch(`${API_BASE}/runs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      specimen_id: specimenId,
      deplacement_impose: deplacementImpose ?? null,
      subset_size: subsetSize ?? null,
      step_size: stepSize ?? null,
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

export async function listRuns(limit) {
  const url = limit ? `${API_BASE}/runs?limit=${limit}` : `${API_BASE}/runs`
  const res = await fetch(url)
  await parseErrorOrThrow(res)
  return res.json()
}

export async function deleteRun(runId) {
  const res = await fetch(`${API_BASE}/runs/${runId}`, { method: 'DELETE' })
  await parseErrorOrThrow(res)
  return res.json()
}

export async function renameRun(runId, label) {
  const res = await fetch(`${API_BASE}/runs/${runId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ label }),
  })
  await parseErrorOrThrow(res)
  return res.json()
}

export async function clearRuns() {
  const res = await fetch(`${API_BASE}/runs`, { method: 'DELETE' })
  await parseErrorOrThrow(res)
  return res.json()
}

// Le backend renvoie des chemins du style "/files/benchmark_Dog_Bone.png" —
// relatifs au serveur Python, pas au site. On les préfixe ici.
export function resolveFileUrl(path) {
  if (!path) return null
  return `${API_BASE}${path}`
}