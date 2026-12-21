import {yellow,black} from './kit.js'
import * as T from './three.js'
import {canvas,oval,rect,path,stroke,gradient,rng,sky,land,treePainting,TAU,PI,cos,sin} from './paint.js'
import {mesh,group,shadow,tex,build,ground} from './garden.js'
import {box,form,rod,ring,oval3,wire,panel,basic} from './atelier.js'

const wood='#b57549',brass='#e3a855',metal='#293747',milk='#ffebc6',teal='#25605b'

function simulator(root){
  // A miniature mountain ride, drawn afresh on the TV as the cranks turn.
  const screen=group(root,1.54,1.375,-.05),g=canvas(864,486)
  screen.rotation.y=-1.21
  box(screen,'#192432',0,0,0,1.32,.761,.04,.02)
  for(const s of [-1,1])rod(screen,metal,.014,[s*.52,-.49,.04],[s*.38,-.37,0])
  const map=panel(screen,g.canvas,1.268,.712,0,.003,.021).material.map
  map.generateMipmaps=false;map.minFilter=T.LinearFilter
  const hills=canvas(864,486)
  rect(hills,gradient(hills,0,210,'#2598da','#b1eefb','#ffda93'),0,0,864,486)
  oval(hills,'#fff5cd',582,98,42)
  path(hills,'#6595bc','M0 122 L60 80 174 140 284 44 342 101 384 80 480 155 540 132 591 147 748 71 864 99 V240 H0Z')
  path(hills,'#eaf6fc','M211 106L284 44 342 101 384 80 441 126 393 104 373 116 311 88 317 110 277 81Z')
  path(hills,'#498576','M0 99 Q140 100 360 187 Q650 172 864 84 V300 H0Z')
  path(hills,'#99c957','M0 145L370 190 864 144V486H0Z')
  path(hills,'#566274','M378 189H456L920 486H-98Z')
  for(let d of [-1,1])stroke(hills,'#f1f9e5',6,418+31*d,190,418+435*d,488)
  // The rider's jersey colours carry through onto the screen.
  function draw(t,a){
    g.drawImage(hills.canvas,0,0)
    for(let i=0;i<15;i++){
      const z=((i/15+t*.285)%1)**3
      const y=190+340*z,k=.04+z
      rect(g,'#ffdb62',416-6*k,y,13*k,2+42*z)
      for(const d of [-1,1]){
        const x=416+d*(61+680*z)
        rect(g,'#513d30',x-5*k,y-90*k,10*k,90*k)
        for(let j=0;j<3;j++){
          const b=y-32*k-j*52*k,h=(53-8*j)*k
          path(g,j===0?'#155c58':j===1?'#22725f':'#3d9363',`M${x-h} ${b} l${h} ${-114*k} ${h} ${114*k}Z`)
        }
      }
    }
    g.save();g.translate(423+15*sin(t*.7),358)
    oval(g,'#1f2d423a',0,28,50,9)
    rect(g,'#132338',-5,-53,10,86);rect(g,'#fa6643',-2,-53,4,61)
    for(const d of [-1,1]){
      stroke(g,'#ffc489',16,d*15,-54,d*21,-45+d*16*sin(a),d*15,-17+d*17*sin(a))
      stroke(g,black,23,d*12,-70,d*20,-42+d*14*sin(a))
      stroke(g,'#fffceb',12,d*16,-24+d*17*sin(a),d*16,-13+d*17*sin(a))
      stroke(g,'#f6b688',14,d*24,-112,d*40,-81,d*29,-75)
    }
    g.rotate(sin(a)*.045)
    oval(g,'#eff5ff',0,-133,22,26)
    for(let x=-10;x<=10;x+=10)rect(g,'#274466',x-2,-151,4,17)
    path(g,yellow,'M-37 -113Q0 -138 37 -113L25 -87 20 -92 22 -68H-22L-20 -92 -25 -87Z')
    rect(g,black,-22,-76,44,8)
    for(const d of [-1,1])stroke(g,black,6,d*25,-97,d*33,-92)
    g.restore()
    g.fillStyle='#f56e1a';g.beginPath();g.roundRect(21,20,171,56,11);g.fill()
    g.fillStyle='white';g.font='italic 900 40px Helvetica,Arial,sans-serif';g.fillText('ZWIFT',31,63)
    const n=Math.round(183+12*sin(t*2.2))
    rect(g,'#0f3655d9',22,85,128,58);g.fillStyle='#fff';g.font='bold 34px Arial';g.fillText(n+' W',31,125)
    rect(g,'#123353db',685,22,150,85)
    stroke(g,'#f9faf4',5,700,91,719,77,729,82,764,54,785,66,811,40,823,43)
    oval(g,'#ff8939',736+t*4,78-t*2.65,7)
    map.needsUpdate=true
  }
  return draw
}
function windowPane(){
  let g=canvas(900,820),r=rng(14)
  g.drawImage(sky(),0,-100,1250,650);g.drawImage(land('field'),-240,416,1420,480)
  for(let i=0;i<12;i++){
    let h=r(154,650)
    g.drawImage(treePainting(i%2?'lime':'oak',i%2+2),r(-335,806),872-h,h*.88,h)
  }
  rect(g,gradient(g,0,820,'#fff6be79','#ffefc42f'),0,0,900,820)
  return g.canvas
}
function pot(p,x,y,z,size=1){
  const q=group(p,x,y,z),r=rng(773)
  q.scale.setScalar(size)
  form(q,'#c76d4c',[[0,.064],[.128,.09],[.128,.094],[.154,.095],[.154,0]])
  oval3(q,'#50372b',0,.157,0,.085,.009,.085)
  for(let i=0;i<16;i++){
    const a=i*2.39,h=r(.04,.24),w=r(.04,.144)
    const leaf=oval3(q,['#7b944d','#367655','#4b8751','#8aab54'][i%4],cos(a)*w*.75,.154+h*.64,sin(a)*w*.72,.033,h*.78,.027)
    leaf.rotation.set(sin(a)*.91,0,-cos(a)*.89)
  }
}
function cyclePrint(){
  const g=canvas(480,680)
  rect(g,'#fff2d1',0,0,480,680)
  g.beginPath();g.rect(22,22,436,636);g.clip()
  rect(g,gradient(g,0,480,'#2e8b9f','#92cabb','#f9d696'),0,0,480,660)
  oval(g,'#ffcb61',328,187,85)
  for(let [c,d] of [
    ['#42717c','M0 175L80 244L187 113L330 311L425 226L490 298V684H0Z'],
    ['#ffebc7','M120 197L187 113L269 224L217 188L199 207L179 167L157 199L148 183Z'],
    ['#195156','M0 286Q160 270 480 426V682H0Z'],
    ['#da6745','M0 457Q186 406 480 565V682H0Z'],
    ['#213439','M0 612L480 437V682H0Z']
  ])path(g,c,d)
  g.translate(235,501);g.rotate(-.353)
  for(const x of [-72,72]){
    g.beginPath();g.arc(x,0,44,0,TAU);g.strokeStyle=milk;g.lineWidth=7;g.stroke()
  }
  stroke(g,milk,6,-72,0,-30,-60,0,0,-72,0,0,0,53,-62,-30,-60,53,-62,72,0)
  stroke(g,'#152f35',12,-30,-60,-15,-20,0,6,-31,-58,12,-96,54,-68)
  oval(g,'#17363b',22,-112,15)
  return g.canvas
}
function tools(root){
  const g=canvas(940,520)
  rect(g,'#326062',0,0,940,520)
  for(let i=9;i<940;i+=20)for(let k=10;k<520;k+=20)oval(g,'#153b40',i,k,3)
  for(let i=0;i<8;i++){
    const x=48+i*57,y=62,a=22-i*.93
    stroke(g,'#162f38',a*.88,x+4,y,x+5,y+171-i*9)
    stroke(g,'#b4c4c4',a*.84,x,y,x,y+168-i*9)
    for(let v of [y,y+168-i*9]){
      oval(g,'#d7dbcc',x,v,a)
      oval(g,'#245054',x,v,a*.54)
    }
    rect(g,'#326062',x-a*.44,y-a-1,a*.88,a*.86)
    rect(g,'#deede7',x-4,y+16,3,110-i*9)
  }
  for(let i=0;i<5;i++){
    let x=564+i*74
    stroke(g,'#c9d4c9',9,x,66,x,232)
    stroke(g,i%2?'#e08943':'#bc5335',31,x,63,x,123)
    stroke(g,'#e1c88e',6,x-6,62,x-6,100)
  }
  for(let i=0;i<6;i++){
    const x=i*143+94,y=339
    stroke(g,'#d1cbb8',15,x-22,293,x,y,x+17,397)
    stroke(g,'#d1cbb8',15,x+22,293,x,y,x-17,397)
    for(let s of [-1,1])stroke(g,i%2?'#132d39':'#da8441',24,x+10*s,369,x+29*s,451)
    oval(g,'#839593',x,y,13)
  }
  return g.canvas
}
function spare(parent,x,y,z){
  for(const [r,w,c] of [[.33,.017,'#172738'],[.304,.012,'#64747b'],[.06,.007,'#283d47']])ring(parent,c,x,y,z,r,w)
  const q=build(parent)
  for(let i=0;i<12;i++)q.beam('#9aaca9',.002,[x-.31*cos(i*PI/12),y-.31*sin(i*PI/12),z],[x+.31*cos(i*PI/12),y+.31*sin(i*PI/12),z])
  q.end();oval3(parent,metal,x,y,z,.024)
}
let skyView,print
export function room(shop){
  if(!shop)return bedroom()
  const root=new T.Group(),r=rng(819)
  // Panelling, sash windows and wood with pooled daylight
  const x=-1.841
  const wall=canvas(1920,900)
  rect(wall,gradient(wall,0,900,'#997964','#eed2a7','#f4ddae'),0,0,1920,900)
  for(let i=0;i<1100;i++)oval(wall,'#a6775109',r(0,1920),r(0,900),r(1,41),r(1,40))
  for(let i=0;i<1920;i+=32){
    rect(wall,'#36474c',i,675,32,225)
    rect(wall,'#12293d61',i,675,2,225);rect(wall,'#ffffff25',i+2,675,2,225)
  }
  path(wall,'#fff5bd45','M180 370L579 310L1470 900H725Z')
  panel(root,wall.canvas,10,4.7,0,2.35,-1.93)
  box(root,wood,0,1.17,-1.902,10,.048,.05)
  for(let s of [-1,1]){
    const side=panel(root,wall.canvas,10,4.7,3.13*s,2.35,2.97)
    side.rotation.y=-s*PI/2
    box(root,wood,3.1*s,1.17,2.96,.065,.045,10)
  }
  const floor=canvas(1024)
  for(let j=0;j<26;j++){
    let X=r(-360,0)
    while(X<1024){
      let w=r(246,411)
      rect(floor,['#9c6248','#b98056','#b47552','#ad704e','#c3895e'][Math.floor(r(0,5))],X,j*40,w,40)
      rect(floor,'#471c292d',X,j*40,2,40)
      for(let k=0;k<80;k++)rect(floor,k%2?'#5b372910':'#ffe38c12',X+r(0,w),j*40+r(0,40),r(4,84),r(.5,2))
      X+=w
    }
    rect(floor,'#662e283d',0,j*40,1024,2)
  }
  // Sunlight caught in the grain of the floor.
  floor.save()
  floor.translate(512+102.4*x,258);floor.transform(1,0,.55,1,0,0)
  for(let i=-1;i<=1;i++){
    let x=i*64
    rect(floor,gradient(floor,0,510,'#ffefab88','#ffe58a87','#ffdc844e','#fff1b400'),x-28,0,57,520)
  }
  floor.restore()
  const base=panel(root,floor.canvas,10,10,0,-.012,.5)
  base.rotation.x=-PI/2

  box(root,'#284551',.014,-.002,0,2.12,.012,.99,.006)
  for(let s of [-1,1])box(root,brass,.014,.005,.456*s,2.059,.002,.007)
  for(let [a,z,w,d] of [[0,0,2.17,.92],[-.57,0,.78,.54],[.60,0,.52,.12]])shadow(root,a,z,w,d,.83,.009)
  const window=group(root,x,1.82,-1.82)
  box(window,'#71503f',0,0,-.03,1.98,1.92,.078)
  panel(window,skyView??=windowPane(),1.88,1.816,0,0,.024)
  const sash=build(window),trim='#293d41'
  for(let s of [-1,1]){
    sash.box(trim,.075,1.86,.082,s*.943,0,.064)
    sash.box(trim,2,.071,.095,0,s*.924,.064)
    sash.box(trim,.034,1.8,.051,s*.312,0,.053)
  }
  sash.box(trim,1.885,.056,.061,0,0,.064)
  sash.box('#cf9768',2.1,.071,.35,0,-.973,.15)
  sash.end()
  pot(root,x-.57,.887,-1.625,1.52)
  {
    const valance=group(window,0,.82,.156)
    for(let i=0;i<15;i++){
      const x=(i-7)*.131,c=i%2?'#dc6945':'#f8e4ad'
      box(valance,c,x,0,0,.132,.214,.018)
      oval3(valance,c,x,-.109,0,.065,.061,.016)
    }
    // Task light with a flared enamel shade.
    for(const x of [-1.59,1.97]){
      const lamp=group(root,x,2.333,-.92)
      rod(lamp,metal,.007,[0,0,0],[0,2,0])
      form(lamp,teal,[[0,.194],[.03,.194],[.047,.17],[.127,.061],[.169,.038],[.169,0]])
      oval3(lamp,basic('#fff1b0'),0,-.004,0,.193,.012,.193)
      oval3(lamp,basic('#fffdd6'),0,-.009,0,.043,.035,.043)
    }
  }
  // Framed cycling print
  const posterX=-.372
  box(root,metal,posterX,1.87,-1.866,.656,.903,.032)
  panel(root,print??=cyclePrint(),.62,.868,posterX,1.87,-1.844)
  const bench=group(root,.86,0,-1.38)
  const frame=build(bench)
  frame.box(wood,2.33,.095,.656,0,.834,0)
  frame.box('#3e4343',2.08,.79,.535,0,.386,0)
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
    const x=(i-1)*.69,y=.13+j*.182
    frame.box(i===1?'#b75532':'#2b4953',.668,.169,.035,x,y,.279)
    frame.box(brass,.17,.019,.035,x,y,.31)
  }
  frame.end()
  shadow(root,bench.position.x,-1.27,3.04,1.21)
  for(let i=0;i<4;i++){
    const h=r(.105,.242)
    form(group(bench,-.94+i*.101,.88,.09),[teal,'#eaa348','#b94b43',milk][i],[[0,.038],[h,.038],[h+.015,.017],[h+.035,.017],[h+.035,0]])
  }
  pot(bench,.89,.89,.09,1.27)
  {
    box(root,wood,1.923,1.906,-1.848,1.89,1.18,.038)
    panel(root,tools(),1.83,1.113,1.923,1.906,-1.819)
    spare(root,-2.74,.36,-.74)
  }
  return {root,update(){}}
}

// A patch of daylight, the end of a duvet and just the training setup.
function bedroom(){
  const root=new T.Group()
  const wall=canvas(1100,800)
  rect(wall,gradient(wall,0,800,'#797f9c','#9da5bb','#bdc0c4','#858fa5'),0,0,1100,800)
  const light=wall.createRadialGradient(430,489,8,430,489,485)
  light.addColorStop(0,'#fff4dcab');light.addColorStop(.69,'#ffefd435');light.addColorStop(1,'#ffe8c400')
  rect(wall,light,0,0,1100,800)
  wall.filter='blur(25px)'
  for(let j=0;j<3;j++){
    wall.save();wall.translate(128+j*130,225)
    path(wall,'#fff6d83a','M0 0L110 5L301 470L197 465Z')
    wall.restore()
  }
  panel(root,wall.canvas,7,5.1,-1.21,2.546,-1.434)
  for(let side of [-1,1]){
    const end=panel(root,wall.canvas,7,5.1,side===1?2.27:-2.66,2.546,2.061)
    end.rotation.y=-side*PI/2
    end.material.color.set(side===1?'#abbdd6':'#f7eae5')
    box(root,'#c5c8d3',side===1?2.25:-2.64,.038,2.06,.036,.083,7)
  }
  box(root,'#d5d3d9',-.5,.038,-1.415,5.58,.083,.036)
  ground(root,12,12,0,0,'carpet','#968a90',-.007,1.65)
  shadow(root,0,-1.301,8.1,.551,.208,.001)
  const bed=group(root,-2.184,0,-.74)
  box(bed,'#575565',0,.198,0,1.91,.32,1.22,.042)
  box(bed,'#dee6ee',0,.374,0,1.969,.175,1.258,.08)
  box(bed,'#ece9e5',0,.433,0,2.029,.191,1.356,.097)
  box(bed,'#899db7',.68,.47,.085,.556,.16,1.381,.08)
  box(bed,'#899db7',.68,.342,.705,.556,.35,.138,.076)
  box(bed,'#b9c6d7',.68,.236,.771,.55,.023,.009,.004)
  shadow(root,-1.99,-.718,2.969,2.102,.47,.005)
  box(root,'#283044',.014,-.001,0,2.15,.012,.97,.005)
  for(let s of [-1,1])box(root,'#52647e',.014,.005,.451*s,2.09,.002,.006)
  for(let [a,z,w,d] of [[0,0,2.17,.92],[-.57,0,.78,.54],[.60,0,.52,.12]])shadow(root,a,z,w,d,.83,.008)
  const desk=group(root,1.54,.872,-.05)
  desk.rotation.y=-1.21
  box(desk,'#a48069',0,-.02,0,1.46,.056,.436,.02)
  for(let i of [-1,1])for(let j of [-1,1])rod(desk,metal,.023,[.58*i,0,.146*j],[.66*i,-.872,.171*j])
  shadow(root,1.54,-.05,.86,2.14,.64)
  wire(desk,metal,.006,[.38,.177,-.015],[.47,.032,-.24],[.5,-.42,-.238],[.38,-.795,-.197],
    [.35,-.866,-.136],[.276,-.866,.012],[.113,-.866,.249],[.03,-.866,.48],[-.075,-.866,.584])
  const fan=group(root,1.129,.337,-.33)
  fan.rotation.y=-.989
  ring(fan,metal,0,0,0,.193,.011)
  oval3(fan,metal,0,0,.033,.059,.058,.051)
  const rotor=group(fan)
  for(let i=0;i<5;i++){
    const blade=group(rotor);blade.rotation.z=i*TAU/5
    oval3(blade,'#4d7577',0,.089,0,.05,.094,.011).rotation.y=.512
  }
  for(let i=0;i<14;i++)rod(fan,metal,.003,[0,0,.059],[.193*cos(i*TAU/14),.193*sin(i*TAU/14),.011])
  for(let s of [-1,1])rod(fan,metal,.012,[.18*s,-.073,0],[.18*s,-.339,0])
  box(fan,metal,0,-.332,0,.416,.014,.255,.007);shadow(root,1.1,-.33,.7,.63)

  const tv=simulator(root)
  return {root,update(t,a){tv(t,a);rotor.rotation.z=t*19}}
}
