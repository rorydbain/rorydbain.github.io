import {PI,TAU,cos,sin,rect,oval,ease,mix,stroke,gradient,canvas,rng} from './paint.js'
import {lettering,dust} from './design.js'
const bold='900 100px "Arial Black","Helvetica Neue",Arial,sans-serif', serif='italic bold 100px Georgia,serif', sans='bold 100px Arial,sans-serif'
const cream='#fff1cb',yellow='#ffda47',ink='#241d37',red='#bc2631'
const random=rng(54)
const flecks=Array.from({length:104},()=>[random(-1164,1164),random(-930,930),random(5,32),random(0,5)])
function star(g,x,y,r,c,n=4,a=0){
  g.beginPath();g.fillStyle=c
  for(let i=0;i<2*n;i++){
    const ang=a+PI*i/n,rad=i%2?r*.262:r
    g.lineTo(x+rad*cos(ang),y+rad*sin(ang))
  }
  g.closePath();g.fill()
}
function burst(g,w,h,t){
  g.save()
  const b=Math.max(w,h)*1.31
  g.translate(w*.5,h*.45)
  g.fillStyle=gradient(g,-h*.5,h,'#10142d','#31203a','#17162d')
  g.fillRect(-w,-h,2*w,2*h)
  g.rotate(-.021*t)
  for(let i=0;i<29;i++){
    g.rotate(TAU/29)
    g.beginPath();g.moveTo(0,0);g.lineTo(b,-.067*b);g.lineTo(b,b*.067);g.fillStyle='#be36472b';g.fill()
  }
  g.restore()
  g.save()
  const z=Math.max(w/2000,h/1600)
  g.translate(w/2,h/2);g.scale(z,z)
  for(const [x,y,a,s] of flecks)star(g,x,y,a*(.8+.28*cos(t*2+s*11)),s<2?'#ee4247':'#ffc35c',4,s*.15)
  g.restore()
}
function makeBill(){
  const g=canvas(1120,1470),r=rng(102)
  g.translate(560,735)
  rect(g,cream,-560,-735,1120,1470)
  rect(g,red,-534,-710,1068,1418)
  const type=(word,y,w,h,font=sans,color=cream,tracking=0)=>lettering(g,word,0,y,w,h,font,color,tracking)
  type('For Gregor & Heather',-613,747,74,serif)
  for(let s of [-1,1])star(g,446*s,-614,46,yellow,4,.03)
  stroke(g,ink,6,-472,-535,472,-535)
  g.save();g.transform(1,-.037,-.045,1,1,0)
  for(let i=0;i<2;i++){
    const text=i?'YOUNG':'PADDY',y=-353+i*241
    for(let n=17;n>=0;n-=1)lettering(g,text,n*.69-6,y+n,938,212,bold,n?ink:yellow,-4)
  }
  g.restore()
  type('Will Sir Be Laughing Alone?',119,902,76,serif)
  // Two colours of ink, with a circular punch taken out of each end.
  rect(g,cream,-534,218,1068,376)
  rect(g,ink,-534,206,1068,12)
  type('FRIDAY 19 MARCH 2027',298,920,79,bold,ink,-1)
  type('The Stand Comedy Club, Glasgow',400,913,63,sans,red,-1.7)
  type('DOORS 6PM    /    SHOW 7PM',504,712,43,sans,ink,8)
  for(let s of [-1,1])star(g,444*s,504,25,red,4,0)
  lettering(g,'TWO UNRESERVED SEATS',-170,648,577,32,sans,cream,10)
  lettering(g,'Love, Rory x',301,646,287,56,serif,yellow,0)
  for(let j=0;j<17500;j++){
    const x=r(-560,560),y=r(-735,735),a=r(.18,1.94)
    rect(g,j%3?'#ffc48736':'#30152932',x,y,a,r(.4,2.77))
  }
  return g.canvas
}
let poster
export function bill(g,w,h,t){
  poster??=makeBill()
  const f=ease(0,.69,t)
  g.save()
  g.globalAlpha=ease(0,.34,t)
  burst(g,w,h,t)
  const s=Math.min(w*.869/1120,h*.821/1470)*(f+.035*sin(f*PI))
  g.translate(w*.5,h*(.48+.38*(1-f)))
  g.rotate((1-f)*.309-.032+sin(t*3)*.008*ease(4.5,1,t))
  g.scale(s,s)
  g.shadowColor='#080c22bb';g.shadowBlur=h*.034;g.shadowOffsetY=h*.017
  g.drawImage(poster,-560,-735)
  g.restore()
}
function floats(g,t,label,y,size,color=cream,font=serif){
  const show=ease(0,.48,t)
  if(!show)return
  g.save();g.globalAlpha*=show
  g.translate(0,y+26*(1-show))
  lettering(g,label,5,9,size[0],size[1],font,'#230d21')
  lettering(g,label,0,0,size[0],size[1],font,color)
  g.restore()
}
export function titles(g,w,h,t){
  if(t>31&&t<36.7){
    const u=t-31
    dust(g,w,h,t)
    g.save()
    const scale=Math.min(w/1040,h/845)
    g.translate(w*.5,h*.273)
    g.scale(scale,scale);g.rotate(-.034)
    floats(g,u-1.42,'PADDY YOUNG',-74,[884,133],yellow,bold)
    floats(g,u-2.46,'Will Sir Be Laughing Alone?',66,[819,77])
    g.restore()
  }
  if(t>=41&&t<45.68){
    const s=Math.min(w/886,h/841)
    g.save();g.translate(w*.5,h*.162)
    g.scale(s,s);g.rotate(-.049)
    floats(g,t-41.64,'Just Kobe.',0,[473,105],yellow)
    g.restore()
  }
  if(t>=45)bill(g,w,h,t-45)
}
