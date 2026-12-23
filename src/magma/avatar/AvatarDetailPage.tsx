import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { SegmentedControl } from '../inspector'
import {
  AVATAR_PEOPLE_STATUS, AVATAR_SIZES, AVATAR_STATUSES, MagmaAvatar, MagmaAvatarGroup, TooltipGroup, scope, showsInitials,
} from '../ui'
import type { MagmaAvatarContent, MagmaAvatarSize, MagmaAvatarStatus, MotionMode } from '../ui'
import { IconTip } from '../slider/IconTip'
import { avatarText } from './copy'
import { DEMO_AVATAR_PEOPLE } from './people'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './AvatarDetail.module.css'

const CONTENT: MagmaAvatarContent[] = ['mixed', 'photo', 'initials']
const SIZES = Object.keys(AVATAR_SIZES) as MagmaAvatarSize[]
const SIZE_LABEL: Record<MagmaAvatarSize, string> = { sm: 'S', md: 'M', lg: 'L', xl: 'XL' }

function AvatarDetail() {
  const { language } = useLanguage()
  const t = avatarText(language)
  const [content, setContent] = useState<MagmaAvatarContent>(PLAYGROUND_DEFAULTS.content)
  const [size, setSize] = useState<MagmaAvatarSize>(PLAYGROUND_DEFAULTS.size)
  const [motion, setMotion] = useState<MotionMode>(PLAYGROUND_DEFAULTS.motion)
  const [current, setCurrent] = useState(0)
  // Each person keeps their own status.
  const [states, setStates] = useState<MagmaAvatarStatus[]>(AVATAR_PEOPLE_STATUS.map((s, i) => (i === 0 ? PLAYGROUND_DEFAULTS.status : s)))
  const [copied, setCopied] = useState(false)
  const tipGroup = useMemo(() => new TooltipGroup(), [])
  const status = states[current]
  const setStatus = (s: MagmaAvatarStatus) => setStates((all) => all.map((v, i) => (i === current ? s : v)))
  const cycle = () => setStatus(AVATAR_STATUSES[(AVATAR_STATUSES.indexOf(status) + 1) % AVATAR_STATUSES.length])
  const props: PlaygroundProps = { content, size, status, motion }
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const reset = () => { setContent(PLAYGROUND_DEFAULTS.content); setSize(PLAYGROUND_DEFAULTS.size); setMotion(PLAYGROUND_DEFAULTS.motion); setCurrent(0); setStates(AVATAR_PEOPLE_STATUS.map((s, i) => (i === 0 ? PLAYGROUND_DEFAULTS.status : s))) }
  const person = DEMO_AVATAR_PEOPLE[current]

  return (
    <ComponentDetailLayout
      id="avatar"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={reset}>
              <InspectorGroup title={t.sections.properties} defaultOpen>
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={motion} onChange={setMotion} />
                <SegmentedControl label={t.fields.content} options={CONTENT.map((c) => ({ value: c, label: t.contentNames[c] }))} value={content} onChange={setContent} />
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: SIZE_LABEL[s] }))} value={size} onChange={setSize} />
                <SegmentedControl label={t.fields.status} options={AVATAR_STATUSES.map((s) => ({ value: s, label: t.statusNames[s] }))} value={status} onChange={setStatus} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <MagmaAvatar person={person} size={size} motion={motion} status={status} initials={showsInitials(content, current)} onClick={cycle} aria-label={`${person.name}, ${t.statusNames[status]}`} />
            <div className={styles.who} aria-live="polite">
              <h2 className={styles.name}>{person.name}</h2>
              <span className={styles.state}>{t.statusNames[status]}</span>
            </div>
            <MagmaAvatarGroup
              className={styles.group} people={DEMO_AVATAR_PEOPLE} content={content} motion={motion} selected={current} onSelect={setCurrent} tooltipGroup={tipGroup}
              aria-label={t.group} labels={{ showAll: t.showAll, showFewer: t.showFewer }}
            />
            <p className={styles.hint}>{t.hint}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props)} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const AvatarDetailPage = () => <AvatarDetail key={useLanguage().language} />
