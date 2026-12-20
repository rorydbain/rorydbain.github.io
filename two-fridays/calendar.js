import * as T from './three.js'
import {RoundedBoxGeometry} from './round.js'
import {tex,mesh,group} from './garden.js'
import {canvas,oval,rect,stroke,gradient,rng,PI,sin,cos,ease,clamp} from './paint.js'
import {morningPrint,calendarArt,nightSky,skyline,halo,sparkle} from './paintings.js'

function windowSeat(day){
  const g=canvas(2400,1440),r=rng(245)
  rect(g,'#25213e',0,0,2400,1440);if(day){
    rect(g,gradient(g,0,950,'#4c7bac','#a2cde2','#ffc892','#ed9071'),0,0,2400,940)
    halo(g,1900,657,486,'#ffdd7a',.68);oval(g,'#fffad6',1900,655,80)
  }else nightSky(g,2400,910,r,false)
  skyline(g,924,2400,r)
  for(let i=0;i<130;i++){
    const x=r(0,2400),y=r(831,1109)
    halo(g,x,y,r(20,86),'#ffbc5c',.48)
    oval(g,i%4?'#ffe9a170':'#fbac9bb1',x,y,r(4,23))
  }
  for(const x of [198,697,1649,2122]){
    rect(g,'#32273c',x,0,66,1195);rect(g,'#694348',x+47,0,12,1195)
  }
  rect(g,'#38243b',0,1150,2400,220)
  rect(g,gradient(g,1210,230,'#ab6150','#764240','#452839'),0,1210,2400,230)
  for(let j=0;j<320;j++){
    const x=r(0,2400),y=r(1210,1440)
    oval(g,j%2?'#ffe78921':'#3426342a',x,y,r(9,200),r(.3,1.9))
  }
  for(const side of [-1,1]){
    g.save();g.translate(1200,0);g.scale(side,1)
    for(let i=0;i<46;i++){
      const n=i*.17,x=920+sin(n*6)*80,y=1219-n*83,xx=x+r(-240,190),yy=y-r(1,291)
      stroke(g,'#323137',8,952,1256,x,y,xx,yy)
      oval(g,['#235454','#193941','#253c4c','#467059'][i%4],xx,yy,r(17,44),r(54,128),n)
      oval(g,'#e07051',xx+15,yy-14,r(4,10))
    }
    g.restore()
  }
  const blurred=canvas(2400,1440)
  blurred.filter='blur(8px)';blurred.drawImage(g.canvas,0,0)
  return blurred.canvas
}
export function calendar(){
  const scene=new T.Scene(),root=group(scene),art=calendarArt(),room=windowSeat(false),dawn=windowSeat(true),sheets=[],first=morningPrint()
  scene.add(new T.HemisphereLight('#fff6de','#efbfcb',1.72))
  const lamp=new T.DirectionalLight('#ffefd1',2.2);lamp.position.set(-5,7,5);scene.add(lamp)
  for(let [w,h,d,z,color] of [[5.45,5.87,.21,-.19,'#b44b39'],[5.27,5.68,.125,-.025,'#ebc795']]){
    mesh(root,new RoundedBoxGeometry(w,h,d,4,.059),new T.MeshStandardMaterial({color}),0,0,z)
  }
  for(let x of [-1.665,1.665]){
    for(let k of [-.045,.045]){
      mesh(root,new T.TorusGeometry(.36,.037,10,40),new T.MeshStandardMaterial({color:'#f9ba56',roughness:.31,metalness:.27}),x+k,2.88,-.02).rotation.y=PI/2
    }
  }
  for(let i=5;i<=15;i++){
    const g=canvas(1040,1120);g.drawImage(art,0,0)
    if(i<=8){
      g.drawImage(first,30,30,980,425)
      for(let x of [187,853]){oval(g,'#dca971',x,55,22);oval(g,'#29213a',x,55,19)}
    }
    g.textAlign='center';g.fillStyle='#bd352e'
    g.font='bold 350px Georgia, serif';const m=g.measureText(i);g.fillText(i,520,772+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5)
    g.font='bold 43px Georgia,serif';g.fillStyle='#2d4051'
    g.fillText(['Friday','Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday'][(i-1)%7].toUpperCase().split('').join(' '),520,989)
    for(let sign of [-1,1])sparkle(g,520+sign*241,974,12,'#c79854')
    sheets.push(mesh(root,new T.PlaneGeometry(5.2,5.6,6,42),new T.MeshBasicMaterial({map:tex(g.canvas),side:T.DoubleSide})))
  }
  function pose(t,a,cam,second,g,w,h){
    const u=second?3+7*clamp((t-.85)/2.17):3*clamp((t-1.08)/1.44)
    const s=second?ease(.8,-.08,t):0
    const scale=Math.min(1.055,a*1.12)
    root.position.y=-.095+.035*sin(t*2)-s*7.9
    root.rotation.set(-.05+sin(t*1.1)*.025+s*.32,-.18*cos(t*.81),-.036*cos(t*1.14)-s*.24)
    root.scale.setScalar(scale*(.895+.108*ease(-.4,4.7,t)))
    cam.fov=36;cam.position.set(0,0,11.06);cam.lookAt(0,0,0)
    sheets.forEach((sheet,i)=>{
      // The page curls well outside its original bounds, when turning over the binding.
      sheet.frustumCulled=false
      sheet.visible=i>=Math.floor(u)&&i<=Math.ceil(u)
      if(!sheet.visible)return
      const {geometry,material}=sheet
      const p=clamp(u-i),attr=geometry.attributes.position
      for(let j=0;j<attr.count;j++){
        const d=Math.floor(j/7)/42,x=attr.getX(j),len=5.6*d-.275
        let a=PI*ease(.02,.85,p+d*.15*p)+sin(PI*p)*(.78*d-.53+sin(d*PI)*.21+x*.022)
        attr.setY(j,2.525-len*cos(a)+ease(.7,1,p)*7)
        attr.setZ(j,.04+(10-i)*.005+Math.max(0,len)*sin(a)+.11*sin(PI*d)*sin(PI*p))
      }
      attr.needsUpdate=true;material.color.setScalar(1-.32*sin(p*PI))
    })
    g.save();g.translate(w/2,h/2)
    const k=Math.max(w/2290,h/1380)
    g.scale(k,k);g.translate(-1200,-720)
    g.drawImage(second?room:dawn,0,0)
    const r=rng(61)
    for(let i=0;i<90;i++){
      const x=r(110,2290),y=(r(0,1400)+t*r(26,51))%1400
      oval(g,'#ffffe663',x+15*sin(t+i),y,r(1,4))
    }
    let ox=0,oy=0
    for(let i=0;i<33;i++){
      const x=i*75,y=100+167*Math.sin(i/32*2*PI)**2
      if(i)stroke(g,'#251d39',5,ox,oy,x,y)
      ox=x;oy=y
      const k=.78+.22*sin(t*2.7+i*2.4)
      stroke(g,'#251d39',6,x,y,x,y+21)
      halo(g,x,y+30,135,'#ffa942',.5*k);halo(g,x,y+30,51,'#ffc251',k)
      oval(g,'#fff6bb',x,y+30,10*k,14*k)
    }
    g.restore()
  }
  return {scene,pose}
}
