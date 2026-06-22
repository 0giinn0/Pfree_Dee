import { useState, useEffect, useCallback } from 'react'
import { MODEL_CATALOG, type ModelEntry } from '@shared/stores/modelCatalog'
import { useModelManagerStore } from '@shared/stores/modelManagerStore'
import { ModelManager } from '@areas/models/components/ModelManager'

type SetupPhase = 'select' | 'downloading' | 'done'

export default function ModelSetupPanel({ onDone }: { onDone: () => void }): JSX.Element {
  const {
    selection, downloads, installing, installationComplete,
    setSelection, setInstalling, setInstallationComplete, updateDownload,
  } = useModelManagerStore()

  const [phase, setPhase] = useState<SetupPhase>('select')

  // Restore installer selection if available
  useEffect(() => {
    window.electron.models.getInstallerSelection().then((sel) => {
      for (const [id, val] of Object.entries(sel)) {
        setSelection(id, val)
      }
    })
  }, [])

  const handleDownload = useCallback(async () => {
    const selected = MODEL_CATALOG.filter((m) => selection[m.id])
    if (selected.length === 0) {
      onDone()
      return
    }

    setInstalling(true)
    setPhase('downloading')

    // Save selection for future reference
    await window.electron.models.saveSelection(selection)

    // Download each selected model sequentially
    for (const model of selected) {
      updateDownload(model.id, { status: 'downloading', percent: 0 })

      try {
        await window.electron.models.downloadModel(model.id, model.hfRepo, model.hfSubfolder)
        updateDownload(model.id, { status: 'done', percent: 100 })
      } catch (err) {
        updateDownload(model.id, {
          status: 'error',
          percent: 0,
          error: String(err),
        })
      }
    }

    setPhase('done')
    setInstallationComplete(true)
  }, [selection, onDone])

  if (phase === 'done') {
    return (
      <div className="flex items-center justify-center h-full bg-surface-600">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 mx-auto rounded-full bg-green-900/30 flex items-center justify-center">
            <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-lg text-zinc-200 font-medium">Models Ready</h2>
          <p className="text-sm text-zinc-400">
            {Object.values(downloads).filter((d) => d.status === 'done').length} models downloaded.
            You can manage models anytime from Settings.
          </p>
          <button onClick={onDone} className="px-6 py-2 bg-accent/20 text-accent-light rounded hover:bg-accent/30 transition-colors text-sm">
            Continue to PhreeDee
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'downloading') {
    const total = MODEL_CATALOG.filter((m) => selection[m.id]).length
    const done = Object.values(downloads).filter((d) => d.status === 'done').length
    const current = MODEL_CATALOG.find((m) => downloads[m.id]?.status === 'downloading')
    const progress = total > 0 ? (done / total) * 100 : 0

    return (
      <div className="flex items-center justify-center h-full bg-surface-600">
        <div className="w-full max-w-lg mx-auto space-y-6 p-8">
          <h2 className="text-lg text-zinc-200 font-medium">Downloading Models</h2>

          {/* Overall progress */}
          <div className="flex items-center gap-3 text-sm text-zinc-400">
            <div className="flex-1 bg-zinc-800 rounded-full h-2 overflow-hidden">
              <div className="bg-accent h-full rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <span className="whitespace-nowrap">{done}/{total}</span>
          </div>

          {/* Current model */}
          {current && (
            <div className="bg-surface-500 rounded-lg border border-zinc-700/50 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-200">{current.name}</span>
                <span className="text-xs text-zinc-500">~{current.sizeGb.toFixed(1)} GB</span>
              </div>
              <div className="bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full animate-pulse" style={{ width: `${downloads[current.id]?.percent ?? 0}%` }} />
              </div>
            </div>
          )}

          {/* Completed */}
          {MODEL_CATALOG.filter((m) => downloads[m.id]?.status === 'done').map((m) => (
            <div key={m.id} className="flex items-center gap-2 text-sm text-green-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {m.name}
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Phase: select
  return (
    <div className="flex items-center justify-center h-full bg-surface-600">
      <div className="w-full max-w-2xl mx-auto p-8 space-y-6">
        <div>
          <h2 className="text-lg text-zinc-200 font-medium">Choose Your Models</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Select the AI models you want to download. You can add or remove models later from Settings.
            Higher VRAM models require a more capable GPU.
          </p>
        </div>

        <ModelManager compact />

        <div className="flex items-center justify-between pt-4">
          <button
            onClick={onDone}
            className="px-4 py-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            Skip — add models later
          </button>
          <button
            onClick={handleDownload}
            className="px-6 py-2 bg-accent/20 text-accent-light rounded hover:bg-accent/30 transition-colors text-sm"
          >
            Download Selected
          </button>
        </div>
      </div>
    </div>
  )
}
