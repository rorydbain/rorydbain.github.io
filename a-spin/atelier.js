// Small swept solids. Each ring gives height, two radii and optional centre offsets.
// All figures and props share metres, vertical Y and a floor at zero.
import * as T from './three.js'
import {mesh,vec,group,tex} from './garden.js'
import {RoundedBoxGeometry} from './round.js'
import {TAU,sin,cos} from './paint.js'
const inks=new Map()
export function ink(c) {
  if(c.isMaterial)return c
  if(!inks.has(c)) inks.set(c,new T.MeshLambertMaterial({color:c}))
  return inks.get(c)
}
export const basic=color=>new T.MeshBasicMaterial({color})
export function panel(p,source,w,h,x,y,z,light=false) {
  const m=light?new T.MeshLambertMaterial():new T.MeshBasicMaterial()
  m.map=tex(source);m.transparent=true;m.alphaTest=.045
  return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z)
}
const ball=new T.SphereGeometry(1,22,16),unit=new T.BoxGeometry()
export function oval3(p,c,x,y,z,a,b=a,d=a){
  const o=mesh(p,ball,ink(c),x,y,z);o.scale.set(a,b,d);return o
}
export function box(p,c,x,y,z,w,h,d,r=0){
  let o=mesh(p,r?new RoundedBoxGeometry(w,h,d,2,r):unit,ink(c),x,y,z)
  if(!r)o.scale.set(w,h,d)
  return o
}
export function form(p,c,rings,N=32) {
  const coords=[],uv=[],faces=[]
  const start=rings[0][0],span=rings.at(-1)[0]-start
  for(let j=0;j<rings.length;j++){
    let [y,rx,rz=rx,x=0,z=0]=rings[j]
    for(let k=0;k<=N;k++){
      let a=TAU*(k/N-.5)
      coords.push(x+rx*sin(a),y,z+rz*cos(a));uv.push(k/N,(y-start)/span)
      if(k<N&&j){
        const i=coords.length/3-1,m=i-N-1
        faces.push(m,m+1,i,m+1,i+1,i)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(faces);geo.computeVertexNormals()
  const normals=geo.attributes.normal
  for(let j=0;j<rings.length;j++){
    const a=j*(N+1),b=a+N
    const n=vec().fromBufferAttribute(normals,a).add(vec().fromBufferAttribute(normals,b)).normalize()
    for(const k of [a,b])normals.setXYZ(k,n.x,n.y,n.z)
  }
  return mesh(p,geo,ink(c))
}
const up=vec(0,1,0)
export function aim(o,a,b,len=1){
  const axis=b.clone().sub(a);o.position.copy(a)
  o.scale.y=axis.length()/len;o.quaternion.setFromUnitVectors(up,axis.normalize())
  return o
}
const stick=new T.CylinderGeometry(1,1,1,10).translate(0,.5,0)
export function rod(p,c,r,a,b) {
  const k=mesh(p,stick,ink(c));k.scale.set(r,1,r)
  return aim(k,vec(...a),vec(...b))
}
export function wire(p,c,r,...pts) {
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>vec(...a))),pts.length*4,r,8,false),ink(c))
}
export function ring(p,c,x,y,z,R,r){
  return mesh(p,new T.TorusGeometry(R,r,9,50),ink(c),x,y,z)
}
export function limb(p,c,profile,n=18){
  const part=group(p)
  form(part,c,profile,n)
  return part
}
