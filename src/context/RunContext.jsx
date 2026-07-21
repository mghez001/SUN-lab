import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import {
  clearRuns as apiClearRuns,
  deleteRun as apiDeleteRun,
  getRun,
  getStatus,
  listRuns,
  renameRun as apiRenameRun,
  startRun as apiStartRun,
} from '../lib/api'

const RunContext = createContext(null)

const POLL_RUN_MS = 2000

export function RunProvider({ children }) {
  // L'essai en cours (ou le dernier connu), suivi ici plutôt que dans une
  // page précise — comme ça la pastille de la sidebar reste juste peu
  // importe où on navigue, et "Résultats" n'a qu'à lire cet état.
  const [activeRun, setActiveRun] = useState(null)
  const [history, setHistory] = useState([])
  const [historyLoading, setHistoryLoading] = useState(true)
  const pollRef = useRef(null)

  const refreshHistory = useCallback(async () => {
    try {
      setHistory(await listRuns())
    } catch {
      // L'historique n'est pas critique pour le reste du site — on se tait.
    } finally {
      setHistoryLoading(false)
    }
  }, [])

  const pollActiveRun = useCallback(
    (runId) => {
      clearInterval(pollRef.current)
      pollRef.current = setInterval(async () => {
        try {
          const data = await getRun(runId)
          setActiveRun(data)
          if (data.status === 'done' || data.status === 'error') {
            clearInterval(pollRef.current)
            refreshHistory()
          }
        } catch {
          clearInterval(pollRef.current)
        }
      }, POLL_RUN_MS)
    },
    [refreshHistory],
  )

  // Au chargement : reprendre le suivi si un essai tournait déjà (page
  // rafraîchie en cours de route), et charger l'historique.
  useEffect(() => {
    async function init() {
      try {
        const status = await getStatus()
        if (status.busy && status.run_id) {
          setActiveRun(await getRun(status.run_id))
          pollActiveRun(status.run_id)
        }
      } catch {
        // Backend pas encore lancé — on retentera à la prochaine action de l'utilisateur.
      }
      refreshHistory()
    }
    init()
    return () => clearInterval(pollRef.current)
  }, [pollActiveRun, refreshHistory])

  const launchRun = useCallback(
    async (specimenId, options) => {
      const { run_id, status } = await apiStartRun(specimenId, options)
      setActiveRun({ run_id, status, specimen_id: specimenId })
      pollActiveRun(run_id)
      return run_id
    },
    [pollActiveRun],
  )

  const deleteRun = useCallback(async (runId) => {
    await apiDeleteRun(runId)
    setHistory((h) => h.filter((r) => r.run_id !== runId))
  }, [])

  const renameRun = useCallback(async (runId, label) => {
    const updated = await apiRenameRun(runId, label)
    setHistory((h) => h.map((r) => (r.run_id === runId ? updated : r)))
    setActiveRun((r) => (r?.run_id === runId ? { ...r, label: updated.label } : r))
  }, [])

  const clearHistory = useCallback(async () => {
    await apiClearRuns()
    setHistory([])
  }, [])

  return (
    <RunContext.Provider
      value={{
        activeRun,
        history,
        historyLoading,
        launchRun,
        deleteRun,
        renameRun,
        clearHistory,
        refreshHistory,
      }}
    >
      {children}
    </RunContext.Provider>
  )
}

export function useRuns() {
  const ctx = useContext(RunContext)
  if (!ctx) throw new Error('useRuns must be used inside a <RunProvider>')
  return ctx
}