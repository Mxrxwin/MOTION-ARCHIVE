'use client'
import { useFrame } from '@react-three/fiber'
import { ShaderMaterial, Vector2, Color, DoubleSide } from 'three'
import { useRef, useMemo } from 'react'
import { Stage } from './Stage'
type Options = { paused?: boolean; speed?: number; intensity?: number; color?: string }
function Scene({ paused, speed = 1, intensity = 1, color = '#c7ff43' }: Options) {
  const time = useRef(0)
  const mat = useRef<ShaderMaterial>(null!)
  const uniforms = useMemo(
    () => ({
      t: { value: 0 },
      amount: { value: 1 },
      cursor: { value: new Vector2() },
      ink: { value: new Color() },
    }),
    [],
  )
  useFrame(({ pointer }, dt) => {
    if (!paused) time.current += Math.min(dt, 0.05) * speed
    const t = time.current
    const u = mat.current.uniforms
    u.t.value = t
    u.amount.value = intensity
    u.ink.value.set(color)
    if (!paused) u.cursor.value.lerp(pointer, 1 - Math.exp(-dt * 7))
  })
  return (
    <mesh>
      <planeGeometry args={[3.5, 2.2, 78, 50]} />
      <shaderMaterial
        side={DoubleSide}
        ref={mat}
        wireframe={true}
        uniforms={uniforms}
        vertexShader={`varying vec2 v;uniform float t,amount;uniform vec2 cursor;void main(){v=uv;vec3 p=position;
p.z=p.y*.72;
p.y=p.y*.52+amount*(.23*sin(p.x*3.+t)*cos(p.z*4.+t)+.2*sin(6.*distance(v,cursor*.5+.5)-t));
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`}
        fragmentShader={`varying vec2 v;uniform float t,amount;uniform vec2 cursor;uniform vec3 ink;
void main(){gl_FragColor=vec4(ink*(.45+.55*v.y),1.);}`}
      />
    </mesh>
  )
}
export default function WaveSurface(props: Options) {
  return (
    <Stage
      paused={props.paused}
      fallback={
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'repeating-radial-gradient(ellipse at bottom,#191919 0 5px,#abc358 6px 7px)',
          }}
        />
      }
    >
      <Scene {...props} />
    </Stage>
  )
}
