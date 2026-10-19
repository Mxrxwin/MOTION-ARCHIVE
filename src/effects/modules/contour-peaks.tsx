'use client'
import { Field, type FieldOptions } from './Field'
const vertex = `
varying float elevation;
varying vec3 world;
float ridge(vec2 p){
 return .22*sin(p.x*4.+sin(p.y*4.)+t*.46)+.13*cos(p.y*6.+p.x*3.-t*.33)
 +.05*sin(12.*p.x+5.*p.y+cos(10.*p.y))+.02*cos(p.y*19.-t);
}
void main(){
 vec2 p=position.xy;
 float peak=exp(-dot(p,p)*.56);
 elevation=peak*(.88+ridge(p))+.18*ridge(2.*p);
 world=vec3(p.x,(elevation-.37)*amount,-p.y);
 float turn=pointer.x*.67+.35*sin(t*.29);
 world.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*world.xz;
 float tilt=.42-.28*pointer.y;
 world.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*world.yz;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
}`
const fragment = `
varying float elevation;
varying vec3 world;
void main(){
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 float shade=.5+.5*dot(n,normalize(vec3(-1.,1.,.5)));
 float level=elevation*22.;
 float line=1.-smoothstep(.0,max(.02,fwidth(level)*.85),abs(fract(level)-.5));
 vec3 base=vec3(.035,.063,.06)+ink*shade*(.04+.36*elevation);
 gl_FragColor=vec4(base+ink*line*(.28+.73*shade),1.);
}`
export default function Contours({ color = '#b7f3d1', ...props }: FieldOptions) {
  return (
    <Field
      {...props}
      color={color}
      mode="mesh"
      geometry={<planeGeometry args={[9, 5, 240, 134]} />}
      vertex={vertex}
      fragment={fragment}
    />
  )
}
