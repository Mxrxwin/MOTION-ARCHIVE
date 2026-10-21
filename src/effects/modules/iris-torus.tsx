'use client'
import { useMemo } from 'react'
import { LatheGeometry, Vector2 } from 'three'
import { Field, type FieldOptions } from './Field'
import { studio, reflection } from './studio'

const vertex =
  studio +
  `
varying float exposure;
void main(){
  float a=float(gl_InstanceID)*6.2831853/56.+t*.14;
  float swell=1.+.135*amount*sin(3.*a-t*1.28);
  vec3 p=vec3(.76+position.x*swell,position.z*swell,position.y);
  vec3 n=vec3(normal.x/swell,normal.z/swell,normal.y);
  // Occlusion under the lip and towards the central opening.
  exposure=(.15+.85*smoothstep(.22,.352,length(position.xz)))*smoothstep(.26,.76,p.x);
  mat2 ring=spin(a), tilt=spin(.76+.38*pointer.y+.11*sin(t*.54)+scroll), roll=spin(.44+pointer.x*.65);
  p.xz=ring*p.xz; n.xz=ring*n.xz;
  p.yz=tilt*p.yz; n.yz=tilt*n.yz;
  p.xy=roll*p.xy; n.xy=roll*n.xy;
  projectSurface(p,n);
}`
const fragment =
  reflection +
  `
varying float exposure;
void main(){
  vec3 n=normalize(eyeNormal), v=normalize(-eyePosition);
  vec3 r=reflect(-v,n);
  vec3 side=ink.brg;
  float key=r.x*.7-r.y*.7;
  vec3 paint=ink*(.11+.16*max(0.,n.y))+.055*side;
  vec3 spec=ink*(.35*strip(key+.3,.06,.32)+.83*strip(key+.27,.025,.065));
  spec+=mix(ink,side,.6)*(.32*strip(r.y+.2*r.x+.56,.023,.19)+.35*strip(r.y+.2*r.x+.56,.01,.03));
  spec+=vec3(.16,.18,.46)*strip(r.z-.48,.022,.07)*smoothstep(.0,.8,r.y);
  vec3 c=(paint+spec)*(.19+.81*exposure)+ink*.16*fresnel(n,v);
  gl_FragColor=vec4(c,1.);
}`

export default function IrisTorus({ color = '#5832fa', ...props }: FieldOptions) {
  const disk = useMemo(() => {
    const profile = [new Vector2(0, -0.023), new Vector2(0.29, -0.023)]
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * (i / 12 - 0.5)
      profile.push(new Vector2(0.334 + 0.023 * Math.cos(a), 0.023 * Math.sin(a)))
    }
    profile.push(new Vector2(0.29, 0.023), new Vector2(0, 0.023))
    return new LatheGeometry(profile, 88)
  }, [])
  return (
    <Field
      {...props}
      color={color}
      mode="mesh"
      vertex={vertex}
      fragment={fragment}
      geometry={
        <instancedBufferGeometry instanceCount={56} attributes={disk.attributes} index={disk.index} />
      }
    />
  )
}
