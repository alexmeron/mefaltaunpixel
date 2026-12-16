import type { ReactNode } from 'react'
import styles from './Detail.module.css'

const TOKEN = /(\/\/.*$)|("[^"\n]*"|'[^'\n]*')|(\b(?:import|from|export|const|true|false)\b)|(<\/?[A-Z][A-Za-z]*|\/>|>)|(\b[a-zA-Z]+(?==))|(-?\b\d+(?:\.\d+)?\b)/gm
const CLASSES = [styles.tComment, styles.tString, styles.tKeyword, styles.tTag, styles.tProp, styles.tNumber]

/** A small JSX highlighter: enough for generated snippets, no dependency. */
export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    const at = m.index ?? 0
    if (at > last) out.push(code.slice(last, at))
    const kind = m.slice(1).findIndex((g) => g !== undefined)
    out.push(<span key={at} className={CLASSES[kind]}>{m[0]}</span>)
    last = at + m[0].length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}
