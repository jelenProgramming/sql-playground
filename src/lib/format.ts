import type { SqlValue } from 'sql.js'

export function formatMs(ms: number): string {
  if (ms < 1) return '<1 ms' //most queries on this tiny db finish under a millisecond
  if (ms < 1000) return `${Math.round(ms)} ms`
  return `${(ms / 1000).toFixed(2)} s`
}

export function displayCell(value: SqlValue): string {
  if (value === null) return 'NULL'
  if (value instanceof Uint8Array) return `BLOB (${value.length} bytes)` //raw bytes are useless in a table cell
  return String(value)
}

//for the history list, so a long query stays on one line
export function truncate(text: string, max: number): string {
  const oneLine = text.replace(/\s+/g, ' ').trim()
  if (oneLine.length <= max) return oneLine
  return oneLine.slice(0, max - 3) + '...' //-3 so the result including '...' is still max long
}
