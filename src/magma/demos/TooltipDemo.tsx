import { useMemo } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { MagmaTooltip, TOOLTIP_TOOLS, scope } from '../ui'
import { tooltipText } from '../tooltip/copy'

/** Gallery card 08: the real Tooltip, with the global defaults (Liquid arrow, Soft, shared). */
export function TooltipDemo() {
  const t = tooltipText(useLanguage().language)
  const tools = useMemo(() => TOOLTIP_TOOLS.map((tool, i) => ({ ...tool, label: t.tools[i] })), [t])
  return (
    <div className={scope.scope} style={{ width: '100%' }}>
      <MagmaTooltip aria-label={t.toolbar} tools={tools} size="sm" />
    </div>
  )
}
