import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { Font, type FontData } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import typeface from './anybody-black.typeface.json'
import { reducedMotion } from '../lib/type'

/*
  The name as wood type: each letter is an extruded block with an inked face
  and bare wood sides, dropped onto the page one by one. The camera is
  orthographic at 1 unit = 1 CSS pixel, so the blocks sit on the HTML page
  and their shadows fall on the cream stock behind the canvas.
*/

const font = new Font(typeface as unknown as FontData)
const glyphs = typeface.glyphs as Record<string, { ha: number }>

const BASE = 100 // geometry is built once at this size and scaled per word
const TRACK = 0.95
const CAP = 0.945 // cap height as a share of font size
const TILT = -0.5 // the page leans away from the reader
const FALL = 0.36

type Letter = { geo: THREE.BufferGeometry; x: number; y: number; word: number; spin: number }

const unitWidth = (word: string) =>
  ([...word].reduce((w, ch) => w + (glyphs[ch]?.ha ?? 1000), 0) * TRACK) / 1000

function buildLetters(words: string[]): Letter[] {
  const out: Letter[] = []
  const bevel = BASE * 0.012
  words.forEach((word, wi) => {
    let cursor = 0
    ;[...word].forEach((ch, ci) => {
      const geo = new TextGeometry(ch, {
        font,
        size: BASE,
        depth: BASE * 0.2,
        curveSegments: 8,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: BASE * 0.007,
        bevelSegments: 2,
      })
      geo.computeBoundingBox()
      const bb = geo.boundingBox!
      const gx = (bb.min.x + bb.max.x) / 2
      const gy = (bb.min.y + bb.max.y) / 2
      geo.translate(-gx, -gy, bevel)
      out.push({ geo, x: cursor + gx, y: gy, word: wi, spin: ((ci * 7 + wi * 3) % 5) * 0.11 - 0.22 })
      cursor += ((glyphs[ch]?.ha ?? 1000) / 1000) * BASE * TRACK
    })
  })
  return out
}

/** Sizes both words to one shared line width and fits the tilted block in the viewport. */
function computeLayout(words: string[], w: number, h: number) {
  const narrow = w < 720
  const angle = THREE.MathUtils.degToRad(narrow ? 46 : 12)
  const u = words.map(unitWidth)
  const gapRatio = 0.14
  // block height per unit of block width
  const k = (CAP + gapRatio) / u[0] + CAP / u[1]
  const availW = w * (narrow ? 0.9 : 0.78)
  const availH = h * (narrow ? 0.54 : 0.5)
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const flat = Math.cos(TILT)
  const block = Math.min(availW / (cos + k * sin), availH / ((sin + k * cos) * flat))
  const size = u.map((x) => block / x)
  const gap = size[0] * gapRatio
  const total = CAP * size[0] + gap + CAP * size[1]
  const baseline = [total / 2 - CAP * size[0], -total / 2]
  return {
    angle,
    block,
    scale: size.map((s) => s / BASE),
    x0: -block / 2,
    baseline,
    cx: narrow ? 0 : -w * 0.035,
    cy: narrow ? h * 0.12 : h * 0.105,
  }
}

type SceneProps = { words: string[]; progress: RefObject<number> }

function Scene({ words, progress }: SceneProps) {
  const size = useThree((s) => s.size)
  const clock = useThree((s) => s.clock)
  const letters = useMemo(() => buildLetters(words), [words])
  const layout = useMemo(() => computeLayout(words, size.width, size.height), [words, size.width, size.height])
  const still = useMemo(reducedMotion, [])

  const group = useRef<THREE.Group>(null)
  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const rings = useRef<(THREE.Mesh | null)[]>([])
  const kicks = useRef<number[]>(letters.map(() => -10))
  const started = useRef<number | null>(null)
  const look = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  const materials = useMemo(() => {
    const side = new THREE.MeshStandardMaterial({ color: '#a8814e', roughness: 0.82 })
    const ink = new THREE.MeshStandardMaterial({ color: '#141210', roughness: 0.42 })
    const red = new THREE.MeshStandardMaterial({ color: '#c9211a', roughness: 0.5 })
    return { faces: [[ink, side], [red, side]], ring: new THREE.RingGeometry(0.94, 1, 72) }
  }, [])

  useEffect(() => () => letters.forEach((l) => l.geo.dispose()), [letters])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      look.current.tx = (e.clientX / window.innerWidth) * 2 - 1
      look.current.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    const t = clock.elapsedTime
    if (started.current === null) started.current = t
    const time = still ? 99 : t - started.current
    const p = still ? 0 : (progress.current ?? 0)

    const l = look.current
    const ease = Math.min(1, dt * 4)
    l.x += (l.tx - l.x) * ease
    l.y += (l.ty - l.y) * ease

    let jolt = 0
    letters.forEach((L, i) => {
      const mesh = meshes.current[i]
      if (!mesh) return
      const s = layout.scale[L.word]
      const tau = time - (0.3 + i * 0.085)
      let z = 0
      let grow = 1
      let twist = 0
      if (tau < 0) {
        const u = Math.max(0, 1 + tau / FALL)
        const e = u * u * u
        z = (1 - e) * 780
        grow = 1 + (1 - e) * 0.32
        twist = (1 - e) * L.spin
      } else {
        z = 15 * Math.exp(-9 * tau) * Math.abs(Math.sin(24 * tau))
        jolt += Math.exp(-13 * tau)
      }
      const kt = t - kicks.current[i]
      if (kt >= 0 && kt < 0.34) z += 70 * Math.sin((Math.PI * kt) / 0.34)
      else if (kt >= 0.34 && kt < 1) jolt += 0.5 * Math.exp(-13 * (kt - 0.34))
      z += p * (240 + (i % 5) * 80 + i * 16)

      mesh.visible = tau > -FALL
      mesh.position.set(layout.x0 + L.x * s, layout.baseline[L.word] + L.y * s, z)
      mesh.scale.setScalar(s * grow)
      mesh.rotation.z = twist + p * L.spin * 1.6

      const ring = rings.current[i]
      if (ring) {
        const sinceLand = tau
        const sinceKick = kt - 0.34
        const rp = (sinceKick >= 0 && sinceKick < 0.6 ? sinceKick : sinceLand) / 0.6
        const on = !still && rp >= 0 && rp <= 1
        ring.visible = on
        if (on) {
          ring.position.set(mesh.position.x, mesh.position.y, 1)
          ring.scale.setScalar(s * BASE * (0.55 + rp * 0.95))
          ;(ring.material as THREE.MeshBasicMaterial).opacity = (1 - rp) * (1 - rp) * 0.7
        }
      }
    })

    const shake = Math.min(jolt, 1.4)
    g.rotation.set(TILT - p * 0.34 + l.y * 0.07, l.x * 0.15, layout.angle)
    g.position.set(layout.cx + Math.sin(t * 83) * 2.4 * shake, layout.cy + p * size.height * 0.1 + Math.cos(t * 71) * 2 * shake, 0)
  })

  return (
    <>
      <ambientLight intensity={1.45} />
      <directionalLight
        position={[-620, -700, 1300]}
        intensity={3.1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
        shadow-normalBias={1.5}
      >
        <orthographicCamera attach="shadow-camera" args={[-1500, 1500, 1500, -1500, 10, 5000]} />
      </directionalLight>

      <group ref={group}>
        <mesh receiveShadow>
          <planeGeometry args={[7000, 7000]} />
          <shadowMaterial transparent opacity={0.34} color="#1c1309" />
        </mesh>
        {letters.map((L, i) => (
          <mesh
            key={i}
            ref={(m) => {
              meshes.current[i] = m
            }}
            geometry={L.geo}
            material={materials.faces[L.word]}
            castShadow
            visible={false}
            onPointerOver={(e) => {
              e.stopPropagation()
              if (clock.elapsedTime - kicks.current[i] > 0.75) kicks.current[i] = clock.elapsedTime
            }}
          />
        ))}
        {letters.map((_, i) => (
          <mesh
            key={`r${i}`}
            ref={(m) => {
              rings.current[i] = m
            }}
            geometry={materials.ring}
            visible={false}
          >
            <meshBasicMaterial color="#141210" transparent opacity={0} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </>
  )
}

type Props = { words: string[]; progress: RefObject<number>; active: boolean }

export default function HeroType({ words, progress, active }: Props) {
  return (
    <Canvas
      orthographic
      shadows="percentage"
      flat
      dpr={[1, 2]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 2400], zoom: 1, near: 1, far: 7000 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <Scene words={words} progress={progress} />
    </Canvas>
  )
}
