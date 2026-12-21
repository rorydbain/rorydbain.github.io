import {yellow,black} from './kit.js'
import * as T from './three.js'
import {clamp, ease, mix, TAU, PI, sin, cos, rng} from './paint.js'

// Sculpt in millimetres. Raised strokes follow the skin around the cheek
// and brow so the profile reads even in the side-on fitting shots.
const soft = new T.MeshLambertMaterial({vertexColors:true, side:T.DoubleSide})
const sides = [-1,1]
const vec=(...p)=>new T.Vector3(...p)
const curve=points=>new T.CatmullRomCurve3(points.map(p=>vec(...p)))
function clay(){
  const p=[], c=[], ix=[], tint=new T.Color()
  function skin(col,n,m,point,loop=false){
    const offset=p.length/3, w=loop?n:n+1
    if(typeof col!=='function')tint.set(col)
    for(let j=0;j<=m;j++)for(let i=0;i<w;i++){
      const u=i/n,v=j/m,q=point(u,v)
      p.push(...q)
      if(typeof col==='function')col(tint,...q,u,v)
      c.push(tint.r,tint.g,tint.b)
      if(j<m&&i<n){
        const a=offset+j*w+i,b=a+1-(i+1===w?w:0)
        ix.push(a,b,a+w,b,b+w,a+w)
      }
    }
  }
  function bead(col,x,y,z,w,h,d,turn=0,tilt=0,n=14){
    const a=cos(turn),b=sin(turn),r=cos(tilt),s=sin(tilt)
    skin(col,n,Math.ceil(n*.62),(u,v)=>{
      const l=sin(v*PI), X=w*l*sin(TAU*u),Y=-h*cos(v*PI),Z=d*l*cos(TAU*u)
      const side=r*X-s*Y
      return [x+side*a+Z*b,y+r*Y+s*X,z-side*b+Z*a]
    },true)
  }
  function line(col,width,points,steps=10){
    const trail=curve(points),pipe=new T.TubeGeometry(trail,steps,width,6)
    const off=p.length/3, pos=pipe.attributes.position
    tint.set(col)
    for(let i=0;i<pos.count;i++){
      p.push(pos.getX(i),pos.getY(i),pos.getZ(i));c.push(tint.r,tint.g,tint.b)
    }
    for(const n of pipe.index.array)ix.push(off+n)
    pipe.dispose()
  }
  function geometry(){
    const shape=new T.BufferGeometry()
    shape.setAttribute('position',new T.Float32BufferAttribute(p,3))
    shape.setAttribute('color',new T.Float32BufferAttribute(c,3))
    shape.setIndex(ix)
    shape.computeVertexNormals()
    return shape
  }
  function finish(parent){
    const mesh=new T.Mesh(geometry(),soft)
    parent.add(mesh)
    return mesh
  }
  return {skin,bead,line,geometry,finish}
}

// Height, half width, forehead-to-chin contour, nape contour.
const skull=[
  [-147,.1,65,64],[-144,24,81,44],[-135,40,94,15],[-121,55,99,-31],
  [-97,77,100,-67],[-68,89,103,-89],[-40,97,105,-104],[-19,98,105,-110],
  [0,96,103,-113],[27,94,106,-114],[58,92,102,-111],[86,85,90,-96],
  [112,69,72,-79],[131,44,43,-55],[141,20,11,-27],[143,.1,-9,-10]
]
function contour(y){
  let i=0
  while(i+2<skull.length&&skull[i+1][0]<y)i++
  const a=skull[Math.max(0,i-1)],b=skull[i],c=skull[i+1],d=skull[Math.min(skull.length-1,i+2)]
  const step=c[0]-b[0],t=clamp((y-b[0])/step)
  return [1,2,3].map(j=>mix(b[j],c[j],t*t*(3-2*t))+
    step*t*(1-t)*((1-t)*(c[j]-a[j])/(c[0]-a[0])-t*(d[j]-b[j])/(d[0]-b[0])))
}
function spot(x,y,w,h){return Math.exp(-((x/w)**2+(y/h)**2))}
function depth(x,y,arc,forward,back){
  const mid=(forward+back)*.5
  if(arc<=0)return mid+(forward-mid)*arc
  const X=Math.abs(x)
  return mid+(forward-mid)*arc**.81
    +7*spot(X-53,y+33,27,19)-2*spot(X-39,y,25,12)
    +13*spot(x,y+18,11,30)+16*spot(x,y+36,15,13)
    +5*spot(X-14,y+41,8,8)+4*spot(x,y+71,38,19)+3*spot(x,y+115,26,16)
}
function face(x,y,d=0){
  const [w,f,b]=contour(y)
  return [x,y,depth(x,y,Math.sqrt(Math.max(0,1-x*x/(w*w))),f,b)+d]
}
function portrait(p){
  const rose=new T.Color('#ee7663'),shade=new T.Color('#9d4844'),r=rng(43)
  p.skin((c,x,y,z)=>{
    const X=Math.abs(x)
    const cheeks=.73*spot(X-59,y+32,27,18)+.54*spot(x,y+40,21,10)
    const shadow=.27*spot(X-42,y-6,25,11)+.17*spot(x,y+91,23,7)
    c.set('#ffc398').lerp(rose,cheeks*ease(21,66,z)).lerp(shade,shadow*ease(32,68,z)+.21*ease(-94,-147,y))
  },96,68,(u,v)=>{
    const y=-147+290*(v*v*(3-2*v)*.85+.15*v),[w,f,b]=contour(y),a=(u-.5)*TAU,x=w*sin(a)
    return [x,y,depth(x,y,cos(a),f,b)]
  },true)
  for(const s of sides){
    p.bead('#ffb38b',s*102,-13,-6,21,32,14,s*.28,-s*.226,22)
    p.bead('#de7760',s*108,-13,3,12,21,6,s*.38,-s*.23)
    p.line('#ffb18a',2.3,[[s*115,-12,8],[s*114,-3,9],[s*107,3,10],[s*103,-4,11],[s*108,-13,10]])
    p.bead('#feaa82',s*101,-23,7,7,11,6)
    p.bead('#b95e45',...face(s*10,-44),3.4,1.6,1.2,s*.5,s*.15,10)
    for(let j=0;j<7;j++){
      const x=r(28,67)*s, y=r(-41,-22),size=r(.55,1.26)
      p.bead('#d98564',...face(x,y,.24),size,size*.83,.7,s*.45,0,6)
    }
  }
}
function eye(parent,s){
  const pivot=new T.Group(),p=clay()
  parent.add(pivot)
  pivot.position.set(...face(40*s,0))
  const pt=(x,y,z)=>{
    const q=face(x+40*s,y,z)
    return [x,y,q[2]-pivot.position.z]
  }
  // Curved sclera under a dark tapered upper lid.
  const bulge=(x,y)=>1+1.8*clamp(1-(x/22)**2-(y/15)**2)
  p.skin('#fff4df',24,7,(u,v)=>{
    const a=u*2-1,b=Math.pow(1-a*a,.69)
    const x=22*a,y=1.2+mix(-13.6,13.5,v)*b
    return pt(x,y,bulge(x,y))
  })
  function iris(col,cx,cy,d,w,h,n=20){
    p.skin(col,n,4,(u,v)=>{
      const x=cx+w*v*cos(TAU*u),y=cy+h*v*sin(TAU*u)
      return pt(x,y,bulge(x,y)+d)
    },true)
  }
  iris('#223442',-s*1.6,.6,.5,13,13)
  iris('#4d8da3',-s*1.6,.3,.84,11.8,11.5)
  iris('#92c9ca',-s*1.6,-4.4,1.16,9,6.1)
  iris('#18202d',-s*1.6,2,1.48,8.9,9.3)
  iris('#fffdf3',-s*1.6-4,7,1.8,3.9,3.8,12)
  iris('#fff4dc',-s*1.6+5,-4,1.9,1.5,1.55,10)
  p.skin('#512c23',24,3,(u,v)=>{
    const a=u*2-1,h=(1-a*a)**.7
    return pt(23*a,1+h*(11.4+4.2*v),2.1+h*2.6)
  })
  p.finish(pivot)
  return pivot
}

// The same topology at three different expressions gives a continuous
// transition from long reach, through concentration, to a broad smile.
function expression(mood){
  const p=clay(),smile=mood===2, tense=mood===0
  for(const s of sides){
    p.skin('#986240',25,3,(u,v)=>{
      const x=s*(15+56*u)
      const y=(tense?38:smile?33:24)+6*sin(PI*u)+u*(tense?-18:-4)+s*(smile?4:1.15)
      return face(x,y+(v-.5)*(8.3-5*u)*(ease(0,.1,u)*ease(1,.78,u))**.4,1.2)
    })
    const x=(smile?45:tense?32:36)
    p.skin('#ce785a',10,2,(u,v)=>face(s*(x+3*sin(u*PI)+1.7*v*sin(u*PI)),(smile?-77:-89)+16*u,1))
  }
  const rise=smile?6:tense?-4:3
  function lip(color,half,top,bottom,z){
    p.skin(color,34,4,(u,v)=>{
      const a=u*2-1,q=(1-a*a)**.75
      return face(a*half,-73+rise*a*a+2.4*a+q*mix(bottom,top,v),z+.6*q)
    })
  }
  lip('#d8755d',smile?44:30,3.1,smile?-15:tense?-11:-4,1.1)
  lip('#76302a',smile?42:29,.75,smile?-11:tense?-7.5:-1.2,1.7)
  lip('#fff8e6',smile?36:25,.6,smile?-8.7:tense?-3:.6,2.1)
  return p.geometry()
}

function crop(p,short){
  const straw=new T.Color('#e5bc80'),shadow=new T.Color('#67442b')
  const base=short?'#835739':'#79543a'
  // Rounded sideburns and close cut nape, with darker roots.
  function cap(angle,v,raise=0){
    const f=cos(angle),a=Math.abs(angle)
    const low=84-49*ease(.16,1.2,a)-39*spot(a-1.32,0,.133,1)-126*ease(1.6,2.7,a)-5*sin(angle*5.3)
    const y=mix(low,143,v),[w,fore,b]=contour(y)
    const rim=raise+mix(-1.8,short?6:9,ease(0,.13,v))*ease(1,.81,v)
    const x=(w+rim)*sin(angle)
    return [x,y+7*ease(15,143,y),depth(x,y,f,fore,b)+rim*f]
  }
  p.skin((c,x,y,z,u,v)=>{
    c.set(base).lerp(straw,.59*ease(0,143,y)).lerp(shadow,.051*(1+cos(50*PI*u-5.2*v)))
  },96,27,(u,v)=>cap((u-.5)*TAU,v),true)
  if(short)return
  // Short scissor marks sweep back across the temples.
  for(const side of sides){
    const r=rng(737)
    for(let i=0;i<25;i++){
      const a=r(1.24,2.87),start=r(.08,.84),w=r(.009,.035)
      const end=Math.min(.93,start+r(.108,.27))
      const pigment= i%3===0?'#af834f':i%3===1?'#9e7145':'#a3784d'
      p.skin(pigment,1,6,(u,v)=>cap(side*(a+v*.114+(u-.5)*w*sin(PI*v)),mix(start,end,v),.43))
    }
  }
  // A part above his left eyebrow. Long golden sections cross it diagonally.
  function lock(col,points,width,depth,shine){
    const path=curve(points)
    const sample=(v,a,rise=0)=>{
      const dir=path.getTangent(v),q=path.getPoint(v)
      const w=vec(-dir.y,dir.x,0).normalize()
      const n=dir.clone().cross(w)
      const taper=(1.26-.62*v)*Math.max(0,sin(PI*v))**.56
      return q.addScaledVector(w,width*taper*cos(a)).addScaledVector(n,(depth*taper+rise)*sin(a)).toArray()
    }
    p.skin(col,12,18,(u,v)=>sample(v,u*TAU),true)
    if(!shine)return
    for(let i=0;i<2;i++){
      p.skin(shine,2,16,(u,v)=>sample(.14+v*(.53-i*.21)+i*.13,PI*.48+.4*i+(u-.5)*(.19-i*.1)*sin(v*PI),.55))
    }
  }
  lock('#a47443',[[63,91,29],[38,122,39],[-10,132,30],[-58,111,18],[-92,53,4]],23,26,'#dfa76a')
  lock('#b6804e',[[57,96,-22],[25,119,-47],[-17,136,-26],[-53,122,-17],[-79,83,-20]],16,22,'#dfa76a')
  lock('#b58c59',[[55,94,15],[31,116,34],[-8,124,67],[-50,104,70],[-85,55,32]],22,18,'#e1b476')
  lock('#b7854f',[[68,85,34],[22,115,70],[-40,112,65],[-80,79,43],[-91,22,34]],24,26,'#ffd899')
  lock('#95613e',[[57,86,48],[16,99,87],[-39,86,94],[-74,58,76],[-85,10,46]],17,14,'#d5a365')
  lock('#b4814a',[[39,95,71],[-6,90,96],[-44,74,92],[-64,49,89]],10,11,'#ffcc7c')
  lock('#a97542',[[68,89,24],[77,85,1],[90,65,-19],[93,57,-49],[85,14,-66]],15,22,'#efb779')
  lock('#a67546',[[55,94,35],[76,85,36],[94,57,32],[94,11,25]],17,21,'#dd9951')
  lock('#b18252',[[50,90,66],[68,79,68],[84,61,53],[90,33,40]],11,11,'#e9ad64')
  lock('#c4945c',[[64,80,55],[32,105,89],[-14,112,89],[-54,99,73],[-76,82,58]],11,15,'#f6bc70')
  lock('#cea267',[[60,87,64],[38,101,88],[13,100,104],[-34,88,105],[-59,68,90]],6,6,'#ffd489')
  lock('#c99256',[[51,93,89],[26,96,101],[-14,89,108],[-44,78,101],[-65,52,86]],5,7,'#ffd781')
  lock('#b28755',[[40,95,90],[8,89,102],[-17,78,111],[-33,59,105]],4.5,5,'#ffc878')
}

function lid(p){
  crop(p,true)
  const shell='#fffae6',carbon='#242833',trim='#34434a'
  function dome(angle,sweep,height){
    const x=sin(angle),t=cos(angle),z=cos(sweep)*t,y=sin(sweep)*t
    return [x*(112+height),37+(127+height)*y+22*z,(145+height)*z-17-9*Math.max(-z,0)]
  }
  p.skin(carbon,50,22,(u,v)=>dome(PI*(u-.5),-.038+(PI+.105)*v,0))
  // The rim sweeps down toward the rear adjustment dial.
  p.skin(carbon,60,4,(u,v)=>{
    const a=TAU*u,w=sin(PI*v)
    return [(108+5*w)*sin(a),22+16*v+25*cos(a),(141+5*w)*cos(a)-17]
  },true)
  p.skin(shell,60,5,(u,v)=>{
    const a=TAU*u,w=sin(PI*v)
    return [(114+6*w)*sin(a),30+23*v+22*cos(a),(149+8*w)*cos(a)-17]
  },true)
  // Streams of pearl-white shell merge at the nose and break at the back.
  for(let j=-3;j<=3;j++){
    const theta=j*.437
    p.skin(shell,14,33,(u,v)=>{
      const arc=u*TAU,sweep=.024+v*(PI-.022)
      const gap=.093*(sin(PI*v)**.67)*ease(0,.15,v)*ease(1,.88,v)
      const w=(.235-gap)*(1+.05*cos(4*PI*v))
      const h=4+11*sin(arc)
      return dome(theta+cos(arc)*w,sweep,mix(0,h,ease(0,.077,v)*ease(1,.96,v)))
    },true)
  }
  p.skin(shell,56,2,(u,v)=>[(109+5*v)*sin(TAU*u),30+22*cos(TAU*u),(142+7*v)*cos(TAU*u)-17],true)
  for(const s of sides){
    for(let j=0;j<2;j++){
      p.skin(j?yellow:black,16,4,(u,v)=>{
        const a=s*(1.54+u*.75),t=.07+.161*j+.125*v
        return [(116.5+6*sin(t*PI))*sin(a),30+23*t+22*cos(a),(152+8*sin(t*PI))*cos(a)-17]
      })
    }
    p.line(carbon,4.5,[[s*97,50,58],[s*96,-15,42],[s*94,-53,21],[s*79,-98,30],[s*46,-131,33],[s*21,-142,36],[0,-146,36]])
    p.line(trim,4,[[s*100,36,-62],[s*100,-32,-35],[s*94,-55,21]])
    p.bead('#232936',s*93,-58,19,6,11,10)
    p.bead('#ec7140',s*98,-57,22,2,6,7)
  }
}
// Share the sculpt and the expression targets between the car and bike.
function sculpt(){
  const head=new T.Group()
  head.scale.setScalar(.001)
  const base=clay(),sweep=clay(),shell=clay()
  portrait(base);base.finish(head)
  crop(sweep,false);lid(shell)
  const hair=sweep.finish(head),helmet=shell.finish(head)
  const faceShape=expression(1),poses=[expression(0),expression(2)]
  for(const attr of ['position','normal'])faceShape.morphAttributes[attr]=poses.map(g=>g.attributes[attr])
  const mouth=new T.Mesh(faceShape,soft);head.add(mouth)
  const eyes=sides.map(s=>eye(head,s))
  const drop=clay()
  drop.skin('#84c7dc',12,9,(u,v)=>{
    const r=5.7*sin(v**.61*PI)
    return [r*sin(TAU*u),v*19-8,r*cos(TAU*u)]
  },true)
  drop.bead('#fffefa',1.9,-2,4.7,1.4,2.7,1)
  const sweat=drop.finish(head)
  return {head,hair,helmet,eyes,mouth,sweat}
}
let model
export function angus(){
  model??=sculpt()
  const root=new T.Group(),head=model.head.clone()
  root.add(head)
  const instance=part=>head.children[model.head.children.indexOf(part)]
  const hair=instance(model.hair), helmet=instance(model.helmet)
  const mouth=instance(model.mouth), sweat=instance(model.sweat)
  const eyes=model.eyes.map(instance)
  function pose(t,joy=1,wearing=false){
    helmet.visible=wearing;hair.visible=!wearing
    const effort=clamp(1-2*joy)
    mouth.morphTargetInfluences[0]=effort
    mouth.morphTargetInfluences[1]=clamp(2*joy-1)
    const wink=ease(.018,.121,Math.abs((t+.59)%3.49-2.17))
    for(const eye of eyes)eye.scale.y=.049+wink*(.95-.087*effort-.08*joy+.013*sin(4*t))
    const u=(t*.436+.763)%1
    sweat.visible=effort>.01
    sweat.scale.setScalar(effort**.55*ease(0,.21,u)*ease(1,.78,u))
    sweat.position.set(...face(-77+5*u,28-82*u,6))
  }
  pose(0)
  return {root,pose}
}
