'use client'
import type { Progress } from './progress'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { ShaderMaterial, Vector2, Color, AdditiveBlending } from 'three'
import { Stage } from './Stage'
import { knot } from './knot'
import KnotPoster from './KnotPoster'
type Options = {
  paused?: boolean
  speed?: number
  intensity?: number
  progress?: Progress
  color?: string
  scroll?: { current: number }
}
const vertex = `
attribute vec3 diagram;
uniform float time, morph, force, pixels;
uniform vec2 cursor;
varying float light;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 p=position;
 float wave=sin(time+p.y*3.+p.x*2.);
 p.xy*=1.+wave*.046;
 p.yz=turn(.15*cos(time*.65)-cursor.y*.26)*p.yz;
 p.xz=turn(.26*sin(time*.53)+cursor.x*.34+morph*3.14)*p.xz;
 p.xy=turn(.12*sin(time*.35))*p.xy;
 p=mix(p,diagram,morph);
 vec2 d=p.xy-cursor*1.18;
 float influence=exp(-dot(d,d)*13.)*force;
 p.xy+=d*influence;
 p.z+=.23*influence;
 light=clamp(.54+.39*p.z+.115*wave,.09,.98);
 gl_Position=vec4(p.xy*.86,p.z*.25,1.);
 gl_PointSize=max(1.,abs(pixels)*(.76+light*.6));
}`
const frag = `
uniform vec3 tint;
varying float light;
void main(){
 float r=length(gl_PointCoord-.5);
 gl_FragColor=vec4(tint,(1.-smoothstep(.24,.5,r))*light);
}`
function Shape({
  speed = 0.6,
  intensity = 1,
  color = '#edf1f5',
  progress = 0,
  scroll,
  paused,
}: Options) {
  const material = useRef<ShaderMaterial>(null!)
  const data = useMemo(() => (innerWidth < 600 ? knot(110, 340) : knot(156, 520)), [])
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      morph: { value: 0 },
      force: { value: 1 },
      tint: { value: new Color() },
      cursor: { value: new Vector2() },
      pixels: { value: 1 },
    }),
    [],
  )
  useFrame(({ pointer, gl, size }, dt) => {
    const u = material.current.uniforms
    if (!paused) {
      u.time.value += Math.min(0.06, dt) * speed
      u.cursor.value.lerp(pointer, 1 - Math.exp(-6 * dt))
    }
    u.morph.value = scroll?.current ?? (typeof progress === 'number' ? progress : progress.current)
    u.force.value = intensity
    u.tint.value.set(color)
    u.pixels.value = gl.getPixelRatio() * Math.max(1.25, size.width / 510)
  })
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.position, 3]} />
        <bufferAttribute attach="attributes-diagram" args={[data.flat, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        vertexShader={vertex}
        fragmentShader={frag}
      />
    </points>
  )
}
export default function WireframeMorph(props: Options) {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'grid',
        placeItems: 'center',
        containerType: 'size',
      }}
    >
      <div style={{ width: 'min(100cqh,100cqw)', aspectRatio: 1 }}>
        <Stage paused={props.paused} fallback={<KnotPoster />}>
          <Shape {...props} />
        </Stage>
      </div>
    </div>
  )
}
