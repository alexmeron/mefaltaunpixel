import { useFrame } from '@react-three/fiber'
import { useRef, type MutableRefObject } from 'react'
import type { Group } from 'three'
import type { GummyAccessory, GummyExtra } from './gummyExtraState'

const SPRING = { stiffness: 260, damping: 13 }

/** One accessory: scales in and out around its anchor with an underdamped spring, so it pops onto the bear. */
function Pop({ id, extra, anchor, invalidate, children }: { id: GummyAccessory; extra: MutableRefObject<GummyExtra>; anchor: [number, number, number]; invalidate: () => void; children: React.ReactNode }) {
  const group = useRef<Group>(null)
  const s = useRef({ x: 0, v: 0 })
  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    const target = extra.current.accessories.includes(id) ? 1 : 0
    const st = s.current
    const dt = Math.min(delta, 1 / 30)
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)))
    for (let i = 0; i < steps; i++) {
      const h = dt / steps
      st.v += (SPRING.stiffness * (target - st.x) - SPRING.damping * st.v) * h
      st.x += st.v * h
    }
    const settled = Math.abs(target - st.x) < 0.001 && Math.abs(st.v) < 0.01
    if (settled) { st.x = target; st.v = 0 }
    const sc = Math.max(0.0001, st.x)
    g.visible = st.x > 0.002 || target === 1
    g.scale.setScalar(sc)
    if (!settled) invalidate()
  })
  return <group ref={group} position={anchor} visible={false} scale={0.0001}>{children}</group>
}

const dark = '#16161a'

/** Glasses, cap and bow tie, in the bear's own coordinates, so they rotate and scale with it. */
export function Accessories({ extra, invalidate }: { extra: MutableRefObject<GummyExtra>; invalidate: () => void }) {
  return (
    <>
      <Pop id="glasses" extra={extra} anchor={[0, 2.14, 0.6]} invalidate={invalidate}>
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.26, 0, 0.02]}>
              <torusGeometry args={[0.17, 0.028, 16, 40]} />
              <meshStandardMaterial color={dark} roughness={0.35} metalness={0.2} />
            </mesh>
            <mesh position={[side * 0.26, 0, 0.01]}>
              <circleGeometry args={[0.16, 32]} />
              <meshPhysicalMaterial color="#aeb8c2" transparent opacity={0.22} roughness={0.05} />
            </mesh>
            <mesh position={[side * 0.46, 0, -0.17]} rotation={[0, side * 0.45, 0]}>
              <boxGeometry args={[0.03, 0.03, 0.44]} />
              <meshStandardMaterial color={dark} roughness={0.4} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.03, 0.02]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 0.2, 12]} />
          <meshStandardMaterial color={dark} roughness={0.4} />
        </mesh>
      </Pop>

      <Pop id="cap" extra={extra} anchor={[0, 2.3, 0.06]} invalidate={invalidate}>
        <mesh scale={[1, 0.78, 1]}>
          <sphereGeometry args={[0.64, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#2f4b9a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.0, 0.5]} rotation={[0.12, 0, 0]} scale={[1, 1, 1]}>
          <cylinderGeometry args={[0.46, 0.46, 0.04, 36, 1, false, -Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color="#243b7c" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.06, 16, 12]} />
          <meshStandardMaterial color="#e8e6e1" roughness={0.5} />
        </mesh>
      </Pop>

      <Pop id="bow" extra={extra} anchor={[0, 1.5, 0.52]} invalidate={invalidate}>
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.17, 0, 0]} rotation={[0, 0, side * (Math.PI / 2)]} scale={[1, 1, 0.55]}>
            <coneGeometry args={[0.18, 0.3, 24]} />
            <meshStandardMaterial color="#e8e6e1" roughness={0.55} />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[0.075, 20, 16]} />
          <meshStandardMaterial color="#cfccc5" roughness={0.5} />
        </mesh>
      </Pop>
    </>
  )
}
