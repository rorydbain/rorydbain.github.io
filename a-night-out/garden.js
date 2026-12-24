import * as T from './three.js'
import {canvas,treePainting,rng,PI,TAU,sin,cos,rect,oval,stroke,gradient} from './paint.js'

export const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export function group(parent,x=0,y=0,z=0){
  const obj=new T.Group();obj.position.set(x,y,z);parent.add(obj);return obj
}
export function mesh(parent,geo,mat,x=0,y=0,z=0){
  const m=new T.Mesh(geo,mat);parent.add(m);m.position.set(x,y,z);return m
}
const textures=new Map()
export function tex(source,repeat=1,ry=repeat){
  if(textures.has(source))return textures.get(source)
  let t=new T.CanvasTexture(source);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,ry)
  textures.set(source,t);return t
}
const swatches={}
export function wash(key){
  if(swatches[key])return swatches[key]
  let r=rng(161),g=canvas(512)
  rect(g,'#faf6e9',0,0,512,512)
  const masonry=key==='stone'
  if(masonry){
    rect(g,'#a4947b',0,0,512,512)
    for(let i=0;i<16;i++){
      let x=i%2?-48:0
      while(x<512){
        const w=Math.min(r(38,121),512-x)
        rect(g,['#ddc69f','#eddabd','#bfa782','#dac9ac','#cdb893'][Math.floor(r(0,5))],x+1,32*i+1,w-2,30)
        rect(g,'#fff1c366',x+2,32*i+2,w-4,2);x+=w
      }
    }
  }
  if(key==='tile'){
    for(let i=0;i<30;i++){
      rect(g,'#75544c45',i*512/30,0,5,512)
      rect(g,'#fffae355',i*512/30+4,0,4,512)
      rect(g,'#49333844',0,i*512/30,512,1.3)
    }
  }
  const pasture=key==='grass'||key==='gold'
  for(let i=0;i<(pasture?620:85);i++){
    const x=r(0,512),y=r(0,512),a=r(3,56),b=r(3,17)
    oval(g,pasture?i%3?'#3c714313':'#f9c23f33':'#d18b5a11',x,y,a,b,r(-1,1))
  }
  for(let i=0;i<10600;i++){
    const x=r(0,512),y=r(0,512)
    if(pasture){
      stroke(g,i%2?'#40724251':'#fff79d9a',r(.3,1.95),x,y,x+r(-2,3),y-r(1,6))
    }else rect(g,i%2?'#7b554934':'#fffff597',x,y,r(.5,2),r(.7,3))
  }
  return (swatches[key]=g.canvas)
}
export function ground(p,w,d,x,z,key,color,y=0,repeat=5){
  const map=tex(wash(key)).clone();map.repeat.set(w/repeat,d/repeat);map.needsUpdate=true
  const obj=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,color}),x,y,z)
  obj.rotation.x=-PI/2;return obj
}
const shade=canvas(128)
const grad=shade.createRadialGradient(64,64,3,64,64,63)
grad.addColorStop(0,'#1b3037e0');grad.addColorStop(.58,'#162038a0');grad.addColorStop(1,'#14182e00')
rect(shade,grad,0,0,128,128)
export function shadow(p,x,z,w,d,a=.6,y=.026){
  let s=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex(shade.canvas),transparent:true,opacity:a,depthWrite:false}),x,y,z)
  s.rotation.x=-PI/2;return s
}

// Small static structures share one set of vertex colours and normals.
const box=new T.BoxGeometry(),up=vec(0,1,0),white=new T.MeshLambertMaterial({vertexColors:true})
export function build(p) {
  const pos=[],cols=[],norm=[],ids=[],obj=new T.Object3D(),v=vec()
  const color=new T.Color(),ref=new T.Matrix3()
  function push(c,w,h,d,x,y,z,rz=0,rx=0,quat=null,geo=box){
    color.set(c);obj.scale.set(w,h,d);obj.position.set(x,y,z)
    if(quat)obj.quaternion.copy(quat)
    else obj.rotation.set(rx,0,rz)
    obj.updateMatrix();ref.getNormalMatrix(obj.matrix)
    const start=pos.length/3,attr=geo.attributes
    for(let i=0;i<attr.position.count;i++){
      v.fromBufferAttribute(attr.position,i).applyMatrix4(obj.matrix);pos.push(v.x,v.y,v.z)
      v.fromBufferAttribute(attr.normal,i).applyNormalMatrix(ref);norm.push(v.x,v.y,v.z)
      cols.push(color.r,color.g,color.b)
    }
    for(const n of geo.index.array)ids.push(start+n)
  }
  function beam(c,width,a,b,depth=width){
    const u=vec(...a),v=vec(...b),axis=v.clone().sub(u),mid=u.add(v).multiplyScalar(.5)
    push(c,width,axis.length(),depth,mid.x,mid.y,mid.z,0,0,new T.Quaternion().setFromUnitVectors(up,axis.normalize()))
  }
  function end(){
    const geo=new T.BufferGeometry()
    for(const [name,data] of [['position',pos],['normal',norm],['color',cols]])geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
    geo.setIndex(ids);return mesh(p,geo,white)
  }
  return {box:push,beam,end}
}
const flowers=new Map()
function patch(seed,tall){
  const key=seed+10*tall
  if(flowers.has(key))return flowers.get(key)
  const g=canvas(512,192),r=rng(seed*39)
  for(let i=0;i<350;i++){
    const x=r(18,490),y=r(tall?31:65,156),u=x+r(-38,38),w=r(1,5)
    const leaf=['#678a31','#80a336','#abbe3e','#d2d44b','#b9ce50','#527d33'][i%6]
    pathLeaf(g,x,u,y,w,leaf,201-r(0,25)-.00025*(x-256)**2)
    if(i%9===1){
      const size=r(3.1,7.8)
      for(let j=0;j<5;j++)oval(g,i%4?'#fff9d8':seed%2?'#ff8b67':'#ffc83a',u+cos(TAU*j/5)*size,y+sin(TAU*j/5)*size,size*.85,size*.65,j*TAU/5)
      oval(g,'#eeb12b',u,y,size*.56)
    }
  }
  flowers.set(key,g.canvas);return g.canvas
}
function pathLeaf(g,x,u,y,w,col,bottom){
  g.fillStyle=col;g.beginPath();g.moveTo(x-w,bottom);g.quadraticCurveTo(x,y+21,u,y);g.quadraticCurveTo(x+2*w,y+21,x+w,bottom);g.fill()
}

export function woodland(root,seed){
  const r=rng(seed),list=[]
  function plant(src,x,z,w,h,y,tilt) {
    const m=mesh(root,new T.PlaneGeometry(w,h).translate(0,h/2,0),new T.MeshBasicMaterial({map:tex(src),alphaTest:.37,side:T.DoubleSide}),x,y,z)
    list.push([m,tilt,r(0,TAU)])
    return m
  }
  function tree(x,z,h,key='lime',bush=false,y=0) {
    const width=h*(bush?1.72:.835)
    let obj=plant(treePainting(key,Math.floor(r(1,4)),bush),x,z,width,h,y-.023,bush?.015:.009)
    if(z>-28)shadow(root,x+h*.1,z,width*(bush?1.25:1.55),h*.52,.48,y+.021)
    return obj
  }
  function meadow(x1,x2,z1,z2,n,h=.28,y=0){
    for(let i=0;i<n;i++){
      const x=r(x1,x2),z=r(z1,z2),a=h*r(.56,1.38)
      plant(patch(Math.floor(r(1,5)),h>.22),x,z,a*2.7,a,y-.012,.085)
    }
  }
  function breeze(t,cam){
    for(const [m,k,s] of list){
      m.rotation.order='YXZ'
      m.rotation.y=cam.rotation.y
      m.rotation.z=k*(.4+sin(t*2.1+s*.93)+.4*sin(3.7*t+s))
    }
  }
  return {tree,meadow,breeze}
}
