import type { SaveState } from './types'

const STORAGE_PREFIX = 'studyquest_save_v1_'

export function loadSaveState(episodeId: string): SaveState | null {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${episodeId}`)
    if (!raw) return null
    const parsed = JSON.parse(raw) as SaveState
    if (!parsed || parsed.episodeId !== episodeId) return null
    return parsed
  } catch {
    return null
  }
}

export function persistSaveState(state: SaveState): void {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${state.episodeId}`, JSON.stringify(state))
  } catch {
    // Ignore storage errors in restricted sandboxed contexts
  }
}

export function clearSaveState(episodeId: string): void {
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${episodeId}`)
  } catch {
    // Ignore
  }
}
