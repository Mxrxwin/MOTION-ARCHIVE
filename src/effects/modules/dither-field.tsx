'use client'
import { useFrame } from '@react-three/fiber'
import { ShaderMaterial, Vector2, Color, DoubleSide } from 'three'
import { useRef, useMemo } from 'react'
import { Stage } from './Stage'
type Options = { paused?: boolean; speed?: number; intensity?: number; color?: string }
function Scene({ paused, speed = 1, intensity = 1, color = '#e5ebff' }: Options) {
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
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        side={DoubleSide}
        ref={mat}
        wireframe={false}
        uniforms={uniforms}
        vertexShader={`varying vec2 v;uniform float t,amount;uniform vec2 cursor;void main(){v=uv;gl_Position=vec4(position,1.);}`}
        fragmentShader={`varying vec2 v;uniform float t,amount;uniform vec2 cursor;uniform vec3 ink;
float threshold(vec2 p){
 vec2 bit=mod(floor(p),2.);
 return 2.*abs(bit.x-bit.y)+bit.y;
}
void main(){
 vec2 p=v*2.-1.;
 float wave=.5+.5*sin(4.*length(p-cursor)+sin(4.*p.y+t)+2.*sin(p.x*4.+t));
 vec2 cell=gl_FragCoord.xy/max(1.,floor(3.*amount));
 float b=(threshold(cell)*4.+threshold(cell*.5)+.5)/16.;
 gl_FragColor=vec4(ink*step(b,wave),1.);
}`}
      />
    </mesh>
  )
}
export default function DitherField(props: Options) {
  return (
    <Stage
      paused={props.paused}
      fallback={
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'repeating-radial-gradient(ellipse at top right,black,#ebf2ff 8%,#202123 12%)',
          }}
        />
      }
    >
      <Scene {...props} />
    </Stage>
  )
}
