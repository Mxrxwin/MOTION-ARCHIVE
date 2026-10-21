'use client'
import { useMemo } from 'react'
import { CatmullRomCurve3, Vector3 } from 'three'
import { Field, type FieldOptions } from './Field'
import { studio, reflection } from './studio'

const vertex =
  studio +
  `
void main(){
  vec3 p=position+normal*(amount-1.)*.065;
  vec3 n=normal;
  mat2 turn=spin(pointer.x*.96+.46*sin(t*.67)), tilt=spin(pointer.y*.95+.56*cos(t*.55)), roll=spin(t*.23);
  p.xy=roll*p.xy; n.xy=roll*n.xy;
  p.xz=turn*p.xz; n.xz=turn*n.xz;
  p.yz=tilt*p.yz; n.yz=tilt*n.yz;
  projectSurface(p,n);
}`
const fragment =
  reflection +
  `
void main(){
  vec3 n=normalize(eyeNormal),v=normalize(-eyePosition);
  vec3 c=room(reflect(-v,n))*ink;
  float cavity=smoothstep(.23,.79,length(eyePosition.xy));
  c*=.42+.58*cavity;
  gl_FragColor=vec4(c+.36*fresnel(n,v),1.);
}`
export default function ChromeBloom({ color = '#f3f7ff', ...props }: FieldOptions) {
  const path = useMemo(
    () =>
      new CatmullRomCurve3(
        Array.from({ length: 160 }, (_, i) => {
          const a = (i * Math.PI) / 80
          const r = 0.687 + 0.212 * Math.cos(5 * a)
          return new Vector3(r * Math.cos(a), r * Math.sin(a), 0.29 * Math.sin(5 * a))
        }),
        true,
      ),
    [],
  )
  return (
    <Field
      {...props}
      color={color}
      mode="mesh"
      vertex={vertex}
      fragment={fragment}
      geometry={<tubeGeometry args={[path, 400, 0.177, 56, true]} />}
    />
  )
}
