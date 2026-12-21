/**
 * Global defaults of every MagmaActivity that does not pass its own props. Single source of truth: the gallery
 * card and the detail page both read from here. Numbers and copy are the reference's, untouched.
 */
export type MagmaActivityVariant = 'swarm' | 'hollow' | 'core'
export type MagmaActivityAppearance = 'monochrome' | 'volcanic'

export const ACTIVITY_VARIANTS: MagmaActivityVariant[] = ['swarm', 'hollow', 'core']
export const ACTIVITY_APPEARANCES: MagmaActivityAppearance[] = ['monochrome', 'volcanic']

/** Label and description each formation ships with. */
export const ACTIVITY_COPY: Record<MagmaActivityVariant, { label: string; description: string }> = {
  swarm: { label: 'Analyzing project', description: 'Exploring the project structure and identifying relevant components.' },
  hollow: { label: 'Processing changes', description: 'Preparing updates and resolving component dependencies.' },
  core: { label: 'Applying changes', description: 'Updating components and applying the prepared changes across the project.' },
}

export const ACTIVITY_DEFAULTS = {
  variant: 'swarm' as MagmaActivityVariant,
  appearance: 'monochrome' as MagmaActivityAppearance,
  expanded: false,
  /** Speed of the particles' own motion. */
  speed: 1,
  /** Speed of the expand / collapse and of the change between formations. */
  transition: 1,
  disabled: false,
}

export const ACTIVITY_LIMITS = { speed: [0.25, 2], transition: [0.5, 2] } as const
