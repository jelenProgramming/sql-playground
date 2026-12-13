import type { SqlValue } from 'sql.js'
import type { Message } from '../i18n'

export interface ResultSet {
  columns: string[]
  values: SqlValue[][]
}

export interface CompareOptions {
  /** When true, row order must match exactly (exercises that require ORDER BY). */
  ordered: boolean
}

export interface CompareOutcome {
  pass: boolean
  reason: Message | null
}

/**
 * Normalize a single cell so that equivalent values compare equal:
 * floats are rounded to 6 decimals, and values are tagged by type so
 * the string '1' never equals the number 1.
 */
export function normalizeCell(value: SqlValue): string {
  if (value === null) return 'null'
  if (typeof value === 'number') return `n:${Number(value.toFixed(6))}` //49.800000 -> 49.8
  if (value instanceof Uint8Array) return `b:${Array.from(value).join(',')}`
  return `s:${String(value)}`
}

function normalizeRow(row: SqlValue[]): string {
  return row.map(normalizeCell).join('|')
}

/**
 * Compare two result sets by values. Column names are not compared
 * (aliases are the author's choice), but the column count and every
 * cell value must match. Unordered comparison treats rows as a multiset.
 */
export function compareResults(
  expected: ResultSet,
  actual: ResultSet,
  options: CompareOptions,
): CompareOutcome {
  if (actual.columns.length !== expected.columns.length) {
    return {
      pass: false,
      reason: t => t.columnCount(expected.columns.length, actual.columns.length),
    }
  }
  if (actual.values.length !== expected.values.length) {
    return {
      pass: false,
      reason: t => t.rowCount(expected.values.length, actual.values.length),
    }
  }

  const exp = expected.values.map(normalizeRow)
  const act = actual.values.map(normalizeRow)
  if (!options.ordered) {
    exp.sort()
    act.sort()
  }

  for (let i = 0; i < exp.length; i++) {
    if (exp[i] !== act[i]) {
      return {
        pass: false,
        reason: options.ordered
          ? t => t.rowOrder(i + 1)
          : t => t.rowValues,
      }
    }
  }
  return { pass: true, reason: null }
}
