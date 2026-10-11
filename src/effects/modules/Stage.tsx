'use client'
import { Canvas } from '@react-three/fiber'
import { Component, useSyncExternalStore, type ReactNode } from 'react'
type Props = { children: ReactNode; paused?: boolean; fallback: ReactNode }
class Boundary extends Component<Props> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
let supported: boolean | undefined
function webGL() {
  if (typeof document === 'undefined') return false
  if (supported === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2')
    supported = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  return supported
}
// Render the same fallback on the server and the first hydration pass.
const subscribe = () => () => {}
export function Stage({ children, paused, fallback }: Props) {
  const available = useSyncExternalStore(subscribe, webGL, () => false)
  if (!available) return fallback
  return (
    <Boundary fallback={fallback}>
      <Canvas
        aria-hidden
        dpr={[1, 1.6]}
        frameloop={paused ? 'demand' : 'always'}
        camera={{ position: [0, 0, 4], fov: 34 }}
        fallback={fallback}
      >
        {children}
      </Canvas>
    </Boundary>
  )
}
