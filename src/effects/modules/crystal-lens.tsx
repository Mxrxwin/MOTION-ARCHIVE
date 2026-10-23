'use client'
import { extend } from '@react-three/fiber'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Field, type FieldOptions } from './Field'
import { studio, reflection } from './studio'

const Box = extend(RoundedBoxGeometry)
const vertex =
  studio +
  `
void main(){
  vec3 p=position, n=normal;
  mat2 tilt=spin(.46+.29*sin(.44*t)-pointer.y*.84), turn=spin(.63+t*.23+pointer.x), roll=spin(-.23+.18*cos(.71*t));
  p.xz=turn*p.xz;n.xz=turn*n.xz;
  p.yz=tilt*p.yz;n.yz=tilt*n.yz;
  p.xy=roll*p.xy;n.xy=roll*n.xy;
  projectSurface(p,n);
}`
const fragment =
  reflection +
  `
// Cast three wavelengths through the front surface onto a striped light panel.
float panel(vec3 v,vec3 n,float eta){
  vec3 ray=refract(-v,n,eta);
  vec2 uv=eyePosition.xy+ray.xy*(eyePosition.z+5.5)/max(.27,-ray.z);
  float d=length(uv-vec2(.14*sin(t),.24*cos(.8*t)));
  float band=cos(d*17.-t*1.6);
  float w=clamp(fwidth(d)*12.,.015,.85);
  return .08+.92*smoothstep(-w,w,band);
}
void main(){
  vec3 n=normalize(eyeNormal),v=normalize(-eyePosition);
  vec3 r=reflect(-v,n);
  float delta=amount*.018;
  vec3 image=vec3(panel(v,n,.69-delta),panel(v,n,.69),panel(v,n,.69+delta));
  float f=.065+.88*fresnel(n,v);
  vec3 c=mix(image*mix(ink,vec3(1.),.22),room(r),f);
  c+=.32*room(r)*strip(r.y-.58,.04,.14)+.14*room(-r);
  c+=vec3(.9,.95,1.)*strip(dot(n,v),.035,.23);
  gl_FragColor=vec4(c,1.);
}`
export default function CrystalLens({ color = '#73dcff', ...props }: FieldOptions) {
  return (
    <Field
      {...props}
      mode="mesh"
      color={color}
      vertex={vertex}
      fragment={fragment}
      geometry={<Box args={[1.4, 1.4, 1.4, 14, 0.24]} />}
    />
  )
}
