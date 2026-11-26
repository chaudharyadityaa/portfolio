import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MathUtils } from 'three'
import type { Group, Mesh } from 'three'
import { heroScroll } from '../lib/scrollState.ts'

const VOLT = '#c8ff3d'
const AQUA = '#3ee6d0'
const IRIS = '#8c7dff'

interface AnimateProps {
  animate: boolean
}

// Small seeded random generator so the star field looks the same on every load.
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface SatelliteProps extends AnimateProps {
  radius: number
  speed: number
  size: number
  color: string
  offset: number
}

function Satellite({ radius, speed, size, color, offset, animate }: SatelliteProps) {
  const ref = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    const mesh = ref.current
    if (!mesh) return
    const t = animate ? clock.elapsedTime * speed + offset : offset
    mesh.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 0.8) * radius * 0.35,
      Math.sin(t) * radius,
    )
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} />
    </mesh>
  )
}

function Stars({ count }: { count: number }) {
  const positions = useMemo(() => {
    const rand = mulberry32(7)
    const data = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const radius = 3 + rand() * 3
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)
      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      data[i * 3 + 1] = radius * Math.cos(phi)
      data[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    return data
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#b4bbd0" size={0.03} sizeAttenuation transparent opacity={0.7} />
    </points>
  )
}

function Scene({ animate }: AnimateProps) {
  const pivot = useRef<Group>(null)
  const core = useRef<Group>(null)

  useFrame((state, delta) => {
    if (!animate) return
    const progress = heroScroll.progress

    const group = pivot.current
    if (group) {
      // Keep the mouse influence within a sensible range, even far outside the canvas.
      const px = MathUtils.clamp(state.pointer.x, -1, 1)
      const py = MathUtils.clamp(state.pointer.y, -1, 1)

      group.rotation.y = MathUtils.damp(group.rotation.y, px * 0.45 + progress * 1.2, 3, delta)
      group.rotation.x = MathUtils.damp(group.rotation.x, -py * 0.3, 3, delta)

      // Scrolling zooms the scene a little and drifts it down inside the canvas.
      group.scale.setScalar(MathUtils.damp(group.scale.x, 1 + progress * 0.3, 4, delta))
      group.position.y = MathUtils.damp(group.position.y, -progress * 0.9, 4, delta)
    }

    if (core.current) {
      core.current.rotation.y += delta * (0.25 + progress * 0.6)
      core.current.rotation.x += delta * 0.08
    }
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={40} color={AQUA} />
      <pointLight position={[-4, -2, 3]} intensity={25} color={IRIS} />

      <group ref={pivot}>
        <Float speed={animate ? 1.4 : 0} rotationIntensity={0.3} floatIntensity={0.6}>
          <group ref={core}>
            <mesh>
              <icosahedronGeometry args={[1.45, 1]} />
              <meshStandardMaterial
                color={VOLT}
                emissive={VOLT}
                emissiveIntensity={0.6}
                wireframe
              />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[0.95, 2]} />
              <meshStandardMaterial
                color="#12151f"
                emissive={IRIS}
                emissiveIntensity={0.35}
                roughness={0.35}
                metalness={0.6}
              />
            </mesh>
          </group>
        </Float>

        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.2, 0.012, 16, 160]} />
          <meshBasicMaterial color={AQUA} transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.6, 0]}>
          <torusGeometry args={[2.7, 0.01, 16, 160]} />
          <meshBasicMaterial color={IRIS} transparent opacity={0.45} />
        </mesh>

        <Satellite radius={2.2} speed={0.7} size={0.09} color={VOLT} offset={0} animate={animate} />
        <Satellite radius={2.7} speed={0.5} size={0.07} color={AQUA} offset={2} animate={animate} />
        <Satellite radius={1.9} speed={0.9} size={0.06} color={IRIS} offset={4} animate={animate} />
      </group>

      <Stars count={140} />
    </>
  )
}

export default function HeroScene({ animate }: AnimateProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      frameloop={animate ? 'always' : 'demand'}
      eventSource={document.body}
      eventPrefix="client"
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
    >
      <Scene animate={animate} />
    </Canvas>
  )
}