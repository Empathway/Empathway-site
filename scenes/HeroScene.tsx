'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/* ---- Particle field ---- */
function ParticleField({ count = 2000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null)
  const prefersReduced = useReducedMotion()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 22
      arr[i * 3 + 1] = (Math.random() - 0.5) * 22
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [count])

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const palette = [
      [0.29, 0.48, 0.97], // electric blue
      [0.48, 0.38, 1.0],  // violet
      [0.0,  0.9,  1.0],  // cyan
    ]
    for (let i = 0; i < count; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)]
      arr[i * 3]     = c[0]
      arr[i * 3 + 1] = c[1]
      arr[i * 3 + 2] = c[2]
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current || prefersReduced) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.025
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.012) * 0.08
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  )
}

/* ---- Paper fragment ---- */
function PaperFragment({
  position,
  rotation,
  scale,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number]
}) {
  const ref = useRef<THREE.Mesh>(null)
  const prefersReduced = useReducedMotion()
  const speed = useMemo(() => 0.2 + Math.random() * 0.3, [])

  useFrame((state) => {
    if (!ref.current || prefersReduced) return
    ref.current.rotation.z = rotation[2] + Math.sin(state.clock.elapsedTime * speed) * 0.06
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.3
  })

  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <planeGeometry args={scale} />
      <meshBasicMaterial
        color="white"
        transparent
        opacity={0.055}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

/* ---- Fragment group ---- */
function PaperFragments() {
  const fragments = useMemo(() =>
    Array.from({ length: 10 }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 4 - 2,
      ] as [number, number, number],
      rotation: [
        (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * Math.PI * 2,
      ] as [number, number, number],
      scale: [0.6 + Math.random() * 0.8, 0.9 + Math.random() * 1.2] as [number, number],
    })),
  [])

  return (
    <group>
      {fragments.map((f) => (
        <PaperFragment key={f.id} position={f.position} rotation={f.rotation} scale={f.scale} />
      ))}
    </group>
  )
}

/* ---- Mouse parallax rig ---- */
function ParallaxRig({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null)
  const prefersReduced = useReducedMotion()

  useFrame((state) => {
    if (!groupRef.current || prefersReduced) return
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.mouse.x * 0.08,
      0.05,
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.mouse.y * 0.04,
      0.05,
    )
  })

  return <group ref={groupRef}>{children}</group>
}

/* ---- Scroll responsive camera ---- */
function ScrollCamera() {
  const { camera } = useThree()
  const scrollRef = useRef(0)

  useEffect(() => {
    const onScroll = () => { scrollRef.current = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame(() => {
    const progress = Math.min(scrollRef.current / 600, 1)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 + progress * 3, 0.04)
    ;(camera as THREE.PerspectiveCamera).fov = THREE.MathUtils.lerp(
      (camera as THREE.PerspectiveCamera).fov,
      60 + progress * 8,
      0.04,
    )
    ;(camera as THREE.PerspectiveCamera).updateProjectionMatrix()
  })

  return null
}

/* ---- Scene root ---- */
function Scene() {
  const { gl } = useThree()
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) {
      gl.setPixelRatio(1)
    }
  }, [prefersReduced, gl])

  const particleCount = typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 4 ? 1000 : 2000

  return (
    <>
      <ScrollCamera />
      <ParallaxRig>
        <ParticleField count={particleCount} />
        <PaperFragments />
      </ParallaxRig>
    </>
  )
}

/* ---- Exported canvas ---- */
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: false, alpha: true }}
      dpr={[1, 1.5]}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Scene />
    </Canvas>
  )
}
