import * as T from './three.js'
import {canvas,oval,path,rect,stroke,gradient,rng,PI,TAU,sin,cos,ease,mix,clamp} from './paint.js'
import {ground,shadow,tex,group,build,mesh} from './garden.js'
import {board,line} from './london.js'
import {boat,shingle} from './boat.js'
import {halo,sparkle} from './paintings.js'

// Stratified chalk behind the tracks between Folkestone and Dover.
function cliffs(){
  const g=canvas(2600,640),r=rng(234)
  for(let i=0;i<2600;i+=2){
    const y=250+105*sin(i*.0052)+95*sin(i*.0028+.2)+18*sin(i*.036)
    rect(g,'#c4d685',i,y+r(-5,5),2.5,630)
  }
  for(let i=0;i<2680;i+=23){
    const y=288+105*sin(i*.0052)+95*sin(i*.0028+.2)+18*sin(i*.036)+r(-15,12),d=r(120,182),a=r(42,88)
    const tone=['#f1e2bc','#fff5d1','#eee3ce','#f4ebdb','#dedcd7'][Math.floor(r(0,5))]
    g.save();g.translate(i,y)
    path(g,tone,'M0 0L'+a+' 0L'+(a-69)+' 650H-80Z')
    for(let j=0;j<20;j++){
      const x=r(0,a),y=r(0,420)
      stroke(g,j%3?'#8192ab29':'#fff7e2b0',r(.4,9),x-.11*y,y,x-.11*(y+d),y+d)
    }
    for(let j=0;j<56;j++){
      const x=r(0,a),y=r(5,570)
      oval(g,'#9386774a',x-.11*y,y,r(1,6),r(.5,4))
    }
    for(let j=0;j<24;j++)oval(g,['#728763','#94a854','#bfcf76'][j%3],r(-4,a),r(-21,3),r(4,23),r(2,12))
    g.restore()
  }
  for(let i=0;i<500;i++){
    const x=r(0,2600),y=r(566+31*cos(x/78),654)
    oval(g,['#717c51','#526858','#99a957','#b2bc64'][i%4],x,y,r(11,62),r(11,28))
  }
  return g
}
function water(root,x,y,z,w,d){
  const g=canvas(1024,1024),r=rng(113)
  rect(g,'#53a7b6',0,0,1024,1024)
  for(let j=0;j<5900;j++){
    const X=r(0,1024),Y=r(0,1024)
    oval(g,j%4?'#26699d3a':'#ccfffb54',X,Y,r(2,58),r(.6,4),r(-.05,.05))
    if(j%17===0)oval(g,'#fffeecad',X,Y,r(1,18),1.9)
  }
  const map=tex(g.canvas,w/22,d/18)
  mesh(root,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map}),x,y,z).rotation.x=-PI/2
  return t=>{map.offset.set(-.009*t,.012*t)}
}
export function railway(){
  const root=new T.Group(),{box,end}=build(root)
  const bank=board(root,cliffs(),190,45,-25,22,-16,true)
  bank.material.alphaTest=.4;bank.material.transparent=false;bank.material.depthWrite=true
  for(const x of [165,-215]){
    const copy=bank.clone();copy.position.x=x;root.add(copy)
  }
  ground(root,410,22,0,-9.1,'grass','#94a268',-.28,8)
  box('#90888a',400,4,5.3,0,-2.24,0)
  box('#e6c7a6',400,.21,.56,0,-.18,2.62)
  for(let i=-125;i<125;i++){
    const x=i*1.3
    box('#493d46',.27,.129,2.5,x,-.19,0)
    if(i%12===0){
      box('#49596c',.124,6.1,.155,x,2.79,-2.31)
      box('#384965',.102,.104,3.1,x,5.73,-1.15)
    }
    if(i%2===0)box('#686575',.091,.657,.088,x,.174,2.61)
  }
  box('#684f60',400,.037,.049,0,5.57,0)
  for(let z of [-.717,.717]){
    box('#5c5862',400,.16,.137,0,-.08,z);box('#bebbc2',400,.028,.145,0,-.012,z)
  }
  box('#474756',400,.075,.076,0,.51,2.61)
  end()
  const waves=water(root,0,-3.6,17,400,31)
  return {root,waves}
}

function frontage(root){
  const {box,beam,end}=build(root),r=rng(53)
  const glass=canvas(192,256)
  rect(glass,gradient(glass,0,256,'#5b7b96','#a7bdc9','#f6bc94','#52546b'),0,0,192,256)
  rect(glass,'#273b51a2',0,0,192,43)
  for(let x of [3,96,186])rect(glass,'#fff7d9',x,0,5,256)
  for(let y of [42,85,128,171,214])rect(glass,'#fff7d9',0,y,192,5)
  const name=canvas(1024,126)
  rect(name,'#243044',0,0,1024,126)
  rect(name,'#eeb85f',0,6,1024,4);rect(name,'#eeb85f',0,114,1024,4)
  line(name,'T H E   R O Y A L   H O T E L',512,92,918,'bold 81px Georgia','#fff0d5')
  board(root,name,9,.98,0,2.84,1.15)
  for(let i=-2;i<10;i++){
    const inn=i===0,x=i>0?i*5.8+2.95:i<0?i*5.8-2.95:0
    const w=inn?11.6:5.8,h=inn?10:r(7.35,11.36),z=inn?0:r(-1.9,-.6)
    const c=inn?'#fff4de':['#f0ab95','#b6ccc5','#fff8d6','#e5b987','#ccd4dc'][i+2>0?(i+2)%5:0]
    const roof=['#435572','#b06548','#4f596d'][(i+3)%3]
    box(c,w,h,6,x,h/2,z-3)
    for(let s of [-1,1]){
      box(roof,w+.08,.24,3.55,x,h+.63,z-3+1.5*s,0,.47*s)
      box(c,.72,2,.66,x+s*(w*.5-.46),h+1.31,z-3)
      for(let k of [-1,1])box('#9b634c',.2,.47,.23,x+s*(w*.5-.46)+.163*k,h+2.46,z-3)
    }
    for(let j=0;j<(inn?4:2);j++){
      const a=x+2.65*(j-(inn?1.5:.5))
      for(let floor=0;floor<3;floor++){
        const y=1.36+floor*(h-3)/2
        const door=floor===0&&(j===1||inn)
        box('#fffae6',1.55,door?2.47:1.94,.21,a,y,z+.06)
        if(!door){
          board(root,glass,1.37,1.74,a,y,z+.18)
          box('#fff8eb',1.75,.12,.32,a,y-1,z+.19)
        }else{
          box(inn?'#33435a':i%2?'#be5348':'#398387',1.34,2.27,.08,a,y,z+.22)
          box('#ffdb92',.86,.66,.044,a,y+.35,z+.28)
        }
      }
      if(inn){
        box('#f8eedc',.19,8.97,.23,a-1.32,4.5,z+.84)
        for(let k of [3.4,6.66]){
          box('#e3d3c2',2.75,.17,1.34,a,k,z+.57)
          box('#fff9e2',2.72,.09,.12,a,k+.84,z+1.12)
          for(let n=-5;n<=5;n++)box('#fdf6ea',.072,.77,.072,a+n*.228,k+.45,z+1.11)
          for(let s of [-1,1])beam('#fff3df',.083,[a+s*1.31,k+.06,z+1.13],[a,k+.84,z+1.13])
        }
        box('#fff7e2',2.63,1.32,1.24,a,h+.44,z-1.13)
        board(root,glass,.84,.99,a,h+.53,z-.49)
        for(const s of [-1,1])box('#44576b',1.58,.12,1.8,a+.68*s,h+1.34,z-1.13,-s*.47)
      }
    }
  }
  box('#c9b8a1',94,.12,4.2,22,.06,1.98)
  box('#7b7374',94,.06,2,22,.03,4.98)
  for(let n=-4;n<20;n++){
    const a=n*3.6
    box('#4a4f51',.085,1.17,.085,a,.59,5.77)
    box('#4a4f51',3.6,.066,.07,a+1.8,1.05,5.77)
    if(n%4===0){
      box('#2b4147',.14,4,.14,a,2,5.74)
      box('#ffdf91',.34,.48,.34,a,4.22,5.74)
      box('#354254',.51,.09,.51,a,4.49,5.74)
    }
  }
  end()
}
function pier(root){
  const {box,beam,end}=build(root)
  for(let i=0;i<20;i++){
    const x=4*i-8
    box('#a38e86',4,.57,2.75,x+2,1.25,0)
    for(let z of [-1.25,1.25]){
      for(let j of [0,1,2,3])box('#4a5357',.047,.92,.06,x+j,1.99,z)
      for(let y of [1.75,2.1,2.4])box('#50585b',4,.064,.068,x+2,y,z)
      box('#645d5a',.44,3,.54,x,.15,z*.81)
      beam('#9e8e80',.25,[x,-.18,z*.81],[x+1.31,1.24,z*.81])
    }
    if(i%2===0){
      box('#594d47',.1,2.41,.1,x,2.68,-1.17)
      box('#fdf4cc',.5,.19,.4,x,3.92,-1.17)
    }
  }
  box('#a07758',8,2.52,4,64,2.62,0)
  box('#414c5e',9,.26,5,64,4,0)
  for(let x=0;x<8;x++)box('#f6bd88',.81,1.79,.14,60.54+x,2.63,2.01)
  end()
}
export function beach(){
  const root=new T.Group(),village=group(root,-13.74,0,-10)
  village.rotation.y=PI/2;frontage(village)
  const quay=group(root,0,0,-27);quay.rotation.y=-.24;quay.scale.setScalar(1.34);pier(quay)
  const sand=tex(shingle(),7,26)
  const land=mesh(root,new T.PlaneGeometry(28,104),new T.MeshBasicMaterial({map:sand,color:'#fff5e3'}),-11.4,0,-34)
  land.rotation.x=-PI/2
  const waves=water(root,106,-.17,-77,208,220)
  const fleet=[]
  for(const [x,z,a] of [[-3.66,-.9,-.49],[-4.23,-9,.64],[-3.51,-16,.27],[-3,-20,-.48]]){
    const b=boat();b.position.set(x,.01,z);b.rotation.y=a;root.add(b);fleet.push(b)
  }
  const foam=canvas(1024,128),r=rng(814)
  for(let i=0;i<4900;i++){
    const x=r(0,1024),y=52+14*cos(x*.024)+15*sin(x*.012)
    oval(foam,i%2?'#fff9db75':'#c9f2e7ca',x,y+Math.abs(r(-1,1)**3)*64,r(.4,9),r(.5,3))
  }
  const surf=[]
  for(let n=0;n<2;n++){
    const edge=board(root,foam,94,n?2.9:1.8,2.88,-.006+n*.013,-20,true)
    edge.rotation.order='YXZ';edge.rotation.set(-PI/2,-PI/2,0);edge.material.map.repeat.set(12,1)
    surf.push(edge)
  }
  function tide(t){
    waves(t)
    for(let i=0;i<2;i++)surf[i].position.x=3.15+.49*sin(t*1.74+2*i)+i*.7
    for(const b of fleet)b.userData.sway(t+b.position.z)
  }
  return {root,tide}
}
let clouds
function winterSun(){
  const g=canvas(2400,1400),r=rng(32)
  rect(g,gradient(g,0,1050,'#284e80','#6199c0','#a4ced6','#fbd6a6','#ff977a'),0,0,2400,1400)
  for(let i=0;i<76;i++){
    const a=r(0,2400),b=r(380,820)
    for(let k=0;k<36;k++)oval(g,k%3?'#ffe7cf1c':'#e9988d16',a+r(-214,140),b+r(-12,10),r(27,271),r(.7,6),-.045)
  }
  halo(g,1810,772,548,'#ffb865',.48);halo(g,1810,772,233,'#fff8b0',.76)
  oval(g,'#fffee0',1810,772,62)
  return g.canvas
}
export function coastSky(g,w,h,t){
  clouds ||= winterSun()
  const z=Math.max(w/2260,h/1280)
  g.drawImage(clouds,(w-2400*z)/2,(h-1400*z)*.5,2400*z,1400*z)
}
function gull(g,x,y,size,phase){
  g.save();g.translate(x,y);g.scale(size,size);g.rotate(-.13)
  for(let side of [-1,1]){
    g.save();g.scale(side,1);g.rotate(.28*sin(phase))
    path(g,'#575973','M0 0Q15 -17 36 -10Q18 -12 0 5Z')
    path(g,'#ffedd7','M0 0Q9 -15 27 -11Q15 -11 0 3Z');g.restore()
  }
  g.restore()
}
export function postcard(g,w,h,t){
  const n=clamp((1.32-w/h)/.9)
  for(let i=0;i<5;i++){
    const k=i*.77
    gull(g,w*(.99+.071*i-.05*t),h*(.23+.041*i+.015*sin(t+k)),Math.min(w,h)*.0011*(1+.23*sin(i*3)),t*4+k)
  }
  const fade=ease(4.46,6.02,t)
  if(!fade)return
  const s=Math.min(w/690,h/860)
  g.save();g.globalAlpha=fade;g.translate(w*.5,h*(.147+n*.025)+(1-fade)*37*s)
  g.scale(s,s);g.fillStyle='#fff7d9';g.textAlign='center'
  g.shadowColor='#18274560';g.shadowBlur=9*s;g.shadowOffsetY=4*s
  g.font="italic 164px Georgia,serif";g.fillText('Deal',0,39)
  g.font='bold 35px Georgia,serif'
  g.fillText('Friday 8th → Saturday 9th of Jan',0,104,590)
  for(const side of [-1,1]){
    sparkle(g,227*side,-12,14)

  }
  g.restore()
  g.save();g.globalAlpha=fade;g.strokeStyle='#fff9e6';g.lineWidth=s*26;g.strokeRect(0,0,w,h)
  g.restore()
}
