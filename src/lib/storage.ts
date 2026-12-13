import type { Lang } from '../i18n'

const LANG_KEY = 'sqlpg:lang'

//localStorage can throw (private mode, full quota, disabled), so every read/write is wrapped
//and the app just keeps working without saving

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveJSON(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    //nothing to do, it just won't be remembered
  }
}

export function loadLang(): Lang {
  try {
    if (window.localStorage.getItem(LANG_KEY) === 'de') return 'de'
    return 'en'
  } catch {
    return 'en'
  }
}

export function saveLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang) //just 'en' or 'de', no need for JSON
  } catch {
    //same as saveJSON
  }
}
