import photos from './avatars.jpg'

/**
 * Global defaults of every MagmaAvatar and MagmaAvatarGroup that does not pass its own props. Single source of
 * truth: the gallery card and the detail page both read from here. Numbers are the reference's, untouched.
 */
export type MagmaAvatarSize = 'sm' | 'md' | 'lg' | 'xl'
export type MagmaAvatarStatus = 'online' | 'away' | 'busy' | 'offline'
export type MagmaAvatarContent = 'mixed' | 'photo' | 'initials'

/** Diameter of the single avatar, in px. */
export const AVATAR_SIZES: Record<MagmaAvatarSize, number> = { sm: 40, md: 60, lg: 84, xl: 108 }

export const AVATAR_STATUSES: MagmaAvatarStatus[] = ['online', 'away', 'busy', 'offline']
export const AVATAR_STATUS_COLORS: Record<MagmaAvatarStatus, string> = { online: '#35c886', away: '#f6ac39', busy: '#fc5a60', offline: '#98989e' }
export const AVATAR_STATUS_LABELS: Record<MagmaAvatarStatus, string> = { online: 'Online', away: 'Away', busy: 'Busy', offline: 'Offline' }

/** A face of the shared photo sheet: three columns by two rows. */
export interface MagmaAvatarPerson {
  name: string
  /** Background of the initials, and behind the photo. */
  tint: string
  /** Photo URL. With `cell`, the URL is a sheet and `cell` picks the portrait. */
  src?: string
  cell?: [column: number, row: number]
}

export const AVATAR_PEOPLE: MagmaAvatarPerson[] = [
  { name: 'Alma Ríos', tint: '#ffc5a4', src: photos, cell: [0, 0] },
  { name: 'Noah Ellis', tint: '#a5d5fc', src: photos, cell: [1, 0] },
  { name: 'Mika Ito', tint: '#bde3ce', src: photos, cell: [2, 0] },
  { name: 'Leo Costa', tint: '#e2d0bd', src: photos, cell: [0, 1] },
  { name: 'Zoe James', tint: '#d0bff8', src: photos, cell: [1, 1] },
  { name: 'Finn Bell', tint: '#ffdc89', src: photos, cell: [2, 1] },
]
/** The initial status of each of them. */
export const AVATAR_PEOPLE_STATUS: MagmaAvatarStatus[] = ['online', 'away', 'busy', 'online', 'offline', 'away']

export const AVATAR_DEFAULTS = {
  content: 'mixed' as MagmaAvatarContent,
  size: 'lg' as MagmaAvatarSize,
  status: 'online' as MagmaAvatarStatus,
  /** Avatars shown before the group is expanded. */
  visible: 4,
}

/** The motion of the group: a critically damped response per avatar that keeps its velocity when the pointer turns. */
export const AVATAR_MOTION = {
  /** px an avatar rises. */
  lift: 0,
  /** Extra scale of the avatar under the pointer (1.08). */
  zoom: 0.08,
  /** px each neighbour moves away. */
  push: 9,
  enter: 9.5,
  leave: 8.6,
}

/** Whether person `i` shows initials with the given content. Mixed alternates photos and initials, as in the reference. */
export const showsInitials = (content: MagmaAvatarContent, i: number) => content === 'initials' || (content === 'mixed' && i % 2 === 1)

export const AVATAR_INITIALS = (name: string) => name.split(' ').map((s) => s[0]).join('')
