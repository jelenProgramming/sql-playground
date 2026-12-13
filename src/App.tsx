import { useEffect, useRef, useState } from 'react'
import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import { createDatabase, introspect, runQuery, type QueryResult, type TableInfo } from './db/database'
import { DB_NAME } from './db/seed'
import { loadJSON, loadLang, saveJSON, saveLang } from './lib/storage'
import { EXERCISES } from './exercises/exercises'
import { UI, type Lang } from './i18n'
import SchemaSidebar from './components/SchemaSidebar'
import QueryEditor from './components/QueryEditor'
import ResultsTable from './components/ResultsTable'
import HistoryPanel from './components/HistoryPanel'
import ExercisePanel from './components/ExercisePanel'

const HISTORY_KEY = 'sqlpg:history'
const PASSED_KEY = 'sqlpg:passed'
const MAX_HISTORY = 25

const DEFAULT_SQL = `SELECT p.name, p.price, c.name AS category
FROM products p
JOIN categories c ON c.id = p.category_id
ORDER BY p.price DESC;`

type Status = 'loading' | 'ready' | 'failed'
type Tab = 'playground' | 'exercises'

export default function App() {
  const [lang, setLang] = useState<Lang>(loadLang)
  const [status, setStatus] = useState<Status>('loading')
  const [tab, setTab] = useState<Tab>('playground')
  const [schema, setSchema] = useState<TableInfo[]>([])
  const [sql, setSql] = useState(DEFAULT_SQL)
  const [result, setResult] = useState<QueryResult | null>(null)
  const [runCount, setRunCount] = useState(0)
  const [history, setHistory] = useState<string[]>(() => loadJSON<string[]>(HISTORY_KEY, []))
  const [passed, setPassed] = useState<string[]>(() => loadJSON<string[]>(PASSED_KEY, []))

  //refs and not state, because swapping the db should not re-render anything by itself
  const sqlRef = useRef<SqlJsStatic | null>(null)
  const dbRef = useRef<Database | null>(null)
  const editorRef = useRef<HTMLTextAreaElement>(null)

  const t = UI[lang]

  useEffect(() => {
    document.documentElement.lang = lang //so screen readers read german text as german
  }, [lang])

  useEffect(() => {
    let cancelled = false //StrictMode runs this twice in dev, only the last run may set state
    initSqlJs({ locateFile: () => wasmUrl }) //vite gives me the real url of the .wasm file after build
      .then(SQL => {
        if (cancelled) return
        sqlRef.current = SQL
        dbRef.current = createDatabase(SQL)
        setSchema(introspect(dbRef.current))
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('failed')
      })
    return () => {
      cancelled = true
    }
  }, [])

  //exercises get a brand new db for every check, the playground one is never touched
  const makeDb = () => {
    if (!sqlRef.current) throw new Error('sql.js is not loaded yet')
    return createDatabase(sqlRef.current)
  }

  const switchLang = (next: Lang) => {
    setLang(next)
    saveLang(next)
  }

  const addToHistory = (query: string) => {
    const next = [query] //newest on top
    for (const old of history) {
      if (old !== query) next.push(old) //same query twice only shows up once
    }
    if (next.length > MAX_HISTORY) next.length = MAX_HISTORY
    setHistory(next)
    saveJSON(HISTORY_KEY, next)
  }

  const runPlayground = () => {
    const db = dbRef.current
    if (!db || !sql.trim()) return
    const outcome = runQuery(db, sql)
    setResult(outcome)
    setRunCount(runCount + 1)
    if (outcome.kind === 'error') return
    addToHistory(sql.trim())
    setSchema(introspect(db)) //the query might have created, dropped or filled a table
  }

  const resetDb = () => {
    if (!sqlRef.current) return
    dbRef.current?.close()
    dbRef.current = createDatabase(sqlRef.current)
    setSchema(introspect(dbRef.current))
    setResult(null)
  }

  const pickTable = (name: string) => {
    setTab('playground')
    setSql(`SELECT * FROM ${name} LIMIT 10;`)
    window.setTimeout(() => editorRef.current?.focus(), 0) //wait one tick so the editor exists if we were on exercises
  }

  const markPassed = (id: string) => {
    if (passed.includes(id)) return
    const next = [...passed, id]
    setPassed(next)
    saveJSON(PASSED_KEY, next)
  }

  if (status !== 'ready') {
    return (
      <div className="bootScreen">
        <p className="bootTitle">SQL Playground</p>
        <p className="bootSub">{status === 'loading' ? t.bootLoading : t.bootFailed}</p>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="logo">SQL Playground</span>
          <span className="brandSub">{t.brandSub}</span>
        </div>
        <nav className="nav">
          <div className="langToggle" role="group" aria-label="Language">
            <button
              type="button"
              className={lang === 'en' ? 'langToggle__btn langToggle__btn--on' : 'langToggle__btn'}
              onClick={() => switchLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === 'de' ? 'langToggle__btn langToggle__btn--on' : 'langToggle__btn'}
              onClick={() => switchLang('de')}
            >
              DE
            </button>
          </div>
          <a
            href="https://github.com/jelenProgramming/sql-playground"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source ↗
          </a>
          <a
            href="https://portfolio-green-zeta-25.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="navCta"
          >
            Portfolio
          </a>
        </nav>
      </header>

      <div className="shell">
        <SchemaSidebar schema={schema} dbName={DB_NAME} onPickTable={pickTable} t={t} />

        <main className="main">
          <div className="tabs" role="tablist" aria-label="Mode">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'playground'}
              className={tab === 'playground' ? 'tab tabActive' : 'tab'}
              onClick={() => setTab('playground')}
            >
              {t.tabPlayground}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'exercises'}
              className={tab === 'exercises' ? 'tab tabActive' : 'tab'}
              onClick={() => setTab('exercises')}
            >
              {t.tabExercises} ({passed.length}/{EXERCISES.length})
            </button>
          </div>

          {tab === 'playground' && (
            <section className="playground">
              <QueryEditor
                value={sql}
                onChange={setSql}
                onRun={runPlayground}
                label={t.queryLabel}
                hintRuns={t.editorHintRuns}
                textareaRef={editorRef}
              />
              <div className="actionRow">
                <button type="button" className="btnPrimary" onClick={runPlayground}>
                  {t.runQuery}
                </button>
                <button type="button" className="btnGhost" onClick={resetDb}>
                  {t.resetDb}
                </button>
              </div>
              {/* new key on every run remounts the div, so the fade-in plays again */}
              <div key={runCount} className="fadeUp">
                <ResultsTable result={result} t={t} />
              </div>
              <HistoryPanel
                history={history}
                onPick={query => {
                  setSql(query)
                  editorRef.current?.focus()
                }}
                title={t.historyTitle}
              />
            </section>
          )}
          {tab === 'exercises' && (
            <ExercisePanel makeDb={makeDb} passed={passed} onPass={markPassed} lang={lang} t={t} />
          )}
        </main>
      </div>

      <footer className="footer">
        <span>{t.footer}</span>
        <a href="https://github.com/jelenProgramming" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </footer>
    </div>
  )
}
