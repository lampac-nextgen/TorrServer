import { beforeEach, describe, expect, it, vi } from 'vitest'
import axios from 'axios'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

describe('storage settings', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal('window', { location: { protocol: 'http:', hostname: '127.0.0.1', port: '8090' } })
  })

  it('keeps yaml and falls back on garbage', async () => {
    const { getStorageSettings, defaultStorageSettings } = await import('./storage')
    vi.mocked(axios.get).mockResolvedValueOnce({ data: { settings: 'yaml', viewed: 'yaml', viewedCount: 3 } })
    expect(await getStorageSettings()).toEqual({ settings: 'yaml', viewed: 'yaml', viewedCount: 3 })
    vi.mocked(axios.get).mockResolvedValueOnce({ data: { settings: 'x', viewed: 7 } })
    expect(await getStorageSettings()).toMatchObject({ settings: 'json', viewed: 'bbolt' })
    expect(defaultStorageSettings().settings).toBe('yaml')
  })
})
