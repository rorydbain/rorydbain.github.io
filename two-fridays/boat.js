import * as T from './three.js'
import {mesh,vec,tex,shadow,build} from './garden.js'
import {canvas,rng,TAU,PI,sin,cos,rect,oval,stroke,mix} from './paint.js'

// Small wet flints, chalk, flaked amber and shell. Repeating the stones
// straddling a boundary keeps adjacent pieces of the beach continuous.
let pebbles
export function shingle(){
  if(pebbles)return pebbles
  const size=1024,g=canvas(size),r=rng(1135)
  const palette=['#aa7760','#a98469','#bd9075','#e7c4a0','#ddab7b','#f2d5a5',
    '#c4aa8d','#dac6ae','#c48b66','#8f7770','#998782','#6b6972','#867870',
    '#cba286','#bd967f','#d6ac8a','#fcedce','#846a62','#9d8b7b','#706464']
  rect(g,'#9b795f',0,0,size,size)
  const stamps=Array.from({length:80},(_,i)=>{
    const q=canvas(48),color=palette[i%palette.length],ratio=r(.49,.95)
    q.translate(24,24);q.rotate(r(0,PI));q.scale(1,ratio)
    const shape=new Path2D()
    for(let n=0;n<11;n++){
      const a=n*TAU/11,radius=r(15.7,19)
      shape.lineTo(radius*sin(a),radius*cos(a))
    }
    shape.closePath()
    q.fillStyle='#59413589';q.fill(shape)
    q.scale(.94,.91)
    q.fillStyle=color;q.fill(shape);q.clip(shape)
    oval(q,'#fff2dc36',r(-10,6),r(-12,10),r(7,18),r(4,9))
    if(i%7===1)stroke(q,'#ffe7c2ae',2.2,-6,-22,-3,-5,9,6,9,23)
    for(let j=0;j<7;j++)oval(q,j%3?'#39272a25':'#fffcdd66',r(-16,16),r(-15,15),r(.3,1.3))
    return q.canvas
  })
  function scatter(n,min,max,alpha) {
    g.globalAlpha=alpha
    for(let i=0;i<n;i++){
      const stone=stamps[Math.floor(r(0,stamps.length))]
      const x=r(0,size),y=r(0,size),a=r(min,max)
      function stamp(x,y){
        g.drawImage(stone,x-a,y-a,2*a,2*a)
        oval(g,'#fff5d956',x-a*.29,y-a*.22,a*.151,a*.086,-.33)
      }
      const dx=x<a?size:x>size-a?-size:0,dy=y<a?size:y>size-a?-size:0
      stamp(x,y)
      if(dx)stamp(x+dx,y)
      if(dy)stamp(x,y+dy)
      if(dx&&dy)stamp(x+dx,y+dy)
    }
  }
  scatter(26000,4,11,1)
  scatter(5800,7,17,1)
  scatter(9100,.7,3.8,.85)
  rect(g,'#ffe6c434',0,0,size,size)
  return pebbles=g.canvas
}

let weathered
function timber(){
  if(weathered)return weathered
  const g=canvas(768,128),r=rng(29)
  rect(g,'#fffdfa',0,0,768,128)
  for(let i=0;i<620;i++){
    const x=r(-16,763),y=r(0,128)
    stroke(g,i%2?'#9658451c':'#78331c0c',r(.3,1.7),x,y,x+r(1,148),y+r(-2,2))
  }
  for(const y of [0,127])for(let i=0;i<200;i++){
    oval(g,'#8e4e3340',r(0,768),y+r(-1,1),r(2,18),r(1,7))
  }
  return weathered=tex(g.canvas)
}

function net(cols,rows,sample){
  const pos=[],uv=[],indices=[]
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const u=i/cols,v=j/rows,n=pos.length/3,m=n+cols+1
    pos.push(...sample(u,v));uv.push(u,v)
    if(i!==cols&&j!==rows)indices.push(n,n+1,m,n+1,m+1,m)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices);geo.computeVertexNormals()
  return geo
}

// The painted and plain timbers each draw as a single surface. Only
// the pennant moves separately.
function batch(root,map) {
  const points=[],normals=[],uv=[],colors=[],indices=[]
  const v=vec(),normal=new T.Matrix3()
  for(const obj of root.children.slice()) {
    if(!obj.material.isMeshLambertMaterial || obj.material.map!==map)continue
    const start=points.length/3,a=obj.geometry.attributes,col=obj.material.color
    obj.updateMatrix();normal.getNormalMatrix(obj.matrix)
    for(let i=0;i<a.position.count;i++){
      v.fromBufferAttribute(a.position,i).applyMatrix4(obj.matrix)
      points.push(v.x,v.y,v.z)
      v.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal)
      normals.push(v.x,v.y,v.z)
      colors.push(col.r,col.g,col.b)
      if(map)uv.push(a.uv.getX(i),a.uv.getY(i))
    }
    for(const i of obj.geometry.index.array)indices.push(i+start)
    root.remove(obj)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geom.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  geom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  if(map)geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geom.setIndex(indices)
  mesh(root,geom,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map}))
}

export function boat(){
  const root=new T.Group(),b=build(root)
  const milk='#ffeed1',blue='#214261',red='#c84430',ochre='#f9ac39',
    rope='#d5b17b',wood='#956043',oak='#bc8550',iron='#3c484b',glass='#26374d'
  const mats=new Map()
  function material(color,grained=false){
    const key=color+grained
    if(!mats.has(key))mats.set(key,new T.MeshLambertMaterial({color,map:grained?timber():null,side:T.DoubleSide}))
    return mats.get(key)
  }
  function line(color,r,pts,segments=Math.max(9,pts.length*2),closed=false){
    const path=new T.CatmullRomCurve3(pts.map(x=>vec(...x)),closed)
    return mesh(root,new T.TubeGeometry(path,segments,r,7,closed),material(color))
  }
  function orb(color,x,y,z,w,h=w,d=w){
    const obj=mesh(root,new T.SphereGeometry(1,16,10),material(color),x,y,z)
    obj.scale.set(w,h,d);return obj
  }
  function ring(color,x,y,z,r,w,horizontal=false) {
    const obj=mesh(root,new T.TorusGeometry(r,w,8,30),material(color),x,y,z)
    if(horizontal)obj.rotation.x=PI/2
    return obj
  }
  function along(n,f){return Array.from({length:n+1},(_,i)=>f(i/n))}
  const sides=[-1,1]
  function hull(u,v,s,offset=0){
    const w=.567+.228*sin(u*PI)-.555*u**3
    const keel=.069+.22*u**3+.046*(1-u)**6
    const sheer=.905+.224*u**4+.071*(1-u)**5
    return [mix(-1.82-.18*v,1.578+.422*v,u),mix(keel,sheer,v),s*(w*(.094+.906*sin(1.47*v)**.573)+offset)]
  }
  // Oak skids and a clinker hull. Every strake overlaps its neighbour.
  shadow(root,0,.026,4.96,2.38,.74,.012)
  for(const x of [-1.23,.04,1.15]){
    b.box(wood,.23,.118,1.97,x,.049,0)
    for(const s of sides)b.box(oak,.21,.23,.23,x,.143,s*.367,s*.013,s*.314)
  }
  const paint=[blue,blue,blue,'#315676',red,milk,'#f8e6ca',milk,'#ffeacc',blue]
  for(const s of sides){
    for(let i=0;i<10;i++){
      mesh(root,net(46,4,(u,v)=>hull(u,(i+v)*.1,s,.016*(1-v))),material(paint[i],true))
      line(i<4?blue:i===4?red:i===9?blue:'#b48968',.009,along(26,u=>hull(u,i*.1,s,.009)))
    }
    line(wood,.038,along(36,u=>hull(u,1,s)))
    line(milk,.021,along(36,u=>hull(u,1.021,s)))
    line(ochre,.011,along(36,u=>hull(u,.929,s,.015)))
    for(let i=1;i<13;i++){
      const u=i/13
      line(wood,.022,along(6,v=>hull(u,.664+.321*v,s,-.025)))
      b.beam(iron,.02,hull(u,.86,s),hull(u,.86,s,.02))
    }
  }
  for(let i=0;i<10;i++)mesh(root,net(2,3,(u,v)=>hull(0,(i+v)/10,u*2-1)),material(paint[i],true))
  line(wood,.037,[hull(0,1,-1),hull(0,1,1)])
  line(milk,.031,along(14,v=>hull(1,v,0)))
  line(blue,.047,along(26,u=>hull(u,0,0)))
  for(let i=0;i<15;i++){
    mesh(root,net(32,2,(u,v)=>{
      const [x,,z]=hull(u,.787,-1+(i+.007+.986*v)*2/15)
      return [x,.728,z]
    }),material(i%2?'#b28256':'#956448',true))
  }
  b.box(oak,.285,.054,1.24,-1.472,.848,0)
  b.box(wood,.283,.048,1.256,-1.472,.807,0)

  // Wheelhouse with glazed panels, a projecting roof and nav lights.
  b.box(red,1.025,.842,1.001,.278,1.127,0)
  b.box('#932e2b',1.045,.074,1.016,.278,1.063,0)
  b.box(blue,1.146,.058,1.129,.275,1.568,0)
  b.box(milk,1.186,.066,1.16,.272,1.615,0)
  for(const s of sides){
    for(const x of [.046,.51]){
      b.box('#f6824d',.413,.414,.021,x,1.298,s*.504)
      b.box(iron,.399,.395,.022,x,1.298,s*.511)
      b.box(glass,.364,.35,.024,x,1.298,s*.518)
      b.box('#71898f',.026,.344,.005,x-.106,1.298,s*.535,.117)
      b.box('#526c7c',.041,.344,.005,x-.057,1.298,s*.535,.117)
    }
    b.box(milk,1.06,.027,.059,.282,1.073,s*.523)
    b.box(iron,.101,.054,.105,.588,1.664,s*.443)
    orb(s<0?'#62b692':'#e4462d',.588,1.704,s*.443,.045,.066,.046)
    for(const z of [-.224,.224]){
      const x=.278+s*.523
      b.box(iron,.024,.395,.397,x,1.3,z)
      b.box(glass,.029,.357,.364,x+s*.009,1.3,z)
      b.box('#687f88',.009,.357,.038,x+s*.029,1.3,z+.071,0,.125)
    }
  }
  // Mooring rope, old tyre fenders, and strings of cork floats.
  for(const s of sides){
    ring('#343334',-1.27,.655,s*.793,.178,.055)
    ring('#66554c',-1.27,.655,s*.842,.172,.008)
    line(rope,.016,[[-1.42,.823,s*.452],[-1.364,.983,s*.68],[-1.298,.908,s*.797],[-1.247,.83,s*.853]])
    for(let j=0;j<3;j++){
      const x=-.821+j*.237,z=s*(.831-.013*j),y=[.627,.562,.707][j]
      line(rope,.012,[[x-.032,.907,z*.702],[x-.015,.949,z*.887],[x,.91,z],[x,y+.063,z]])
      orb(j===1?ochre:'#fb6e35',x,y,z,.114,.145,.116)
      orb(blue,x,y+.14,z,.044,.047,.044)
      ring(milk,x,y+.044,z,.106,.009,true)
    }
  }
  for(let i=0;i<5;i++)ring(rope,-1.445+.01*sin(i),.896+.029*i,.087,.165+.021*sin(i*1.71),.018,true)
  line(rope,.017,[[-1.475,1,.215],[-1.62,.955,.343],[-1.869,.991,.558],[-2.096,.573,.76],[-2.189,.028,.97],[-2.55,.026,1.029]])
  for(let i=0;i<3;i++)ring(rope,-2.61+.022*i,.031+.023*i,1.078,.189+.016*i,.016,true)
  b.beam(wood,.052,[-.447,.722,0],[-.53,2.472,0])
  b.beam(milk,.055,[-.508,2,0],[-.534,2.525,0])
  b.beam(wood,.043,[-.494,1.93,-.436],[-.494,1.93,.436])
  for(const s of sides)line(iron,.008,[[-.447,.869,s*.656],[-.494,1.931,s*.433],[-.528,2.252,0]],9)
  line(iron,.008,[[-1.9,.987,0],[-.529,2.32,0]],2)
  line(iron,.008,[[1.98,1.147,0],[-.529,2.462,0]],2)
  orb(ochre,-.534,2.532,0,.048)
  batch(root,null);batch(root,timber())
  b.end()
  const cloth=net(12,2,(u,v)=>[-.545-u*.655,2.452-.232*v*(1-u)-.09*u,0])
  mesh(root,cloth,material('#ee4731'))
  const pos=cloth.attributes.position
  root.userData.sway=t=>{
    for(let i=0;i<pos.count;i++){
      const u=cloth.attributes.uv.getX(i),v=cloth.attributes.uv.getY(i)
      pos.setY(i,2.452-.232*v*(1-u)-.09*u+.027*sin(u*7-4*t)*u)
      pos.setZ(i,.077*sin(u*10-5*t)*u)
    }
    pos.needsUpdate=true;cloth.computeVertexNormals()
  }
  root.userData.sway(0)
  return root
}
