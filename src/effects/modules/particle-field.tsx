'use client'
import { useFrame } from '@react-three/fiber'
import { Points, AdditiveBlending } from 'three'
import { useRef, useMemo } from 'react'
import { Stage } from './Stage'
type Options = { paused?: boolean; speed?: number; intensity?: number; color?: string }
function Scene({ paused, speed = 1, intensity = 1, color = '#c7ff43' }: Options) {
  const time = useRef(0)
  const points = useRef<Points>(null!)
  const data = useMemo(() => {
    const p = new Float32Array(3600 * 3)
    for (let i = 0; i < 3600; i++) {
      const y = 1 - (2 * i) / 3600,
        r = Math.sqrt(1 - y * y)
      p.set([Math.cos(2.4 * i) * r, y, Math.sin(2.4 * i) * r], 3 * i)
    }
    return { p, live: p.slice() }
  }, [])
  useFrame(({ pointer }, dt) => {
    if (!paused) time.current += Math.min(dt, 0.05) * speed
    const t = time.current
    const attr = points.current.geometry.attributes.position
    for (let i = 0; i < 3600; i++) {
      const x = data.p[i * 3],
        y = data.p[i * 3 + 1],
        z = data.p[i * 3 + 2]
      const dx = x - pointer.x,
        dy = y - pointer.y
      const force = intensity * Math.exp(-5 * (dx * dx + dy * dy))
      attr.setXYZ(i, x + dx * force, y + dy * force, z + 0.13 * Math.cos(t * 2 + 8 * x) * intensity)
    }
    attr.needsUpdate = true
    points.current.rotation.y = 0.25 * Math.sin(t)
  })
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.live, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.012}
        color={color}
        transparent
        opacity={0.85}
        blending={AdditiveBlending}
      />
    </points>
  )
}
export default function ParticleField(props: Options) {
  return (
    <Stage
      paused={props.paused}
      fallback={
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle,#c7ff43 1px,transparent 1.5px) 0 0/9px 9px',
          }}
        />
      }
    >
      <Scene {...props} />
    </Stage>
  )
}
