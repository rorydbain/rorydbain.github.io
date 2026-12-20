import {PI, sin,cos,abs,mix,rng,ease,oval,stroke,rect,path,sky,land,treePainting,canvas} from './paint.js'

// Long lens view of the three steel cantilevers, behind the road crossing.
function forth() {
  const g=canvas(1800,390);
  g.translate(895,0)
  const red='#aa473a',light='#d9754d'
  function girder(w,...p) {
    stroke(g,'#88424a',w+1.5,...p);stroke(g,red,w,...p)
    const v=p.map((n,i)=>i%2?n-w*.33:n)
    if(w>3)stroke(g,light,w*.2,...v)
  }
  for(const x of [-490,0,490]){
    for(const dir of [-1,1]){
      const a=x+dir*56
      rect(g,'#626474',a-21,280,42,37);rect(g,'#c0987d',a-22,276,44,12)
      rect(g,'#efe0b9',a-19,280,15,28)
      girder(10,a,280,x+dir*33,56);girder(5,a,280,x-dir*33,56)
      girder(4,a,280,x+dir*126,105)
      girder(6,x+dir*33,56,x+dir*208,185)
      girder(11,a,277,x+dir*117,239,x+dir*162,215,x+dir*208,203)
      girder(4,x+dir*33,56,x+dir*117,239,x+dir*177,162)
      girder(4,x+dir*84,93,x+dir*162,215)
      girder(5,x+dir*33,56,x+dir*32,248,a,280)
      girder(3,x-dir*33,56,x+dir*32,248)
      girder(2,x+dir*33,56,x+dir*33,39)
      for(let j=0;j<20;j++)rect(g,'#84484750',a-21,319+j*2,42,1)
    }
    girder(6,x-33,56,x+33,56);girder(6,x-56,277,x+56,277)
  }
  girder(6,-905,201,905,201);girder(5,-905,186,905,186)
  for(let i=-900;i<900;i+=15)stroke(g,red,2,i,185,i+8,200,i+15,185)
  for(const x of [-870,-784,784,870])girder(7,x,201,x,312)
  return g.canvas
}
function birds(g,t,x,y,size,white){
  const c=white?'#fffff0':'#3e5a62'
  for(let i=0;i<5;i++){
    g.save()
    g.translate(x+i*51+27*sin(i*8),y+cos(i*9.67)*25+17*sin(i*6+t*1.65))
    const s=size*(i===0?1.4:1)*(.85+.3*sin(i*t*.14))
    g.scale(s,s);g.rotate(.15*cos(t+i))
    const f=sin(t*5.6+i*9)
    for(const k of [-1,1]){
      g.scale(k,1)
      path(g,c,'M0 1 Q8 '+(f*11-6)+' 23 '+(f*15-4)+' Q11 '+(f*10-4)+' 1 4 Z')
      g.scale(k,1)
    }
    oval(g,c,-1,1,4,2.1);g.restore()
  }
}
function yacht(g,x,y,w) {
  g.save();g.translate(x,y);g.scale(w,w)
  path(g,'#604442','M-17 0H16L11 5H-11Z')
  path(g,'#fff6d8','M-1 -38L-14 -3H-1ZM2 -32Q11 -18 13 -4H2Z')
  stroke(g,'#ffffe9',1,-22,6,16,6);g.restore()
}
const r=rng(16),spray=Array.from({length:235},()=>[r(0,1),r(0,1),r(0,6),r(.3,1)])
export function backdrop(el){
  const g=el.getContext('2d',{alpha:false})
  const skies=[sky(true),sky(false)],loch=[land('loch',true),land('loch')]
  let summer,sea,bridge
  function draw(t,stage,w,h,horizon,pan=0){
    // Heights are in thousandths of the viewport, with a mobile-safe centre.
    const W=w/h*1000,s=Math.max(1,W/2210),mid=W/2,atLake=stage==='loch',crossing=stage==='bridge'
    const may=atLake?ease(1.83,6.1,t):1
    const base=atLake?534:horizon
    g.setTransform(el.width/W,0,0,el.height/1000,0,0)
    g.lineCap='round';g.lineJoin='round'
    const dx=mid-1400*s+pan,ox=dx-120+Math.min(t,36)*4
    function paint(a,x,y,alpha=1,k=s){
      if(alpha<=0)return;g.globalAlpha=alpha
      g.drawImage(a,x,y,a.width*k,a.height*k);g.globalAlpha=1
    }
    if(may<1)paint(skies[0],ox,base-1000*s)
    paint(skies[1],ox,base-1000*s,may)
    let lx=dx,ly=base-186*s
    if(atLake){
      lx=mid-1400*s+(W<1080?mix(80,495,ease(6.94,8.98,t)):0)+t*7
      if(may<1)paint(loch[0],lx,ly)
      paint(loch[1],lx,ly,may)
    }else{
      if(crossing){sea ||= land('sea');paint(sea,lx,ly)}
      else {summer ||= land('hills');paint(summer,lx,ly)}
    }
    if(atLake||crossing){
      if(crossing){
        bridge ||= forth()
        let k=Math.min(1.09,Math.max(.57,W/1640))
        const x=mid-900*k+pan*1.8
        paint(bridge,x,base-280*k,1,k)
        yacht(g,x+k*380,base+97,k*1.08);yacht(g,x+k*1205,base+69,k*.68)
        yacht(g,x+k*1400,base+177,k*1.25)
      }
      for(const [x,y,a,l] of spray){
        let X=x*W+pan*.4, Y=base+12+y*(crossing?350:195)
        let f=Math.max(0,cos(a+t*3.1+y*22))
        if(f>.17){
          g.globalAlpha=f*l;oval(g,'#ffffec',X,Y,1+f*y*7,.7+f*.46)
          if(f>.95&&l>.76)oval(g,'#ffffe5',X,Y,.7,f*4)
        }
      }
      g.globalAlpha=1
    }
    birds(g,t,mid+W*.38-(t*76)%(W*1.46),base-206,crossing?1.18:.68,crossing)
    if(atLake){
      const k=Math.max(.87,W/1910),drift=sin(t*1.8)*3-12*t
      for(const i of [-1,1]){
        const x=mid+i*(W*.46-drift)-310*k,y=338+(i+1)*76
        if(may<1)paint(treePainting('snow',i+4),x,y,1,k)
        paint(treePainting(i===1?'pink':'lime',i+4),x,y,may,k)
        if(may<1)paint(treePainting('snow',i+6,true),x,789-i*22,1,1.8*k)
        paint(treePainting('apple',i+6,true),x,789-i*22,may,1.8*k)
      }
    }
  }
  return draw
}
export function wind(el){
  const g=el.getContext('2d')
  return (t,mode,w,h,opacity=1)=>{
    const W=w/h*1000
    g.setTransform(el.width/W,0,0,el.height/1000,0,0);g.clearRect(0,0,W,1000)
    if(!opacity)return
    const winter=mode==='loch'&&t<2.8,petals=(mode==='home'||mode==='loch'),n=winter?175:petals?67:30
    for(let i=0;i<n;i++){
      const [x,y,a,d]=spray[i]
      const X=((x*(W+210)+t*(petals?59:27)*d)%(W+210))+sin(t*1.52+a)*21-105
      const Y=((y*1210+t*(petals?108:37)*d)%1210)+sin(t*1.8+a)*13-101
      const sz=petals?mix(2.4,8,d*d):2.7
      g.globalAlpha=opacity*(.28+d*.68)
      oval(g,winter?'#fffdf9':petals?i%3?'#ffc9ca':'#fff2dc':'#fffacd',X,Y,sz,sz*(.14+.66*abs(cos(t*2+a))),winter?0:t*1.7+a)
    }
    g.globalAlpha=1
  }
}
