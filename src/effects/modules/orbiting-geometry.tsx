'use client'
import { useFrame } from '@react-three/fiber'
import { Group, MathUtils } from 'three'
import { useRef } from 'react'
import { Stage } from './Stage'
type Options = { paused?: boolean; speed?: number; color?: string }
function Scene({ paused, speed = 1, color = '#c7ff43' }: Options) {
  const time = useRef(0)
  const orbit = useRef<Group>(null!)
  useFrame(({ pointer }, dt) => {
    if (!paused) time.current += Math.min(dt, 0.05) * speed
    const t = time.current
    orbit.current.rotation.y = t * 0.55
    orbit.current.rotation.x = MathUtils.damp(orbit.current.rotation.x, pointer.y * 0.85 + 0.3, 6, dt)
    orbit.current.rotation.z = MathUtils.damp(orbit.current.rotation.z, pointer.x * 0.8, 6, dt)
  })
  return (
    <>
      <directionalLight intensity={3} position={[2, 4, 1]} />
      <ambientLight intensity={0.6} />
      <group ref={orbit}>
        <mesh>
          <icosahedronGeometry args={[0.58, 1]} />
          <meshBasicMaterial wireframe color={color} />
        </mesh>
        <mesh rotation-x={1.57}>
          <torusGeometry args={[0.94, 0.006, 8, 100]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0.94 * Math.cos(i * 1.2566), 0, 0.94 * Math.sin(i * 1.2566)]}>
            <icosahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial color={i === 2 ? color : '#fff'} flatShading />
          </mesh>
        ))}
      </group>
    </>
  )
}
export default function Orbit(props: Options) {
  return (
    <Stage
      paused={props.paused}
      fallback={
        <div
          style={{ width: '100%', height: '100%', background: 'radial-gradient(circle,#999,black 65%)' }}
        />
      }
    >
      <Scene {...props} />
    </Stage>
  )
}
