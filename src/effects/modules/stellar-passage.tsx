'use client'
import { useMemo } from 'react'
import { Field, type FieldOptions } from './Field'

const vertex = `
varying float brightness;
void main(){
 float seed=position.x;
 float angle=seed*2.399963;
 float radius=.31+pow(fract(seed*.618033+.003*seed*seed),2.)*4.;
 float depth=mod(seed*13.23-t*3.,20.)+.12;
 float z=depth+position.y*amount*.85;
 vec2 xy=radius*vec2(cos(angle),sin(angle))+pointer*.24*z;
 xy+=vec2(sin(t*.43+z*.38),cos(t*.53+z*.32))*.36;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(xy,4.-z,1.);
 brightness=(1.-.9*position.y)*smoothstep(.15,1.,depth)*(1.-smoothstep(10.,20.,z));
}`
const fragment = `
varying float brightness;
void main(){gl_FragColor=vec4(mix(ink,vec3(1.),brightness*.75),brightness);}
`
export default function StellarPassage({ color = '#94adff', ...props }: FieldOptions) {
  const pairs = useMemo(() => {
    const data = new Float32Array(3200 * 6)
    for (let i = 0; i < 3200; i++) data.set([i, 0, 0, i, 1, 0], 6 * i)
    return data
  }, [])
  return (
    <Field
      {...props}
      mode="lines"
      color={color}
      geometry={
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pairs, 3]} />
        </bufferGeometry>
      }
      vertex={vertex}
      fragment={fragment}
    />
  )
}
