export type Lang = 'en' | 'de' | 'sl'

export interface Localized {
  en: string
  de: string
  sl?: string
}

export interface UIStrings {
  brandSub: string
  tabPlayground: string
  tabExercises: string
  queryLabel: string
  editorHintRuns: string
  runQuery: string
  resetDb: string
  placeholderResult: string
  rows: string
  columns: string
  execution: string
  writeOk: (n: number, ms: string) => string
  sqlError: string
  truncNote: (max: number, total: number) => string
  historyTitle: string
  sidebarNote: string
  rowsBadge: (n: number) => string
  exProgress: (solved: number, total: number) => string
  hint: string
  yourQuery: string
  run: string
  checkAnswer: string
  showSolution: string
  hideSolution: string
  nextExercise: string
  solved: string
  correct: string
  noRows: string
  refBroken: string
  resultDiffers: string
  columnCount: (expected: number, got: number) => string
  rowCount: (expected: number, got: number) => string
  rowOrder: (row: number) => string
  rowValues: string
  bootLoading: string
  bootFailed: string
  footer: string
  diffLabels: Record<1 | 2 | 3, string>
}

//a check message is rendered later, in whatever language is active then
export type Message = (t: UIStrings) => string

export const UI: Record<Lang, UIStrings> = {
  en: {
    brandSub: 'SQLite in your browser',
    tabPlayground: 'Playground',
    tabExercises: 'Exercises',
    queryLabel: 'Query',
    editorHintRuns: 'runs',
    runQuery: 'Run query',
    resetDb: 'Reset database',
    placeholderResult: 'Run a query to see results here.',
    rows: 'rows',
    columns: 'columns',
    execution: 'execution',
    writeOk: (n, ms) => `OK. ${n} row(s) modified in ${ms}.`,
    sqlError: 'SQL error',
    truncNote: (max, total) => `Showing the first ${max} of ${total} rows.`,
    historyTitle: 'Recent queries',
    sidebarNote: 'Click a row count to query that table. Data lives in memory and is reseeded on reload.',
    rowsBadge: n => `${n} rows`,
    exProgress: (solved, total) =>
      `${solved} of ${total} solved. Answers are checked against the real result set, so any correct query passes, not just the reference one.`,
    hint: 'Hint',
    yourQuery: 'Your query',
    run: 'Run',
    checkAnswer: 'Check answer',
    showSolution: 'Show solution',
    hideSolution: 'Hide solution',
    nextExercise: 'Next exercise',
    solved: '✓ solved',
    correct: 'Correct. Your result matches the expected output.',
    noRows: 'Your query returned no rows. The task needs a SELECT.',
    refBroken: 'Internal error: the reference solution failed.',
    resultDiffers: 'The result differs from the expected output.',
    columnCount: (expected, got) => `Expected ${expected} column(s), got ${got}.`,
    rowCount: (expected, got) => `Expected ${expected} row(s), got ${got}.`,
    rowOrder: row => `Row ${row} differs from the expected result. Check your ORDER BY.`,
    rowValues: 'Row values differ from the expected result.',
    bootLoading: 'Loading SQLite (WebAssembly)...',
    bootFailed: 'The SQLite WASM module could not be loaded. Check your connection and reload the page.',
    footer:
      'Built by David Jelen. React, TypeScript, sql.js. The database runs entirely in your browser, nothing is sent to a server.',
    diffLabels: { 1: 'easy', 2: 'medium', 3: 'hard' },
  },
  de: {
    brandSub: 'SQLite in deinem Browser',
    tabPlayground: 'Playground',
    tabExercises: 'Übungen',
    queryLabel: 'Abfrage',
    editorHintRuns: 'führt aus',
    runQuery: 'Abfrage ausführen',
    resetDb: 'Datenbank zurücksetzen',
    placeholderResult: 'Führe eine Abfrage aus, um hier Ergebnisse zu sehen.',
    rows: 'Zeilen',
    columns: 'Spalten',
    execution: 'Laufzeit',
    writeOk: (n, ms) => `OK. ${n} Zeile(n) geändert in ${ms}.`,
    sqlError: 'SQL-Fehler',
    truncNote: (max, total) => `Zeige die ersten ${max} von ${total} Zeilen.`,
    historyTitle: 'Letzte Abfragen',
    sidebarNote:
      'Klick auf eine Zeilenzahl, um die Tabelle abzufragen. Die Daten leben im Speicher und werden beim Neuladen neu aufgebaut.',
    rowsBadge: n => `${n} Zeilen`,
    exProgress: (solved, total) =>
      `${solved} von ${total} gelöst. Antworten werden gegen die echte Ergebnismenge geprüft, jede korrekte Abfrage zählt, nicht nur die Musterlösung.`,
    hint: 'Hinweis',
    yourQuery: 'Deine Abfrage',
    run: 'Ausführen',
    checkAnswer: 'Antwort prüfen',
    showSolution: 'Lösung zeigen',
    hideSolution: 'Lösung verbergen',
    nextExercise: 'Nächste Übung',
    solved: '✓ gelöst',
    correct: 'Richtig. Dein Ergebnis entspricht der erwarteten Ausgabe.',
    noRows: 'Deine Abfrage hat keine Zeilen geliefert. Die Aufgabe braucht ein SELECT.',
    refBroken: 'Interner Fehler: die Musterlösung ist fehlgeschlagen.',
    resultDiffers: 'Das Ergebnis weicht von der erwarteten Ausgabe ab.',
    columnCount: (expected, got) => `Erwartet ${expected} Spalte(n), erhalten ${got}.`,
    rowCount: (expected, got) => `Erwartet ${expected} Zeile(n), erhalten ${got}.`,
    rowOrder: row => `Zeile ${row} weicht vom erwarteten Ergebnis ab. Prüfe dein ORDER BY.`,
    rowValues: 'Die Zeilenwerte weichen vom erwarteten Ergebnis ab.',
    bootLoading: 'SQLite (WebAssembly) wird geladen...',
    bootFailed:
      'Das SQLite-WASM-Modul konnte nicht geladen werden. Prüfe deine Verbindung und lade die Seite neu.',
    footer:
      'Gebaut von David Jelen. React, TypeScript, sql.js. Die Datenbank läuft komplett in deinem Browser, nichts wird an einen Server geschickt.',
    diffLabels: { 1: 'leicht', 2: 'mittel', 3: 'schwer' },
  },
  sl: {
    brandSub: 'SQLite v vašem brskalniku',
    tabPlayground: 'Peskovnik',
    tabExercises: 'Vaje',
    queryLabel: 'Poizvedba',
    editorHintRuns: 'zažene',
    runQuery: 'Zaženi poizvedbo',
    resetDb: 'Ponastavi bazo',
    placeholderResult: 'Zaženite poizvedbo za prikaz rezultatov.',
    rows: 'vrstic',
    columns: 'stolpcev',
    execution: 'izvajanje',
    writeOk: (n, ms) => `V redu. Spremenjenih vrstic: ${n} (${ms}).`,
    sqlError: 'Napaka SQL',
    truncNote: (max, total) => `Prikazanih prvih ${max} od ${total} vrstic.`,
    historyTitle: 'Nedavne poizvedbe',
    sidebarNote:
      'Kliknite število vrstic za poizvedbo po tabeli. Podatki so v pomnilniku in se ob ponovnem nalaganju znova ustvarijo.',
    rowsBadge: n => `${n} vrstic`,
    exProgress: (solved, total) =>
      `Rešenih ${solved} od ${total}. Odgovori se preverjajo glede na dejansko množico rezultatov, zato velja vsaka pravilna poizvedba, ne le vzorčna.`,
    hint: 'Namig',
    yourQuery: 'Vaša poizvedba',
    run: 'Zaženi',
    checkAnswer: 'Preveri odgovor',
    showSolution: 'Pokaži rešitev',
    hideSolution: 'Skrij rešitev',
    nextExercise: 'Naslednja vaja',
    solved: '✓ rešeno',
    correct: 'Pravilno. Vaš rezultat se ujema s pričakovanim.',
    noRows: 'Vaša poizvedba ni vrnila nobene vrstice. Naloga zahteva SELECT.',
    refBroken: 'Notranja napaka: vzorčna rešitev ni uspela.',
    resultDiffers: 'Rezultat se razlikuje od pričakovanega.',
    columnCount: (expected, got) => `Pričakovanih stolpcev: ${expected}, dobljenih: ${got}.`,
    rowCount: (expected, got) => `Pričakovanih vrstic: ${expected}, dobljenih: ${got}.`,
    rowOrder: row => `Vrstica ${row} se razlikuje od pričakovanega rezultata. Preverite ORDER BY.`,
    rowValues: 'Vrednosti vrstic se razlikujejo od pričakovanega rezultata.',
    bootLoading: 'Nalaganje SQLite (WebAssembly)...',
    bootFailed:
      'Modula SQLite WASM ni bilo mogoče naložiti. Preverite povezavo in znova naložite stran.',
    footer:
      'Zgradil David Jelen. React, TypeScript, sql.js. Baza teče v celoti v vašem brskalniku, nič se ne pošlje na strežnik.',
    diffLabels: { 1: 'lahko', 2: 'srednje', 3: 'težko' },
  },
}

export function loadStoredLang(key: string): Lang {
  try {
    const v = window.localStorage.getItem(key)
    if (v === 'de' || v === 'sl') return v
    return 'en'
  } catch {
    return 'en'
  }
}

export function storeLang(key: string, lang: Lang): void {
  try {
    window.localStorage.setItem(key, lang)
  } catch {
    // storage unavailable
  }
}
