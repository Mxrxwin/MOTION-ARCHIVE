'use client'
import { Field, type FieldOptions } from './Field'
import { studio } from './studio'

const vertex =
  studio +
  `
varying vec3 rock;
void main(){
  rock=position;
  vec3 p=position;
  p.xz=spin(.086*t+.68*scroll)*p.xz;
  projectSurface(p,p);
}`
const fragment = `
varying vec3 eyeNormal, eyePosition, rock;
float hash(vec3 p) {
  p=fract(p*vec3(.1031,.11369,.13787)+vec3(.31,.78,.47));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float noise(vec3 p){
  vec3 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 e=vec2(0.,1.);
  return mix(mix(mix(hash(i),hash(i+e.yxx),f.x),mix(hash(i+e.xyx),hash(i+e.yyx),f.x),f.y),
             mix(mix(hash(i+e.xxy),hash(i+e.yxy),f.x),mix(hash(i+e.xyy),hash(i+e.yyy),f.x),f.y),f.z);
}
// Adjacent cells contribute bowl depressions and a raised rim.
float impacts(vec3 p) {
  vec3 cell=floor(p);
  float h=0.;
  for(int i=0;i<8;i++){
    vec3 k=cell+vec3(i&1,(i>>1)&1,(i>>2)&1);
    float radius=.11+.24*hash(k);
    vec3 center=k+.28*(vec3(hash(k+41.),hash(k+13.),hash(k-67.))-.5);
    float d=length(p-center)/radius;
    h+=radius*(.38*exp(-45.*(d-1.)*(d-1.))-.8*(1.-smoothstep(.36,1.,d)));
  }
  return h;
}
void main(){
  vec3 p=normalize(rock), n=normalize(eyeNormal);
  float plain=noise(p*3.)+.43*noise(p*8.)+.19*noise(p*19.)+.10*noise(p*53.);
  float grain=noise(p*96.)+.48*noise(p*205.)+.25*noise(p*404.);
  float basins=impacts(p*2.5+3.4)+.53*impacts(p*6.2)+.22*impacts(p*15.8)+.10*impacts(p*36.);
  float h=.019*plain+.001*grain+.0028*noise(p*34.)+.126*basins;
  vec3 displaced=eyePosition+n*amount*h;
  vec3 bump=normalize(cross(dFdx(displaced),dFdy(displaced)));
  vec3 light=normalize(vec3(-.85+pointer.x, .32+pointer.y, .28+.72*pointer.x-1.15*scroll));
  float sun=max(dot(light,bump),0.)*smoothstep(-.12,.06,dot(light,n));
  float dust=mix(.43,1.,smoothstep(.52,.81,plain))*(.68+.34*grain)+.35*basins;
  vec3 shadow=vec3(.037,.052,.085)*(.8+.32*bump.y);
  gl_FragColor=vec4(dust*(ink*pow(sun,.65)+shadow),1.);
}`
export default function LunarRelief({ color = '#fff4e2', ...props }: FieldOptions) {
  return (
    <Field
      {...props}
      mode="mesh"
      color={color}
      vertex={vertex}
      fragment={fragment}
      geometry={<sphereGeometry args={[0.97, 144, 96]} />}
    />
  )
}
