import type { ReactNode } from 'react'
import { MotionContext, type MotionMode } from './motionMode'

/** Sets the motion mode of every Magma component below it. */
export function MotionProvider({ mode, children }: { mode: MotionMode; children: ReactNode }) {
  return <MotionContext.Provider value={mode}>{children}</MotionContext.Provider>
}
