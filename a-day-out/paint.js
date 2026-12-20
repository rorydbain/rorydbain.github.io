// The same little library of brush strokes paints the scenery, paper and trees.
export const {sin, cos, PI, pow, sqrt, abs, atan2} = Math, TAU=2*PI;
export const clamp=x=>Math.min(1,Math.max(0,x)), mix=(a,b,u)=>a+(b-a)*u;
export function ease(a,b,x) {const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
export function rng(seed) {
  let n=seed>>>0;
  return (a=0,b=1)=>{ n=(Math.imul(n,1664525)+1013904223)>>>0;return mix(a,b,n/4294967296) }
}
export function canvas(w,h=w) {
  const c=document.createElement('canvas'); c.width=w;c.height=h;
  const g=c.getContext('2d'); g.lineCap='round';g.lineJoin='round';return g
}
export function oval(g,color,x,y,a,b=a,angle=0) {
  g.fillStyle=color; g.beginPath(); g.ellipse(x,y,a,b,angle,0,TAU); g.fill()
}
export function path(g,color,d,w=0){
  if(w){g.lineWidth=w;g.strokeStyle=color;g.stroke(new Path2D(d))}
  else {g.fillStyle=color;g.fill(new Path2D(d))}
}
export function stroke(g,c,w,...xy){
  g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(xy[0],xy[1])
  for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);g.stroke()
}
export function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
export function gradient(g,y,h,...colors){
  const grad=g.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));return grad
}
export function paper(size=190) {
  const g=canvas(size),r=rng(102);
  const a=g.createImageData(size,size);
  for(let i=0;i<a.data.length;i+=4){
    a.data[i]=a.data[i+1]=a.data[i+2]=r(0,255);a.data[i+3]=255
  }
  g.putImageData(a,0,0);return g.canvas
}

// Transparent foliage built from split branches, then ink, shade and flecks of sunlight.
const palettes={
  lime:['#345451','#447458','#759843','#a4bc4d','#cfda64','#f0e78c'],
  oak:['#244447','#316251','#4d8053','#709e4d','#a1b950','#cadc75'],
  apple:['#343e47','#3a6251','#487449','#698a3a','#9ba944','#ded772'],
  pink:['#775362','#b8818f','#e99fa8','#ffbabc','#ffdbce','#fff4d9'],
  snow:['#465970','#67809a','#8299ae','#b8cddd','#f4f4ee','#fffbec']
}
const foliage=new Map()
export function treePainting(type='lime',seed=2,shrub=false){
  const key=type+seed+shrub;if(foliage.has(key))return foliage.get(key);
  const r=rng(seed*105+42), g=canvas(shrub?384:640,shrub?225:768), col=palettes[type]
  if(shrub)g.scale(.6,.6)
  const crowns=[]
  function branch(x,y,angle,length,w,depth) {
    const X=Math.max(86,Math.min(554,x+cos(angle)*length)),Y=Math.min(y-13,y+sin(angle)*length),px=(X+x)*.5+r(-10,10),py=(Y+y)*.5+r(-5,5)
    stroke(g,'#483f40',w+1,x,y,px,py,X,Y);stroke(g,'#805e48',w*.45,x-w*.24,y,px-w*.2,py,X-w*.16,Y)
    if(w>12)stroke(g,'#b38958',w*.11,x-w*.4,y,px-w*.32,py)
    if(depth){
      for(const m of [-1,1])branch(X,Y,angle*.73-.43+m*r(.28,.85),length*r(.57,.84),w*.62,depth-1)
    }else crowns.push([X,Y,r(44,81)])
  }
  if(!shrub){
    path(g,'#493f39','M284 772 Q306 729 297 648 L292 581 Q340 533 340 603 Q330 738 358 771Z')
    path(g,'#825940','M293 768Q312 710 299 614L322 594Q303 690 314 757L301 764Z')
    for(let i=0;i<5;i++)branch(r(309,324),r(607,660),-2.28+i*.38,r(87,155),r(18,30),1)
    crowns.length=0
    for(let i=0;i<6;i++)branch(317,r(547,606),-2.39+i*.31,r(136,169),r(11,24),3)
    for(let i=0;i<24;i++){const u=r(0,TAU);crowns.push([315+cos(u)*r(40,183),279+sin(u)*r(75,177),r(54,91)])}
  }else for(let i=0;i<48;i++){const x=r(90,550);crowns.push([x,295+r(-146,30)+abs(x-320)*.26,r(50,90)])}
  for (const p of crowns){
    p[0]=Math.max(105,Math.min(535,p[0]));p[1]=Math.max(112,Math.min(shrub?325:484,p[1]))
    p[2]=Math.min(p[2],p[1]*.77)
  }
  crowns.sort((a,b)=>a[1]-b[1])
  // A wash under the layered drybrush marks keeps the canopy dense.
  for(const [x,y,a] of crowns)oval(g,col[0],x,y,a*.59,a*.52)
  for(const [x,y,a] of crowns){
    const base=clamp(.74-(y-220)*.002+(300-x)*.0009+r(-.28,.28))
    const b=Math.floor(2.5*base)
    for(let n=0;n<14;n++){
      const u=r(0,TAU),R=r(.02,.85),X=x+a*cos(u)*R,Y=y+a*.74*sin(u)*R
      const l=b+(Y<y?1:0)+(n>9&&Y<y+8?1:0)
      let A=r(.15,.43)*a
      oval(g,col[l],X,Y,A,A*.82,r(-.6,.6))
      for(let j=0;j<21;j++){
        const d=r(0,TAU),xx=X+cos(d)*r(.6,1.34)*A,yy=Y+sin(d)*r(.53,1.2)*A;
        oval(g,col[Math.min(5,l+((yy<Y-5&&r()>.34)?1:0))],xx,yy,r(2.3,9.3),r(1.7,5.1),r(-1,1))
      }
    }
  }
  foliage.set(key,g.canvas);return g.canvas
}
function cloud(g,r,x,y,w,high) {
  // Deep blue undersides with broken, backlit upper edges.
  const shapes=[]
  const body=gradient(g,y-high-48,high+54,'#fffdf2','#fff9ec','#fff6df','#ecdedd','#bacfdb')
  for(let j=0;j<18;j++){
    const u=r(-1,1),rad=r(.08,.27)*w*(1-u*u*.66)
    shapes.push([x+u*w*.8,y-high*(1-u*u)*r(.44,1),rad,rad*r(.65,1.1)])
  }
  shapes.sort((a,b)=>b[1]-a[1])
  oval(g,'#fff9e6c0',x,y-6,w,w*.058)
  for(const [X,Y,A,B] of shapes){
    let h=Math.min(B,y-Y+6)
    oval(g,body,X,Y,A,h)
    oval(g,body,X,(Y+y)*.5,A*.94,(y-Y)*.52)
    for(let j=0;j<12;j++){let t=r(-PI,0);oval(g,'#fffbea',X+cos(t)*A*.9,Y+sin(t)*h*.9,A*r(.11,.29),h*r(.13,.25))}
    oval(g,body,X+A*.04,Y+h*.1,A*.98,h*.9)
    oval(g,'#fffdf144',X-A*.08,Y-h*.53,A*.59,h*.44)
  }
  for(let j=0;j<100;j++){
    const X=r(-w,w),a=r(2,w*.23)
    oval(g,j%3?'#fff9e6c0':'#d7e3e580',x+X,y+r(-10,6)-.02*X,a,r(.7,4),-.017)
  }
}
export function sky(winter=false){
  const g=canvas(2800,1100),r=rng(94)
  rect(g,winter?gradient(g,220,780,'#6789b0','#9cb8d0','#f5d6be','#fff0d2'):gradient(g,175,825,'#3787b6','#5fb1d9','#9fdaed','#fff1d2'),0,0,2800,1100)
  const glow=g.createRadialGradient(785,678,15,785,678,630)
  glow.addColorStop(0,'#fff6caee');glow.addColorStop(1,'#fffbd600')
  rect(g,glow,0,0,2300,1100)
  oval(g,'#fffce7',785,678,59)
  for(let i=0;i<42;i++){
    const x=r(200,2650),y=r(240,900)
    oval(g,'#ffffff25',x,y,r(30,320),r(1.2,6),-.067)
  }
  for(let i=0;i<17;i++)cloud(g,r,r(0,2800),r(903,998),r(90,266),r(30,67))
  cloud(g,r,440,858,460,230);cloud(g,r,2010,836,340,185);cloud(g,r,2310,770,379,265)
  cloud(g,r,1090,798,150,55);cloud(g,r,1500,725,114,42)
  return g.canvas
}
function ridge(g,r,y,c,h) {
  g.fillStyle=c;g.beginPath();g.moveTo(0,820)
  const a=r(0,TAU),b=r(0,TAU)
  for(let x=0;x<=2820;x+=5){
    const Y=y+h*(.48*sin(x*.008+a)+.23*sin(x*.016+b)+.08*cos(x*.045+a)+.21*cos(x*.002+b))+r(-1,1)
    g.lineTo(x,Y)
  }
  g.lineTo(2820,820);g.fill()
}
function palace(g,x,y,winter){
  g.save();g.translate(x,y)
  const c=winter?'#918393':'#947355',l=winter?'#d4b8aa':'#dfbb7d',d='#545770'
  function block(x,y,w,h,top){
    rect(g,l,x,y,w,h);rect(g,c,x+w*.7,y,w*.3,h)
    rect(g,top?'#fff1d8':c,x-2,y-2,w+4,3);
    for(let i=0;i<w;i+=7)rect(g,i<w*.7?l:c,x+i,y-5,4,5)
    for(let i=6;i<w-3;i+=11)for(let k=9;k<h-7;k+=16)rect(g,d,x+i,y+k,4,8)
  }
  block(-116,-72,226,76,winter);block(-124,-99,35,102,winter)
  block(90,-87,34,90,winter);block(-43,-79,19,78,winter)
  for(let j of [-85,-29,66,79,98])rect(g,c,j,-90,5,21)
  path(g,d,'M134 -38 L183 -66 L225 -42 L225 0 L134 0Z')
  rect(g,c,138,-40,95,60);rect(g,l,128,-87,37,90)
  for(let i=0;i<3;i++)rect(g,d,132+i*11,-79,5,14)
  for(let i=0;i<5;i++)stroke(g,'#ab8654',2.5,130+8*i,-89,132+i*5,-129+i*8,164-6*i,-89)
  stroke(g,d,3,129,-91,164,-91)
  g.restore()
}
export function land(type,winter=false){
  const r=rng(76),g=canvas(2800,820),sea=type==='sea',loch=type==='loch'
  ridge(g,r,84,'#95b3c4',86);ridge(g,r,105,'#7096a9',61)
  ridge(g,r,126,winter?'#8592a4':'#7da195',44)
  ridge(g,r,142,winter?'#dce2e7':'#9db875',34)
  for(let i=0;i<850;i++){
    let x=r(0,2800),y=162+sin(x*.014)*9+r(-14,12),w=r(3,10)
    oval(g,i%2?'#547880':'#698984',x,y,w,r(7,22))
    if(i%4===0){
      rect(g,'#fff1d9',x,y,13,9);rect(g,i%3?'#ad7959':'#556e75',x-1,y-3,15,4)
    }
  }
  if(loch)palace(g,900,165,winter)
  for(let i=0;i<500;i++){
    let x=r(0,2800),y=r(168,195)
    oval(g,winter?'#58687b':i%2?'#446965':'#567961',x,y,r(6,23),r(8,sea?15:31))
  }
  if(!sea&&!loch){
    ridge(g,r,205,'#adc45e',41);ridge(g,r,244,'#739b5b',60)
    ridge(g,r,257,'#5e8a54',31);return g.canvas
  }
  rect(g,gradient(g,186,590,winter?'#f5e1d1':'#a4d5dc',winter?'#8aa5bd':'#50a5b6',winter?'#496380':'#286e87'),0,186,2800,640)
  for(let i=0;i<3900;i++){
    const x=r(0,2800),y=r(187,790),d=(y-183)/620
    oval(g,i%3?'#fffde44a':'#2d658034',x,y,r(1,15+d*41),r(.3,1+d*2))
  }
  if(loch){
    for(let i=0;i<520;i++){
      const y=r(188,332);oval(g,'#43536e33',r(767,1130),y,r(1,23),r(.5,2))
    }
    ridge(g,r,479,winter?'#a1adc3':'#6b934c',65)
    ridge(g,r,496,winter?'#f5f2e9':'#aebe58',52)
    ridge(g,r,616,winter?'#d3e2ed':'#5f934f',116)
  }
  return g.canvas
}
