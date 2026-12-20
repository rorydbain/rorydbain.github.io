import {canvas,oval,path,rect,stroke,gradient,rng,PI,TAU,sin,cos,ease,mix,clamp} from './paint.js'
import {halo,sparkle} from './paintings.js'

// The five letters are built directly from the shape of the lettering on the ticket.
function lettering(){
  const g=canvas(1600,790)
  g.fillStyle='white'
  g.scale(2,2);g.translate(54,48)
  const letters=[
    'M0 0H82Q151 0 151 64V101Q151 163 82 163H63V262H0Z M63 48V116H75Q89 116 89 98V65Q89 48 75 48Z',
    'M157 0H240Q308 0 308 61V91Q308 127 280 140L313 262H247L223 151H220V262H157Z M220 48V111H232Q246 111 246 95V65Q246 48 232 48Z',
    'M319 0H382V262H319Z',
    'M393 0H472Q550 0 550 72V190Q550 262 472 262H393Z M456 49V213H466Q487 213 487 190V73Q487 49 466 49Z',
    'M560 0H685V49H623V102H672V149H623V213H689V262H560Z'
  ]
  g.shadowColor='#ef2669';g.shadowBlur=54
  for(let d of letters)g.fill(new Path2D(d),'evenodd')
  g.shadowColor='#ff9793';g.shadowBlur=16
  for(let d of letters)g.fill(new Path2D(d),'evenodd')
  g.textAlign='center';g.font='1000 80px Arial,sans-serif'
  g.fillText('THE MUSICAL',344,340,380)
  return g.canvas
}
let mark
function velvet(g,width,top,bottom,count,open,side){
  g.save();g.scale(side,1)
  const gap=width*open,dx=(width-gap+9)/count
  for(let i=0;i<count;i++){
    const x=gap-8+i*dx,l=dx*(1+.075*sin(i*8))
    const col=g.createLinearGradient(x,0,x+l,0)
    for(const [k,c] of [[0,'#310b23'],[.16,'#71102b'],[.46,'#ab1932'],[.58,'#c82742'],[.79,'#7f1330'],[1,'#35071e']])col.addColorStop(k,c)
    const b=bottom+5*cos(i*4)
    rect(g,col,x,top,l+4,b-top-4)
    g.beginPath();g.moveTo(x,b-5);g.quadraticCurveTo(x+l*.6,b+16,x+l+4,b-4);g.fill()
    for(let j of [9,15])stroke(g,j===9?'#cc773c':'#f1bc64',j===9?4:1.5,x,b-j,x+l*.5,b+5-j,x+l+4,b-j)
  }
  g.restore()
}
export function stageShow(g,w,h,t){
  const u=ease(.45,2.95,t),r=rng(141),W=w*455/h
  g.save();g.translate(w*.5,h*.5);g.scale(h/910,h/910)
  rect(g,gradient(g,-455,910,'#0e061e','#230845','#0a0722'),-W,-455,2*W,910)
  halo(g,0,-94,580,'#a724b8',.56)
  for(const s of [-1,1]){
    const x=s*W*.72,y=-416,dx=-x+s*125*sin(1.33*t)
    g.save();g.translate(x,y);g.rotate(-Math.atan2(dx,824))
    const c=gradient(g,0,885,'#ffe7ee91','#ee8cff32','#af54fb00')
    path(g,c,'M-12 0L-235 932H235L12 0Z');g.restore()
    halo(g,x,y,145,'#ffb6ff',.9);oval(g,'#fffee6',x,y,35,13)
  }
  for(let j=0;j<90;j++){
    const x=r(-W,W)+24*sin(j+t*.6),y=r(-390,372)+30*cos(j+t*.5)
    halo(g,x,y,r(45,230),j%2?'#7031d9':'#ef218d',.045)
  }
  for(let j=0;j<235;j++){
    const x=r(-W,W)+22*sin(j+t*.6),y=385-((r(0,825)+r(4,26)*t)%825)
    g.globalAlpha=r(.1,.78)*(.7+.3*sin(t+j))
    if(j%8===0)sparkle(g,x,y,r(2,8))
    else oval(g,'#ffdfb6',x,y,r(.5,2.4))
  }
  g.globalAlpha=1
  const factor=Math.min(1,W/583)*(.95+ease(1,8,t)*.07)
  g.save();g.scale(factor,factor)
  mark ||= lettering()
  g.drawImage(mark,-482,-356,964,476)
  g.globalAlpha=ease(2.2,3.15,t)
  g.translate(0,26+20*(1-g.globalAlpha))
  g.fillStyle='#fffbec';g.textAlign='center'
  const mobile=clamp(1-W/645)
  g.font=(56+mobile*22)+"px Georgia,serif";g.fillText('Friday 15 Jan 2027',0,191)
  g.font='bold '+(34+mobile*21)+'px Arial,sans-serif';g.fillStyle='#ffdeb5'
  g.fillText('19:30 GMT',0,257+mobile*32)
  for(const s of [-1,1]){
    const y=245+mobile*27
    stroke(g,'#ffc4b7',1.8,s*(136+mobile*42),y,s*226,y);sparkle(g,247*s,y,10,'#ffc4b7')
  }
  g.restore()
  // Fixed wings and rising house curtain with a stitched hem.
  for(let side of [-1,1]){
    velvet(g,W+5,-465,464,5,.88,side)
    velvet(g,W+8,-470,482-u*903,Math.max(4,Math.round(W/83)),0,side)
  }
  g.save();g.beginPath();g.rect(-W,-470,2*W,942-u*903);g.clip()
  rect(g,gradient(g,-455,920,'#1204229d','#59062500','#29001a94'),-W,-455,2*W,920);g.restore()
  for(let j=-2;j<=2;j++){
    const q=W*.43
    g.save();g.translate(j*q,-469);g.scale(q/321,1)
    for(let k=0;k<6;k++){
      g.scale(1,.93)
      path(g,gradient(g,5,111,'#360522','#ae132b','#540924'),'M-189 -9Q0 211 189 -9V-65H-189Z')
      if(!k)path(g,'#feb550','M-189 -9Q0 211 189 -9',3.1)
    }
    g.restore()
  }
  rect(g,gradient(g,350,105,'#10082100','#11091c'),-W,350,2*W,110)
  for(let x=-W;x<W;x+=49){halo(g,x,413,39,'#ffb24c',.66);oval(g,'#ffe8a6',x,414,6,3)}
  for(let j=0;j<2;j++)for(let x=-W+j*33;x<W+58;x+=68)oval(g,j?'#0c091b':'#291326',x,463+j*17,34,32)
  g.restore()
}
