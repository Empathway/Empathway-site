'use client'

import { useEffect, useState, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const QUOTES = [
  '"Progress isn\'t linear—it\'s okay to have setbacks"',
  '"You don\'t have to feel everything alone"',
  '"Healing happens in layers, not overnight"',
  '"Every step forward matters, even the trembling ones"',
  '"Ready to begin your journey"',
]

// Icosahedron vertices (normalized, radius ~1.5)
const PHI = (1 + Math.sqrt(5)) / 2
const NORM = 1.5 / Math.sqrt(1 + PHI * PHI)
const NP = NORM * PHI

const VERTICES: [number, number, number][] = [
  [0, NORM, NP], [0, -NORM, NP], [0, NORM, -NP], [0, -NORM, -NP],
  [NORM, NP, 0], [-NORM, NP, 0], [NORM, -NP, 0], [-NORM, -NP, 0],
  [NP, 0, NORM], [-NP, 0, NORM], [NP, 0, -NORM], [-NP, 0, -NORM],
]

const EDGES: [number, number][] = [
  [0,1],[0,4],[0,5],[0,8],[0,9],
  [1,6],[1,7],[1,8],[1,9],
  [2,3],[2,4],[2,5],[2,10],[2,11],
  [3,6],[3,7],[3,10],[3,11],
  [4,5],[4,8],[4,10],
  [5,9],[5,11],
  [6,7],[6,8],[6,10],
  [7,9],[7,11],
  [8,10],
  [9,11],
]

function IcosahedronScene() {
  const groupRef = useRef<THREE.Group>(null)

  const lineGeo = useMemo(() => {
    const points: THREE.Vector3[] = []
    EDGES.forEach(([a, b]) => {
      points.push(new THREE.Vector3(...VERTICES[a]))
      points.push(new THREE.Vector3(...VERTICES[b]))
    })
    return new THREE.BufferGeometry().setFromPoints(points)
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += delta * 0.35
      groupRef.current.rotation.y += delta * 0.55
    }
  })

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#111111" linewidth={1} />
      </lineSegments>
      {VERTICES.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshBasicMaterial color="#111111" />
        </mesh>
      ))}
    </group>
  )
}

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [quoteIndex, setQuoteIndex] = useState(0)
  const [fading, setFading] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    let p = 0
    const interval = setInterval(() => {
      p += Math.random() * 9 + 4
      if (p >= 100) {
        p = 100
        setProgress(100)
        clearInterval(interval)
        setTimeout(() => setFading(true), 400)
        setTimeout(() => setGone(true), 1000)
      } else {
        setProgress(p)
      }
    }, 120)

    const quoteInterval = setInterval(() => {
      setQuoteIndex(i => (i + 1) % QUOTES.length)
    }, 1800)

    return () => {
      clearInterval(interval)
      clearInterval(quoteInterval)
    }
  }, [])

  if (gone) return null

  const pct = Math.min(100, Math.round(progress))

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease',
        fontFamily: '"Special Elite", "Courier New", monospace',
      }}
    >
      {/* Corner brackets */}
      <svg aria-hidden="true" style={{ position: 'absolute', top: 32, left: 32, width: 28, height: 28 }} viewBox="0 0 28 28">
        <path d="M28,4 L4,4 L4,28" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="square" />
      </svg>
      <svg aria-hidden="true" style={{ position: 'absolute', top: 32, right: 32, width: 28, height: 28 }} viewBox="0 0 28 28">
        <path d="M0,4 L24,4 L24,28" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="square" />
      </svg>
      <svg aria-hidden="true" style={{ position: 'absolute', bottom: 32, left: 32, width: 28, height: 28 }} viewBox="0 0 28 28">
        <path d="M28,24 L4,24 L4,0" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="square" />
      </svg>
      <svg aria-hidden="true" style={{ position: 'absolute', bottom: 32, right: 32, width: 28, height: 28 }} viewBox="0 0 28 28">
        <path d="M0,24 L24,24 L24,0" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="square" />
      </svg>

      {/* 3D Icosahedron */}
      <div style={{ width: 180, height: 180, marginBottom: 8 }}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 40 }}
          style={{ background: 'transparent' }}
          gl={{ alpha: true, antialias: true }}
        >
          <IcosahedronScene />
        </Canvas>
      </div>

      {/* Decorative line */}
      <p style={{ fontSize: '0.7rem', color: '#aaa', letterSpacing: '0.2em', marginBottom: 6 }}>
        · · · ─────────── · · ·
      </p>

      {/* Logo */}
      <h1 style={{
        fontFamily: '"Playfair Display", Georgia, serif',
        fontSize: '2.2rem',
        fontWeight: 700,
        color: '#111',
        letterSpacing: '-0.02em',
        marginBottom: 16,
      }}>
        Empathway
      </h1>

      {/* Quote */}
      <p style={{
        fontFamily: '"Special Elite", "Courier New", monospace',
        fontSize: '0.82rem',
        color: '#666',
        fontStyle: 'italic',
        maxWidth: 320,
        textAlign: 'center',
        marginBottom: 24,
        minHeight: '2.5em',
        transition: 'opacity 0.4s',
      }}>
        {QUOTES[quoteIndex]}
      </p>

      {/* Progress bar */}
      <div style={{ width: 200, height: 1, background: '#ddd', marginBottom: 8, position: 'relative' }}>
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: '100%',
          width: `${pct}%`,
          background: '#111',
          transition: 'width 0.1s ease',
        }} />
      </div>

      <p style={{ fontSize: '0.7rem', color: '#aaa', letterSpacing: '0.12em' }}>
        {pct}% {pct >= 100 ? '— Complete!' : ''}
      </p>

      {/* Bottom icons */}
      <div style={{ position: 'absolute', bottom: 48, display: 'flex', gap: 12 }}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="none" stroke="#ccc" strokeWidth="1" /></svg>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><polygon points="6,1 11,6 6,11 1,6" fill="none" stroke="#ccc" strokeWidth="1" /></svg>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="1" width="10" height="10" fill="none" stroke="#ccc" strokeWidth="1" /></svg>
      </div>
    </div>
  )
}
