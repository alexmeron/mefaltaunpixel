import { Color, type Group, type MeshPhysicalMaterial } from 'three'
import type { MutableRefObject } from 'react'
import type { GummyLive } from './GummyScene'

export type GummyMaterialId = 'gelatin' | 'sugar' | 'caramel' | 'chocolate'
export type GummyAccessory = 'glasses' | 'cap' | 'bow'

/** What the Gummy Friends selects drive. The Bear reads it every frame. */
export interface GummyExtra {
  material: GummyMaterialId
  /** Tint, HSL. The original bear is h 15, s 1, l .57. */
  tint: { h: number; s: number; l: number }
  accessories: GummyAccessory[]
  /** Set to 1 on every change: a short elastic pulse of the whole bear. */
  kick: number
}

/** Surface of each material. Gelatin leaves transmission and roughness to the original sliders. */
const MATERIALS: Record<GummyMaterialId, { transmission?: number; roughness?: number; clearcoat: number; clearcoatRoughness: number; thickness: number; emissive: number; sheen: number; shade: [number, number] }> = {
  gelatin: { clearcoat: 0.3, clearcoatRoughness: 0.25, thickness: 1.3, emissive: 0.2, sheen: 0, shade: [1, 1] },
  sugar: { transmission: 0.2, roughness: 0.88, clearcoat: 0, clearcoatRoughness: 0.6, thickness: 0.6, emissive: 0.14, sheen: 1, shade: [0.75, 1.12] },
  caramel: { transmission: 0.95, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.04, thickness: 1.9, emissive: 0.16, sheen: 0, shade: [1, 0.96] },
  chocolate: { transmission: 0, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3, thickness: 0.2, emissive: 0.05, sheen: 0, shade: [0.5, 0.4] },
}

/** Eased numbers that chase their targets: subtle elastic transition between materials and colours. */
export interface GummyExtraState {
  n: Record<string, number>
  color: Color
  wobble: number
  wobbleV: number
}

const RATE = 11 // 1/s: the material settles in about a third of a second
const tmp = new Color()

/** Applies material, tint and the change pulse. Returns nothing; asks for another frame while it still moves. */
export function applyExtra(
  extra: GummyExtra, state: MutableRefObject<GummyExtraState | null>, m: MeshPhysicalMaterial, g: Group,
  live: GummyLive, delta: number, baseLightness: number, invalidate: () => void,
) {
  const spec = MATERIALS[extra.material]
  const [satK, lightK] = spec.shade
  const target = {
    transmission: spec.transmission ?? live.transparency / 100,
    roughness: spec.roughness ?? live.roughness / 100,
    clearcoat: spec.clearcoat, clearcoatRoughness: spec.clearcoatRoughness, thickness: spec.thickness,
    emissive: spec.emissive, sheen: spec.sheen,
  }
  tmp.setHSL(extra.tint.h / 360, Math.min(1, extra.tint.s * satK), Math.min(0.95, extra.tint.l * lightK))
  const first = !state.current
  const s = (state.current ??= { n: { ...target }, color: tmp.clone(), wobble: 0, wobbleV: 0 })
  const dt = Math.min(delta, 1 / 30)
  const k = first ? 1 : 1 - Math.exp(-RATE * dt)
  let moving = false
  for (const key of Object.keys(target) as (keyof typeof target)[]) {
    s.n[key] += (target[key] - s.n[key]) * k
    if (Math.abs(target[key] - s.n[key]) > 0.002) moving = true
  }
  s.color.lerp(tmp, k)
  if (Math.abs(s.color.r - tmp.r) + Math.abs(s.color.g - tmp.g) + Math.abs(s.color.b - tmp.b) > 0.004) moving = true

  m.color.copy(s.color)
  m.attenuationColor.copy(s.color)
  m.emissive.copy(s.color)
  m.emissiveIntensity = s.n.emissive
  m.transmission = s.n.transmission
  m.roughness = s.n.roughness
  m.clearcoat = s.n.clearcoat
  m.clearcoatRoughness = s.n.clearcoatRoughness
  m.thickness = s.n.thickness
  m.sheen = s.n.sheen
  m.sheenColor.set('#ffffff')

  // A change gives the bear a small push: an underdamped spring on its overall scale.
  if (extra.kick > 0) { s.wobbleV += extra.kick * 2.2; extra.kick = 0 }
  if (Math.abs(s.wobble) > 0.0005 || Math.abs(s.wobbleV) > 0.005) {
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)))
    for (let i = 0; i < steps; i++) {
      const h = dt / steps
      s.wobbleV += (-180 * s.wobble - 9 * s.wobbleV) * h
      s.wobble += s.wobbleV * h
    }
    const w = 1 + s.wobble * 0.045
    g.scale.set(g.scale.x * w, g.scale.y * w, g.scale.z * w)
    moving = true
  }
  void baseLightness
  if (moving) invalidate()
}

