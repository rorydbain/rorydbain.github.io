import * as T from './three.js'
import {build,group,mesh,tex,shadow} from './garden.js'
import {canvas,rect,path,oval,stroke,gradient,rng,PI,TAU,sin,cos} from './paint.js'
import {decal,glow,lettering} from './design.js'

// A little hand-lettered electric sign between the piers of the old church.
function sign(){
  const g=canvas(1280,448)
  rect(g,'#310e22',0,0,1280,448)
  rect(g,gradient(g,0,448,'#9b1123','#d02729','#9f1029'),15,15,1250,418)
  g.strokeStyle='#ffae58';g.lineWidth=7;g.strokeRect(48,48,1184,352)
  g.shadowColor='#ffad68';g.shadowBlur=15
  for(let k=0;k<32;k++){
    for(let i of [25,423])oval(g,'#fff6b8',32+39.2*k,i,8)
    if(k<9)for(let i of [24,1256])oval(g,'#fff6b8',i,66+k*39.4,8)
  }
  lettering(g,'THE STAND',640,176,1072,192,'900 100px "Arial Black",Arial,sans-serif','#fff6cf',1)
  lettering(g,'COMEDY CLUB',640,341,748,64,'bold 100px Arial,sans-serif','#fff8d5',19)
  for(const s of [-1,1]){
    stroke(g,'#ffc571',6,640+s*1040/2,340,640+s*814/2,340)
    oval(g,'#ffe9b8',640+s*1040/2,340,10)
  }
  return g.canvas
}

// Diamond panes, painted leadwork and a rose in the head of each lancet.
function stainedGlass(){
  const g=canvas(320,1024),r=rng(4059)
  const jewel=['#ffda79','#fc7741','#eb534f','#a8444a','#ef9d59','#ffc748','#ee7e62','#8b5990','#435b96','#39a6bc','#fff8b3']
  rect(g,'#392c44',0,0,320,1024)
  g.save()
  const boundary=new Path2D('M13 1024V264Q13 116 160 6Q307 116 307 264V1024Z')
  g.clip(boundary)
  for(let j=0;j<25;j++)for(let i=0;i<5;i++){
    const x=i*80+40*(j%2),y=44*j
    path(g,jewel[Math.floor(r(0,j>16?7:11))],'M'+x+' '+(y-42)+'l37 42 -37 42 -37 -42Z')
  }
  for(const y of [265,566,869]){
    oval(g,'#3b2b47',160,y,138)
    oval(g,'#ffb556',160,y,130)
    oval(g,'#392c44',160,y,124)
    for(let j=0;j<12;j++){
      const a=j*TAU/12
      oval(g,j%2?'#ff8141':'#ffce60',160+cos(a)*77,y+sin(a)*77,43,17,a)
      oval(g,j%2?'#e24538':'#474c94',160+cos(a)*86,y+sin(a)*86,24,9,a)
    }
    oval(g,'#ffe076',160,y,31)
    oval(g,'#df5144',160,y,22)
  }
  g.restore()
  return tex(g.canvas)
}

function lobby(){
  const g=canvas(512,512)
  rect(g,gradient(g,0,512,'#6a2330','#ffaf46','#ffe494','#ffa751','#732129'),0,0,512,512)
  for(const x of [115,256,397]){
    const y=x===256?99:128
    stroke(g,'#682c2a',3,x,0,x,y)
    oval(g,'#fffdd0',x,y,20)
  }
  for(const s of [-1,1]){
    g.save()
    if(s===1){g.translate(512,0);g.scale(-1,1)}
    for(let j=0;j<6;j++){
      const w=170-27*j
      path(g,['#991e2a','#bc3332','#711528'][j%3],'M0 0 H'+w+' Q'+w*.83+' 138 '+w*.37+' 258 L'+w*.75+' 512H0Z')
    }
    g.restore()
  }
  return g.canvas
}

export function club(scene){
  const root=group(scene),{box,beam,end}=build(root),r=rng(3553)
  const shadowStone='#514656',stone='#837678',trim='#bc9781',lit='#e2bc8e',sand='#8e7770',ink='#292435',black='#1a1826',slate='#343447'
  const tile=['#897576','#a28a7f','#8b7675','#967e77','#a68d7e','#937877','#a5897b']
  const brick=()=>tile[Math.floor(r(0,tile.length))]
  const cylinder=new T.CylinderGeometry(.5,.5,1,8)
  const cone=new T.CylinderGeometry(.001,.5,1,8)
  const shaft=(c,x,y,z,w,h,top=false)=>box(c,w,h,w,x,y,z,0,0,null,top?cone:cylinder)
  const windowMat=new T.MeshBasicMaterial({map:stainedGlass()})
  const lampMat=new T.MeshBasicMaterial({color:'#fff4bb'})
  function wall(cx,w,h,z){
    box(shadowStone,w,h,4,cx,h/2,z-2.02)
    for(let i=0;i<h-.01;i+=.327){
      let x=cx-w/2
      const tall=Math.min(.327,h-i)
      while(x<cx+w/2-.001){
        const d=Math.min(cx+w/2-x,r(.63,1.14))
        box(brick(),d-.007,tall-.007,.079,x+d/2,i+tall/2,z-.036+r(-.004,.003))
        x+=d
      }
    }
  }
  function gable(x,y,z,w,h,d){
    const sh=new T.Shape()
    sh.moveTo(-w/2,0);sh.lineTo(0,h);sh.lineTo(w/2,0);sh.closePath()
    mesh(root,new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}),new T.MeshLambertMaterial({color:sand}),x,y,z-d)
    for(const s of [-1,1]){
      beam(slate,.25,[x,y+h,z-d/2],[x+s*(w/2+.189),y-.196,z-d/2],d+.25)
      beam(trim,.14,[x,y+h,z+.144],[x+s*(w/2+.189),y-.196,z+.144],.076)
    }
  }
  function arch(x,y,z,w,h,t,c){
    for(const s of [-1,1]){
      function p(u){return [x+s*w*.5*(1-u*u),y+h*u*(1.3-.3*u),z]}
      for(let j=0;j<13;j++)beam(c,t,p(j/13),p((j+1)/13),t*1.5)
    }
  }
  function lancet(x,y,z,w,h){
    const top=.748*h
    const sh=new T.Shape()
    sh.moveTo(-.5,0);sh.lineTo(-.5,.75);sh.quadraticCurveTo(-.5,.896,0,1)
    sh.quadraticCurveTo(.5,.896,.5,.75);sh.lineTo(.5,0);sh.closePath()
    const geo=new T.ShapeGeometry(sh),uv=geo.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)+.5)
    const m=mesh(root,geo,windowMat,x,y,z+.03);m.scale.set(w,h,1)
    for(const s of [-1,1]){
      box(shadowStone,.162,top,.106,x+s*w/2,y+top/2,z+.056)
      box(trim,.083,top,.074,x+s*(w/2+.05),y+top/2,z+.126)
    }
    arch(x,y+top,z+.063,w,h-top,.148,shadowStone)
    arch(x,y+top,z+.127,w+.1,h-top+.05,.088,trim)
    box(trim,w+.385,.126,.24,x,y,z+.066)
    for(let j=1;j<=3;j++)box(ink,w,.031,.044,x,y+j*h*.224,z+.047)
  }
  function buttress(x,z,h,w){
    box(stone,w,h,.64,x,h*.5,z)
    for(let k=0;k<3;k++){
      const a=k*h/3,b=h/3,d=.8-k*.188
      box(sand,w+.045,b,d,x,a+b/2,z+.1+d*.5)
      box(trim,w+.047,.078,d+.068,x,a+b-.144,z+.1+d*.5)
      box('#ac8e7c',w+.074,.174,.412,x,a+b-.03,z+d,.0,.68)
    }
    for(const j of [0,.63])shaft(trim,x,h+j,z+.09,w*1.19,.115)
    shaft(stone,x,h+.298,z+.09,w,.75)
    shaft(stone,x,h+1.5,z+.09,w*1.16,1.713,true)
    shaft(lit,x,h+2.335,z+.09,.08,.157)
  }
  // The gabled west entrance has three lancets and paired doors below it.
  wall(0,8.76,8.6,-.42)
  gable(0,8.58,-.435,8.8,4.4,5.08)
  shaft(trim,0,13.2,-.38,.13,.69)
  lancet(0,5.45,-.418,1.52,6.212)
  for(const s of [-1,1]){
    lancet(s*1.699,5.45,-.418,1.418,4.9)
    buttress(4.095*s,-.18,8.7,.64)
    wall(s*5.574,2.4,6.2,-1.47)
    lancet(s*5.55,1.24,-1.466,1.327,4.43)
    buttress(s*6.834,-1.18,6.31,.565)
    box(slate,3.126,.31,4.575,s*5.59,6.78,-3.536,-s*.55)
    for(let i=0;i<2;i++)lancet(s*3.13,i?4.961:1.021,-.408,.768,i?3.5:3.251)
    buttress(2.38*s,-.206,4.67,.445)
  }
  // The stage lighting spills out of the open double doors.
  const entrance=lobby()
  decal(root,entrance,0,1.375,-.31,2.63,2.75)
  const g=canvas(256),halo=g.createRadialGradient(128,128,0,128,128,128)
  halo.addColorStop(0,'#ffce76');halo.addColorStop(.38,'#ff9b43a8');halo.addColorStop(1,'#ff9b4300')
  rect(g,halo,0,0,256,256)
  const pool=decal(root,g.canvas,0,.009,.42,5.26,6.6,true)
  pool.material.blending=T.AdditiveBlending;pool.material.opacity=.58;pool.rotation.x=-PI/2
  for(const s of [-1,1]){
    const d=build(group(root,1.27*s,0,-.17))
    d.box('#6a1924',1.22,2.667,.105,-s*.61,1.334,0)
    for(const y of [.625,1.9]){
      d.box('#8f2830',1.104,1.173,.132,-s*.61,y,0)
      d.box('#521321',1.014,1.058,.159,-s*.61,y,0)
    }
    d.box('#d49146',.074,.44,.199,-s*1.085,1.24,0)
    d.end().parent.rotation.y=s*1.41
    for(let j=0;j<3;j++){
      const x=s*(1.365+j*.23),z=-.143+j*.178
      shaft(j%2?stone:sand,x,1.258,z,.255,2.574)
      for(const y of [.145,.298,2.42,2.607])shaft(trim,x,y,z,.314,.134)
    }
    box(ink,.224,.529,.172,s*2.39,2.16,.83)
    mesh(root,new T.CylinderGeometry(.16,.104,.402,8),lampMat,s*2.39,2.19,1.02)
    shaft(black,s*2.39,2.435,1.02,.37,.09)
    shaft(black,s*2.39,1.964,1.02,.278,.072)
    glow(root,s*2.39,2.17,1.19,3.65,3.65,'#ff9736',.81)
  }
  for(let j=0;j<4;j++)arch(0,2.64,-.145+j*.177,2.7+j*.462,1.781+j*.247,.246,j%2?trim:stone)
  box(ink,3.71,1.34,.4,0,3.55,.406)
  decal(root,sign(),0,3.55,.617,3.66,1.281)
  glow(root,0,3.4,.663,6.95,3.09,'#f03827',.179)

  // Three stages and four pinnacles carry an octagonal spire.
  wall(6,3.83,13.2,-2.14)
  for(const s of [-1,1]){
    for(const z of [-2.05,-5.64])buttress(6+s*1.788,z,13.4,.455)
    for(const y of [6.9,10.38])lancet(6+s*.68,y,-2.13,.934,2.582)
    if(s===1)gable(6,13.142,-2.13,3.45,1.8,3.72)
  }
  for(const y of [6.58,9.97,13.146]){
    box(trim,4.14,.167,4.22,6,y,-4.077)
    box(shadowStone,4.02,.087,4.12,6,y-.151,-4.077)
  }
  shaft(stone,6,18.098,-4.059,4.392,10.06,true)
  for(let i=0;i<5;i++){
    const y=15.12+i*1.71
    shaft(trim,6,y,-4.059,(23.143-y)*.44+.103,.087)
  }
  shaft(lit,6,23.28,-4.059,.063,1.02)
  // Pavement, the garden railings and neighbouring buildings.
  box('#575366',65,.175,24,0,-.104,-3.35)
  box('#373748',66,.174,12.5,0,-.131,12.41)
  for(let j=0;j<9;j++)for(let k=-15;k<=15;k++){
    box(['#757183','#807688','#726972','#827981'][Math.floor(r(0,4))],1.254,.064,.697,k*1.268+.634*(j%2),-.032,-.035+j*.71)
  }
  for(const s of [-1,1]){
    box(shadowStone,6.32,.428,.32,s*6.002,.214,1.162)
    for(let i=0;i<38;i++){
      const x=s*(2.92+i*.164)
      shaft(ink,x,.849,1.158,.036,.96)
      shaft(ink,x,1.37,1.158,.097,.18,true)
    }
    for(const y of [.42,1.106,1.229])box(black,6.27,.048,.045,6*s,y,1.158)
    for(let k=0;k<4;k++){
      const x=s*(2.918+k*2.045)
      box(stone,.264,1.289,.269,x,.645,1.157)
      box(trim,.332,.093,.341,x,1.291,1.157)
      shaft(stone,x,1.481,1.157,.396,.324,true)
    }
    const x=s*5.7,z=4.79
    shaft(black,x,2.182,z,.112,4.38)
    shaft(ink,x,.413,z,.23,.832)
    shaft(ink,x,4.208,z,.437,.078)
    mesh(root,new T.CylinderGeometry(.317,.194,.61,6),lampMat,x,4.531,z)
    shaft(black,x,4.863,z,.734,.12)
    shaft(black,x,5.08,z,.674,.36,true)
    glow(root,x,4.47,z+.35,4.81,4.81,'#ffb35a',.6)
    shadow(root,x,z,1.3,1.24,.63,.009)
    for(let j=0;j<3;j++){
      const x=s*(13.9+j*10),h=r(9.8,13.445),z=r(-9,-5)
      box(j===1?sand:'#705259',10,h+2,6,x,h*.5-1,z-3)
      box(slate,10.22,.42,6.19,x,h,z-3)
      box(trim,10.16,.124,6.144,x,h-.312,z-3)
      box(stone,1.652,1.564,1.24,x+3.48,h+.66,z-2.447)
      for(let i=0;i<4&&h-2-i*2.657>1;i++)for(let k=-2;k<=2;k++){
        box(ink,1.22,1.833,.16,x+k*1.829,h-2-i*2.657,z)
        box(r()<.4?'#ef9e50':'#404562',1.08,1.687,.136,x+k*1.829,h-2-i*2.657,z+.054)
        box(stone,1.302,.083,.162,x+k*1.829,h-2-i*2.657,z+.091)
      }
    }
  }
  end()
  return root
}
