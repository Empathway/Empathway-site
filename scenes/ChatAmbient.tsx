'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMoodColor } from '@/store/useAppStore'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function NebulaSphere({ colorHex }: { colorHex: string }) {
  const ref = useRef<THREE.Mesh>(null)
  const prefersReduced = useReducedMotion()
  const color = useMemo(() => new THREE.Color(colorHex), [colorHex])

  useFrame((state) => {
    if (!ref.current || prefersReduced) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.08
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.15
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[2.5, 32, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.04} side={THREE.BackSide} />
    </mesh>
  )
}

function DriftParticles({ colorHex }: { colorHex: string }) {
  const ref = useRef<THREE.Points>(null)
  const prefersReduced = useReducedMotion()
  const COUNT = 600

  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 1.5 + Math.random() * 2
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  const color = useMemo(() => new THREE.Color(colorHex), [colorHex])

  useFrame((state) => {
    if (!ref.current || prefersReduced) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.06
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.025} color={color} transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function ChatAmbient() {
  const moodColor = useMoodColor()

  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 60 }}
      gl={{ antialias: false, alpha: true }}
      dpr={[1, 1.5]}
      style={{ position: 'absolute', inset: 0 }}
    >
      <NebulaSphere colorHex={moodColor.primary} />
      <DriftParticles colorHex={moodColor.primary} />
    </Canvas>
  )
}
