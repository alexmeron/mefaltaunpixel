import { useMemo } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { MagmaCommandPalette, scope } from '../ui'
import { commandPaletteText, paletteCommands, toggleSiteTheme } from '../command-palette/copy'

/** Gallery card 20: the palette open and working, with the Soft preset. Two columns by two rows. */
export function CommandPaletteDemo() {
  const { language } = useLanguage()
  const t = commandPaletteText(language)
  const commands = useMemo(() => paletteCommands(language), [language])
  return (
    <div className={scope.scope} style={{ width: '100%' }}>
      <MagmaCommandPalette compact commands={commands} labels={t.labels} onExecute={(c) => { if (c.icon === 'theme') toggleSiteTheme() }} />
    </div>
  )
}
