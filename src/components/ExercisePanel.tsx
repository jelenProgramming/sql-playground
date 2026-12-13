import { useState } from 'react'
import type { Database } from 'sql.js'
import { EXERCISES, checkExercise, type CheckResult, type Exercise } from '../exercises/exercises'
import { runQuery, type QueryResult } from '../db/database'
import type { Lang, UIStrings } from '../i18n'
import QueryEditor from './QueryEditor'
import ResultsTable from './ResultsTable'

interface Props {
  makeDb: () => Database
  passed: string[]
  onPass: (id: string) => void
  lang: Lang
  t: UIStrings
}

export default function ExercisePanel({ makeDb, passed, onPass, lang, t }: Props) {
  //everything is keyed by exercise id, so each exercise keeps its own draft and results
  //when you open a different one and come back
  const [openId, setOpenId] = useState<string | null>(EXERCISES[0].id)
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [previews, setPreviews] = useState<Record<string, QueryResult>>({})
  const [checks, setChecks] = useState<Record<string, CheckResult>>({})
  const [shownSolutions, setShownSolutions] = useState<Record<string, boolean>>({})

  const setDraft = (id: string, sql: string) => {
    setDrafts({ ...drafts, [id]: sql })
  }

  const runPreview = (id: string) => {
    const sql = drafts[id] ?? ''
    if (!sql.trim()) return
    const db = makeDb() //fresh db every time, so a DELETE you tried before does not change the next result
    setPreviews({ ...previews, [id]: runQuery(db, sql) })
    db.close()
  }

  const runCheck = (exercise: Exercise) => {
    const sql = drafts[exercise.id] ?? ''
    if (!sql.trim()) return
    const outcome = checkExercise(makeDb, exercise, sql)
    setChecks({ ...checks, [exercise.id]: outcome })
    if (outcome.pass) onPass(exercise.id)
  }

  const toggleSolution = (id: string) => {
    setShownSolutions({ ...shownSolutions, [id]: !shownSolutions[id] })
  }

  return (
    <section className="exercises">
      <p className="exProgress">{t.exProgress(passed.length, EXERCISES.length)}</p>
      <ul className="exList">
        {EXERCISES.map(exercise => {
          const isOpen = openId === exercise.id
          const check = checks[exercise.id]
          const preview = previews[exercise.id]
          return (
            <li key={exercise.id} className="exItem">
              <button
                type="button"
                className="exHeader"
                onClick={() => setOpenId(isOpen ? null : exercise.id)}
                aria-expanded={isOpen}
              >
                {/* difficulty 1-3 drawn as filled + empty dots, always 3 in total */}
                <span className="exDots" aria-label={t.diffLabels[exercise.difficulty]}>
                  {'●'.repeat(exercise.difficulty)}
                  {'○'.repeat(3 - exercise.difficulty)}
                </span>
                <span className="exTitle">{exercise.title[lang]}</span>
                {passed.includes(exercise.id) && (
                  <span className="exDone" aria-label={t.solved}>
                    {t.solved}
                  </span>
                )}
              </button>
              {isOpen && (
                <div className="exBody">
                  <p className="exPrompt">{exercise.prompt[lang]}</p>
                  <details className="exHint">
                    <summary>{t.hint}</summary>
                    <p>{exercise.hint[lang]}</p>
                  </details>
                  <QueryEditor
                    value={drafts[exercise.id] ?? ''}
                    onChange={sql => setDraft(exercise.id, sql)}
                    onRun={() => runPreview(exercise.id)}
                    label={t.yourQuery}
                    hintRuns={t.editorHintRuns}
                    rows={5}
                  />
                  <div className="actionRow">
                    <button type="button" className="btnPrimary" onClick={() => runPreview(exercise.id)}>
                      {t.run}
                    </button>
                    <button type="button" className="btnGhost" onClick={() => runCheck(exercise)}>
                      {t.checkAnswer}
                    </button>
                    <button
                      type="button"
                      className="btnPlain"
                      onClick={() => toggleSolution(exercise.id)}
                    >
                      {shownSolutions[exercise.id] ? t.hideSolution : t.showSolution}
                    </button>
                  </div>
                  {check && (
                    <p
                      className={check.pass ? 'checkMsg checkPass passFlash' : 'checkMsg checkFail'}
                      role="status"
                    >
                      {check.pass ? t.correct : check.message}
                    </p>
                  )}
                  {shownSolutions[exercise.id] && (
                    <pre className="solution">{exercise.solution}</pre>
                  )}
                  {preview !== undefined && (
                    <div className="fadeUp">
                      <ResultsTable result={preview} t={t} />
                    </div>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
