import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode } from 'react'
import type { MagmaToastVariant } from './Toast.defaults'

export interface MagmaToastProviderProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  children?: ReactNode
  /** Background tinted with the semantic colour. */
  tinted?: boolean
  /** Whether new toasts get an Undo action. */
  undo?: boolean
  /** Circular timer around the Close button. */
  loader?: boolean
  /** Default lifetime in ms. */
  duration?: number
  undoLabel?: string
  closeLabel?: string
  viewportLabel?: string
  /** Shown by the toast that follows an Undo. */
  undoneTitle?: string
  undoneDescription?: string
}

export interface MagmaToastOptions {
  variant?: MagmaToastVariant
  title: string
  description?: string
  /** Overrides the provider's `undo`. */
  undo?: boolean
  /** Called when Undo is pressed. The "undone" confirmation toast follows regardless. */
  onUndo?: () => void
  /** ms. Overrides the provider's `duration`. */
  duration?: number
}

export type { ReactNode }
