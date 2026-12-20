import * as T from './three.js'
import {build,tex,mesh} from './garden.js'
import {canvas,rect,stroke,oval,gradient,TAU,PI,cos,sin,rng,path} from './paint.js'

const iron=0x5187a8, light=0x8bcad5, deep=0x2b506d, oak=0xbe7751, black=0x1e2b41

function panel(root,g,w,h,x,y,z,alpha=false){
  const mat=new T.MeshBasicMaterial({map:tex(g.canvas),alphaTest:alpha?.5:0})
  return mesh(root,new T.PlaneGeometry(w,h),mat,x,y,z)
}
function clock(root,x,y,z){
  const g=canvas(512)
  g.translate(256,256)
  for(const [r,c] of [[253,'#16273c'],[243,'#f7ca84'],[235,'#293653'],[219,'#715240'],[206,'#ffe9ab'],[178,'#fff7de']]){
    oval(g,c,0,0,r)
  }
  for(let i=0;i<60;i++){
    g.rotate(TAU/60)
    stroke(g,'#253558',i%5?3:9,0,-198,0,i%5?-184:-170)
  }
  g.textBaseline='middle';g.textAlign='center'
  g.font='bold 38px Georgia,serif';g.fillStyle='#3b3e49'
  for(let i=1;i<=12;i++){
    const u=i/12*TAU
    g.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i%12],138*sin(u),-138*cos(u))
  }
  stroke(g,'#253558',16,11,29,-41,-107)
  stroke(g,'#364662',10,-16,24,126,-94)
  oval(g,'#a06d4b',0,0,20);oval(g,'#ffe7a8',-2,-2,12)
  const m=mesh(root,new T.CylinderGeometry(.583,.583,.194,48),new T.MeshLambertMaterial({color:black}),x,y,z)
  m.rotation.x=PI/2
  panel(root,g,1.18,1.18,x,y,z+.101,true)
}

function departure(root,b,x,y,z){
  const g=canvas(960,252)
  rect(g,'#10213a',0,0,960,252)
  rect(g,'#255476',13,12,176,228)
  g.textBaseline='middle';g.textAlign='center';g.fillStyle='#fff6de'
  // Train pictogram, leaving the actual platform to the departures board.
  g.beginPath();g.roundRect(44,51,114,128,24);g.fill()
  rect(g,'#255476',56,81,90,49)
  rect(g,'#255476',80,64,42,7)
  for(const x of [71,131]){
    oval(g,'#255476',x,153,10)
    stroke(g,'#fff6de',10,x,179,x+(x-101)*.61,201)
  }
  stroke(g,'#fff6de',8,70,191,132,191)
  g.fillStyle='#ffcd76';g.font='bold 92px Arial,sans-serif'
  g.fillText('High Speed',490,134)
  stroke(g,'#ffdc8c',18,803,136,907,136,858,89)
  stroke(g,'#ffdc8c',18,907,136,858,183)
  b.box(0x3b5570,3.025,.872,.152,x,y,z)
  b.box(black,3.01,.841,.179,x,y,z)
  panel(root,g,2.941,.771,x,y,z+.093)
}

function stationWall(root,b){
  const g=canvas(512,768),r=rng(62)
  rect(g,'#b5795a',0,0,512,768)
  for(let j=0;j<48;j++)for(let i=-1;i<16;i++){
    const c=['#ac5e48','#c36e4f','#c97559','#c77454','#b86757'][Math.floor(r(0,5))]
    rect(g,c,i*32+(j%2)*16,j*16,31,15)
  }
  path(g,'#754c4e','M36 698V302Q36 115 256 57 Q476 115 476 302V698Z')
  path(g,'#f4c990','M36 696V302Q36 115 256 57 Q476 115 476 302V696',22)
  path(g,gradient(g,80,550,'#8bb7c2','#f9efcd','#eed0a9'),'M69 665V304Q69 158 256 106 Q443 158 443 304V665Z')
  for(let i=0;i<5;i++){
    const x=108+i*74
    stroke(g,'#476b84',9,x,201-Math.min(i,4-i)*46,x,662)
  }
  for(let i=0;i<5;i++)stroke(g,'#476b84',10,66,263+i*85,446,263+i*85)
  rect(g,'#643c38',0,669,512,12)
  rect(g,'#e7b47b',0,676,512,27)
  const m=panel(root,g,132,7,-25.4,4.47,-15.86)
  m.material.map.repeat.x=22
  for(let j=0;j<22;j++){
    const x=37.6-6*j
    b.box(0x82463b,.55,7.1,.432,x,4.47,-15.57)
    b.box(0xe4ab71,.821,.181,.591,x,6.22,-15.52)
    b.box(0xf0c896,.684,.342,.564,x,1.74,-15.52)
  }
}

// A series of bowstring ribs cut through the pale morning light.
function shed(root,b){
  const point=(i,x,h=0)=>{
    const a=PI*i/28
    return [x,6.55+(6.62+h)*sin(a),-2.2-(13.52+h)*cos(a)]
  }
  const r=rng(5),p=[],idx=[],colors=[]
  for(let i=0;i<28;i++){
    b.beam(iron,.097,point(i,-87),point(i,42),.131)
    for(let j=0;j<21;j++){
      const x=39-j*6.2
      const c=new T.Color(i<3||i>24?0x41718e:r()>.52?0xb3dce5:0xd1e7df)
      const base=p.length/3
      for(const [u,d] of [[0,0],[1,0],[1,-6.2],[0,-6.2]]){
        p.push(...point(i+u,x+d,.064))
        colors.push(...c)
      }
      idx.push(base,base+1,base+2,base,base+2,base+3)
      b.beam(iron,.127,point(i,x),point(i+1,x),.14)
      b.beam(deep,.129,point(i,x,-.864),point(i+1,x,-.864),.136)
      b.beam(light,.086,point(i,x),point(i,x,-.864),.087)
      b.beam(iron,.067,point(i,x,-.864),point(i+1,x),.07)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx)
  mesh(root,geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
  for(let j=0;j<21;j++){
    const x=39-j*6.2
    b.box(iron,.46,5.82,.495,x,3.96,-15.31)
    b.box(deep,.507,5.89,.292,x,3.94,-15.31)
    b.box(light,.72,.252,.654,x,6.62,-15.31)
  }
  for(const z of [-12,-5.7,2.08,8.6]){
    b.box(deep,128,.116,.168,-24,6.27,z)
    for(let j=0;j<21;j++){
      const x=39-j*6.2
      b.box(iron,.067,5.87,.071,x,9.12,z)
      b.box(light,2.93,.109,.392,x-2.12,6.176,z)
      b.box(0xffefc0,2.769,.053,.361,x-2.12,6.099,z)
    }
  }
}

function platformStone(root,x,z){
  const g=canvas(768),r=rng(37)
  rect(g,'#9d9ba2',0,0,768,768)
  for(let i=-1;i<6;i++)for(let j=0;j<8;j++){
    const x=i*128+(j%2)*64,y=j*96
    rect(g,['#e4d7bc','#e5d1be','#d2c7b9','#d3c8bb','#d7c9bb'][Math.floor(r(0,5))],x+.7,y+.6,126.6,94.8)
    rect(g,'#fff5e082',x+2,y+2,125,1.6)
  }
  for(let i=0;i<15534;i++)rect(g,i%2?'#64515525':'#faf1bf50',r(0,768),r(0,768),r(1,3),r(1,2))
  // Slanting bands of light from the roof run across the paving.
  for(let i=-1;i<2;i++){
    for(const u of [0,46])stroke(g,'#344a7619',u?13:42,442+i*768+u,0,132+i*768+u,768)
  }
  const m=panel(root,g,122,9.64,x,1.089,z+4.82)
  m.material.map.repeat.set(16,1.25)
  m.rotation.x=-PI/2
}

export function platform(){
  const root=new T.Group(),b=build(root)
  shed(root,b);stationWall(root,b)
  for(const z of [0,-4.1,-12.48]){
    b.box(0x564858,125,.25,3.46,-24,-.219,z)
    for(const s of [-1,1])b.box(0xa0a4b4,125,.15,.074,-24,-.075,z+s*.718)
    for(let j=0;j<194;j++)b.box(0x6b5e60,.207,.091,2.58,38-j*.649,-.139,z)
  }
  b.box(0x73615e,122,1.15,9.62,-24,.489,6.34)
  b.box(0xd5c8b7,122,1.178,5.297,-24,.501,-8.262)
  for(const z of [1.665,-5.746,-10.77]){
    b.box(0xfdf0d3,122,.111,.276,-24,1.036,z)
    b.box(0x373d56,122,.104,.298,-24,.901,z)
    b.box(0xfbb52d,122,.013,.092,-24,1.094,z+(z<-8?1:z<0?-1:1)*.703)
  }
  platformStone(root,-24,1.52)
  const tactile=canvas(256,72)
  rect(tactile,'#c7b7a7',0,0,256,72)
  for(let i=0;i<12;i++)for(let j=0;j<3;j++){
    const x=(i+.5)*256/12,y=13+j*22
    oval(tactile,'#a29188',x,y,5)
    oval(tactile,'#f3e4c8',x-.6,y-.9,4)
  }
  const bumps=panel(root,tactile,122,.315,-24,1.092,2.005)
  bumps.rotation.x=-PI/2;bumps.material.map.repeat.x=109
  for(let j=0;j<15;j++){
    const x=34-j*8.9
    b.box(iron,.198,5.12,.234,x,3.579,-7.637)
    b.box(deep,.251,1.126,.305,x,1.614,-7.637)
    b.box(black,2.978,.118,.481,x-2.3,1.547,-7.68)
    for(let i=0;i<5;i++)b.box(oak,2.966,.086,.076,x-2.3,1.723+i*.091,-7.896)
    for(const s of [-1,1])b.box(deep,.089,.497,.38,x-2.3+s*1.128,1.308,-7.693)
  }
  for(const x of [3.528,6.067,7.09])b.box(deep,.052,1.062,.057,x,5.734,2.08)
  clock(root,7.09,4.85,2.08)
  departure(root,b,4.8,4.85,2.08)
  b.end()
  return root
}


// A small open-air station. The nameboard sits on the platform beside
// the doors and is first seen in the cut to the platform after the stop.
export function arrival(){
  const root=new T.Group(), b=build(root),r=rng(51)
  const wall=canvas(512)
  rect(wall,'#c79b7d',0,0,512,512)
  for(let i=0;i<32;i++)for(let k=-1;k<12;k++)
    rect(wall,['#a76654','#b9735f','#a16653','#ae6452'][Math.floor(r(0,4))],k*44+i%2*22,i*16,42,14)
  panel(root,wall,69,5.9,1,3.85,-11.18).material.map.repeat.x=13
  for(let j=-9;j<10;j++){
    const x=j*3.3
    b.box(0xf6e3c7,1.61,2.68,.15,x,2.78,-11.08)
    b.box(0x334b60,1.43,2.48,.11,x,2.78,-10.99)
    for(let y of [2.15,2.81,3.42])b.box(0xf6e4c8,1.43,.07,.12,x,y,-10.89)
    b.box(0xf6e4c8,.07,2.55,.12,x,2.81,-10.89)
  }
  b.box(0xd6b59b,91,1.18,6,0,.5,-8.64)
  b.box(0xd1b59c,108,1,12,0,.58,7.53)
  platformStone(root,0,1.52)
  b.box(0xfff2d7,108,.044,.31,0,1.079,1.702)
  b.box(0xffc641,108,.02,.123,0,1.1,2.29)
  for(let z of [0,-4.1]){
    b.box(0x574c59,102,.5,3.7,0,-.4,z)
    for(let i of [-1,1])b.box(0x686975,102,.16,.07,0,-.081,z+i*.72)
  }
  for(let i=-11;i<=11;i++){
    const x=i*5
    b.box(0x273959,.16,4,.16,x,3.1,-7.76)
    b.box(0x354061,.235,.78,.25,x,1.46,-7.76)
    for(const s of [-1,1])b.beam(0x3e4960,.085,[x,4,-7.76],[x+s*.9,5.08,-7.76])
  }
  b.box(0xb8b29f,96,.18,5.52,0,5.24,-8.74)
  b.box(0x4f5664,96,.16,5.66,0,5.38,-8.74)
  b.box(0xfff3db,96,.284,.16,0,5.12,-5.97)
  for(let i=-140;i<=140;i++)b.box(0xfce5c3,.19,.19,.1,i*.27,4.983,-5.97,.785)
  const name=new T.Group();root.add(name)
  const n=build(name),g=canvas(1024,302)
  rect(g,'#fff9e7',0,0,1024,302);rect(g,'#153567',0,260,1024,42)
  for(let i=0;i<3;i++)path(g,['#fdab37','#f47d44','#ed5340'][i],'M'+(830+49*i)+' 302l34 -42h33l-34 42Z')
  g.fillStyle='#15274a';g.textAlign='center';g.font='bold 204px Arial,sans-serif';g.fillText('Deal',507,202)
  panel(name,g,2.87,.85,8.01,3.22,3.215)
  n.box(0x283857,2.98,.959,.122,8.01,3.22,3.144)
  for(let x of [6.854,9.166]){
    n.box(0x202f4c,.093,2.71,.091,x,2.434,3.096)
    n.box(0x565d6a,.042,2.63,.045,x-.015,2.46,3.15)
  }
  n.end();b.end();return {root,name}
}
