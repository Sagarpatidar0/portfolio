import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { reducedMotion } from '../lib/type'

/*
  The two aluminum bolts that hold the book together. They sit on the
  binding for the whole read, turn as the pages scroll, and jolt each
  time a spread slams down.
*/

const HALF_PI = Math.PI / 2

type BoltProps = { x: number; y: number; r: number; phase: number; shared: Shared }
type Shared = { spin: number; jolt: number; lookX: number; lookY: number }

function Bolt({ x, y, r, phase, shared }: BoltProps) {
  const tilt = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const h = r * 0.62
  const chamfer = r * 0.14
  const stub = r * 0.26
  const top = 3 + h + chamfer

  const alu = useMemo(
    () => ({
      hex: new THREE.MeshStandardMaterial({ color: '#cfd3d5', metalness: 1, roughness: 0.26, flatShading: true }),
      round: new THREE.MeshStandardMaterial({ color: '#c3c7c9', metalness: 1, roughness: 0.36 }),
      dark: new THREE.MeshBasicMaterial({ color: '#0c0b0a' }),
    }),
    [],
  )

  useFrame(() => {
    if (!tilt.current || !spin.current) return
    spin.current.rotation.z = shared.spin + phase
    tilt.current.rotation.set(0.52 + shared.jolt * 0.3 + shared.lookY * 0.12, -0.36 + shared.lookX * 0.2, 0)
  })

  return (
    <group position={[x, y, 0]} ref={tilt}>
      <group ref={spin}>
        {/* washer */}
        <mesh rotation-x={HALF_PI} position-z={1.5} material={alu.round}>
          <cylinderGeometry args={[r * 1.44, r * 1.44, 3, 56]} />
        </mesh>
        {/* hex nut and its chamfer */}
        <mesh rotation-x={HALF_PI} position-z={3 + h / 2} material={alu.hex}>
          <cylinderGeometry args={[r, r, h, 6]} />
        </mesh>
        <mesh rotation-x={HALF_PI} position-z={3 + h + chamfer / 2} material={alu.hex}>
          <cylinderGeometry args={[r * 0.82, r, chamfer, 6]} />
        </mesh>
        {/* the threaded hole, and the bolt end coming through it */}
        <mesh position-z={top + 0.3} material={alu.dark}>
          <circleGeometry args={[r * 0.58, 40]} />
        </mesh>
        <mesh rotation-x={HALF_PI} position-z={top + stub / 2} material={alu.round}>
          <cylinderGeometry args={[r * 0.46, r * 0.46, stub, 40]} />
        </mesh>
        <mesh rotation-x={HALF_PI} position-z={top + stub} scale={[1, 0.32, 1]} material={alu.round}>
          <sphereGeometry args={[r * 0.46, 40, 16, 0, Math.PI * 2, 0, HALF_PI]} />
        </mesh>
      </group>
    </group>
  )
}

function Scene({ horizontal }: { horizontal: boolean }) {
  const size = useThree((s) => s.size)
  const invalidate = useThree((s) => s.invalidate)
  const shared = useRef<Shared>({ spin: 0, jolt: 0, lookX: 0, lookY: 0 }).current
  const target = useRef({ x: 0, y: 0 })
  const still = useMemo(reducedMotion, [])

  useEffect(() => {
    const wake = () => invalidate()
    const move = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1
      invalidate()
    }
    const slam = () => {
      shared.jolt = 1
      invalidate()
    }
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('page-slam', slam)
    return () => {
      window.removeEventListener('scroll', wake)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('page-slam', slam)
    }
  }, [invalidate, shared])

  useFrame((_, dt) => {
    const k = Math.min(1, dt * 6)
    const goal = still ? 0 : -window.scrollY * 0.0034
    shared.spin += (goal - shared.spin) * Math.min(1, dt * 10)
    shared.lookX += (target.current.x - shared.lookX) * k
    shared.lookY += (target.current.y - shared.lookY) * k
    shared.jolt *= Math.exp(-dt * 9)
    const moving =
      Math.abs(goal - shared.spin) > 0.0005 ||
      Math.abs(target.current.x - shared.lookX) > 0.002 ||
      Math.abs(target.current.y - shared.lookY) > 0.002 ||
      shared.jolt > 0.004
    if (moving) invalidate()
  })

  const r = horizontal ? 13 : 20
  const bolts = horizontal
    ? [
        { x: -size.width / 2 + 28, y: 0 },
        { x: size.width / 2 - 28, y: 0 },
      ]
    : [
        { x: 0, y: size.height / 2 - 58 },
        { x: 0, y: -size.height / 2 + 58 },
      ]

  return (
    <>
      <directionalLight position={[-200, 300, 400]} intensity={2.2} />
      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#5c6064']} />
        <Lightformer form="rect" intensity={7} position={[0, 4, 3]} scale={[9, 1.4, 1]} />
        <Lightformer form="rect" intensity={3} position={[-5, 0, 2]} scale={[1.2, 9, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffd2a6" position={[5, -3, 2]} scale={[3, 3, 1]} />
        <Lightformer form="rect" intensity={0.3} color="#101010" position={[0, -5, 0]} scale={[10, 2, 1]} />
      </Environment>
      {bolts.map((b, i) => (
        <Bolt key={i} x={b.x} y={b.y} r={r} phase={i * 0.5} shared={shared} />
      ))}
    </>
  )
}

export default function Bolts({ horizontal }: { horizontal: boolean }) {
  return (
    <Canvas
      orthographic
      flat
      dpr={[1, 2]}
      frameloop="demand"
      camera={{ position: [0, 0, 600], zoom: 1, near: 1, far: 2000 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <Scene horizontal={horizontal} />
    </Canvas>
  )
}
