import { create } from 'zustand'
import type { ModelEntry } from './modelCatalog'

export interface ModelDownloadState {
  modelId: string
  percent: number
  status: 'pending' | 'downloading' | 'done' | 'error'
  error?: string
}

interface ModelManagerState {
  selection: Record<string, boolean>
  downloads: Record<string, ModelDownloadState>
  installing: boolean
  installationComplete: boolean

  setSelection: (id: string, selected: boolean) => void
  setSelectionAll: (ids: string[], selected: boolean) => void
  updateDownload: (id: string, partial: Partial<ModelDownloadState>) => void
  setInstalling: (v: boolean) => void
  setInstallationComplete: (v: boolean) => void
  reset: () => void
}

export const useModelManagerStore = create<ModelManagerState>((set) => ({
  selection: {},
  downloads: {},
  installing: false,
  installationComplete: false,

  setSelection: (id, selected) =>
    set((s) => ({ selection: { ...s.selection, [id]: selected } })),

  setSelectionAll: (ids, selected) =>
    set((s) => {
      const next = { ...s.selection }
      for (const id of ids) next[id] = selected
      return { selection: next }
    }),

  updateDownload: (id, partial) =>
    set((s) => ({
      downloads: {
        ...s.downloads,
        [id]: { ...s.downloads[id], modelId: id, status: 'pending', ...partial },
      },
    })),

  setInstalling: (v) => set({ installing: v }),
  setInstallationComplete: (v) => set({ installationComplete: v }),
  reset: () => set({ selection: {}, downloads: {}, installing: false, installationComplete: false }),
}))
