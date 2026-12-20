import {canvas,oval,path,rect,stroke,gradient,rng,PI,TAU,sin,cos,ease,mix,clamp} from './paint.js'

export function halo(g,x,y,w,c='#ffbf60',a=.4){
  const grad=g.createRadialGradient(x,y,0,x,y,w)
  grad.addColorStop(0,c);grad.addColorStop(1,c+'00')
  g.save();g.globalAlpha*=a;rect(g,grad,x-w,y-w,2*w,2*w);g.restore()
}
export function sparkle(g,x,y,a,c='#fff6c1'){
  g.save();g.translate(x,y);g.scale(a,a)
  path(g,c,'M0 -1Q.07 -.09 .81 0Q.06 .09 0 1Q-.06 .09 -.81 0Q-.07 -.09 0 -1Z');g.restore()
}
// One softly lit span of the Thames, in ink and gouache.
function tower(g,x,y){
  g.save();g.translate(x,y)
  const l='#f8c393',b='#ce8581',d='#56496b',s='#2e3658'
  for(let i of [-1,1]){
    let u=i*37
    rect(g,d,u-8,-146,16,146);rect(g,b,u-6,-146,8,121)
    for(let n=0;n<4;n++)rect(g,s,u-3,-136+25*n,5,16)
    for(let k=0;k<4;k++)rect(g,l,u-8,-142+24*k,14,2)
  }
  path(g,s,'M-40 0V-153L-29 -180L-23 -168L0 -223L24 -168L30 -181L40 -154V0H21V-48Q0 -88 -21 -48V0Z')
  path(g,l,'M-34 0V-155H35V0H24V-49Q0 -93 -24 -49V0Z')
  path(g,b,'M-27 -158L0 -216L-11 -158Z');rect(g,b,6,-151,30,73)
  for(const z of [-147,-116,-79,-72])rect(g,d,-41,z,82,4)
  for(let i=0;i<5;i++){
    rect(g,d,-25+i*11,-137,6,14);rect(g,s,-25+i*11,-108,6,23)
    rect(g,'#fff5b4',-25+i*11,-107,2.4,14)
  }
  for(const sign of [-1,1]){
    const a=sign*34
    rect(g,b,a-6,-159,12,159);rect(g,l,a-6,-160,4,160)
    stroke(g,s,2,a,-201,a,-154)
    path(g,s,'M'+(a-8)+' -152l8 -44l8 44Z')
    rect(g,l,a-9,-156,18,4)
    rect(g,d,a-10,-12,20,20)
  }
  stroke(g,d,1.8,0,-218,0,-241);path(g,'#e56b6e','M0 -240L20 -233L0 -229Z')
  for(let x of [-35,0,35]){halo(g,x,x?-155:-215,21);oval(g,'#fff7aa',x,x?-155:-215,2.5)}
  rect(g,s,-47,-4,94,32);rect(g,'#665274',-44,3,88,7)
  g.restore()
}
export function span(g,x,y,k=1){
  g.save();g.translate(x,y);g.scale(k,k)
  rect(g,'#354467',-166,-129,332,20);rect(g,'#f3c195',-166,-130,332,3)
  for(let i=-154;i<154;i+=14){
    stroke(g,'#82bec8',2,i,-127,i+14,-111,i,-111,i+14,-127)
    rect(g,'#ffecab',i,-123,4,7)
  }
  for(let sign of [-1,1]){
    g.save();g.scale(sign,1)
    for(let x=162;x<544;x+=15){
      const y=-9-131*((544-x)/382)**2
      stroke(g,'#5d819e',2.2,x,y,x,0)
      stroke(g,'#ffe7ae',1.6,x,y,x-13,y-((544-x)*.024))
      halo(g,x,y,10,'#ffc251',.6);oval(g,'#fff9c9',x,y,2.7)
    }
    path(g,'#2c627e','M158 -143Q321 -26 545 -8',7)
    path(g,'#9bdef0','M158 -146Q321 -29 545 -11',2.5)
    tower(g,165,0)
    g.restore()
  }
  rect(g,'#273859',-740,-4,1480,16);rect(g,'#78bbcf',-730,1,1460,4)
  for(let x=-716;x<730;x+=13)rect(g,'#fff4c2',x,-5,4,2)
  g.restore()
}
export function skyline(g,y,w,r){
  for(let row=0;row<3;row++){
    const c=['#8a6c85','#55567a','#353e60'][row]
    for(let x=-1;x<w;){
      const h=r(24,128)-row*13,dx=r(15,76)
      rect(g,c,x,y-h,dx+1,h+14)
      if(r()<.7)rect(g,c,x+4,y-h-r(5,16),7,30)
      if(r()<.23)stroke(g,c,2,x+10,y-h-40,x+10,y-h)
      for(let u=x+6;u<x+dx-5;u+=10)for(let v=9;v<h;v+=13){
        if(r()>.47)rect(g,r()<.54?'#ffd89ba0':'#b8deed69',u,y-v,4,6)
      }
      x+=dx
    }
  }
  rect(g,'#292c51',0,y-3,w,18)
}
export function nightSky(g,w,h,r,moon=true){
  rect(g,gradient(g,0,h,'#101d45','#324484','#85649b','#eb8792','#ffbf8d'),0,0,w,h)
  for(let i=0;i<w*.28;i++){
    const x=r(0,w),y=r(0,h*.72)
    oval(g,'#fff6dcc9',x,y,r(.45,1.9))
    if(i%13===0){halo(g,x,y,14,'#ffd3ce',.35);sparkle(g,x,y,r(3,8))}
  }
  if(moon){
    let x=w*.72,y=h*.32,m=h*.091
    halo(g,x,y,m*4.8,'#ffbfaa',.27);halo(g,x,y,m*1.83,'#ffcc7c',.48)
    oval(g,'#fff7cd',x,y,m)
  }
  for(let i=0;i<56;i++){
    let x=r(-80,w+80),y=r(h*.42,h*.87),a=r(12,178)
    for(let j=0;j<8;j++)oval(g,i%2?'#f7b39d24':'#6253901c',x+r(-a,a),y+r(-5,5),r(.2,1)*a,r(1,9),-.044)
  }
}
function londonPrint(){
  const g=canvas(1200,520),r=rng(43)
  nightSky(g,1200,410,r)
  skyline(g,403,1200,r)
  rect(g,gradient(g,402,118,'#ad7292','#426086','#202e57'),0,405,1200,125)
  span(g,534,370,.96)
  for(let i=0;i<1230;i++){
    let x=r(0,1200),y=r(409,520)
    oval(g,Math.abs((x+38)%124-64)<21?'#fec888a0':i%3?'#1e2b574f':'#e0c3d76b',x,y,r(1,16),r(.52,1.65))
  }
  // A tiny red double-decker on the river.
  g.translate(491,320)
  g.fillStyle='#ff493f';g.beginPath();g.roundRect(0,0,105,47,7);g.fill()
  for(let i=0;i<7;i++)for(let j of [4,26]){
    rect(g,'#292844',4+i*14,j,12,13);rect(g,'#ffdb95',5+i*14,j+1,10,9)
  }
  for(let x of [18,83])oval(g,'#272639',x,45,6)
  return g.canvas
}
export function calendarArt(){
  const g=canvas(1040,1120),r=rng(314)
  rect(g,gradient(g,0,1120,'#e6d3ae','#fff8e4','#fff4d9'),0,0,1040,1120)
  g.drawImage(londonPrint(),30,30,980,425)
  for(let i=0;i<12000;i++)oval(g,i%2?'#895f4920':'#fff8cd21',r(0,1040),r(0,1120),r(.8,2),r(.2,1.1))
  for(let x of [187,853]){
    oval(g,'#dca971',x,55,22);oval(g,'#29213a',x,55,19)
  }
  g.textAlign='center';g.fillStyle='#233853'
  g.font="italic 98px Georgia, serif";g.fillText('January',520,574)
  for(let side of [-1,1]){
    stroke(g,'#ae8249',2,520+side*214,543,520+side*391,543)
    sparkle(g,520+side*409,543,15,'#af733c')
  }
  g.fillStyle='#ae753b';g.font='bold 34px Georgia,serif';g.fillText('2 0 2 7',520,1070)
  return g.canvas
}

// A winter morning over the terraces. This is the first week's calendar print.
export function morningPrint(){
  const g=canvas(1200,520),r=rng(422)
  rect(g,gradient(g,0,496,'#46799c','#a6c3d6','#ffcd9a','#f08e69'),0,0,1200,520)
  halo(g,444,216,318,'#ffdf8b',.92);oval(g,'#fffde0',444,212,72)
  for(let i=0;i<110;i++)oval(g,'#ffffe433',r(0,1200),r(21,267),r(12,195),r(.7,6.7),-.047)
  // A silhouette of St Paul's in the distance.
  const d='#75687c'
  rect(g,d,684,229,126,123)
  path(g,d,'M679 231Q686 168 744 161Q800 163 814 231Z')
  rect(g,d,736,132,18,46);rect(g,d,732,130,26,6)
  stroke(g,d,4,745,136,745,101);stroke(g,d,4,736,110,754,110)
  for(let x=694;x<805;x+=12)rect(g,'#d39380',x,237,6,33)
  for(let i=0;i<30;i++){
    let x=i*42,h=r(55,111)
    rect(g,'#76677b',x,391-h,45,h);rect(g,'#76677b',x+12,373-h,7,25)
  }
  for(let i=-1;i<12;i++){
    const x=i*115-9,y=r(298,365)
    const c=['#a76454','#df9564','#9e604f','#e9a87b','#bd836f'][(i+6)%5]
    rect(g,c,x,y,116,222);rect(g,'#885348',x,y-80,21,79)
    rect(g,'#744844',x+4,y-95,10,15)
    path(g,'#484463','M'+x+' '+y+'l15 -51h99l4 51Z')
    rect(g,'#fbebd3',x+9,y-56,107,7);rect(g,'#ffeada',x,y,116,9)
    for(let k=0;k<2;k++)for(let j=0;j<3;j++){
      const a=x+k*48+21,b=y+27+j*65
      rect(g,'#edc39c',a-3,b-3,34,48);rect(g,r()<.64?'#ffd994':'#52546a',a,b,28,41)
      stroke(g,'#563c45',2,a+14,b,a+14,b+41);stroke(g,'#563c45',2,a,b+18,a+28,b+18)
    }
  }
  for(let i=0;i<7;i++){
    const x=r(530,967),y=r(95,185),a=r(4,14)
    g.save();g.translate(x,y);g.scale(a,a)
    path(g,'#504354','M-1.6 -.45Q-.61 -.66 0 .28Q.86 -.46 1.88 -.21Q.56 -.21 0 .7Q-.69 -.38 -1.6 -.45Z');g.restore()
  }
  for(let i of [61,1075]){
    function twig(x,y,a,n,len){
      const xx=x+cos(a)*len,yy=y+sin(a)*len
      stroke(g,'#392f43',.8+n*n*.71,x,y,xx,yy)
      if(n>0)for(let s of [-1,1])twig(xx,yy,a+s*r(.08,.73),n-1,len*r(.58,.84))
      else if(r()>.44)oval(g,'#8d3e31',xx,yy,3)
    }
    for(let k=0;k<4;k++)twig(i,554,-2.11+.36*k,6,136)
  }
  for(let i=0;i<302;i++)oval(g,'#fff8d89e',r(0,1200),r(0,520),r(.56,3))
  return g.canvas
}
