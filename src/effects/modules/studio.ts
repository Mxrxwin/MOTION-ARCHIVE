// View-space reflections from broad softboxes and narrow strips.
export const studio = `
varying vec3 eyePosition, eyeNormal;
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void projectSurface(vec3 p, vec3 n) {
  eyePosition=(modelViewMatrix*vec4(p,1.)).xyz;
  eyeNormal=normalMatrix*n;
  gl_Position=projectionMatrix*vec4(eyePosition,1.);
  gl_Position.xy*=min(1.,projectionMatrix[1][1]/projectionMatrix[0][0]);
}
`
export const reflection = `
varying vec3 eyePosition, eyeNormal;
float strip(float d, float width, float blur){
  return 1.-smoothstep(width,width+blur+min(.28,fwidth(d)),abs(d));
}
float fresnel(vec3 n, vec3 v){return pow(1.-clamp(dot(n,v),0.,1.),4.);}
vec3 room(vec3 r){
  float y=r.y-.18*r.x;
  float ceiling=smoothstep(.12,.95,y);
  float floorLight=smoothstep(.25,1.,-y);
  vec3 light=vec3(.015,.018,.03)+vec3(.67,.75,.88)*ceiling+vec3(.46,.39,.34)*floorLight;
  light+=vec3(1.)*strip(y-.52,.085,.055);
  light+=vec3(1.,.98,.96)*strip(y+.31,.016,.02)*smoothstep(-.5,.5,r.x);
  light+=vec3(.7,.85,1.)*strip(r.x+.82,.046,.12);
  light*=1.-.93*strip(r.z+.45,.12,.05);
  return light;
}
`
