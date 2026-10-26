'use client'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type ReactNode } from 'react'
import { Color, Vector2, ShaderMaterial, DoubleSide } from 'three'
import { Stage } from './Stage'

export type FieldOptions = {
  speed?: number
  intensity?: number
  color?: string
  paused?: boolean
  poster?: string
  scroll?: { current: number }
}
type Props = FieldOptions & {
  vertex: string
  fragment: string
  geometry: ReactNode
  mode: 'points' | 'lines' | 'mesh'
}

const shared = `
uniform float t, amount, scale, scroll;
uniform vec2 pointer;
uniform vec3 ink;
`
function FieldMesh({
  mode: Primitive,
  geometry,
  vertex,
  fragment,
  speed = 1,
  intensity = 1,
  color = '#ffffff',
  paused,
  scroll,
}: Props) {
  const material = useRef<ShaderMaterial>(null!)
  const uniforms = useMemo(
    () => ({
      t: { value: 0 },
      amount: { value: 1 },
      scale: { value: 1 },
      pointer: { value: new Vector2() },
      ink: { value: new Color() },
      scroll: { value: 0 },
    }),
    [],
  )
  useFrame(({ size, pointer, gl }, dt) => {
    const u = material.current.uniforms
    if (!paused) {
      u.t.value += Math.min(dt, 0.06) * speed
      u.pointer.value.lerp(pointer, 1 - Math.exp(-dt * 5))
    }
    u.amount.value = intensity
    u.scroll.value = scroll?.current ?? 0
    u.scale.value = gl.getPixelRatio() * Math.max(0.65, size.height / 480)
    u.ink.value.set(color).convertLinearToSRGB()
  })
  const Tag = Primitive === 'lines' ? 'lineSegments' : Primitive
  return (
    <Tag frustumCulled={false}>
      {geometry}
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={shared + vertex}
        fragmentShader={shared + fragment}
        transparent={Primitive !== 'mesh'}
        depthWrite={Primitive === 'mesh'}
        side={DoubleSide}
      />
    </Tag>
  )
}

export function Field(props: Props) {
  return (
    <Stage
      paused={props.paused}
      fallback={
        <div
          style={{
            width: '100%',
            height: '100%',
            background: props.poster
              ? 'url(' + props.poster + ') center / contain no-repeat'
              : 'radial-gradient(circle,' + props.color + ' 1px,transparent 1.5px) center / 12px 12px',
          }}
        />
      }
    >
      <FieldMesh {...props} />
    </Stage>
  )
}
