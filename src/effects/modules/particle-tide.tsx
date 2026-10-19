'use client'
import { Field, type FieldOptions } from './Field'

const vertex = `
varying float vGlow;
void main(){
 // Project a rippling XZ sheet through the camera, extending beyond the frame.
 vec3 p=vec3(position.x,-1.03,position.y-5.);
 p.x+=.22*sin(p.z*.91+t*.34)+pointer.x*.32;
 float a=sin(1.47*p.x+.92*p.z+t*.74);
 float b=cos(1.26*p.z-1.17*p.x+t*.59+1.3*sin(p.x+.7*t));
 float c=sin(3.6*p.x+2.3*p.z+.77*t+2.*b);
 float wave=.26*a+.19*b+.058*c;
 vec2 delta=p.xz-vec2(pointer.x*2.,-1.4-2.4*pointer.y);
 wave+=.3*exp(-dot(delta,delta)*.7)*sin(4.*length(delta)-t*2.);
 p.y+=wave*amount*(1.-.89*scroll);
 vec4 view=modelViewMatrix*vec4(p,1.);
 float pitch=.199+pointer.y*.05+.35*scroll;
 view.yz=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch))*view.yz;
 gl_Position=projectionMatrix*view;
 float depth=-view.z;
 gl_PointSize=max(1.25,scale*(10.+wave*4.)/depth);
 vGlow=(.72+.42*wave)*smoothstep(0.,.15,uv.y)*(.25+.75*smoothstep(1.6,5.,depth));
}`
const fragment = `
varying float vGlow;
void main(){
 float r=length(gl_PointCoord-.5);
 float aa=min(.25,fwidth(r));
 gl_FragColor=vec4(ink,vGlow*(1.-smoothstep(.45-aa,.5,r)));
}`

export default function ParticleTide({
  color = '#f1f3f5',
  density = 200,
  ...props
}: FieldOptions & { density?: number }) {
  return (
    <Field
      {...props}
      color={color}
      mode="points"
      geometry={<planeGeometry args={[18, 15, density, Math.round(density * 0.83)]} />}
      vertex={vertex}
      fragment={fragment}
    />
  )
}
