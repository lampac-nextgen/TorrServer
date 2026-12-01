// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { axiosError, axiosMock, callsTo, postBodies, routeApi } from '../../test/mockApi'
import { renderWithApp } from '../../test/renderWithApp'

import LogsDialog from './LogsDialog'

vi.mock('axios', async () => (await import('../../test/mockApi')).axiosModule)

const logs = {
  level: 'info',
  format: 'text',
  capacity: 500,
  subsystems: ['torr', 'web'],
  entries: [
    {
      time: '2026-12-01T10:00:00Z',
      level: 'info',
      sub: 'torr',
      msg: 'client started',
      line: 'INFO torr client started',
    },
    {
      time: '2026-12-01T10:00:01Z',
      level: 'error',
      sub: 'web',
      msg: 'boom',
      line: 'ERROR web boom',
    },
  ],
}

const lastParams = () => {
  const call = axiosMock.get.mock.calls.filter(c => String(c[0]).endsWith('/logs')).at(-1)
  return call?.[1]?.params as Record<string, unknown>
}

describe('LogsDialog', () => {
  it('renders records, marks their level and lists the subsystems', async () => {
    routeApi({ 'GET /logs': logs })
    renderWithApp(<LogsDialog open onClose={vi.fn()} />)
    expect(await screen.findByText('INFO torr client started')).toBeTruthy()
    expect(screen.getByText('ERROR web boom').getAttribute('data-level')).toBe('error')
    expect(screen.getByRole('option', { name: 'torr' })).toBeTruthy()
    expect(lastParams()).toMatchObject({ level: 'info', limit: 500 })
  })

  it('does not request anything while closed', async () => {
    routeApi({ 'GET /logs': logs })
    renderWithApp(<LogsDialog open={false} onClose={vi.fn()} />)
    await new Promise(r => setTimeout(r, 20))
    expect(callsTo('GET', '/logs')).toHaveLength(0)
  })

  it('passes the level and subsystem filters to the server', async () => {
    routeApi({ 'GET /logs': logs })
    renderWithApp(<LogsDialog open onClose={vi.fn()} />)
    await screen.findByText('INFO torr client started')
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Level' }), 'debug')
    await waitFor(() => expect(lastParams()).toMatchObject({ level: 'debug' }))
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Subsystem' }), 'web')
    await waitFor(() => expect(lastParams()).toMatchObject({ sub: 'web' }))
  })

  it('switches the server level with POST /logs/level', async () => {
    routeApi({ 'GET /logs': logs, 'POST /logs/level': {} })
    renderWithApp(<LogsDialog open onClose={vi.fn()} />)
    await screen.findByText('INFO torr client started')
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Server level' }), 'debug')
    await waitFor(() => expect(postBodies('/logs/level')).toEqual([{ level: 'debug' }]))
  })

  it('shows and sets the muted server level', async () => {
    routeApi({ 'GET /logs': { ...logs, level: 'none' }, 'POST /logs/level': {} })
    renderWithApp(<LogsDialog open onClose={vi.fn()} />)
    await screen.findByText('INFO torr client started')
    const select = screen.getByRole('combobox', { name: 'Server level' }) as HTMLSelectElement
    expect(select.value).toBe('none')
    await userEvent.selectOptions(select, 'info')
    await waitFor(() => expect(postBodies('/logs/level')).toEqual([{ level: 'info' }]))
  })

  it('shows an empty state and an error state', async () => {
    routeApi({ 'GET /logs': { ...logs, entries: [] } })
    const first = renderWithApp(<LogsDialog open onClose={vi.fn()} />)
    expect(await screen.findByText('No log records')).toBeTruthy()
    first.unmount()

    routeApi({
      'GET /logs': () => {
        throw axiosError(500)
      },
    })
    renderWithApp(<LogsDialog open onClose={vi.fn()} />)
    expect(await screen.findByText('Error')).toBeTruthy()
  })
})
