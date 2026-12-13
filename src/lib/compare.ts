import type { SqlValue } from 'sql.js'

export interface ResultSet {
  columns: string[]
  values: SqlValue[][]
}

export interface CompareOutcome {
  pass: boolean
  reason: string | null
}

export function normalizeCell(value: SqlValue): string {
  if (value === null) return 'null'
  if (typeof value === 'number') return `n:${Number(value.toFixed(6))}` //round so 49.8 and 49.800000004 count as the same number
  if (value instanceof Uint8Array) return `b:${value.join(',')}`
  return `s:${value}` //type prefix so the string '1' never equals the number 1
}

function normalizeRow(row: SqlValue[]): string {
  let text = ''
  for (const cell of row) text += normalizeCell(cell) + '|'
  return text
}

//column names are not compared on purpose, aliases are up to whoever writes the query
export function compareResults(
  expected: ResultSet,
  actual: ResultSet,
  ordered: boolean,
): CompareOutcome {
  const expectedRows: string[] = []
  const actualRows: string[] = []

  if (actual.columns.length !== expected.columns.length) {
    const reason = `Expected ${expected.columns.length} column(s), got ${actual.columns.length}.`
    return { pass: false, reason }
  }
  if (actual.values.length !== expected.values.length) {
    const reason = `Expected ${expected.values.length} row(s), got ${actual.values.length}.`
    return { pass: false, reason }
  }

  for (const row of expected.values) expectedRows.push(normalizeRow(row))
  for (const row of actual.values) actualRows.push(normalizeRow(row))
  if (!ordered) {
    //sorting both sides turns "same rows in any order" into a plain line by line compare
    expectedRows.sort()
    actualRows.sort()
  }

  for (let i = 0; i < expectedRows.length; i++) {
    if (expectedRows[i] === actualRows[i]) continue
    if (!ordered) return { pass: false, reason: 'Row values differ from the expected result.' }
    return { pass: false, reason: `Row ${i + 1} differs from the expected result. Check your ORDER BY.` }
  }
  return { pass: true, reason: null }
}
