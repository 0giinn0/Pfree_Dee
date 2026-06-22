import { useModelManagerStore } from '@shared/stores/modelManagerStore'
import { MODEL_CATALOG } from '@shared/stores/modelCatalog'

export function ModelManager({ compact }: { compact?: boolean }): JSX.Element {
  const { selection, setSelection, setSelectionAll } = useModelManagerStore()

  const selectedCount = Object.entries(selection).filter(([, v]) => v).length
  const lowModels = MODEL_CATALOG.filter((m) => m.category === 'low')
  const medModels = MODEL_CATALOG.filter((m) => m.category === 'medium')
  const highModels = MODEL_CATALOG.filter((m) => m.category === 'high')

  const totalSize = MODEL_CATALOG.filter((m) => selection[m.id])
    .reduce((sum, m) => sum + m.sizeGb, 0)

  return (
    <div className="space-y-6">
      {/* Stats bar */}
      {!compact && (
        <div className="flex items-center justify-between text-sm text-zinc-400 mb-2">
          <span>{selectedCount} of {MODEL_CATALOG.length} models selected</span>
          <span>~{totalSize.toFixed(1)} GB download</span>
        </div>
      )}

      {/* Category: Low VRAM */}
      <ModelSection
        title="Low VRAM (4-6 GB)"
        subtitle="Runs on most GPUs including GTX 1060/1660, RTX 3050"
        models={lowModels}
        selection={selection}
        onToggle={setSelection}
        onSelectAll={() => setSelectionAll(lowModels.map((m) => m.id), true)}
        onDeselectAll={() => setSelectionAll(lowModels.map((m) => m.id), false)}
      />

      {/* Category: Medium VRAM */}
      <ModelSection
        title="Medium VRAM (6-8 GB)"
        subtitle="Requires RTX 2060+ or equivalent"
        models={medModels}
        selection={selection}
        onToggle={setSelection}
        onSelectAll={() => setSelectionAll(medModels.map((m) => m.id), true)}
        onDeselectAll={() => setSelectionAll(medModels.map((m) => m.id), false)}
      />

      {/* Category: High VRAM */}
      <ModelSection
        title="High VRAM (8-12 GB)"
        subtitle="Requires RTX 3060 12GB+ or better"
        models={highModels}
        selection={selection}
        onToggle={setSelection}
        onSelectAll={() => setSelectionAll(highModels.map((m) => m.id), true)}
        onDeselectAll={() => setSelectionAll(highModels.map((m) => m.id), false)}
      />
    </div>
  )
}

function ModelSection({
  title,
  subtitle,
  models,
  selection,
  onToggle,
  onSelectAll,
  onDeselectAll,
}: {
  title: string
  subtitle: string
  models: typeof MODEL_CATALOG
  selection: Record<string, boolean>
  onToggle: (id: string, v: boolean) => void
  onSelectAll: () => void
  onDeselectAll: () => void
}): JSX.Element {
  if (models.length === 0) return <></>

  const allSelected = models.every((m) => selection[m.id])
  const noneSelected = models.every((m) => !selection[m.id])

  return (
    <div className="bg-surface-500 rounded-lg border border-zinc-700/50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700/50">
        <div>
          <h3 className="text-sm font-medium text-zinc-200">{title}</h3>
          <p className="text-xs text-zinc-500 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex gap-2 text-xs">
          <button
            onClick={onSelectAll}
            className={`px-2 py-1 rounded transition-colors ${
              allSelected ? 'bg-accent/20 text-accent-light' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            All
          </button>
          <button
            onClick={onDeselectAll}
            className={`px-2 py-1 rounded transition-colors ${
              noneSelected ? 'bg-accent/20 text-accent-light' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            None
          </button>
        </div>
      </div>

      <div className="divide-y divide-zinc-800/50">
        {models.map((model) => {
          const sel = selection[model.id] ?? model.defaultSelected
          return (
            <label
              key={model.id}
              className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-zinc-800/30 transition-colors"
            >
              <input
                type="checkbox"
                checked={sel}
                onChange={(e) => onToggle(model.id, e.target.checked)}
                className="w-4 h-4 rounded border-zinc-600 bg-zinc-700 accent-accent"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-zinc-200">{model.name}</span>
                  <VramBadge gb={model.vramGb} />
                </div>
                <p className="text-xs text-zinc-500 mt-0.5 truncate">{model.description}</p>
              </div>
              <span className="text-xs text-zinc-500 whitespace-nowrap">~{model.sizeGb.toFixed(1)} GB</span>
            </label>
          )
        })}
      </div>
    </div>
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
