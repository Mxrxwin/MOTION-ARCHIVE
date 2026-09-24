'use client'
import { useFrame } from '@react-three/fiber'
import { InstancedMesh, Object3D } from 'three'
import { useRef, useMemo } from 'react'
import { Stage } from './Stage'
type Options = { paused?: boolean; speed?: number; intensity?: number; color?: string }
function Scene({ paused, speed = 1, intensity = 1, color = '#e3e8ee' }: Options) {
  const time = useRef(0)
  const mesh = useRef<InstancedMesh>(null!)
  const cube = useMemo(() => new Object3D(), [])
  useFrame(({ pointer }, dt) => {
    if (!paused) time.current += Math.min(dt, 0.05) * speed
    const t = time.current
    for (let i = 0; i < 225; i++) {
      const x = ((i % 15) - 7) * 0.134,
        z = (Math.floor(i / 15) - 7) * 0.134
      const distance = Math.hypot(x - pointer.x, z - pointer.y)
      cube.position.set(x, Math.sin(distance * 7 - t * 3) * 0.19 * intensity, z)
      cube.updateMatrix()
      mesh.current.setMatrixAt(i, cube.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.rotation.set(0.48, 0.65 + 0.22 * Math.sin(t * 0.5), 0)
  })
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 8, 1]} intensity={3} />
      <instancedMesh ref={mesh} args={[undefined, undefined, 225]}>
        <boxGeometry args={[0.114, 0.42, 0.114]} />
        <meshStandardMaterial color={color} />
      </instancedMesh>
    </>
  )
}
export default function CubeLattice(props: Options) {
  return (
    <Stage
      paused={props.paused}
      fallback={
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'repeating-conic-gradient(#222 0 25%,#777 25% 50%) 0 0/20px 20px',
          }}
        />
      }
    >
      <Scene {...props} />
    </Stage>
  )
}
