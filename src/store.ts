import { loadJSON, saveJSON } from './storage'

export type Theme = 'light' | 'dark'
export type Filter = 'all' | 'dev' | 'design'

const THEME_KEY = 'portfolio:theme:v1'
const FILTER_KEY = 'portfolio:filter:v1'

export function loadTheme(): Theme {
  const t = loadJSON<unknown>(THEME_KEY, null)
  if (t === 'light' || t === 'dark') return t
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}
export const storeTheme = (t: Theme) => saveJSON(THEME_KEY, t)

export function loadFilter(): Filter {
  const f = loadJSON<unknown>(FILTER_KEY, 'all')
  return f === 'dev' || f === 'design' ? f : 'all'
}
export const storeFilter = (f: Filter) => saveJSON(FILTER_KEY, f)
