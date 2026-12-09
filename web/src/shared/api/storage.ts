import axios from 'axios'

import { storageSettingsHost } from 'shared/api/hosts'

export type StorageBackend = 'yaml' | 'json' | 'bbolt'

export interface StorageSettings {
  settings: StorageBackend
  viewed: StorageBackend
  viewedCount?: number
}

/**
 * Default persistence backends when `/storage/settings` has never been saved:
 * editable YAML for BTSets, robust BBolt for viewed/resume history.
 */
export const defaultStorageSettings = (): StorageSettings => ({
  settings: 'yaml',
  viewed: 'bbolt',
})

const toBackend = (value: unknown, fallback: StorageBackend): StorageBackend =>
  value === 'yaml' || value === 'json' || value === 'bbolt' ? value : fallback

/** Coerces unknown server values to the known backends (safe defaults on garbage). */
export const getStorageSettings = async (signal?: AbortSignal): Promise<StorageSettings> => {
  const { data } = await axios.get<Partial<StorageSettings> & { viewedCount?: number }>(storageSettingsHost(), {
    signal,
  })
  return {
    settings: toBackend(data.settings, 'json'),
    viewed: toBackend(data.viewed, 'bbolt'),
    viewedCount: typeof data.viewedCount === 'number' ? data.viewedCount : undefined,
  }
}

export const setStorageSettings = async (prefs: StorageSettings): Promise<void> => {
  const { data } = await axios.post<{ status?: string; error?: string }>(storageSettingsHost(), {
    settings: prefs.settings,
    viewed: prefs.viewed,
  })
  if (data?.error) throw new Error(data.error)
  if (data?.status && data.status !== 'ok') throw new Error(data.status)
}
