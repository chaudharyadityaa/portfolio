import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Color, MathUtils, Object3D } from 'three'
import type { Group, InstancedMesh, Points } from 'three'
import { useAccent } from '../lib/accent.ts'
import { mulberry32 } from '../lib/random.ts'

const AQUA = '#3ee6d0'
const IRIS = '#8c7dff'

const SECTION_IDS = ['home', 'about', 'experience', 'skills', 'projects', 'contact']

// One value per section: where the 3D rig sits sideways, and how far the camera is.
const RIG_X = [2.8, 2.8, -2.8, 2.8, -2.8, 0]
const CAMERA_Z = [6.5, 7, 6.2, 5.6, 6.6, 7]

function smoothstep(t: number) {
  const c = MathUtils.clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

// Smoothly blends between the per-section values for a fractional section position.
function sample(values: number[], position: number) {
  const last = values.length - 1
  const clamped = MathUtils.clamp(position, 0, last)
  const index = Math.min(Math.floor(clamped), last)
  const next = Math.min(index + 1, last)
  return MathUtils.lerp(values[index], values[next], smoothstep(clamped - index))
}

// 1 at the centre of a section's range, fading to 0 at its edges.
function weight(position: number, center: number, half: number) {
  return smoothstep(1 - Math.abs(position - center) / half)
}

// Where the viewport's midpoint is: 0 = top of hero, 1 = top of about, 2 = experience...
function sectionPosition(tops: number[], scrollY: number, viewport: number) {
  if (tops.length < 2) return 0
  const probe = scrollY + viewport * 0.5
  let index = 0
  for (let i = 0; i < tops.length; i++) {
    if (probe >= tops[i]) index = i
  }
  const next = tops[index + 1]
  if (next === undefined) return index
  const span = Math.max(1, next - tops[index])
  return index + MathUtils.clamp((probe - tops[index]) / span, 0, 1)
}

function useSectionTops() {
  const tops = useRef<number[]>([])

  useEffect(() => {
    const measure = () => {
      tops.current = SECTION_IDS.map((id) => {
        const element = document.getElementById(id)
        return element ? element.getBoundingClientRect().top + window.scrollY : 0
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('load', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('load', measure)
    }
  }, [])

  return tops
}

interface MorphProps {
  center: number
  half: number
  position: RefObject<number>
  children: ReactNode
}

// Grows a shape in and out of existence as its section comes and goes.
function Morph({ center, half, position, children }: MorphProps) {
  const ref = useRef<Group>(null)

  useFrame(() => {
    const group = ref.current
    if (!group) return
    const amount = weight(position.current, center, half)
    group.visible = amount > 0.01
    group.scale.setScalar(Math.max(amount, 0.0001))
  })

  return <group ref={ref}>{children}</group>
}

const HELIX_STEPS = 40
const HELIX_RADIUS = 1
const HELIX_HEIGHT = 4.8

function helixPoint(step: number, offset: number): [number, number, number] {
  const progress = step / (HELIX_STEPS - 1)
  const angle = progress * Math.PI * 4 + offset
  return [
    Math.cos(angle) * HELIX_RADIUS,
    (progress - 0.5) * HELIX_HEIGHT,
    Math.sin(angle) * HELIX_RADIUS,
  ]
}

// Two twisting strands of glowing beads joined by faint rungs.
function Helix() {
  const group = useRef<Group>(null)
  const beads = useRef<InstancedMesh>(null)

  const rungPositions = useMemo(() => {
    const data = new Float32Array(HELIX_STEPS * 6)
    for (let i = 0; i < HELIX_STEPS; i++) {
      data.set(helixPoint(i, 0), i * 6)
      data.set(helixPoint(i, Math.PI), i * 6 + 3)
    }
    return data
  }, [])

  useLayoutEffect(() => {
    const mesh = beads.current
    if (!mesh) return
    const dummy = new Object3D()
    const first = new Color(AQUA)
    const second = new Color(IRIS)

    for (let i = 0; i < HELIX_STEPS; i++) {
      const [ax, ay, az] = helixPoint(i, 0)
      dummy.position.set(ax, ay, az)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      mesh.setColorAt(i, first)

      const [bx, by, bz] = helixPoint(i, Math.PI)
      dummy.position.set(bx, by, bz)
      dummy.updateMatrix()
      mesh.setMatrixAt(HELIX_STEPS + i, dummy.matrix)
      mesh.setColorAt(HELIX_STEPS + i, second)
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [])

  useFrame((state, delta) => {
    const current = group.current
    if (!current) return
    current.rotation.y += delta * 0.35
    current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.12
  })

  return (
    <group ref={group} rotation={[0, 0, 0.35]}>
      <instancedMesh ref={beads} args={[undefined, undefined, HELIX_STEPS * 2]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[rungPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#b4bbd0" transparent opacity={0.3} />
      </lineSegments>
    </group>
  )
}

function Galaxy() {
  const ref = useRef<Points>(null)

  const { positions, colors } = useMemo(() => {
    const rand = mulberry32(21)
    const count = 1800
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const inner = new Color(AQUA)
    const outer = new Color(IRIS)
    const mix = new Color()

    for (let i = 0; i < count; i++) {
      const radius = Math.pow(rand(), 0.7) * 3
      const arm = (i % 3) * ((Math.PI * 2) / 3)
      const angle = radius * 1.6 + arm + (rand() - 0.5) * 0.5
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = (rand() - 0.5) * 0.35 * (1 - radius / 4)
      pos[i * 3 + 2] = Math.sin(angle) * radius
      mix.copy(inner).lerp(outer, radius / 3)
      col[i * 3] = mix.r
      col[i * 3 + 1] = mix.g
      col[i * 3 + 2] = mix.b
    }
    return { positions: pos, colors: col }
  }, [])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.12
  })

  return (
    <points ref={ref} rotation={[0.9, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} sizeAttenuation vertexColors transparent opacity={0.9} />
    </points>
  )
}

const LATTICE_CELLS: [number, number, number][] = []
for (let x = -1; x <= 1; x++) {
  for (let y = -1; y <= 1; y++) {
    for (let z = 0; z <= 1; z++) {
      LATTICE_CELLS.push([x * 1.1, y * 1.1, z * 1.1 - 0.55])
    }
  }
}

function Lattice() {
  const ref = useRef<Group>(null)
  const { color } = useAccent()

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.2
    ref.current.rotation.x += delta * 0.07
  })

  return (
    <group ref={ref}>
      {LATTICE_CELLS.map(([x, y, z]) => (
        <mesh key={`${x}-${y}-${z}`} position={[x, y, z]}>
          <boxGeometry args={[0.55, 0.55, 0.55]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} wireframe />
        </mesh>
      ))}
    </group>
  )
}

function Globe() {
  const ref = useRef<Group>(null)
  const { color } = useAccent()

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.25
  })

  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[1.3, 3]} />
        <meshStandardMaterial color={IRIS} emissive={IRIS} emissiveIntensity={0.5} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[1.9, 0.012, 16, 160]} />
        <meshBasicMaterial color={AQUA} transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.8, 0]}>
        <torusGeometry args={[2.3, 0.01, 16, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

interface SceneProps {
  fadeRef: RefObject<HTMLDivElement | null>
}

function Scene({ fadeRef }: SceneProps) {
  const rig = useRef<Group>(null)
  const position = useRef(0)
  const tops = useSectionTops()

  useFrame((state, delta) => {
    const target = sectionPosition(tops.current, window.scrollY, window.innerHeight)
    position.current = MathUtils.damp(position.current, target, 5, delta)
    const current = position.current

    // The whole world is invisible over the hero (which has its own 3D scene),
    // then fades in, staying dim enough to keep the text readable.
    const fade = fadeRef.current
    if (fade) {
      fade.style.opacity = String(MathUtils.clamp((current - 0.8) / 0.7, 0, 1) * 0.6)
    }

    state.camera.position.z = sample(CAMERA_Z, current)

    const group = rig.current
    if (group) {
      const px = MathUtils.clamp(state.pointer.x, -1, 1)
      const py = MathUtils.clamp(state.pointer.y, -1, 1)
      const side = state.size.width >= 1024 ? 1 : 0.4

      group.position.x = MathUtils.damp(group.position.x, sample(RIG_X, current) * side, 4, delta)
      group.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.15
      group.rotation.y = current * 0.9 + px * 0.3
      group.rotation.x = Math.sin(current) * 0.2 - py * 0.2
    }
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={40} color={AQUA} />
      <pointLight position={[-4, -2, 3]} intensity={25} color={IRIS} />

      <group ref={rig}>
        <Morph center={1.5} half={1.4} position={position}>
          <Helix />
        </Morph>
        <Morph center={3} half={1} position={position}>
          <Galaxy />
        </Morph>
        <Morph center={4} half={1} position={position}>
          <Lattice />
        </Morph>
        <Morph center={5} half={1.2} position={position}>
          <Globe />
        </Morph>
      </group>
    </>
  )
}

interface BackgroundSceneProps {
  fadeRef: RefObject<HTMLDivElement | null>
  paused: boolean
}

export default function BackgroundScene({ fadeRef, paused }: BackgroundSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      frameloop={paused ? 'never' : 'always'}
      eventSource={document.body}
      eventPrefix="client"
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
    >
      <Scene fadeRef={fadeRef} />
    </Canvas>
  )
}