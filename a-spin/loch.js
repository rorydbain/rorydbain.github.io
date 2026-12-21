import * as T from './three.js'
import {sky,canvas,oval,path,stroke,rect,gradient,sin,cos,PI,TAU,mix,rng,ease,clamp} from './paint.js'
import {ground,group,build,shadow,woodland,vec,mesh,tex} from './garden.js'

function hills(){
  const g=canvas(3800,920),r=rng(1784)
  // Broken light on the flanks of the hills, with cool shadows down the burns.
  function range(offset,y0,h,light,shade,mist){
    const points=[]
    const yAt=x=>{
      let a=x*.0051+offset
      return y0-h*(.42+.33*sin(a)+.144*sin(1.93*a+.32)+.066*sin(4.71*a)+.021*sin(11*a))
    }
    for(let x=-5;x<3810;x+=4)points.push([x,yAt(x)+r(-2,2)])
    g.beginPath();g.moveTo(-5,735)
    for(const [x,y] of points)g.lineTo(x,y)
    g.lineTo(3810,735);g.closePath()
    g.fillStyle=gradient(g,y0-h,h*1.32,shade,light,mist);g.fill()
    g.save();g.clip()
    for(const [x,y] of points){
      const dir=yAt(x+6)>y?.44:-.48
      if(r()>.54){
        const a=r(20,205)
        path(g,dir>0?'#33416b1a':'#fff5b424',`M${x} ${y} l${a*dir} ${a} l${r(-5,37)} 0 Z`)
      }
      for(let i=0;i<4;i++){
        const dy=r(0,h*.51)
        oval(g,i%2?'#fff0bd15':'#32567413',x+dy*dir,y+dy,r(2,19),r(.5,3),-dir)
      }
    }
    g.restore()
  }
  range(2.8,522,255,'#acb0bd','#9aabc3','#e4d1b4')
  range(.4,526,199,'#89aab3','#678a9e','#c8cdb1')
  range(3.49,558,128,'#8ead85','#5c8781','#cec883')
  for(let i=0;i<1300;i++){
    const x=r(0,3800),y=521+15*sin(x*.01)+r(-8,7)
    oval(g,i%2?'#5b8273':'#718d78',x,y,r(5,24),r(4,13))
    if(i%22===1){
      rect(g,'#fff0c1',x,y-4,16,11)
      path(g,'#a45941',`M${x-2} ${y-4}l4 -6h13l4 6Z`)
    }
  }
  rect(g,gradient(g,539,362,'#ffefcb','#83bec0','#5797a3','#e3e8b5'),0,539,3800,420)
  for(let i=0;i<4100;i++){
    let x=r(0,3800),y=r(541,881)
    oval(g,i%3?'#fff2c96c':'#2e818f40',x,y,r(1,54),r(.51,1.9),r(-.034,.034))
  }
  for(let i=0;i<4;i++){
    let x=640+811*i,y=r(556,619)
    path(g,'#fff7d6',`M${x} ${y}v-48l-17 48Zm4 -34v34h12Z`)
    stroke(g,'#465f69',4,x-16,y+3,x+13,y+3)
  }
  for(let i=0;i<2;i++){
    g.fillStyle=i?'#96b14e':'#3c7565';g.beginPath()
    for(let x=0;x<=3800;x+=4){
      const y=693+sin(.006*x+i*1.07)*47+11*cos(x*.016)+r(-3,3)+i*52
      g.lineTo(x,y)
    }
    g.lineTo(3800,920);g.lineTo(0,920);g.fill()
  }
  return g.canvas
}
export function loch(){
  const root=new T.Group(),skyline=sky(),valley=hills(),b=build(root)
  const road=ground(root,128,4.46,0,.73,'tarmac','#978987',-.005,3.2)
  const verge=ground(root,128,5.53,0,-4.23,'grass','#bfca61',-.009,4.7)
  const posts=group(root),fence=build(posts),grass=woodland(posts,162)
  // Fence posts every 2.8m, grasses and daisies at the edge of the lane.
  for(let k=0;k<12;k++){
    const x=k*2.8-16.8
    fence.box('#735446',.087,.598,.081,x,.273,-3.74)
    fence.box('#b08453',.092,.025,.089,x,.563,-3.74)
    fence.box('#fff1c8',.961,.003,.045,x,.001,-1.21)
    grass.meadow(x,x+2.63,-2.86,-1.58,8,.192)
  }
  for(let k=0;k<3;k++)b.box('#886943',120,.008,.008,0,.135+k*.18,-3.71)
  b.end();fence.end()
  shadow(root,.043,0,2.29,.481,.79,.003)
  for(const x of [-.417,.6])shadow(root,x,0,.544,.147,.92,.006)
  const brush=group(root),green=woodland(brush,20)
  for(const x of [-40,-23,-16,-1,3.1,17.8,24.6,31.6,53.6]){
    green.tree(x,-5.74,Math.abs(x)%2+.82,'apple',true)
    if(x>4)green.tree(x+1.1,-5.92,3.12+sin(x)*.62,'lime')
  }
  function paint(g,fx,w,h,t,cam,dist,settle){
    road.material.map.offset.x=dist/3.2
    verge.material.map.offset.x=dist/4.7
    posts.position.x=-dist%2.8;brush.position.x=26-dist
    grass.breeze(t,cam);green.breeze(t,cam)
    const horizon=h*(.5+.5*Math.tan(cam.rotation.x)/Math.tan(cam.fov*PI/360))
    const s=Math.max(h/1120,w/2120),u=w/2
    const dx=Math.min(w-2800*s,Math.max(-2800*s,0))
    const travel=cam.rotation.y*205-t*6
    rect(g,gradient(g,0,h,'#549fc2','#ffeece','#89a654'),0,0,w,h)
    const x=Math.min(0,Math.max(dx,u+s*(-1260+travel)))
    g.drawImage(skyline,x,horizon-s*1019,s*2800,s*1100)
    // Layered parallax gives the ridge, the loch and the near verge different speeds.
    const y=horizon-546*s
    g.drawImage(valley,u+s*(-1810+travel*2),y,3800*s,920*s)
    for(let i=0;i<5;i++){
      g.save();g.translate(u+s*(555-31*t+i*52+sin(2*i)*37),horizon-s*(300+sin(i*11)*55+10*sin(t*1.8+i)))
      g.scale(s*.78,s*.78)
      for(let k of [-1,1]){
        const a=sin(t*5+i)*13
        g.scale(k,1);path(g,'#294351',`M0 0 Q6 ${a*.6-5} 21 ${a} Q8 ${a*.5} 0 3`);g.scale(k,1)
      }
      g.restore()
    }
    for(let i=0;i<32;i++){
      const X=((12415+i*871.43-t*54*(1+.43*cos(i)))%(w/s))*s
      const Y=h*(.18+.76*(.51+.49*cos(i*19+t*.32)))
      oval(fx,'#fff9d7b3',X,Y,(1.9+cos(i+t))*s,s,t+i*.2)
    }
  }
  return {root,paint}
}
