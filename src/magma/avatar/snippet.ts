import { AVATAR_DEFAULTS, type MotionMode, type MagmaAvatarContent, type MagmaAvatarSize, type MagmaAvatarStatus } from '../ui'

/** Everything the playground changes about the component. */
export interface PlaygroundProps {
  content: MagmaAvatarContent
  size: MagmaAvatarSize
  status: MagmaAvatarStatus
  motion: MotionMode
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { content: AVATAR_DEFAULTS.content, size: AVATAR_DEFAULTS.size, status: AVATAR_DEFAULTS.status, motion: 'magma' }

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps) {
  const d = PLAYGROUND_DEFAULTS
  return [
    `import { MagmaAvatar, MagmaAvatarGroup, AVATAR_PEOPLE } from './components/MagmaAvatar'`,
    ``,
    `<MagmaAvatar`,
    `  person={AVATAR_PEOPLE[0]}`,
    ...(p.size !== d.size ? [`  size="${p.size}"`] : []),
    ...(p.motion !== d.motion ? [`  motion="${p.motion}"`] : []),
    `  status="${p.status}"`,
    ...(p.content === 'initials' ? [`  initials`] : []),
    `/>`,
    ``,
    `<MagmaAvatarGroup`,
    `  people={AVATAR_PEOPLE}`,
    ...(p.content !== d.content ? [`  content="${p.content}"`] : []),
    ...(p.motion !== d.motion ? [`  motion="${p.motion}"`] : []),
    `  onSelect={(index) => setPerson(index)}`,
    `/>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(p, null, 2)
