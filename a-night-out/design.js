import * as T from './three.js'
import {RoundedBoxGeometry} from './round.js'
import {vec,tex,mesh} from './garden.js'
import {PI,canvas,rect,oval,rng,sin,cos,gradient} from './paint.js'

export function shot(cam,pos,point,height,width){
  cam.position.set(...pos)
  cam.lookAt(...point)
  const d=cam.position.distanceTo(vec(...point))
  cam.fov=360/PI*Math.atan(Math.max(height,width/cam.aspect)/(2*d))
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
export function set(ambient,floor,fill,key,source,power,rim='#ffcd89',bounce=1.6){
  const scene=new T.Scene()
  const main=new T.DirectionalLight(key,power)
  main.position.set(...source)
  const kick=new T.DirectionalLight(rim,bounce)
  kick.position.set(6,5,-4)
  scene.add(new T.HemisphereLight(ambient,floor,fill),main,kick)
  return scene
}
const materials=new Map()
export function paint(color){
  if(typeof color==='object')return color
  if(!materials.has(color))materials.set(color,new T.MeshLambertMaterial({color}))
  return materials.get(color)
}
export function plank(root,c,x,y,z,w,h,d,r=.02){
  return mesh(root,new RoundedBoxGeometry(w,h,d,2,r),paint(c),x,y,z)
}
const orb=new T.SphereGeometry(1,16,12)
export function ball(root,c,x,y,z,w,h=w,d=w){
  const o=mesh(root,orb,paint(c),x,y,z);o.scale.set(w,h,d);return o
}
export function rod(root,c,x,y,z,top,bottom,h,n=20){
  return mesh(root,new T.CylinderGeometry(top,bottom,h,n),paint(c),x,y,z)
}
export function cord(root,c,a,b,r=.01){
  const A=vec(...a),B=vec(...b),dir=B.clone().sub(A),mid=A.add(B).multiplyScalar(.5)
  const m=rod(root,c,mid.x,mid.y,mid.z,r,r,dir.length(),12)
  m.quaternion.setFromUnitVectors(vec(0,1,0),dir.normalize());return m
}
export function decal(root,s,x,y,z,w,h,alpha=false){
  const map=tex(s);map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  return mesh(root,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:alpha,depthWrite:!alpha}),x,y,z)
}
const halo=canvas(128),fog=halo.createRadialGradient(64,64,0,64,64,64)
for(const [i,c] of [[0,'#ffffffe8'],[.15,'#ffffff95'],[.42,'#ffffff39'],[1,'#ffffff00']])fog.addColorStop(i,c)
rect(halo,fog,0,0,128,128)
export function glow(root,x,y,z,w,h,color='#ffb346',opacity=.6){
  const m=new T.Sprite(new T.SpriteMaterial({map:tex(halo.canvas),color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  m.position.set(x,y,z);m.scale.set(w,h,1);root.add(m);return m
}
export function lettering(g,word,x,y,width,height,font='900 100px Arial, sans-serif',color='#fff1cc',spacing=0){
  g.save();g.fillStyle=color;g.textAlign='center';g.textBaseline='alphabetic'
  g.font=font
  g.letterSpacing=spacing+'px'
  const box=g.measureText(word)
  const a=box.actualBoundingBoxAscent||74,b=box.actualBoundingBoxDescent||0
  g.translate(x,y);g.scale(width/box.width,height/(a+b))
  g.fillText(word,0,(a-b)/2);g.restore()
}
const random=rng(529)
const lights=Array.from({length:110},()=>[random(),random(),random(.5,1.8),random(0,12)])
export function dust(g,w,h,t){
  for(const [x,y,a,s] of lights){
    oval(g,'#fff0c358',w*((x+.007*t*a)%1),h*((y+.012*t*a+.023*cos(t+s))%1),a*h/920)
  }
}
export function twilight(g,w,h,t,night=false){
  rect(g,night?gradient(g,0,h,'#142240','#33518a','#c47a87'):gradient(g,0,h*.84,'#29346b','#6878aa','#f29887','#ffdb9c'),0,0,w,h)
  for(const [x,y,a,s] of lights) {
    if(y<.48)oval(g,'#fffae7ad',x*w,y*h,a*(.77+.22*sin(t*2+s))*h/870)
    else oval(g,'#ffc3991a',(((x+t*.002*a)%1)*1.2-.1)*w,h*(y-.3),w*a*.13,h*a*.005,-.02)
  }
}
