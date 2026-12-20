import * as T from './three.js'
import {cow} from './cattle.js'
import {calendar} from './calendar.js'
import {PI, sin,cos,abs,pow,mix,clamp,ease,rng} from './paint.js'
import {vec,group,mesh,tex,wash,ground,build,woodland,shadow} from './garden.js'
import {home} from './home.js'
import {volvo} from './volvo.js'
import {occupants} from './passengers.js'

function travellers(){
  const car=volvo()
  const animate=occupants(car.root),drive=car.drive
  car.drive=(distance,t,steer=0,lights=true,glance=0)=>{
    drive(distance,t,steer,lights);animate(t,glance)
  }
  return car
}

function set(fog,near,far){
  const scene=new T.Scene()
  const light=new T.DirectionalLight('#fff1d2',1.7)
  light.position.set(-5,9,4)
  scene.add(new T.HemisphereLight('#fffaf1','#dfdcff',1.8),light)
  if(fog)scene.fog=new T.Fog(fog,near,far)
  return scene
}

function winter(){
  const scene=set(),book=calendar()
  scene.add(book.root)
  return {scene,pose(t,a,cam){
    book.update(t,a);cam.position.set(0,0,9);cam.lookAt(0,0,0)
    cam.fov=39;return [534,0]
  }}
}
function lane(root,z,width,length,suburb){
  ground(root,length,width,0,z,'road',suburb?'#928887':'#79787c',.009,6)
  const b=build(root)
  for(const s of [-1,1]){
    const Z=z+s*width/2
    b.box('#c9b9a2',length,.056,.21,0,.01,Z)
    if(suburb){
      for(let x=-length*.5;x<length*.5;x+=1.2)b.box('#998877',.018,.059,.21,x,.01,Z)
    }else{
      b.box('#ffeaba',length,.008,.092,0,.018,Z-.25*s)
    }
  }
  if(!suburb)for(let x=-length/2;x<length/2;x+=4.5)b.box('#fff3cf',2,.008,.1,x,.019,z)
  b.end()
}
function suburb(){
  const scene=set('#f8ebd1',25,78),b=woodland(scene,31),r=rng(97)
  scene.add(home())
  ground(scene,110,80,0,-12,'grass','#a9c45e')
  lane(scene,11.3,6.6,64,true)
  for(let i=0;i<30;i++)b.tree(r(-31,31),r(-21,-10),r(7,15),i%2?'oak':'lime')
  for(let i=0;i<16;i++){
    const s=i%2?-1:1
    b.tree(s*r(10,26),r(-5,4),r(6,11),i%3?'apple':'lime')
    b.tree(s*r(8.7,22),r(2.5,6),r(1.48,2.4),'oak',true)
  }
  b.tree(8.96,2,8.9,'pink');b.tree(-9.7,.1,10,'lime')
  b.tree(-8.73,3.8,2.1,'pink',true)
  for(let i=0;i<7;i++)b.tree(-8.36,.7*i,1.42,'oak',true)
  for(let s of [-1,1]){
    b.meadow(s*8,s*17,5.6,7.85,33,.34)
    b.meadow(s*2,s*10,14.7,16,24,.24)
  }
  b.meadow(2.6,8,2.1,7.55,18,.16)
  shadow(scene,1,1.2,17,4,.28)
  const car=travellers();scene.add(car.root)
  return {scene,pose(elapsed,a,cam){
    // Cut in for a shared smile while still parked, then back out to the drive.
    const inset=elapsed>=1.72&&elapsed<4.75
    const t=Math.max(0,elapsed-4.1)
    const u=Math.max(0,t-.65),d=u<2.8?.64*u*u:5.0176+(u-2.8)*3.584
    const turn=clamp((d-4)/6.44)*PI/2
    const x=-5+(1-cos(turn))*4.1+Math.max(0,d-10.44),z=3+Math.min(d,4)+4.1*sin(turn)
    car.root.position.set(x,.016,z);car.root.rotation.y=turn-PI/2
    const closeTime=elapsed-1.72
    const glance=ease(.4,1.05,closeTime)-ease(1.86,2.52,closeTime)
    car.drive(d,elapsed,(ease(3,5,d)-ease(9.4,11,d))*.51,elapsed>4.5,glance)
    if(inset){
      const pan=ease(0,3.35,closeTime)
      cam.position.set(x+mix(-.11,.087,pan),1.326,z+mix(2.83,2.43,pan))
      cam.lookAt(x,1.209,z+.09)
      cam.fov=360/PI*Math.atan(Math.max(.337,.622/a)/2.45)
      b.breeze(elapsed,cam);return [410,0]
    }
    const f=ease(.55,5.6,t),track=ease(0,10.96,elapsed),narrow=1-ease(.55,1.5,a)
    const dist=mix(18,9.15,f)+narrow*mix(16,6.6,f)
    const focusX=mix(-.55-.29*narrow,x+.74-.57*narrow,f)
    cam.position.set(mix(-8.4,5.8,track)+.68*x*f,mix(4.5,1.92,f)+narrow*1.52,dist+z*f)
    cam.lookAt(focusX,mix(3.1,1.39,f)+.56*narrow,z*f+1.82*(1-f))
    cam.fov=mix(36.8,32.5,f)+narrow*10
    b.breeze(elapsed,cam);return [393,-track*102]
  }}
}
function crossing(){
  const scene=set('#d3edea',68,168),car=travellers(),b=build(scene)
  scene.add(car.root)
  ground(scene,360,12,0,0,'road','#7d8182',.003,7)
  b.box('#92979a',360,1.24,12.25,0,-.64,0)
  for(let side of [-1,1]){
    b.box('#f3e5cd',360,.21,.38,0,.1,side*5.87)
    for(let i=0;i<3;i++)b.box(i===2?'#e7e5d8':'#97a5ae',360,.052,.082,0,.42+i*.26,side*5.9)
    b.box('#405874',360,.23,.14,0,-.51,side*6.13)
    for(let x=-157;x<160;x+=4.5)b.box('#89969b',.064,.91,.068,x,.47,side*5.9)
    for(let x=-157;x<160;x+=5)b.box('#fff8dc',2.5,.015,.1,x,.013,side*3.23)
    for(const z of [.99,5.56])b.box('#fffbe5',360,.011,.115,0,.012,side*z)
    b.box('#b3b0a7',360,.52,.34,0,.26,.69*side)
  }
  for(const x of [-112,-32,48,128]){
    b.box('#fff6de',1.68,46,2.3,x,7,0)
    b.box('#c4cbcc',.89,41,2.45,x,9,0)
    b.box('#798b9a',.19,40,2.54,x,9,0)
    b.box('#bd4a3e',.4,.32,.4,x,30,0)
    for(let i=0;i<13;i++)for(let s of [-1,1]){
      const end=x+s*(5.1+2.89*i)
      b.beam('#fffcef',.109,[x,15.2+i*1.18,0],[end,.4,0])
      b.beam('#8e99a1',.19,[end-s*.78,1.02,0],[end,.44,0])
    }
  }
  b.end()
  return {scene,pose(t,a,cam){
    const u=clamp(t/5.9),p=ease(.25,5.84,t),n=1-ease(.54,1.48,a)
    const x=40-t*12.32
    car.root.position.set(x,.017,2.25);car.root.rotation.y=PI;car.drive(12.32*t,t)
    const d=mix(10.3,24,p)*(1+.59*n)
    cam.position.set(x+mix(-6,6,p),mix(2.47,6.9,p)*(1+.42*n),2.25+d)
    cam.lookAt(x-.67,1.68+p*2.7,2.25)
    cam.fov=30.5+n*11
    return [417-56*p,220*(u-.5)]
  }}
}


function farmBuilding(parent,x,z,y,w,h,coat,roof,shed=false,angle=0) {
  const p=group(parent,x,y,z),k=build(p)
  p.rotation.y=angle
  const depth=5.8,rise=2.1
  const walls=new T.MeshLambertMaterial({color:coat,map:tex(wash('stone'),3,1)})
  mesh(p,new T.BoxGeometry(w,h,depth),walls,0,h/2,0)
  const shape=new T.Shape()
  shape.moveTo(-2.9,0);shape.lineTo(0,rise);shape.lineTo(2.9,0)
  let g=mesh(p,new T.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}),new T.MeshLambertMaterial({color:'#ddc39d'}),-w*.5,h,0)
  g.rotation.y=PI/2
  for(const s of [-1,1]){
    let m=mesh(p,new T.BoxGeometry(w+.44,.16,3.98),new T.MeshLambertMaterial({color:roof,map:tex(wash('tile'),3,1)}),0,h+1.02,1.51*s)
    m.rotation.x=s*.615
  }
  k.box('#604a41',w+.12,.14,.19,0,h-.065,2.95)
  k.box('#af7356',w+.6,.22,.21,0,h+rise+.09,0)
  const n=Math.floor(w/2.98)
  for(let i=0;i<n;i++){
    const X=w*((i+.5)/n-.5)
    if(i===Math.floor(n/2)){
      const bw=shed?2.74:1.26,bh=shed?3:2.35
      k.box('#4c4041',bw+.34,bh+.21,.16,X,bh*.5,2.95)
      k.box('#bfc0a1',bw+.64,.23,.17,X,bh+.14,2.93)
      for(let j=0;j<10;j++)k.box(shed?'#8f3d2e':'#477573',bw*.097,bh,.076,X+bw*(j-4.5)/10,bh/2,3.042)
      for(const s of [-1,1]){
        k.box('#473a36',bw*.502,.082,.08,X+s*bw*.25,.38,3.12)
        k.box('#473a36',bw*.502,.082,.08,X+s*bw*.25,bh-.38,3.12)
        if(shed)k.beam('#b06343',.12,[X,.43,3.09],[X+s*bw*.49,bh-.38,3.09])
      }
      continue
    }
    const Y=h*.59
    k.box('#957758',1.45,1.79,.15,X,Y,2.94)
    k.box('#ffedca',1.19,1.57,.14,X,Y,2.99)
    k.box('#3a5361',1.07,1.43,.16,X,Y,3.02)
    k.box('#fff2d6',.054,1.45,.06,X,Y,3.115)
    k.box('#fff2d6',1.08,.063,.06,X,Y,3.115)
    k.box('#ceb69a',1.54,.18,.38,X,Y-.83,3.01)
  }
  if(!shed){
    k.box('#d0b894',1.03,1.9,.8,-w*.4,h+rise+.06,0)
    k.box('#917161',1.24,.19,1.04,-w*.4,h+rise+1,0)
    for(let d of [-.25,.25])k.box('#a85b3e',.27,.46,.27,-w*.4+d,h+rise+1.21,0)
  }
  k.end();shadow(p,0,2,w*1.6,7,.54)
}
function mill(scene,x,y,z){
  const p=group(scene,x,y,z),wood=build(p)
  p.scale.setScalar(.79)
  mesh(p,new T.CylinderGeometry(1.42,2.45,7.36,20),new T.MeshLambertMaterial({map:tex(wash('stone')),color:'#fffbed'}),0,3.68,0)
  mesh(p,new T.ConeGeometry(1.83,1.97,16),new T.MeshLambertMaterial({color:'#715647'}),0,8.2,0)
  wood.box('#573f32',1.03,2.07,.6,0,1.07,2.18)
  wood.box('#57403b',.7,1.1,.5,0,4.14,1.87);wood.end()
  const sail=group(p,0,7.11,2.45),b=build(sail)
  for(let i=0;i<4;i++){
    const a=PI*.5*i
    const point=(u,v)=>[u*cos(a)+v*sin(a),u*sin(a)-v*cos(a),0]
    b.beam('#604131',.19,point(0,0),point(5.85,0))
    b.beam('#885440',.11,point(1.58,1.02),point(5.85,1.02))
    b.beam('#fff3d4',.89,point(1.65,.53),point(5.85,.53),.08)
    for(let j=0;j<9;j++)b.beam('#986348',.07,point(1.66+j*.52,0),point(1.66+j*.52,1.09),.11)
  }
  b.end();return sail
}
function fence(p,left,right,z,h=1.08,gate=false){
  const obj=build(p)
  for(let x=left;x<right+.01;x+=2.2){
    obj.box('#805838',.134,h+.04,.14,x,h/2,z)
    obj.box('#e0b784',.15,.049,.156,x,h+.025,z)
  }
  for(const Y of [.36,.81])obj.box('#ae764a',right-left,.125,.064,(left+right)*.5,h*Y,z+.064)
  if(gate)for(let x=left;x<right-2;x+=2.2)obj.beam('#9b663b',.1,[x,h*.36,z],[x+2.2,h*.81,z],.05)
  obj.end()
}
function fife(){
  const scene=set('#f5efd7',18,103),r=rng(44),p=woodland(scene,14),car=travellers()
  scene.add(car.root)
  ground(scene,190,126,0,-36,'grass','#acc34e')
  lane(scene,0,6.7,180,false)
  const hill=(x,z)=>Math.min(1,Math.max(0,(-z-4)/21))*(3.25+1.24*sin(x*.084)+2.17*cos(z*.183+x*.043))
  const geo=new T.PlaneGeometry(200,88,120,91);geo.rotateX(-PI*.5);geo.translate(0,-.013,-48)
  const pos=geo.attributes.position,cols=[]
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),h=hill(x,z),stripe=z+sin(.119*x)*2
    pos.setY(i,h+.015)
    const c=new T.Color(stripe>-11?'#b4c850':stripe>-19?'#ffe03b':stripe>-27?'#a1be46':stripe>-43?'#eed555':stripe>-51?'#76ab45':'#9daf43')
    c.multiplyScalar(.94+r(-.06,.08)+sin(.23*x+.34*z)*.081);cols.push(c.r,c.g,c.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
  const field=tex(wash('gold'),27,14)
  mesh(scene,geo,new T.MeshBasicMaterial({map:field,vertexColors:true}))
  const sail=mill(scene,1,hill(1,-24)-.4,-24)
  for(let i=0;i<6;i++){
    let x=i*11-42,z=-38-r(0,5)
    if(i!==4)farmBuilding(scene,x,z,hill(x,z)-1,r(7,11),r(2.9,4),'#fffce7',i%3?'#ac4e31':'#546068',false,r(-.25,.29))
  }
  for(let i=0;i<54;i++){
    let x=r(-60,60),z=r(-57,-29);p.tree(x,z,r(4,11),i%2?'oak':'lime',false,hill(x,z)-.5)
  }
  for(let i=-25;i<25;i++){
    let x=i*1.87,z=-18-sin(.119*x)*2;p.tree(x,z,r(1.2,2.12),'apple',true,hill(x,z)-.27)
  }
  for(let [x,z] of [[-25,-7],[-13,-11],[13,-14],[24,-9],[29,-8]])p.tree(x,z,r(5.5,9.3),'lime',false,hill(x,z)-.29)
  fence(scene,-55,55,-4,.99)
  p.meadow(-40,40,-4.28,-3.47,105,.48)
  p.meadow(-34,34,3.5,6.8,130,.62)
  for(let x of [-25.12,23.3])p.tree(x,6.6,8.35,'apple')
  return {scene,pose(t,a,cam){
    const u=t/5.5,m=1-ease(.53,1.4,a),x=-25+t*9.15
    car.root.position.set(x,.016,-1.23);car.drive(t*9.15,t)
    cam.position.set(x+mix(6,-6,u),2.56+sin(u*PI)*.99+1.6*m,10.6+sin(PI*u)*8+5*m)
    cam.lookAt(x+.44,1.76+sin(u*PI)*1.99+.43*m,-1.45)
    cam.fov=37.8+6*m
    p.breeze(t,cam);sail.rotation.z=t*.69+.45
    return [409-21*sin(u*PI),120-u*240]
  }}
}
function butterfly(parent){
  const b=group(parent),wings=[]
  for(let d of [-1,1]){
    const wing=group(b)
    for(let j=0;j<2;j++){
      const geo=new T.SphereGeometry(1,14,9)
      const m=mesh(wing,geo,new T.MeshBasicMaterial({color:j?'#f68d2c':'#ffb329'}),.044*d,0,j?-.019:.018)
      m.scale.set(j?.039:.053,.005,.03)
      m.rotation.y=(j?-.37:.38)*d
      const spot=mesh(wing,geo,new T.MeshBasicMaterial({color:'#ffef9a'}),.053*d,.004,j?-.023:.02);spot.scale.set(.016,.004,.014)
    }
    wings.push(wing)
  }
  return (t,x,y,z)=>{
    b.position.set(x,y,z);b.rotation.set(.33,.31*sin(t*3),.12*sin(t*6))
    wings[0].rotation.z=-(wings[1].rotation.z=.76+.62*sin(t*26))
  }
}
function farm(){
  const scene=set('#fff5d9',10,55),r=rng(76),p=woodland(scene,47),car=travellers()
  scene.add(car.root)
  ground(scene,120,100,0,-24,'grass','#b0cc60')
  ground(scene,87,5.9,0,-5.57,'track','#e0bc8d',.01)
  farmBuilding(scene,-4.92,-13.72,0,15,4,'#fff0cc','#a74e34',true)
  farmBuilding(scene,9,-14,0,10.7,3.48,'#fffada','#545763',false,-.22)
  farmBuilding(scene,-17,-11,0,9,3.1,'#efe0b3','#665757',false,.48)
  for(let i=0;i<26;i++)p.tree(r(-31,29),r(-30,-18),r(7,15),i%2?'oak':'lime')
  // A low hedge and a row of flowers soften the stone at the stable wall.
  for(let i=0;i<11;i++)p.tree(-2.75+i*.53,-10.16,.77+.15*sin(i*7),'apple',true)
  p.meadow(-2.5,2.7,-10,-9.4,22,.58)
  p.tree(3,-9.6,7.2,'lime');p.tree(-12,-9,7,'apple')
  p.tree(6,-1.6,6.2,'pink');p.tree(5.4,-1.64,1.42,'oak',true)
  fence(scene,-24.4,-9,-2.36,1.01)
  fence(scene,-4.6,19.6,-2.36,1.01)
  fence(scene,-9,-4.6,-2.25,1.2,true)
  const cows=[cow(1),cow(2),cow(3)]
  for(let c of cows)scene.add(c.root)
  cows[0].root.position.set(0,.01,1.37);cows[0].root.rotation.y=-.09
  cows[1].root.position.set(-3.55,.007,-.44);cows[1].root.rotation.y=-.38
  cows[2].root.position.set(3.43,.007,-.3);cows[2].root.rotation.y=.18;cows[2].root.scale.set(-.84,.84,.84)
  p.meadow(-9,9,-2.25,-1.65,66,.31)
  p.meadow(-6,5,-1.52,2.16,82,.15)
  p.meadow(-6,4,2.36,3.36,62,.32)
  p.meadow(-2,3,3.36,5.25,39,.33)
  const flutter=butterfly(scene)
  return {scene,pose(t,a,cam){
    const u=ease(.17,4.9,t),m=1-ease(.51,1.56,a),k=ease(2.35,7.52,t)
    const d=7.65*(1-pow(1-clamp(t/3.96),1.81))
    car.root.position.set(-12.2+d,.014,-5.06);car.drive(d,t,0,t<4.2)
    cows[0].animate(t,ease(3.24,4.47,t));cows[1].animate(t+.86,.65*ease(1.88,3.1,t));cows[2].animate(t+4.8,1-ease(1.25,3.8,t))
    const approach=ease(3.5,6.56,t)-ease(7.5,8.88,t)
    flutter(t,mix(2.22+.58*sin(t*3),.89,approach),mix(1.84+.23*sin(t*5),1.56+.04*cos(t*4),approach),mix(1.16,2.01,approach))
    const focusX=mix(-7.64-2.42*m,.45,u)+k*.16
    cam.position.set(mix(-7.3,1.41,u)+k*.07,mix(2.94,1.46,k)+.57*m*(1-k),mix(10.47,5.08,k)+m*(4.4-3.18*k))
    cam.lookAt(focusX,mix(2.28,1.02,k),mix(-4.33,1.47,u))
    cam.fov=31.3+11.5*m
    p.breeze(t,cam)
    return [403-(1-k)*43,74-115*u]
  }}
}
export const scenes=[
  {id:'loch',start:0,create:winter},
  {id:'home',start:9.2,create:suburb},
  {id:'bridge',start:19.85,create:crossing},
  {id:'fields',start:25.75,create:fife},
  {id:'farm',start:31.25,create:farm}
]
