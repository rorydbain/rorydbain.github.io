import {canvas,path,stroke,rect,oval,gradient,sin,PI,ease,rng} from './paint.js'
import {yellow,black} from './kit.js'

// A letterpress swing tag. The stripes pick up the woven bands on the jersey.
const ink='#20222b',tomato='#cf4935',gold='#dda14a'
function label(){
  const g=canvas(1200,1060),r=rng(712)
  g.scale(2,2);g.translate(300,0)
  const shape='M-190 24H190L274 108V462Q274 484 252 484H-252Q-274 484 -274 462V108Z'
  const border='M-186 37H186L261 112V458Q261 471 249 471H-249Q-261 471 -261 458V112Z'
  path(g,ink,shape,5)
  g.save()
  g.translate(0,5);path(g,'#9c6038',shape);g.restore()
  path(g,gradient(g,0,482,'#ffeabb','#fffae2','#fff5d7','#fbebc3'),shape)
  g.save();g.clip(new Path2D(shape))
  for(let y of [0,1,2])rect(g,[black,yellow,black][y],-281,426+y*13,562,13)
  for(let i=0;i<25000;i++){
    const x=r(-270,270),y=r(23,482)
    rect(g,i%2?'#8447290a':'#ffe3a432',x,y,r(.31,2.1),r(.3,1.3))
  }
  g.restore()
  path(g,ink,border,2)
  oval(g,'#a35e33',0,62,18);oval(g,gold,0,60,16);oval(g,'#4b302e',0,60,9)
  for(let side of [-1,1]){
    stroke(g,ink,2,side*49,62,side*168,62)
    stroke(g,ink,1.6,side*107,349,side*193,349)
    g.save();g.translate(side*89,349)
    path(g,tomato,'M0 -9Q1 -1 10 0Q1 1 0 9Q-1 1 -10 0Q-1 -1 0 -9Z');g.restore()
  }
  function type(s,font,color,y,max){
    g.textAlign='center';g.fillStyle=color;g.font=font;g.fillText(s,0,y,max)
  }
  g.letterSpacing='5px'
  type('FOR ANGUS','bold 29px Helvetica, Arial, sans-serif',tomato,125,340)
  g.letterSpacing='-2px'
  type('A bike fit','bold italic 96px Georgia, serif',ink,221,439)
  type('at Roots Cycles','bold italic 67px Georgia, serif',ink,298,468)
  g.letterSpacing='4px'
  type('DOUNE','bold 30px Helvetica, Arial, sans-serif',ink,360,139)
  g.letterSpacing='0px'
  type('From Rory','italic 38px Georgia, serif',ink,407,325)
  return g.canvas
}
let tag
export function gift(fx,w,h,t,portrait){
  if(t<7.01)return
  tag??=label()
  const u=t-7.01
  const v=1-Math.cos(Math.min(PI*3.45,u*4.1))*Math.exp(-(portrait?5.13:3.72)*u)*(1-ease(1.48,2.51,u))
  const size=portrait?Math.min(w*.924,h*.416):Math.min(w*.458,h*.847)
  fx.save()
  fx.translate(portrait?w*.5:w*.253,(portrait?h*.029:h*.456-size*.409)-(1-v)*size*1.15)
  fx.scale(size/600,size/600)
  fx.rotate(-.041+.148*sin(5.18*u)*Math.exp(-u*1.31)+.02*sin(2.22*u))
  fx.shadowColor='#16202b4b';fx.shadowBlur=24;fx.shadowOffsetY=9
  fx.drawImage(tag,-300,0,600,530)
  fx.shadowBlur=0;fx.shadowColor='transparent';fx.shadowOffsetY=0
  for(const s of [-1,1]){
    const cord=`M0 61 Q${s*7} 44 ${s*6} 20 L${s*73} -640`
    path(fx,'#6b4834',cord,6.5);path(fx,'#d39b57',cord,4)
    fx.setLineDash([4,5]);path(fx,'#ffdf95',cord,3);fx.setLineDash([])
  }
  fx.restore()
}
