import type { LiquidPhysicsParams } from './liquidPhysics'

export type SwitchPresetId = 'silk' | 'magma' | 'mercury'

/** Liquid Physics 02 presets, from the reference. Order: the reference's own parameter order. */
export const SWITCH_PRESETS: Record<SwitchPresetId, LiquidPhysicsParams> = {
  silk: { amplitude: 18, viscosity: 0.23, stiffness: 240, damping: 23, mass: 0.9, velocityRef: 650, adhesion: 20, impact: 8, tension: 80, asymmetry: 40 },
  magma: { amplitude: 30, viscosity: 0.36, stiffness: 190, damping: 15, mass: 1, velocityRef: 420, adhesion: 35, impact: 15, tension: 65, asymmetry: 65 },
  mercury: { amplitude: 38, viscosity: 0.5, stiffness: 165, damping: 14, mass: 1.15, velocityRef: 350, adhesion: 55, impact: 24, tension: 52, asymmetry: 80 },
}

/** The motion shared by every Switch: the Magma preset. Also the initial values of any configurator. */
export const SWITCH_DEFAULTS = { ...SWITCH_PRESETS.magma, effect: 'liquid-surface-v2' } as const
