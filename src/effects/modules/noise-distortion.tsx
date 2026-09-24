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
float hash(vec2 p){return fract(sin(dot(p,vec2(43.31,97.1)))*256.73);}
float noise(vec2 p){
 vec2 i=floor(p), f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
 vec2 p=v*2.-1.;
 float d=distance(p,cursor);
 p+=.35*amount*vec2(noise(p*2.+t*.34),noise(p*3.-t*.4));
 p.y+=.24*amount*sin(6.*d-t)*exp(-d);
 float stripe=.5+.5*cos(42.*p.y+12.*sin(p.x*3.+t*.3));
 gl_FragColor=vec4(ink*pow(stripe,2.),1.);
}`}
      />
    </mesh>
  )
}
export default function NoiseDistortion(props: Options) {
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
