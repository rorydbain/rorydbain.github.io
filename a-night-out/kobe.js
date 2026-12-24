import * as T from './three.js'
import {group,mesh,tex,shadow} from './garden.js'
import {canvas,oval,TAU,sin,cos,ease,clamp} from './paint.js'

// Millimetres in the sculpt, metres in the scene. Each joint has its own
// batch, including the painted markings and little glints in his eyes.
const clay=new T.MeshLambertMaterial({vertexColors:true})
const white=new T.Color('#fff3d4'),tan=new T.Color('#ee9135'),rust=new T.Color('#b54e24')
const dark='#2a1b22',sock='#fff1d2'
const rose=new T.Color('#ffb898'),chocolate=new T.Color('#7f4426')
const sides=[-1,1]
function sculpt(parent){
  const pos=[],norm=[],col=[],idx=[],v=new T.Vector3(),c=new T.Color()
  function add(shape,color){
    const attrs=shape.attributes,k=pos.length/3,solid=typeof color!=='function'
    if(solid)c.set(color)
    for(let i=0;i<attrs.position.count;i++){
      v.fromBufferAttribute(attrs.position,i)
      pos.push(v.x,v.y,v.z)
      if(!solid)color(c,v.x,v.y,v.z)
      col.push(c.r,c.g,c.b)
      v.fromBufferAttribute(attrs.normal,i)
      norm.push(v.x,v.y,v.z)
    }
    for(const n of shape.index.array)idx.push(k+n)
  }
  function egg(color,x,y,z,w,h,d,roll=0,yaw=0,pitch=0){
    const detail=Math.max(w,h,d)>32?24:14
    add(new T.SphereGeometry(1,detail,detail/2).scale(w,h,d).rotateX(pitch).rotateZ(roll).rotateY(yaw).translate(x,y,z),color)
  }
  function line(color,r,points,n=12){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    add(new T.TubeGeometry(path,n,r,7),color)
  }
  // Loft horizontal sections [height, x, z, half width, half depth].
  function shape(color,rows,n=32,steps=3){
    const a=[],b=[],last=rows.length-1
    for(let i=0;i<=last*steps;i++){
      const l=Math.floor(i/steps),u=i/steps-l
      const [y,x,z,w,d]=rows[l].map((q,j)=>{
        const p=rows[Math.max(l-1,0)][j],r=rows[Math.min(last,l+1)][j],s=rows[Math.min(last,l+2)][j]
        return q+.5*u*(r-p+u*(2*p-5*q+4*r-s+u*(3*(q-r)+s-p)))
      })
      for(let j=0;j<n;j++){
        const angle=j/n*TAU
        a.push(x+w*sin(angle),y,z+d*cos(angle))
        if(i>0){
          const k=(i-1)*n+j,h=(i-1)*n+(j+1)%n
          b.push(k,h,k+n,h,h+n,k+n)
        }
      }
    }
    const geo=new T.BufferGeometry()
    geo.setIndex(b);geo.setAttribute('position',new T.Float32BufferAttribute(a,3))
    geo.computeVertexNormals();add(geo,color)
  }
  function finish(){
    const geo=new T.BufferGeometry()
    for(const [name,data] of [['position',pos],['normal',norm],['color',col]])geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
    geo.setIndex(idx);mesh(parent,geo,clay)
  }
  return {egg,shape,line,add,finish}
}

function curlyTail(parent){
  const tail=group(parent,88,103,-145),f=sculpt(tail)
  const knots=[[0,0,0],[90,24,-19],[139,126,-15],[216,155,8],[255,95,25],[208,48,38],[173,69,43],[172,93,42]]
  const path=new T.CatmullRomCurve3(knots.map(a=>new T.Vector3(...a)))
  const g=new T.TubeGeometry(path,58,1,24)
  const a=g.attributes.position
  for(let i=0;i<=58;i++){
    const u=i/58,ctr=path.getPointAt(u)
    const r=(35+26*sin(3.21*u))*(1-ease(.75,1,u))
    for(let j=0;j<=24;j++){
      const k=i*25+j
      const p=new T.Vector3().fromBufferAttribute(a,k).sub(ctr).multiplyScalar(r).add(ctr)
      a.setXYZ(k,p.x,p.y,p.z)
    }
  }
  g.computeVertexNormals()
  f.add(g,(c,x,y,z)=>c.copy(tan).lerp(white,ease(25,70,z)*ease(231,162,x)*.88+.06))
  f.finish()
  return tail
}

function chest(root){
  const f=sculpt(root)
  f.shape((c,x,y,z)=>{
    const bib=91+29*sin(y*.022)+13*cos(.048*y)-Math.abs(x)
    c.copy(rust).lerp(tan,ease(-150,93,z)).lerp(white,ease(-11,11,bib)*ease(51,85,z)).multiplyScalar(.77+.23*ease(0,160,y))
  },[[9,0,-34,73,125],[46,0,-45,131,164],[132,0,-58,153,190],
    [232,0,-21,139,166],[319,0,4,144,153],[374,0,29,127,123],[460,0,42,112,106],[499,0,47,45,57]],54,5)
  for(const s of sides){
    f.egg((c,x,y,z)=>c.copy(tan).lerp(rust,ease(142,-29,y)*.62),s*127,111,-54,81,111,135,-s*.145,0,-.17)
    f.egg('#f2c385',s*163,36,37,48,34,98,0,s*.14)
    f.egg(sock,s*175,27,118,45,25,48)
    f.shape((c,x,y,z)=>c.copy(tan).lerp(white,Math.max(ease(141,119,y+5*sin(x*.13)),ease(78,61,Math.abs(x)))),[
      [16,s*92,178,28,34],[77,s*92,147,41,43],[176,s*87,114,42,48],
      [225,s*94,73,52,69],[292,s*89,47,58,78],[354,s*79,23,42,63],[374,s*71,12,0,0]],28)
    f.egg(sock,s*92,39,189,51,38,61)
    for(let t=-1;t<=1;t++){
      f.egg(sock,s*92+26*t,26,226-8*t*t,23,24,33)
      f.egg('#f6dcb1',s*177+22*t,21,145-5*t*t,17,17,24)
    }
    shadow(root,s*94,187,190,224,.8,4)
    shadow(root,s*163,66,164,309,.66,3)
  }
  shadow(root,0,-35,577,621,.9,2)
  f.shape('#146264',[[348,0,24,132,137],[352,0,24,141,141],[391,0,27,139,139],[394,0,27,133,133]],48,2)
  f.add(new T.RingGeometry(108,133,48).rotateX(-Math.PI/2).translate(0,394,27),'#144f57')
  for(const y of [352,386])f.add(new T.TorusGeometry(139,2.4,7,48).rotateX(Math.PI/2).translate(0,y,26),'#50bbb0')
  f.add(new T.TorusGeometry(13,3,7,24).rotateX(-.52).translate(0,352,170),'#fac865')
  f.finish()
  const tag=group(root,0,342,174)
  const medal=sculpt(tag)
  medal.egg('#cc7a28',0,-32,0,39,39,6)
  medal.add(new T.TorusGeometry(36,2.4,7,40).translate(0,-32,3),'#ffdf95')
  medal.finish()
  const g=canvas(256)
  oval(g,'#ffd57b',128,128,127)
  g.fillStyle='#552d1c';g.textAlign='center';g.font='900 69px Arial, sans-serif'
  g.fillText('KOBE',128,151,213)
  for(const y of [51,205])oval(g,'#99572c',128,y,9)
  mesh(tag,new T.CircleGeometry(33.9,48),new T.MeshBasicMaterial({map:tex(g.canvas)}),0,-32,6.2)
  return tag
}

function pointyEar(head,s){
  const e=group(head,104*s,91,-12)
  const f=sculpt(e)
  f.shape((c,x,y,z)=>c.copy(tan).lerp(rust,.15+.81*ease(35,120,y)).lerp(white,ease(11,49,z)*.4),[
    [-35,0,0,77,49],[16,5*s,0,67,48],[63,16*s,2,49,39],
    [113,29*s,10,26,25],[137,31*s,16,13,16],[144,30*s,18,0,0]])
  f.shape((c,x,y,z)=>c.set('#733529').lerp(rose,ease(112,38,y)),[
    [-8,6*s,35,32,14],[18,10*s,37,51,15],[61,18*s,35,35,12],
    [105,28*s,32,15,10],[124,31*s,30,0,0]])
  for(let i=-1;i<=1;i++)f.egg('#ffe8b7',s*(12+16*i),14-i*i*3,50,12,26-i*8,6,-s*(i*.58+.12))
  f.finish()
  return e
}

function eyes(head,s){
  const pivot=group(head,s*79,10,137)
  pivot.rotation.order='YZX'
  pivot.rotation.y=s*.398
  pivot.rotation.z=s*.21
  const iris=group(pivot),closed=group(pivot)
  const a=sculpt(iris),b=sculpt(closed)
  a.add(new T.SphereGeometry(1,32,20).scale(23.5,20,13).translate(0,1.5,3),
    (c,x,y,z)=>c.set('#23171d').lerp(chocolate,ease(-3,-16,y)*ease(2,7,z)))
  a.egg('#fffee7',-6,9,14.4,5,5,2)
  a.egg('#ffc778',8,-7,14.1,2.3,2.2,1.9)
  a.line(dark,2.7,[[-s*23,-1,4],[-s*11,17,7],[0,20,7],[s*17,15,7],[s*27,9,2]])
  a.finish()
  b.line(dark,3.8,[[-s*23,2,2],[-s*12,-5,4],[s*3,-7,5],[s*14,-6,5],[s*23,1,1]])
  b.finish()
  return (open,look)=>{
    iris.scale.y=Math.max(.035,open)
    iris.visible=open>.13;closed.visible=!iris.visible
    iris.position.x=-3*look
  }
}

function face(head){
  const f=sculpt(head)
  f.shape((c,x,y,z)=>{
    const ax=Math.abs(x)
    const edge=-24+21*Math.cos(ax*.032)+24*ease(139,174,ax)-y+1.6*cos(.38*x)
    c.copy(tan).lerp(rust,.42*ease(90,-118,z)+.13*ease(60,139,y))
    c.lerp(white,ease(-9,9,edge)*ease(-29,59,z))
  },[[-158,0,9,0,0],[-143,0,15,104,96],[-111,0,12,164,132],[-73,0,4,191,148],
      [-43,0,0,196,154],[2,0,0,182,154],[57,0,-1,167,146],[101,0,-5,137,123],
      [136,0,-6,82,84],[149,0,-6,0,0]],80,5)
  for(const s of sides){
    f.egg('#ffe8b7',s*77,54,129,27,13,10,-s*.2,s*.40)
    f.egg('#f7be92',s*126,-31,117,22,10,5,s*.16,s*.68)
  }
  // The muzzle narrows to the bridge of the nose.
  f.shape(sock,[[-108,0,151,1,1],[-92,0,163,62,47],[-62,0,157,92,60],
    [-41,0,164,79,61],[-13,0,170,59,45],[11,0,158,36,26],[28,0,135,12,5]],40)
  f.shape('#241c23',[[-46,0,217,5,4],[-39,0,224,20,16],[-16,0,224,38,21],[-6,0,223,31,16],[0,0,223,0,0]],32)
  f.egg('#796366',-7,-11,242,14,3,2)
  f.line(dark,2.4,[[0,-42,221],[0,-55,222],[0,-67,219]])
  for(const s of sides){
    f.egg('#0e0e16',s*23,-21,240,7,3.8,4,.26*s)
    f.line(dark,3.2,[[0,-65,219],[s*22,-74,214],[s*47,-74,206],[s*73,-65,194],[s*85,-54,179]])
    for(const [x,y,z] of [[43,-43,215],[55,-53,208],[63,-40,202]])f.egg('#b57544',s*x,y,z,2.4,2.4,3.8)
  }
  f.finish()
  const mouth=group(head,0,-69,216),m=sculpt(mouth)
  m.egg('#51252c',0,-7,-13,49,22,17)
  m.egg('#ef7573',0,-24,0,31,25,11)
  m.line('#bd4d55',1.8,[[0,-11,10],[0,-21,11],[0,-34,10]])
  m.finish()
  return mouth
}

export function kobe(){
  const root=new T.Group(),dog=group(root)
  dog.scale.setScalar(.001)
  const tag=chest(dog),tail=curlyTail(dog)
  const head=group(dog,0,572,48),mouth=face(head)
  const ears=sides.map(s=>pointyEar(head,s)),eyesets=sides.map(s=>eyes(head,s))
  head.rotation.order='YXZ'
  function pose(t,{look=0,tilt=0,pitch=0,wag=1,sleep=0,pant=0}={}){
    const awake=1-clamp(sleep),breath=sin(t*3.1),happy=clamp(pant)*awake
    const sniff=awake*ease(.7,1,sin(2.1*t))*sin(t*28)
    head.position.set(7*sin(look),572+breath*3+sniff*2-sleep*45,48+sleep*32+sniff*3)
    head.rotation.set(.34*sleep-pitch+.012*sniff-.015*breath,look+awake*.016*sin(2*t),tilt+.028*sin(2.4*t)+.18*sleep)
    const blink=Math.max(ease(.09,.013,Math.abs((t+.92)%3.62-1.6)),ease(.1,.02,Math.abs((t+.72)%5.08-3.1)))
    for(let i=0;i<2;i++){
      const s=sides[i],twitch=ease(.965,1,sin(2.78*t+s*1.14))*sin(t*31)*awake
      ears[i].rotation.set(-.03+.18*twitch,s*.16-.17*look,s*(-.078-.34*sleep+.061*twitch)-tilt*.23)
      eyesets[i](awake*(1-blink)*(.99-.11*happy),look)
    }
    mouth.visible=happy>.03
    mouth.scale.y=happy*(.99+.07*sin(14*t))
    tail.rotation.set(.06+.16*wag*awake*cos(10*t),.04+.48*wag*awake*sin(10*t),-.14+.08*wag*awake*sin(5*t))
    tag.rotation.z=.034*sin(t*3.1)+.09*look
    tag.rotation.x=-.04+.045*breath
  }
  pose(0)
  return {root,pose}
}
