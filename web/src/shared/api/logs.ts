import axios from 'axios'

import { logsHost } from 'shared/api/hosts'

export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

export const LOG_LEVELS: readonly LogLevel[] = ['debug', 'info', 'warn', 'error']

/** The server can also run with every record muted (`--loglevel none`); a record never has this level. */
export type ServerLogLevel = LogLevel | 'none'

export const SERVER_LOG_LEVELS: readonly ServerLogLevel[] = [...LOG_LEVELS, 'none']

export interface LogEntry {
  time: string
  level: LogLevel
  sub?: string
  msg: string
  /** Text rendering of the record (may span several lines when it carries a stack). */
  line: string
}

export interface LogsResponse {
  /** Level the server logs at right now. */
  level: ServerLogLevel
  format: string
  capacity: number
  subsystems: string[]
  entries: LogEntry[]
}

export interface LogsQuery {
  level?: LogLevel
  sub?: string
  q?: string
  limit?: number
}

export const LOGS_QUERY_KEY = ['logs'] as const

export const getLogs = async (query: LogsQuery, signal?: AbortSignal): Promise<LogsResponse> => {
  const params: Record<string, string | number> = {}
  if (query.level) params.level = query.level
  if (query.sub) params.sub = query.sub
  if (query.q) params.q = query.q
  if (query.limit) params.limit = query.limit
  const { data } = await axios.get<LogsResponse>(logsHost(), { params, signal })
  return data
}

/** Changes the level the server logs at (`POST /logs/level`). */
export const setLogLevel = async (level: ServerLogLevel): Promise<void> => {
  await axios.post(`${logsHost()}/level`, { level })
}

/** Fetches the log file (or the in-memory tail) as a Blob. */
export const downloadLogs = async (): Promise<Blob> => {
  const { data } = await axios.get<Blob>(`${logsHost()}/download`, { responseType: 'blob' })
  return data
}
