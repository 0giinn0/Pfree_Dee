import { useState, useEffect } from 'react'
import { Section } from '@shared/ui'
import { ModelManager } from '@areas/models/components/ModelManager'
import { MODEL_CATALOG } from '@shared/stores/modelCatalog'
import { useModelManagerStore } from '@shared/stores/modelManagerStore'

export function ModelsSection(): JSX.Element {
  const { selection, downloads, setSelection, updateDownload } = useModelManagerStore()
  const [installed, setInstalled] = useState<Set<string>>(new Set())
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    window.electron.models.getDownloaded().then((list) => {
      setInstalled(new Set(list.map((m) => m.id)))
    })
  }, [])

  const handleDownload = async (model: (typeof MODEL_CATALOG)[0]) => {
    const id = model.id
    setDownloading(true)
    updateDownload(id, { status: 'downloading', percent: 0 })

    try {
      await window.electron.models.downloadModel(id, model.hfRepo, model.hfSubfolder)
      updateDownload(id, { status: 'done', percent: 100 })
      setInstalled((prev) => new Set(prev).add(id))
    } catch (err) {
      updateDownload(id, { status: 'error', percent: 0, error: String(err) })
    }

    setDownloading(false)
  }

  const getSize = (modelId: string): string => {
    const entry = MODEL_CATALOG.find((m) => m.id === modelId)
    return entry ? `${entry.sizeGb.toFixed(1)} GB` : ''
  }

  const totalDownloaded = MODEL_CATALOG.filter((m) => installed.has(m.id)).reduce((s, m) => s + m.sizeGb, 0)

  return (
    <Section title="Models" subtitle="Download and manage AI model weights.">
      <div className="mb-4 flex items-center justify-between text-sm text-zinc-400">
        <span>{installed.size} of {MODEL_CATALOG.length} models installed</span>
        <span>{totalDownloaded.toFixed(1)} GB total</span>
      </div>

      <div className="bg-surface-500 rounded-lg border border-zinc-700/50 overflow-hidden divide-y divide-zinc-800/50">
        {MODEL_CATALOG.map((model) => {
          const isInstalled = installed.has(model.id)
          const dl = downloads[model.id]
          const isDownloading = dl?.status === 'downloading'
          const hasError = dl?.status === 'error'

          return (
            <div key={model.id} className="flex items-center gap-3 px-4 py-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-zinc-200">{model.name}</span>
                  <VramBadge gb={model.vramGb} />
                  {isInstalled && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-900/50 text-green-400 font-medium">Installed</span>
                  )}
                  {hasError && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-900/50 text-red-400 font-medium">Error</span>
                  )}
                </div>
                <p className="text-xs text-zinc-500 mt-0.5 truncate">{model.description}</p>
              </div>
              <span className="text-xs text-zinc-500 whitespace-nowrap">~{model.sizeGb.toFixed(1)} GB</span>
              {isDownloading ? (
                <div className="w-20 bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full animate-pulse" style={{ width: `${dl?.percent ?? 0}%` }} />
                </div>
              ) : !isInstalled ? (
                <button
                  onClick={() => handleDownload(model)}
                  disabled={downloading}
                  className="px-3 py-1 text-xs bg-accent/20 text-accent-light rounded hover:bg-accent/30 disabled:opacity-50 transition-colors"
                >
                  Download
                </button>
              ) : null}
            </div>
          )
        })}
      </div>
    </Section>
  )
}

function VramBadge({ gb }: { gb: number }): JSX.Element {
  const color =
    gb <= 4 ? 'bg-green-900/50 text-green-400' :
    gb <= 6 ? 'bg-amber-900/50 text-amber-400' :
    gb <= 8 ? 'bg-orange-900/50 text-orange-400' :
              'bg-red-900/50 text-red-400'
  return (
    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${color}`}>
      {gb} GB
    </span>
  )
}
