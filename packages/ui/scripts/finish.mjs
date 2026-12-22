// Copies the generated tokens next to the bundle so consumers import `@magmaui/ui/tokens.css`.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
copyFileSync(resolve(here, '../../../tokens/tokens.css'), resolve(here, '../dist/tokens.css'))
// `scope` is a CSS-module class map; the declaration output still points at the source file name.
writeFileSync(resolve(here, '../dist/scope.module.css.d.ts'), 'declare const classes: Record<string, string>\nexport default classes\n')
for (const f of ['index.js', 'index.d.ts', 'styles.css', 'tokens.css']) {
  if (!existsSync(resolve(here, '../dist', f))) throw new Error(`dist/${f} is missing`)
}
console.log('dist ready')
