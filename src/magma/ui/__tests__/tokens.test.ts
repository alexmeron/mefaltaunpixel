// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(__dirname, '../../../..')
const tokensCss = readFileSync(join(root, 'tokens/tokens.css'), 'utf8')
const tokensJson = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'))
const uiDir = resolve(__dirname, '..')

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    if (n === '__tests__' || n === 'node_modules') return []
    return statSync(p).isDirectory() ? walk(p) : [p]
  })

describe('design tokens', () => {
  it('tokens.css is generated from tokens.json', () => {
    expect(() => execFileSync('node', [join(root, 'scripts/build-tokens.mjs'), '--check'], { stdio: 'pipe' })).not.toThrow()
  })

  it('stacks overlays drawer < dialog < dropdown < toast < tooltip', () => {
    const z = tokensJson.zIndex as Record<string, number>
    const order = ['z/base', 'z/raised', 'z/drawer', 'z/dialog', 'z/dropdown', 'z/toast', 'z/tooltip'].map((k) => z[k])
    expect(order.every((v) => typeof v === 'number')).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
    expect(new Set(order).size).toBe(order.length)
  })

  it('no component CSS hard-codes a global z-index', () => {
    const offenders = walk(uiDir).filter((f) => f.endsWith('.css')).flatMap((f) =>
      [...readFileSync(f, 'utf8').matchAll(/z-index:\s*(\d{3,})/g)].map((m) => `${f.replace(uiDir, '')}: ${m[1]}`),
    )
    expect(offenders).toEqual([])
  })

  it('spacing, radius and font size use tokens, not px literals', () => {
    // A hairline (under 2px) and the two radii larger than the biggest token (22px, 24px) are the only literals allowed.
    const SPACING = /^(?:(?:row-|column-)?gap|(?:padding|margin)(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?)$/
    const offenders: string[] = []
    for (const f of walk(uiDir).filter((p) => p.endsWith('.css'))) {
      for (const m of readFileSync(f, 'utf8').matchAll(/(?<![\w-])([a-z-]+):\s*([^;{}]*?)(?=;|\})/g)) {
        const [, prop, raw] = m
        const isRadius = prop === 'border-radius'
        if (!SPACING.test(prop) && !isRadius && prop !== 'font-size') continue
        // `calc(var(--token) - 2px)` is a value derived from a token, which is fine.
        const value = raw.replace(/calc\(var\([^)]*\)\s*[-+]\s*\d+px\)/g, '').replace(/var\([^)]*\)/g, '')
        for (const px of value.matchAll(/(?<![\w.-])(\d+)px\b/g)) {
          const n = Number(px[1])
          if (n < 2 || (isRadius && n >= 22)) continue
          offenders.push(`${f.replace(uiDir, '')}: ${prop}: ${raw.trim()}`)
        }
      }
    }
    expect(offenders).toEqual([])
  })

  it('every var(--token) used by the library is defined by the tokens or somewhere in the library', () => {
    const files = walk(uiDir).filter((p) => /\.(css|ts|tsx)$/.test(p))
    const defined = new Set([...tokensCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))
    // A component can declare a property in CSS or set it from code ('--n', setProperty('--u')).
    for (const f of files) {
      const src = readFileSync(f, 'utf8')
      for (const m of src.matchAll(/(--[\w-]+)\s*:/g)) defined.add(m[1])
      for (const m of src.matchAll(/['"`](--[\w-]+)['"`]/g)) defined.add(m[1])
    }
    const missing = new Set<string>()
    for (const f of files) {
      for (const m of readFileSync(f, 'utf8').matchAll(/var\((--[\w-]+)/g)) {
        if (!defined.has(m[1]) && !RUNTIME.has(m[1])) missing.add(`${f.replace(uiDir, '')}: ${m[1]}`)
      }
    }
    expect([...missing]).toEqual([])
  })
})

/** Custom properties that a component's engine or a parent sets inline, or Base UI provides, so no stylesheet declares them. */
const RUNTIME = new Set([
  '--anchor-width', '--available-height', '--transform-origin', // Base UI positioner
  '--avatar-surface', '--slider-on-fill', // optional overrides a consumer may set
])
