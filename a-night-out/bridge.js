import * as T from './three.js'
import {group,build,mesh,tex,vec} from './garden.js'
import {canvas,rect,path,oval,stroke,gradient,rng,PI,TAU,sin,cos} from './paint.js'
import {decal,glow,rod,ball} from './design.js'

// The tower at Gilmorehill, sandstone terraces and the last of the light.
function hill(){
  const g=canvas(3072,560),r=rng(311)
  const slate='#443e61',light='#bc7971',shadow='#614762',stone='#90596a',gold='#ffc273'
  function shine(x,y,w,c){
    const glow=g.createRadialGradient(x,y,0,x,y,w)
    glow.addColorStop(0,c);glow.addColorStop(1,'#ffb16500')
    rect(g,glow,x-w,y-w,2*w,2*w)
  }
  shine(1460,407,470,'#ffdfaeff')
  for(let i=0;i<78;i++){
    const x=r(0,3072),y=r(100,385)
    oval(g,'#ffbd9733',x,y,r(23,254),r(1,6),-.028)
  }
  for(const [y,color] of [[363,'#ae7589'],[392,'#7c6284'],[415,'#66577a']]){
    for(let i=0;i<3072;i+=4){
      const h=y+27*cos(i/87+y)+12*sin(i/38)+9*cos(i/64)+r(-4,3)
      rect(g,color,i,h,5,220)
    }
  }
  g.save();g.translate(1442,147);g.scale(.86,1)
  // Openwork crown, pinnacles and lancet windows.
  for(let i=-1;i<=1;i++){
    g.save()
    if(i===0)g.translate(0,8)
    else {g.translate(i*22,94);g.scale(.23,.36)}
    path(g,slate,'M-27 116L-13 48L0 0L13 48L27 116H20L0 21L-20 116Z')
    for(let k=-2;k<=2;k++)
      stroke(g,slate,k===0?4:2,k,12,10*k,110)
    for(let j=0;j<7;j++){
      const y=27+j*12,w=y*.215
      stroke(g,slate,2.1,-w,y,w,y)
      stroke(g,slate,1.3,-w,y,0,y+12,w,y)
    }
    stroke(g,slate,2,0,-13,0,9);oval(g,gold,0,-7,2)
    g.restore()
  }
  rect(g,shadow,-26,121,52,154)
  rect(g,stone,-23,121,33,154)
  for(const x of [-27,-15,-3,9,24]){
    rect(g,slate,x,119,4,125)
    rect(g,light,x,119,1.4,112)
    stroke(g,slate,2,x+1,101,x+1,124)
    oval(g,slate,x+1,112,3,7)
  }
  for(const x of [-20,-8,4,17]){
    oval(g,'#493a59',x,148,3.8,14)
    rect(g,'#493a59',x-3.8,148,7.6,25)
    stroke(g,gold,2,x,141,x,171)
    shine(x,153,9,'#ff9b4a78')
  }
  for(let y of [122,130,176,183,224]){
    rect(g,slate,-30,y,60,5)
    rect(g,light,-30,y,58,1.6)
  }
  oval(g,slate,-7,205,16);oval(g,'#ffce87',-7,205,12)
  stroke(g,slate,2,-8,197,-7,205,-1,205)
  for(let i=-5;i<=5;i++){
    const x=i*47,y=i%3?255:234
    rect(g,shadow,x-27,y,54,104)
    rect(g,stone,x-22,y,41,98)
    path(g,slate,'M'+(x-28)+' '+y+'l28 -32 28 32Z')
    rect(g,light,x-26,y,50,2)
    for(let j=-1;j<2;j++){
      const X=x+j*12
      rect(g,gold,X-3,y+15,6,24)
      oval(g,gold,X,y+15,3,7)
    }
    rect(g,shadow,x-25,y-24,5,28)
  }
  g.restore()
  for(let layer=0;layer<2;layer++){
    let x=-30
    while(x<3072){
      const w=r(56,107),y=r(342,390)+layer*53+23*cos(x*.021+1)
      const c=layer?['#79505b','#905858','#9c625e','#6a485c'][~~r(0,4)]:shadow
      rect(g,c,x,y,w+1,185)
      rect(g,slate,x+w*.79,y,w*.21,165)
      path(g,slate,'M'+x+' '+y+'l11 -21h'+(w-19)+'l9 21Z')
      rect(g,light,x,y,w,3)
      for(let j=0;j<3;j++)rect(g,c,x+4+j*6,y-29-r(0,8),5,36)
      for(let i=x+7;i<x+w-10;i+=15)for(let k=y+13;k<530;k+=27){
        const lit=r()<.61
        rect(g,slate,i-1,k-2,10,19)
        rect(g,lit?(r()<.4?gold:'#ff9968'):'#393656',i,k,8,15)
        rect(g,c,i,k+6,8,1)
        rect(g,light,i-2,k+15,12,1.7)
        if(lit)shine(i+4,k+8,15,'#ffb35970')
      }
      x+=w
    }
  }
  for(let i=0;i<900;i++){
    const x=r(0,3072),y=r(464,531)+14*sin(x*.047)
    oval(g,i%2?'#38364b':'#41425c',x,y,r(14,32),r(16,38))
  }
  rect(g,'#35314b',0,510,3072,50)
  for(let x=0;x<3072;x+=64){
    stroke(g,'#302d40',2.8,x,515,x,476)
    oval(g,'#ffedbe',x,476,4)
    shine(x,476,32,'#ffa748cd')
  }
  return g.canvas
}

function banks(){
  const g=canvas(2048,512),r=rng(461)
  // A low sandstone arch over the Kelvin.
  path(g,'#302e49','M0 372H2048V512H1302Q1280 402 1024 402Q768 402 746 512H0Z')
  path(g,'#744b59','M732 516Q764 396 1024 396Q1284 396 1316 516',9)
  rect(g,'#976467',0,371,2048,4)
  for(let i=0;i<2048;i+=14)rect(g,'#352f42',i,350,4,23)
  rect(g,'#302e40',0,348,2048,4)
  for(let i=0;i<2048;i+=126){
    rect(g,'#28283d',i,317,4,48)
    oval(g,'#ffdcaa',i+2,313,5,8)
    const gl=g.createRadialGradient(i+2,313,2,i+2,313,38)
    gl.addColorStop(0,'#ffbc70aa');gl.addColorStop(1,'#ffab4700')
    oval(g,gl,i,313,45)
  }
  // Slim bare branches with copper buds.
  function branch(x,y,a,l,d){
    const u=x+l*cos(a),v=y+l*sin(a)
    stroke(g,'#353044',1.22**d,x,y,u,v)
    if(d){
      branch(u,v,a+r(-.55,-.03),l*r(.72,.88),d-1)
      branch(u,v,a+r(.09,.64),l*r(.68,.87),d-1)
    }else{
      oval(g,'#71405877',u,v,r(3,10),r(3,9))
      oval(g,'#d6887766',u,v,r(1,4))
    }
  }
  for(let i=0;i<29;i++){
    const x=i*82+r(-15,15)
    if(Math.abs(x-1024)<299)continue
    for(let j=0;j<2;j++)branch(x,471,r(-1.91,-1.23),r(39,70),7)
    for(let j=0;j<42;j++)oval(g,r()<.54?'#252537':'#343144',x+r(-67,67),r(407,499),r(19,47),r(11,38))
  }
  return g.canvas
}

function river(root){
  const g=canvas(1024,512),r=rng(946)
  rect(g,gradient(g,0,512,'#372e50','#c97670','#8d6480','#4c5179','#212f4f'),0,0,1024,512)
  for(let i=0;i<7000;i++){
    const y=r(0,512)
    oval(g,r()<.5?'#20233e5e':'#f6ada524',r(0,1024),y,r(1,17),r(.3,1.8))
  }
  for(let x=0;x<1024;x+=31){
    for(let i=0;i<86;i++){
      const y=r(0,1)**1.35
      oval(g,i%2?'#ff8b3599':'#ffd98fc4',x+5*sin(y*60)+r(-1,1)*(3+y*10),y*443,r(.8,5),r(.5,2.2))
    }
  }
  const water=decal(root,g.canvas,0,-1.82,-15,73,36)
  water.rotation.x=-PI/2
  const attrib=water.geometry
  water.geometry=new T.PlaneGeometry(73,36,28,104);attrib.dispose()
  const uv=water.geometry.attributes.uv,base=uv.array.slice()
  return time=>{
    for(let n=0;n<uv.count;n++){
      const x=base[2*n],y=base[2*n+1]
      uv.setX(n,x+.003*sin(y*175+time*3+x*21)+.002*cos(time*2-y*42+x*11))
    }
    uv.needsUpdate=true
  }
}


function scrolls(){
  const g=canvas(768,320),iron='#1d3043',edge='#547272'
  for(let i=0;i<4;i++){
    const x=96+i*192
    g.save();g.translate(x,160)
    stroke(g,iron,14,0,-160,0,160)
    stroke(g,edge,2,-4,-160,-4,160)
    for(const s of [-1,1])for(const d of [-1,1]){
      g.save();g.scale(s,d)
      const curve='M96 165V-4 M0 132 Q29 152 58 124 C84 94 27 68 21 98 C17 118 46 119 42 100 M96 13 Q17 51 9 81 M0 0 L96 135'
      path(g,iron,curve,10)
      path(g,edge,curve,1.8)
      path(g,iron,'M2 32 Q47 48 36 7 Q0 24 2 32')
      g.restore()
    }
    oval(g,'#203346',0,0,39)
    oval(g,'#b4844d',0,0,29)
    oval(g,'#273949',0,0,23)
    for(let i=0;i<8;i++){
      const a=i*PI/4
      oval(g,'#ddae68',12*sin(a),12*cos(a),3,8,-a)
    }
    oval(g,'#ffde84',0,0,6)
    g.restore()
  }
  return g.canvas
}

function lamps(scene,x){
  const iron='#263143',bronze='#ac7851',z=-.96
  // Fluted foot, moulded shoulders, a flared hexagonal glass lantern.
  for(const [y,r,d,h,c] of [
    [.16,.14,.166,.32,iron],[.42,.09,.13,.24,iron],[.535,.105,.114,.036,bronze],
    [1.32,.041,.087,1.54,iron],[2.074,.07,.07,.05,bronze],[2.17,.071,.04,.16,iron],
    [2.26,.152,.073,.065,iron],[2.48,.222,.133,.384,new T.MeshBasicMaterial({color:'#fff1b1'})],
    [2.683,.245,.238,.052,iron],[2.748,.049,.245,.098,iron],[2.82,.044,.036,.083,bronze]
  ])rod(scene,c,x,y,z,r,d,h,6)
  const b=build(scene)
  for(let i=0;i<6;i++){
    const a=TAU*i/6
    b.beam(iron,.017,[x+.139*sin(a),2.29,z+.139*cos(a)],[x+.223*sin(a),2.681,z+.223*cos(a)])
  }
  b.end()
  ball(scene,iron,x,2.877,z,.043,.058,.043)
  glow(scene,x,2.48,z+.23,1.49,1.52,'#ffa237',.91)
  glow(scene,x,2.48,z+.21,3.8,3.8,'#ff8b38',.26)
  const g=canvas(256),gl=g.createRadialGradient(128,128,0,128,128,128)
  gl.addColorStop(0,'#ffb25d80');gl.addColorStop(1,'#ff993000')
  rect(g,gl,0,0,256,256)
  decal(scene,g.canvas,x,.009,-.8,5.5,4.7,true).rotation.x=-PI/2
}

export function bridge(scene){
  const distant=group(scene)
  const sky=decal(distant,hill(),0,6.875,-32,96,17.5,true)
  const bank=decal(distant,banks(),0,3.75,-19,45,11.25,true)
  sky.renderOrder=-5;bank.renderOrder=-3
  const waves=river(distant)
  const stone=canvas(1024,512),r=rng(34)
  rect(stone,'#353345',0,0,1024,512)
  for(let j=0;j<4;j++)for(let i=-1;i<4;i++){
    const x=256*i+(j%2)*128,y=j*128
    rect(stone,['#6d6478','#686175','#756775','#726271'][~~r(0,4)],x+1,y+1,254,126)
    rect(stone,'#f4b58861',x+2,y+2,252,1)
  }
  for(let i=0;i<12220;i++)rect(stone,i%2?'#ffffff1e':'#22243340',r(0,1024),r(0,512),r(.3,4),r(.7,1.7))
  const road=mesh(scene,new T.PlaneGeometry(34,7.5),new T.MeshBasicMaterial({map:tex(stone.canvas,10,4.5)}),0,0,2.45)
  road.rotation.x=-PI/2
  const dark='#243544',warm='#987250',b=build(scene)
  b.box('#675565',34,.16,.29,0,.065,-1.23)
  b.box('#a98479',34,.028,.28,0,.146,-1.23)
  b.box(dark,34,.046,.09,0,.21,-1.23)
  b.box(dark,34,.078,.11,0,.912,-1.23)
  b.box(warm,34,.027,.125,0,.962,-1.23)
  b.box('#29444a',34,.034,.12,0,.997,-1.23)
  for(let j=-10;j<=10;j++){
    const x=j*1.6+.7
    b.box(dark,.078,.831,.12,x,.56,-1.229)
    for(const y of [.212,.87])b.box(warm,.105,.058,.136,x,y,-1.229)
    if(j>=-5&&j<=4&&j%3===0)lamps(scene,x)
  }
  b.end()
  mesh(scene,new T.PlaneGeometry(32,.668),new T.MeshBasicMaterial({map:tex(scrolls(),20,1),alphaTest:.39,side:T.DoubleSide}),.7,.553,-1.232)
  const gaze=vec()
  return (time,camera)=>{
    waves(time)
    const scale=.64+.26*Math.max(0,Math.min(1,(1.27-camera.aspect)*1.6))
    sky.scale.y=scale
    sky.position.y=8.75*scale-1.865
    bank.scale.y=.87
    bank.position.y=5.625*.87-1.865
    camera.getWorldDirection(gaze)
    distant.rotation.y=Math.atan2(-gaze.x,-gaze.z)
  }
}
