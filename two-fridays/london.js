import * as T from './three.js'
import {canvas,oval,path,rect,stroke,gradient,rng,PI,TAU,sin,cos,ease,mix,clamp,sky} from './paint.js'
import {ground,shadow,tex,group,build,mesh} from './garden.js'
import {halo,skyline,nightSky,span} from './paintings.js'

export function board(p,g,w,h,x,y,z,alpha=false){
  return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(g.canvas),transparent:alpha,depthWrite:!alpha,side:T.DoubleSide}),x,y,z)
}
export function line(g,words,x,y,w,font,c){
  g.save();g.fillStyle=c;g.font=font;g.textAlign='center'
  g.translate(x,y);g.scale(w/g.measureText(words).width,1);g.fillText(words,0,0);g.restore()
}
let light
export function glow(parent,x,y,z,size,color='#ff9943',opacity=.74){
  if(!light){
    const c=canvas(128);halo(c,64,64,64,'#ffffff',1);light=tex(c.canvas)
  }
  const lamp=new T.Sprite(new T.SpriteMaterial({map:light,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}))
  lamp.position.set(x,y,z);lamp.scale.setScalar(size);parent.add(lamp);return lamp
}
const cache={}
function panorama(key){
  if(key==='day')return sky()
  const g=canvas(2700,1400),r=rng(565)
  nightSky(g,2700,877,r);skyline(g,868,2700,r)
  if(key==='river'){
    rect(g,gradient(g,846,554,'#835878','#414879','#263767','#131b36'),0,850,2700,560)
    span(g,1390,782,1.98)
    for(let i=0;i<4700;i++){
      const x=r(0,2700),y=r(851,1400),h=(y-850)/552
      let c=i%4?'#2924514a':'#ffe6c34c'
      if(Math.abs(x%139-69)<22)c=r()<.5?'#ffcd823c':'#f9a97975'
      if(Math.abs(Math.abs(x-1390)-327)<91)c='#17204088'
      oval(g,c,x,y,r(2,17+h*30),r(.3,1.4+h*1.3))
    }
  }else{
    rect(g,'#272b48',0,877,2700,550)
    // Office towers in the violet last light, the City's diamond-paned crown.
    for(let x=0;x<2700;){
      const h=r(90,507),w=r(88,216)
      rect(g,'#343c5e',x,921-h,w,h)
      rect(g,'#4e4f78',x+6,916-h,w*.26,h)
      for(let k=9;k<w-6;k+=15)for(let y=927-h;y<907;y+=21)rect(g,r()<.18?'#fbd99d':r()<.56?'#9386ab':'#556283',x+k,y,10,14)
      x+=w+9
    }
    g.save();g.translate(1900,814)
    g.clip(new Path2D('M-122 0Q-190 -445 -64 -591Q0 -671 64 -591Q190 -445 122 0Z'))
    rect(g,gradient(g,-680,690,'#fff6b8','#4879a1','#303356'),-185,-660,370,700)
    for(let k=-22;k<22;k++){
      for(let s of [-1,1])stroke(g,k%5?'#a1cfdd':'#2f3158',k%5?2:23,k*37,-655,k*37+s*500,0)
    }
    for(let y=-600;y<0;y+=22)stroke(g,'#171c45a6',3,-150,y,150,y)
    g.restore()
  }
  return g.canvas
}
export function horizon(g,w,h,key,x=0,k=1){
  const pic=cache[key] ||= panorama(key),z=Math.max(w/(pic.width-420),h/pic.height)*k
  rect(g,'#aea5ad',0,0,w,h)
  g.drawImage(pic,(w-pic.width*z)/2-x*z,(h-pic.height*z)*.53,pic.width*z,pic.height*z)
}
export function river(g,w,h,t){
  const x=(t-2.2)*68,z=Math.max(w/2280,h/1400),narrow=clamp((.9-w/h)*2.25)
  g.save();g.translate(w*.5,0);g.scale(1-.32*narrow,1);g.translate(-w*.5,0)
  horizon(g,w,h,'river',x)
  g.save();g.translate(w*.5-x*z,h*.5);g.scale(z,z);g.translate(-1350,-700)
  const r=rng(341)
  for(let i=0;i<360;i++){
    const u=r(0,2700),y=r(854,1327),a=sin(t*r(2,4.7)+i)
    if(a>0)oval(g,i%2?'#fff9ac':'#fca868',u,y,a*r(4,22),a*1.5)
  }
  g.restore();g.restore()
}
function homes(day){
  const g=canvas(2048,768),r=rng(145)
  for(let i=0;i<8;i++){
    const x=i*256
    rect(g,day?['#aa867c','#c09971','#ede3c8'][i%3]:['#49435e','#67405b','#5b546d'][i%3],x,0,257,768)
    for(let j=0;j<52;j++){
      rect(g,'#3825382b',x,j*15,256,1)
      for(let k=0;k<8;k++)rect(g,'#ffefe01e',x+k*33+j%2*13,j*15,1,16)
    }
    for(let j=0;j<2;j++)for(let k=0;k<2;k++){
      const u=x+30+j*109,y=72+k*204
      rect(g,day?'#f8e3cc':'#987175',u-4,y-8,86,159)
      rect(g,day?'#66839a':r()<.45?'#f7b76c':'#343752',u,y,78,144)
      rect(g,'#252543ad',u,y,78,r(20,54))
      for(let n=1;n<4;n++)rect(g,'#291f32',u,y+n*36,79,3)
      rect(g,'#291f32',u+37,y,4,144)
      rect(g,day?'#fff2dc':'#ce9581',u-9,y+142,95,9)
    }
    const ink=['#374257','#712e3c','#27535a','#33405c'][i%4]
    rect(g,ink,x,478,256,290);rect(g,'#d7ad6c',x,493,256,4)
    rect(g,'#d7ad6c',x,547,256,3)
    for(let j=0;j<3;j++){
      const u=x+12+j*80
      rect(g,gradient(g,570,173,'#ffedab','#f89e6c','#713850'),u,573,72,168)
      for(let k=0;k<4;k++){
        rect(g,'#51273592',u,612+k*35,72,5)
        for(let l=0;l<5;l++)rect(g,'#3b38517a',u+l*14,607+k*35-r(3,14),10,16)
      }
      rect(g,ink,u+35,573,4,169)
      if(!day)halo(g,u+24,589,93,'#feb063',.32)
    }
    for(let k=0;k<14;k++)rect(g,k%2?'#ffe9c4':i%2?'#ae4136':'#39787a',x+7+17*k,547,17.4,29)
    rect(g,'#20163147',x,0,9,768)
  }
  return g
}
export function avenue(day=false,stop=false){
  const root=new T.Group(),{box,end}=build(root),z=stop?-9:-7
  ground(root,165,60,0,0,'road',day?'#97959c':'#414267',-.016,6)
  ground(root,165,8,0,z+1,'walk',day?'#dbceba':'#827286',.106)
  if(stop)ground(root,85,7,0,5,'walk',day?'#d8c6b0':'#726982',.103)
  for(let i=-34;i<=34;i++){
    box('#fae9bd',1.22,.006,.118,2*i,0,-1.85)
    if(stop){
      box(day?'#ac9d93':'#4a465d',1.988,.15,.22,2*i,.034,1.59)
      for(let n=0;n<3;n++)box('#373453',.014,.01,1.6,2*i+n*.67,.109,2.38)
    }
  }
  if(stop){
    const c=canvas(384,586)
    rect(c,'#f9f2d8',0,0,384,586)
    oval(c,'#c42230',192,180,132);oval(c,'#fff5dc',192,180,90)
    rect(c,'#c42230',29,147,326,65)
    line(c,'BUS STOP',192,199,254,'bold 53px Arial','#fffdec')
    rect(c,'#34344a',0,354,384,232)
    line(c,day?'476':'149',192,530,303,'bold 172px Arial','#fff8e9')
    board(root,c,.54,.824,2.64,2.79,1.96)
    box('#414150',.057,2.51,.06,2.64,1.24,1.946)
    box('#c63737',.065,.81,.065,2.64,1.55,1.946)
  }
  const frontage=homes(day)
  for(let i=-2;i<3;i++)if(i||stop)board(root,frontage,38,14.25,38*i,7.2,z-1)
  for(let i=-4;i<=4;i++){
    let x=i*11+5.5
    box('#35354b',.13,5.7,.13,x,2.8,-3.6)
    box('#45394d',.29,.87,.29,x,.48,-3.6)
    box('#252b43',.65,.113,.62,x,5.89,-3.6)
    box('#fff2c2',.42,.59,.42,x,5.56,-3.6)
    if(!day)glow(root,x,5.6,-3.26,3.8,'#ffb35c',1)
  }
  end();return root
}
export function crossing(){
  const root=new T.Group(),{box,end}=build(root)
  box('#49445a',168,.55,6,0,-.28,0)
  box('#1b2543',168,.39,6.04,0,-.76,0)
  box('#9e7c86',168,.1,6.04,0,-.46,0)
  for(let i=-38;i<=38;i++){
    box('#baaca1',1.34,.011,.11,2*i,0,-1.53)
    for(let j=0;j<5;j++)box('#384265',.049,.85,.05,2*i+j*.4,.47,-2.62)
    box('#475373',.068,.66,.05,i*2,.24,2.57)
  }
  for(const z of [-2.62,2.57]){
    const h=z<0?.91:.58
    box('#252540',165,.13,.115,0,h,z)
    box('#ffbf8b',165,.024,.123,0,h+.062,z)
    box('#222742',165,.14,.12,0,.1,z)
  }
  for(let x=-62;x<70;x+=16){
    box('#202841',.13,5.47,.13,x,2.74,-2.64)
    box('#242848',.81,.11,.4,x,5.51,-2.64)
    box('#fff6cf',.7,.23,.34,x,5.33,-2.64)
    glow(root,x,5.35,-2.43,4,'#ffac50',1)
    box('#272b48',1.8,7.2,5.6,x,-4.5,0)
  }
  end();return root
}

export function theatre(){
  const root=new T.Group(),{box,end}=build(root),r=rng(54)
  ground(root,66,52,0,3,'paving','#645976',-.008)
  const g=canvas(2048,720)
  rect(g,gradient(g,0,720,'#442d33','#ab5636','#603738','#ffd494'),0,0,2048,720)
  for(let i=0;i<32;i++){
    const x=i*65
    rect(g,'#39213175',x,92,17,556)
    for(let j=0;j<9;j++){
      rect(g,'#d7844e',x+11,229+j*34,49,6)
      for(let k=0;k<4;k++)rect(g,'#fff6b67c',x+14+k*11,212+j*34,6,r(6,21))
    }
  }
  rect(g,'#6c3629',0,514,2048,101)
  for(let i=0;i<48;i++){
    const x=r(0,2048),y=r(449,528)
    const col=['#563033','#77453c','#40293d'][i%3]
    oval(g,col,x,y-18,18,24);oval(g,col,x,y+55,37,57)
    for(let k of [-1,1])stroke(g,col,20,x+k*14,y+88,x+k*18,y+147)
  }
  for(let i=0;i<92;i++){
    const x=r(0,2048),y=r(38,410)
    stroke(g,'#402222',2,x,0,x,y)
    halo(g,x,y,73,'#ffb73b',.63);oval(g,'#fffab7',x,y,9,13)
  }
  board(root,g,27,7.7,0,3.8,-5.7)
  for(let i=-9;i<=9;i++){
    const x=i*1.54
    box('#202132',.058,5.86,.105,x,2.93,0)
    if(i%4===0){
      box('#d3b8a7',.47,6.41,.7,x,3.2,-.55)
      box('#fbedd2',.46,.09,.75,x,5.6,-.52)
    }
    for(let j=0;j<4;j++){
      const a=x+r(-.6,.6),b=r(3.21,5.24),c=-4.4+j*.96
      box('#342438',.011,6-b,.011,a,3+b/2,c)
      box('#f6c580',.1,.18,.1,a,b,c)
      const m=mesh(root,new T.SphereGeometry(.1,10,7),new T.MeshBasicMaterial({color:'#fff7cd'}),a,b-.1,c)
      m.scale.y=1.27
      glow(root,a,b-.11,c+.13,1.08,'#ffb148',.92)
    }
  }
  for(let y of [2.67,2.77,5.56])box('#202132',29,.083,.15,0,y,.025)
  for(let i=-2;i<=1;i++){
    const x=i*1.54+.77
    box('#63413b',1.45,.14,.12,x,.085,.064)
    box('#e9b370',1.46,.044,.08,x,1.05,.075)
    box('#f7d994',.054,.72,.061,x+(i%2?.54:-.54),1.2,.113)
  }
  const glass=canvas(1536,580)
  rect(glass,gradient(glass,0,580,'#615aa240','#ffab6122','#5a539b55'),0,0,1536,580)
  for(let j=0;j<10;j++){
    const x=r(0,1900)
    stroke(glass,'#fee4dd13',r(4,70),x,0,x-285,580)
  }
  board(root,glass,25,5.5,0,2.8,.038,true)
  box('#221729',29,5.4,6,0,8.35,-2.61)
  box('#1c182c',28,.23,2,0,5.54,.53)
  for(let i=-40;i<=40;i++)box('#4c3844',.038,5,.04,.32*i,8.16,.411)
  for(let x=-10;x<=10;x+=.42)box('#fff7bd',.14,.036,.13,x,5.414,1.38)
  const title=canvas(2048,330)
  title.shadowColor='#ff3129';title.shadowBlur=44
  const red='#ff4032',f='1000 248px Arial,sans-serif'
  for(let i=0;i<2;i++){
    line(title,'BR',223,256,266,f,red)
    stroke(title,red,48,383,235,523,99)
    line(title,'DGE',762,256,418,f,red)
    line(title,'THEATRE',1512,256,923,f,red)
  }
  board(root,title,10.48,1.83,0,6.5,.51,true)
  for(let x=-7;x<8;x+=1.75)glow(root,x,5.25,.84,3.65,'#ef7430',.26)
  // Soft reflected streaks on the damp pavement.
  const gleam=canvas(1024,512)
  for(let i=0;i<350;i++){
    const x=r(0,1024),y=r(80,512)
    oval(gleam,i%3?'#ffc06214':'#ff716729',x,y,r(2,7),r(3,60))
  }
  board(root,gleam,19,6,0,.006,2.94,true).rotation.x=-PI/2
  end();return root
}
