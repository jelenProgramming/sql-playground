import type { Database, QueryExecResult, SqlJsStatic, SqlValue } from 'sql.js'
import { SEED_SQL } from './seed'

export interface ColumnInfo {
  name: string
  type: string
  pk: boolean
  notNull: boolean
  fkTable: string | null
}

export interface TableInfo {
  name: string
  rowCount: number
  columns: ColumnInfo[]
}

//kind tells the UI what to draw: a table, a "rows modified" line or an error box
export type QueryResult =
  | { kind: 'select'; columns: string[]; values: SqlValue[][]; ms: number }
  | { kind: 'write'; rowsModified: number; ms: number }
  | { kind: 'error'; message: string }

export function createDatabase(SQL: SqlJsStatic): Database {
  const db = new SQL.Database() //in memory only, gone on reload
  db.run('PRAGMA foreign_keys = ON;') //sqlite has them off by default
  db.run(SEED_SQL)
  return db
}

export function runQuery(db: Database, sql: string): QueryResult {
  const started = performance.now()
  let results: QueryExecResult[]

  try {
    results = db.exec(sql) //one entry for every statement that returned rows
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return { kind: 'error', message } //the UI shows it in a box, so I return it instead of throwing
  }
  const ms = performance.now() - started

  if (results.length === 0) return { kind: 'write', rowsModified: db.getRowsModified(), ms }
  const last = results[results.length - 1] //with several SELECTs the last one is what you want to see
  return { kind: 'select', columns: last.columns, values: last.values, ms }
}

//builds the sidebar: tables, columns, pk and fk, straight from sqlite itself
export function introspect(db: Database): TableInfo[] {
  const tables: TableInfo[] = []
  const tablesRes = db.exec(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
  )
  if (tablesRes.length === 0) return [] //everything was dropped

  for (const tableRow of tablesRes[0].values) {
    const name = String(tableRow[0])
    const fkTables = new Map<string, string>() //column name -> table it points to
    const columns: ColumnInfo[] = []

    const fkRes = db.exec(`PRAGMA foreign_key_list("${name}")`)
    if (fkRes.length > 0) {
      for (const fk of fkRes[0].values) fkTables.set(String(fk[3]), String(fk[2])) //fk row: id, seq, table, from, to, ...
    }

    const colsRes = db.exec(`PRAGMA table_info("${name}")`)
    for (const col of colsRes[0].values) {
      //table_info row: cid, name, type, notnull, dflt_value, pk
      columns.push({
        name: String(col[1]),
        type: String(col[2]),
        notNull: Number(col[3]) === 1,
        pk: Number(col[5]) > 0, //pk is the position in the key, 0 means not part of it
        fkTable: fkTables.get(String(col[1])) ?? null,
      })
    }

    const countRes = db.exec(`SELECT COUNT(*) FROM "${name}"`)
    tables.push({ name, rowCount: Number(countRes[0].values[0][0]), columns })
  }
  return tables
}
