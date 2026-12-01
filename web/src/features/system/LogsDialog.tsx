import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Button, Modal, Spinner } from '@heroui/react'
import { Download, RefreshCw } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  downloadLogs,
  getLogs,
  LOG_LEVELS,
  LOGS_QUERY_KEY,
  SERVER_LOG_LEVELS,
  setLogLevel,
  type LogEntry,
  type LogLevel,
  type ServerLogLevel,
} from 'shared/api/logs'
import AppDialog from 'shared/ui/AppDialog'
import { useDialogFullScreen } from 'shared/hooks/useDialogFullScreen'
import { DIALOG_SHEET_L } from 'shared/ui/dialogSizes'
import { iconMenu } from 'shared/ui/iconProps'
import { useOptionalAppToast } from 'shared/ui/Toast'

export interface LogsDialogProps {
  open: boolean
  onClose: () => void
}

const LEVEL_CLASS: Record<LogLevel, string> = {
  debug: 'text-muted',
  info: 'text-foreground',
  warn: 'text-warning',
  error: 'text-danger',
}

const selectClass =
  'min-h-9 rounded-lg border border-border bg-surface-secondary px-2 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent'

function saveBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
  URL.revokeObjectURL(url)
}

function LogRow({ entry }: { entry: LogEntry }) {
  return (
    <li
      data-level={entry.level}
      className={`border-b border-border/40 px-3 py-1 font-mono text-[11px] leading-relaxed break-words whitespace-pre-wrap ${LEVEL_CLASS[entry.level] ?? ''}`}
    >
      {entry.line}
    </li>
  )
}

/** Server log viewer: recent records from GET /logs with level/subsystem/text filters, server level switch and download. */
export default function LogsDialog({ open, onClose }: LogsDialogProps) {
  const { t } = useTranslation()
  const toast = useOptionalAppToast()
  const queryClient = useQueryClient()
  const isFullScreen = useDialogFullScreen()
  const [minLevel, setMinLevel] = useState<LogLevel>('info')
  const [sub, setSub] = useState('')
  const [search, setSearch] = useState('')
  const [autoRefresh, setAutoRefresh] = useState(true)
  const listRef = useRef<HTMLUListElement>(null)
  // Follow new records only while the reader is at the bottom; scrolling up to read must stick.
  const followRef = useRef(true)

  const query = useMemo(() => ({ level: minLevel, sub, q: search.trim(), limit: 500 }), [minLevel, sub, search])

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: [...LOGS_QUERY_KEY, query],
    queryFn: ({ signal }) => getLogs(query, signal),
    enabled: open,
    refetchInterval: open && autoRefresh ? 2500 : false,
  })

  const levelMutation = useMutation({
    mutationFn: setLogLevel,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: LOGS_QUERY_KEY }),
    onError: () => toast?.showToast({ message: t('Error'), severity: 'error' }),
  })

  const downloadMutation = useMutation({
    mutationFn: downloadLogs,
    onSuccess: blob => saveBlob('torrserver.log', blob),
    onError: () => toast?.showToast({ message: t('Error'), severity: 'error' }),
  })

  const entries = data?.entries ?? []
  const subsystems = data?.subsystems ?? []

  useEffect(() => {
    const el = listRef.current
    if (el && followRef.current) el.scrollTop = el.scrollHeight
  }, [entries.length, data])

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      size='lg'
      fullScreen={isFullScreen}
      dialogClassName='flex flex-col overflow-hidden'
      dialogStyle={
        isFullScreen
          ? undefined
          : {
              ...DIALOG_SHEET_L,
              height: 'min(80dvh, 46rem)',
              maxHeight: 'min(80dvh, 46rem)',
            }
      }
    >
      {/* The header reserves 56px on the right for the absolute close button; ours is in the row, so full screen takes that back. */}
      <Modal.Header
        className='flex shrink-0 flex-row items-center gap-2'
        style={isFullScreen ? { paddingInlineEnd: 16 } : undefined}
      >
        <Modal.Heading className='min-w-0 flex-1 truncate'>{t('Logs')}</Modal.Heading>
        <Button
          isIconOnly
          variant='ghost'
          className='shrink-0'
          aria-label={t('LogsDownload')}
          isDisabled={downloadMutation.isPending}
          onPress={() => downloadMutation.mutate()}
        >
          <Download {...iconMenu} aria-hidden />
        </Button>
        <Button
          isIconOnly
          variant='ghost'
          className='shrink-0'
          aria-label={t('Refresh')}
          isDisabled={isFetching}
          onPress={() => void refetch()}
        >
          {isFetching ? <Spinner size='sm' color='current' /> : <RefreshCw {...iconMenu} aria-hidden />}
        </Button>
        <Modal.CloseTrigger aria-label={t('Close')} className='shrink-0' style={{ position: 'static' }} />
      </Modal.Header>

      {/* Full screen has no dialog padding: the header carries its own 16px, so the filters do too. */}
      <div className={`flex shrink-0 flex-wrap items-center gap-2 pb-2 ${isFullScreen ? 'px-4' : ''}`}>
        <label className='flex items-center gap-1.5 text-xs text-muted'>
          {t('LogsShow')}
          <select
            className={selectClass}
            aria-label={t('LogsShow')}
            value={minLevel}
            onChange={e => setMinLevel(e.target.value as LogLevel)}
          >
            {LOG_LEVELS.map(l => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className='flex items-center gap-1.5 text-xs text-muted'>
          {t('LogsSubsystem')}
          <select
            className={selectClass}
            aria-label={t('LogsSubsystem')}
            value={sub}
            onChange={e => setSub(e.target.value)}
          >
            <option value=''>{t('LogsAllSubsystems')}</option>
            {subsystems.map(s => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <input
          type='search'
          className={`${selectClass} min-w-0 flex-1 basis-32`}
          aria-label={t('LogsSearch')}
          placeholder={t('LogsSearch')}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <label className='flex items-center gap-1.5 text-xs text-muted'>
          <input type='checkbox' checked={autoRefresh} onChange={e => setAutoRefresh(e.target.checked)} />
          {t('LogsAutoRefresh')}
        </label>
        <label className='flex items-center gap-1.5 text-xs text-muted'>
          {t('LogsServerLevel')}
          <select
            className={selectClass}
            aria-label={t('LogsServerLevel')}
            value={data?.level ?? 'info'}
            disabled={!data || levelMutation.isPending}
            onChange={e => levelMutation.mutate(e.target.value as ServerLogLevel)}
          >
            {SERVER_LOG_LEVELS.map(l => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Modal.Body className='min-h-0 flex-1 overflow-hidden p-0'>
        {isLoading ? (
          <div className='grid place-items-center py-16'>
            <Spinner />
          </div>
        ) : isError ? (
          <p className='py-8 text-center text-sm text-danger'>{t('Error')}</p>
        ) : entries.length === 0 ? (
          <p className='py-8 text-center text-sm text-muted'>{t('LogsEmpty')}</p>
        ) : (
          <ul
            ref={listRef}
            onScroll={e => {
              const el = e.currentTarget
              followRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40
            }}
            aria-label={t('Logs')}
            className='mx-[3px] h-full overflow-y-auto overscroll-contain bg-surface-secondary'
          >
            {entries.map((e, i) => (
              <LogRow key={`${e.time}-${i}`} entry={e} />
            ))}
          </ul>
        )}
      </Modal.Body>
    </AppDialog>
  )
}
