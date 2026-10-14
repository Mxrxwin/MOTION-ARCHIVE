'use client'
import type { Progress } from './progress'
import { useFrame } from '@react-three/fiber'
import { Group, DoubleSide } from 'three'
import { useRef } from 'react'
import { Stage } from './Stage'
type Options = { paused?: boolean; progress?: Progress; speed?: number }
function Scene({ paused, progress = 0.4, speed = 1 }: Options) {
  const time = useRef(0)
  const carousel = useRef<Group>(null!)
  useFrame(({ pointer }, dt) => {
    if (!paused) time.current += Math.min(dt, 0.05) * speed
    const t = time.current
    carousel.current.rotation.y =
      -(typeof progress === 'number' ? progress : progress.current) * Math.PI * 2
    carousel.current.rotation.x = 0.1 * pointer.y + 0.055 * Math.sin(t)
  })
  return (
    <group ref={carousel}>
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 7
        return (
          <mesh key={i} position={[Math.sin(a) * 1.24, 0, Math.cos(a) * 1.24]} rotation-y={a}>
            <planeGeometry args={[1, 1.24]} />
            <shaderMaterial
              side={DoubleSide}
              uniforms={{ index: { value: i } }}
              vertexShader={`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
              fragmentShader={`varying vec2 v;uniform float index;
 void main(){
 vec3 ink=mix(vec3(.76,1.,.21),vec3(.76,.8,.88),mod(index,2.));
 float sun=step(distance(v,vec2(.3+.18*sin(index),.68)),.17);
 float l=.15+.36*v.y+.52*sun;
 for(int n=0;n<5;n++){
 float i=float(n);
 if(v.y<.52-.083*i+.1*sin(v.x*5.+index+i*2.)+.06*cos(8.*v.x-index))l=.38-i*.087;
 }
 gl_FragColor=vec4(ink*l,1.);
 }`}
            />
          </mesh>
        )
      })}
    </group>
  )
}
export default function ImageCarousel(props: Options) {
  return (
    <Stage
      paused={props.paused}
      fallback={
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'repeating-linear-gradient(95deg,#222,#eee 28%,#111 30%)',
          }}
        />
      }
    >
      <Scene {...props} />
    </Stage>
  )
}
