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
float field(vec2 p){
 for(int i=1;i<=4;i++){
 float k=float(i);
 p+=.4*amount/k*sin(p.yx*k*1.65+t*.55+float(i));
 }
 return sin(p.x*2.2+t*.36)+cos(p.y*2.4-t*.21);
}
void main(){
 vec2 p=(v-.5)*3.-.4*cursor;
 float h=field(p);
 vec3 normal=normalize(vec3(h-field(p+vec2(.01,0)),h-field(p+vec2(0,.01)),.022));
 vec3 ray=reflect(vec3(0.,0.,-1.),normal);
 float spec=pow(abs(ray.y),9.)+.68*pow(abs(ray.x),19.);
 float light=smoothstep(-.04,.06,ray.z)*.55+.065+spec+.22*ray.y;
 gl_FragColor=vec4(ink*light,1.);
}`}
      />
    </mesh>
  )
}
export default function LiquidMetal(props: Options) {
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
