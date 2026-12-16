import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { useEffect, useLayoutEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { Color, NeutralToneMapping, type Group, type MeshPhysicalMaterial } from 'three'
import { Accessories } from './gummyExtras'
import { applyExtra, type GummyExtra, type GummyExtraState } from './gummyExtraState'
import { buildBearGeometry } from './gummyGeometry'

export interface GummyLive {
  scale: number // %
  rotation: number // deg
  squish: number // -100..100, may be fractional while the spring runs
  transparency: number // %
  roughness: number // %
  hue: number // deg
}

interface SceneProps {
  live: MutableRefObject<GummyLive>
  invalidateRef: MutableRefObject<(() => void) | null>
  background: string
  /** Optional customisation (material, colour, accessories). Without it the bear is exactly the original. */
  extra?: MutableRefObject<GummyExtra>
}

const BASE_LIGHTNESS = 0.57 // hue 15deg at this lightness is #FF5C24

function Bear({ live, invalidateRef, extra }: Pick<SceneProps, 'live' | 'invalidateRef' | 'extra'>) {
  const group = useRef<Group>(null)
  const material = useRef<MeshPhysicalMaterial>(null)
  const geometry = useMemo(() => buildBearGeometry(), [])
  const state = useRef<GummyExtraState | null>(null)
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => () => geometry.dispose(), [geometry])
  useEffect(() => {
    invalidateRef.current = invalidate
    return () => { invalidateRef.current = null }
  }, [invalidate, invalidateRef])

  // Applies the live values to the model. Runs only when something asks for a frame.
  useFrame((_, delta) => {
    const v = live.current
    const g = group.current
    const m = material.current
    if (!g || !m) return
    // Squish: y stretches or flattens, x and z compensate so the volume stays about the same.
    const s = Math.max(-1, Math.min(1, v.squish / 100))
    const sy = Math.exp(s * 0.42)
    const sxz = 1 / Math.sqrt(sy)
    const k = v.scale / 100
    g.scale.set(sxz * k, sy * k, sxz * k) // feet stay on y = 0: the origin sits at the soles
    g.rotation.y = (v.rotation * Math.PI) / 180
    if (extra) {
      applyExtra(extra.current, state, m, g, v, delta, BASE_LIGHTNESS, invalidate)
      return
    }
    m.color.setHSL(v.hue / 360, 1, BASE_LIGHTNESS)
    m.attenuationColor.copy(m.color)
    m.emissive.copy(m.color)
    m.transmission = v.transparency / 100
    m.roughness = v.roughness / 100
  })

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          ref={material}
          vertexColors
          color="#FF5C24"
          metalness={0}
          roughness={0.22}
          transmission={0.65}
          ior={1.45}
          thickness={1.3}
          attenuationDistance={0.8}
          attenuationColor={new Color('#FF5C24')}
          clearcoat={0.3}
          clearcoatRoughness={0.25}
          specularIntensity={0.8}
          envMapIntensity={0.55}
          emissive="#FF5C24"
          emissiveIntensity={0.2}
        />
      </mesh>
      {extra && <Accessories extra={extra} invalidate={invalidate} />}
    </group>
  )
}

/** Soft studio: a few emissive panels reflected by the material. Procedural, so nothing is downloaded. */
function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={['#101012']} />
      <Lightformer form="rect" intensity={1.6} position={[-3, 4, 3]} scale={[5, 3, 1]} target={[0, 1, 0]} />
      <Lightformer form="rect" intensity={1.2} position={[4, 1.5, 2]} scale={[2, 4, 1]} target={[0, 1, 0]} />
      <Lightformer form="rect" intensity={4} position={[0, 2.5, -4]} scale={[6, 4, 1]} target={[0, 1, 0]} />
      <Lightformer form="ring" intensity={1.5} position={[0, 5, 0]} scale={4} rotation={[Math.PI / 2, 0, 0]} />
    </Environment>
  )
}

export default function GummyScene({ live, invalidateRef, background, extra }: SceneProps) {
  useLayoutEffect(() => { invalidateRef.current?.() }, [background, invalidateRef])
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ fov: 28, position: [0, 1.45, 8], near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: NeutralToneMapping }}
      onCreated={({ camera }) => camera.lookAt(0, 1.2, 0)}
      style={{ touchAction: 'pan-y' }}
    >
      <color attach="background" args={[background]} />
      <Studio />
      <directionalLight position={[-3, 5, 3.5]} intensity={2.6} />
      <directionalLight position={[3.5, 1.5, 2]} intensity={0.6} />
      <directionalLight position={[0, 3, -4]} intensity={3.4} color="#ffb48a" />
      <Bear live={live} invalidateRef={invalidateRef} extra={extra} />
      <ContactShadows position={[0, 0.001, 0]} opacity={0.45} scale={6} blur={2.8} far={2.2} resolution={256} color="#2a0f05" />
    </Canvas>
  )
}
