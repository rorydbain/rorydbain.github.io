import * as T from './three.js'
import {PI,TAU,sin,cos,mix,clamp,ease,rng,rect,oval,path,canvas,stroke,gradient} from './paint.js'
import {build,group,ground,mesh,tex,wash,shadow} from './garden.js'

function print(p,ctx,w,h,x,y,z) {
  return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(ctx.canvas),alphaTest:.15}),x,y,z)
}
function saltire(p) {
  const g=canvas(168,108)
  rect(g,'#2670ad',0,0,168,108)
  for(const d of [0,108])stroke(g,'#fff8eb',19,0,d,168,108-d)
  const geo=new T.PlaneGeometry(3.82,2.46,14,4).translate(1.91,0,0)
  mesh(p,geo,new T.MeshBasicMaterial({map:tex(g.canvas),side:T.DoubleSide}),0,20.9,0)
  const buf=geo.attributes.position
  return t=>{
    for(let i=0;i<buf.count;i++){
      const x=buf.getX(i)
      buf.setZ(i,x*.156*sin(2.8*x-t*6))
      buf.setY(i,(2-Math.floor(i/15))*.615+x*.115*sin(2.65*x-t*5.4))
    }
    buf.needsUpdate=true
  }
}

// Doune's sandstone gatehouse with its round stair tower and arched entrance.
function castle(scene) {
  const p=group(scene,2,5.18,-56),b=build(p)
  p.scale.setScalar(.741);p.rotation.y=-.24
  const ink='#3c3c43',gold='#dbbb8e'
  function wall(w,h,d,x,z,c){
    const m=tex(wash('stone')).clone()
    m.repeat.set(w/11,h/9);m.needsUpdate=true
    mesh(p,new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({map:m,color:c}),x,h/2,z)
    b.box('#927862',w+.57,.44,d+.42,x,h-.48,z)
    b.box('#c9a780',w+.47,.19,d+.47,x,h-.21,z)
    for(let i=-w*.5;i<w*.5;i+=1.63){
      b.box('#b39879',.931,.757,d+.157,x+i+.43,h+.276,z)
      b.box(gold,.996,.116,d+.19,x+i+.43,h+.691,z)
    }
    for(let i=-d*.5;i<d*.5;i+=1.63){
      b.box('#b99b81',w+.034,.708,.97,x,h+.251,z+i)
    }
    for(let j=4;j<h-1;j+=4)for(let i=-w*.5+1.68;i<w*.5;i+=3.46){
      const wide=j===8?.796:.329
      b.box('#9d7c5e',wide+.33,1.471,.158,x+i,j,z+d/2)
      b.box(ink,wide,1.194,.172,x+i,j,z+d/2+.029)
      if(j===8)b.box('#dbc2a4',wide+.474,.225,.47,x+i,j-.664,z+d/2)
    }
  }
  wall(24.2,11.55,13,14,-4.7,'#c5bdba')
  wall(7.92,14.54,7.2,24,-.4,'#ead9ce')
  wall(12.61,17.7,13,0,0,'#dfcac0')
  wall(5.8,10.7,13,-8.04,-9,'#d5c8be')
  const rough=new T.MeshLambertMaterial({map:tex(wash('stone'),2,2),color:'#d6bfad'})
  for(const [x,z,h,r] of [[-5.01,6.47,16.83,3.11],[5.75,6.342,17.8,1.494],[20.64,2.415,14.59,1.218]]){
    mesh(p,new T.CylinderGeometry(r,r+.197,h,20),rough,x,h*.5,z)
    mesh(p,new T.CylinderGeometry(r+.342,r+.253,.692,20),new T.MeshLambertMaterial({color:'#af9177'}),x,h-.188,z)
    for(let j=0;j<10;j++){
      const u=TAU*j/10
      b.box('#b19276',r*.31,.94,r*.351,x+r*cos(u),h+.542,z+r*sin(u))
    }
    for(let j=4;j<h-1;j+=3.85)b.box(ink,.23,1,.65,x,j,z+r-.05)
  }
  b.box('#d6b38a',4.07,4,.48,1,1.989,6.654)
  b.box('#3e383a',3.47,3,.47,1,1.502,6.875)
  mesh(p,new T.CircleGeometry(1.74,24),new T.MeshBasicMaterial({color:'#463e41'}),1,2.886,7.12)
  b.box('#7b6b5f',.132,5,.132,0,19.97,0)
  b.end()
  return saltire(p)
}

function lane(scene,width=6.47){
  const b=build(scene)
  ground(scene,220,width,0,0,'road','#858084',0,7)
  for(const s of [-1,1])b.box('#fff2db',211,.003,.074,0,.004,s*(width*.5-.145))
  for(let x=-102;x<100;x+=4.2)b.box('#fff6ea',1.7,.004,.115,x,.003,0)
  b.end()
}

export function hills(scene,plants) {
  const r=rng(72),b=build(scene),flag=castle(scene)
  lane(scene)
  ground(scene,240,35,0,7,'grass','#aac459',-.028)
  const hill=(x,z)=>clamp((-z-4)/28)*(4.231+1.38*cos(x*.106)+1.27*sin(.24*z+.087*x))+ease(-31,-48,z)*(1.162-sin(.24*z+.087*x)-1.03*cos(x*.106))
  const geo=new T.PlaneGeometry(252,121,92,72).rotateX(-PI/2).translate(0,0,-64)
  const pos=geo.attributes.position,cols=[]
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),stripe=z+sin(x*.155)*2.43
    pos.setY(i,hill(x,z))
    const c=new T.Color(stripe>-14?'#c1cb5e':stripe>-18?'#e9c955':stripe>-35?'#89ac51':'#96ab50')
    c.multiplyScalar(.94+r(-.051,.04)+.1*sin(.32*x+.42*z));cols.push(...c)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  const field=tex(wash('gold')).clone()
  field.repeat.set(36,18);field.needsUpdate=true
  mesh(scene,geo,new T.MeshBasicMaterial({map:field,vertexColors:true}))
  for(let i=0;i<63;i++){
    let x=r(-78,78),z=r(-73,-52)
    if(x<-12||x>31)z+=r(5,22)
    plants.tree(x,z,r(6,16),i%2?'apple':'oak',false,hill(x,z)-.913)
  }
  for(let x=-45;x<53;x+=2.2){
    const z=-17.42-2.419*sin(.155*x)
    plants.tree(x,z,r(1.14,2.244),'oak',true,hill(x,z)-.51)
    b.box('#83593b',.138,1.033,.107,x,.512,-3.69)
    b.box('#deb577',.158,.051,.124,x,1.003,-3.69)
  }
  for(const y of [.377,.834])b.box('#a77249',102,.116,.088,3,y,-3.621)
  for(const x of [-35,-27,16,27,34])plants.tree(x,-9.735,r(6.5,9),'lime',false,hill(x,-9.735)-.234)
  plants.meadow(-43,47,-4.342,-3.46,72,.57)
  plants.meadow(-42,45,3.64,4.91,79,.483)
  const marker=canvas(600,194)
  rect(marker,'#333640',0,0,600,194);rect(marker,'#fff6d6',8,8,584,178)
  marker.textAlign='center';marker.fillStyle='#243341';marker.font='bold 154px sans-serif'
  marker.fillText('Doune',300,150)
  print(scene,marker,3.415,1.103,-11.2,3.39,-6)
  for(const s of [-1,1])b.box('#a19c90',.074,3.57,.077,-11.2+s*1.16,1.779,-6.063)
  b.end()
  return (t,a,cam,car)=>{
    const x=-23+t*7.68,n=1-ease(.5,1.4,a),u=ease(0,5.92,t),pull=sin(u*PI)
    car.root.position.set(x,.009,-1.462);car.root.rotation.y=0
    car.drive(t*7.68,t)
    cam.position.set(x+mix(5.21,-2.649,u),1.57+1.691*pull+1.241*n,5.801+4.96*pull+5.737*n)
    cam.lookAt(x+.465-.25*n,1.458+1.825*pull+.744*n,-1.462)
    cam.fov=33.53+10.6*n+4.3*pull*(1-n)
    flag(t)
  }
}

function display(colour){
  const g=canvas(780,644),ink='#2e3142',wheat='#ffecbd'
  rect(g,gradient(g,0,644,'#3c3d4d','#b57b5e','#ffc679','#ab7151'),0,0,780,644)
  for(let i=0;i<37;i++)rect(g,'#66343422',21*i,0,3,644)
  for(let i=0;i<5;i++){
    const x=28+150*i
    stroke(g,'#505061',4,x,0,x,160)
    oval(g,'#ffdd8338',x,149,94,102)
    oval(g,wheat,x,145,19)
    path(g,ink,'M'+(x-42)+' 141l24 -32h36l24 32Z')
    stroke(g,'#f6b356',4,x-39,141,x+39,141)
  }
  for(const x of [125,649]){
    for(let j=0;j<5;j++){
      rect(g,['#835e50','#595d58','#7f6c56'][j%3],x+j*41-95,205-9*(j%3),30,57)
      rect(g,wheat,x+j*41-89,213,16,4)
    }
    rect(g,'#704a3f',x-120,245,240,12)
  }
  for(let x of [199,585]){
    for(let k=0;k<24;k++){
      const u=k*TAU/24
      stroke(g,'#594855af',2,x,438,x+125*cos(u),438+125*sin(u))
    }
    g.beginPath();g.arc(x,438,128,0,TAU)
    g.strokeStyle=ink;g.lineWidth=16;g.stroke()
    g.strokeStyle=wheat;g.lineWidth=2;g.stroke()
    oval(g,ink,x,438,10)
  }
  for(let [c,w] of [[ink,19],[colour,13]]){
    stroke(g,c,w,199,438,306,296,505,283,585,438)
    stroke(g,c,w,199,438,369,462,520,315)
    stroke(g,c,w,369,462,284,240)
  }
  stroke(g,ink,17,258,240,335,240)
  path(g,ink,'M505 284 L498 258 L553 249 C602 245 610 298 565 306',14)
  oval(g,ink,369,462,38);oval(g,colour,369,462,23)
  stroke(g,'#55392e',13,0,581,780,581)
  path(g,'#fffde525','M277 0H433L153 644H0ZM463 0H488L208 644H183ZM750 0H770L490 644H470Z')
  return g
}
function facade(scene,plants) {
  const p=group(scene,0,.136,-5.661),b=build(p),pine='#2e3439',shade='#171b24'
  const g=canvas(1600,160),amber='#ffad40',white='#fff8e4'
  rect(g,'#191d21',0,0,1600,160)
  for(const y of [9,151])stroke(g,amber,4,0,y,1600,y)
  g.font='900 116px "Arial Black", "Helvetica Neue", Arial, sans-serif'
  g.letterSpacing='7px'
  g.fillStyle=white;g.textAlign='right';g.fillText('ROOTS',777,122,519)
  g.fillStyle=amber;g.textAlign='left';g.fillText('CYCLES',818,122,557)
  // Paired trees with branching roots bracketing the shop name.
  for(const x of [151,1449]){
    g.save();g.translate(x,81)
    stroke(g,white,8,0,-46,0,12)
    for(const s of [-1,1]){
      g.save();g.scale(s,1)
      stroke(g,white,6,0,-3,26,-18,40,-36)
      stroke(g,white,5,25,-18,49,-21)
      stroke(g,white,5,0,-19,17,-43)
      stroke(g,amber,7,0,11,15,24,40,27,57,38)
      stroke(g,amber,5,11,21,9,35,24,45)
      stroke(g,amber,4,33,26,39,38)
      g.restore()
    }
    g.restore()
  }
  print(p,g,7.1,.719,0,3.067,.294)
  b.box(shade,7.21,3.405,.293,0,1.711,.131)
  b.box(pine,7.41,.179,.531,0,3.455,.182)
  b.box('#626466',7.497,.047,.603,0,3.551,.177)
  b.box('#986947',7.22,.077,.409,0,2.644,.174)
  b.box('#d5a471',7.13,.047,.45,0,2.691,.173)
  for(const d of [-1,1]){
    const X=d*2.087
    print(p,display(d===1?'#4e9290':'#c34d33'),2.31,1.938,X,1.555,.321)
    for(const x of [.795,3.427]){
      b.box(pine,.302,2.411,.341,x*d,1.39,.291)
      b.box('#515154',.048,2.38,.28,x*d,1.39,.36)
      b.box('#424246',.381,.415,.371,x*d,.219,.31)
      b.box('#41434b',.384,.154,.411,x*d,2.522,.31)
      b.box('#ffa339',.381,.043,.399,x*d,2.455,.32)
    }
    b.box(pine,2.522,.512,.315,X,.259,.266)
    for(let i=-1;i<=1;i++){
      b.box(shade,.731,.377,.094,X+i*.788,.241,.39)
      b.box('#3c4046',.673,.291,.095,X+i*.788,.243,.404)
    }
    b.box('#8a553c',2.523,.1,.411,X,.543,.311)
    b.box('#41414a',2.444,.079,.051,X,2.102,.365)
    for(let j=-1;j<=1;j++)b.box(pine,.061,.407,.077,X+j*.586,2.318,.355)
    b.box('#cd8253',.453,.454,.447,d*3.365,.234,.83)
    b.box('#eaad72',.504,.083,.506,d*3.365,.459,.83)
    plants.tree(d*3.367,-4.858,1.234,'oak',true,.491).scale.x=.514
    plants.meadow(d*3.259,d*3.528,-4.681,-4.517,5,.348,.55)
  }
  b.box('#9d5033',1.145,2.486,.095,0,1.249,.319)
  b.box('#efac5e',.915,1.456,.032,0,1.645,.375)
  b.box('#c77545',.078,1.436,.064,0,1.644,.409)
  b.box('#c77545',.952,.085,.064,0,1.632,.409)
  b.box('#d6965a',.913,.561,.091,0,.465,.374)
  b.box('#f5cd7e',.104,.157,.121,.445,1.061,.424)
  b.end()
}

function terrace(scene,n,wall){
  const p=group(scene,n*7.928,0,-5.676),b=build(p),w=7.93,h=6.186+sin(n*4)*.365
  const bricks=tex(wash('stone')).clone()
  bricks.repeat.set(2.314,2.112);bricks.needsUpdate=true
  if(!n||n===-2)mesh(p,new T.BoxGeometry(w,h,5.91),new T.MeshLambertMaterial({map:bricks,color:wall}),0,h*.5,-2.956)
  else b.box(wall,w,h,5.91,0,h*.5,-2.956)
  const shape=new T.Shape()
  shape.moveTo(-.208,0);shape.lineTo(3.025,1.908);shape.lineTo(6.1,0)
  mesh(p,new T.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}),new T.MeshLambertMaterial({color:wall}),-w/2,h-.074,0).rotation.y=PI/2
  b.box('#7b665d',w,.188,.072,0,h-.278,.041)
  b.box('#594956',w+.055,.165,3.986,0,h+.871,-1.442,0,.531)
  for(let i=0;i<11;i++)b.box('#756672',w+.026,.075,.118,0,h+.034+.183*i,.279-.313*i,0,.529)
  b.box('#3f414d',w,.192,.251,0,h-.144,.121)
  b.box('#937562',.868,2.214,.858,-3.59,h+1.494,-2.966)
  b.box('#ac8668',.945,.18,.974,-3.59,h+2.633,-2.966)
  for(let x of [-3.845,-3.364])b.box('#9f5b48',.227,.501,.254,x,h+2.87,-2.975)
  for(let x of [-2.443,0,2.443]){
    for(let y of n?[1.922,h-1.318]:[h-1.318]){
      if(x===0&&y<2){
        b.box('#38494d',1.36,2.713,.197,0,1.356,.108)
        b.box('#6b7c66',1.165,2.529,.109,0,1.334,.191)
        b.box('#ffd18a',.398,.082,.079,0,1.091,.257)
        continue
      }
      b.box('#927b65',1.426,1.911,.128,x,y,.026)
      b.box('#fff3ce',1.168,1.679,.125,x,y,.082)
      b.box('#537787',1.038,1.548,.105,x,y,.126)
      b.box('#708a8e',1.039,.19,.116,x,y+.145,.127)
      b.box('#829898',.276,.013,.121,x-.291,y+.271,.124)
      b.box('#3e5261',1.032,.734,.114,x,y-.363,.127)
      b.box('#f9e6c8',1.103,.062,.109,x,y,.154)
      b.box('#fff2c9',.055,1.57,.11,x,y,.154)
      b.box('#d5b797',1.484,.138,.394,x,y-.881,.099)
    }
  }
  b.box('#3d4947',.099,h,.103,-3.897,h/2,.125)
  b.end()
}
export function village(scene,plants){
  const b=build(scene)
  lane(scene)
  ground(scene,83,50,0,-9,'road','#a59894',-.032)
  for(const s of [-1,1]){
    b.box('#c6b8a8',88,.219,3.92,0,.023,s*5.197)
    for(let x=-35;x<35;x+=1.006)b.box('#9d8f82',.016,.223,3.915,x,.024,s*5.196)
    b.box('#eadac3',88,.162,.134,0,.068,s*3.298)
  }
  b.box('#5c5b42',33,.186,.745,-8,.067,7.422)
  b.box('#8c754e',33,.29,.145,-8,.123,7.819)
  b.box('#c5ab79',33,.045,.188,-8,.291,7.819)
  b.end()
  ground(scene,74,9,0,12.114,'grass','#89a845',.003)
  const frontage=['#cd977b','#d5ccaf','#9cb1a8','#e4b99c','#d6c8ac','#ffe1a9','#ffe4d8','#fbe1c2']
  frontage.forEach((c,i)=>terrace(scene,i-5,c))
  for(let i=0;i<11;i++)plants.tree(-19.11+2.098*i,7.405,.512+sin(i)*.089,'apple',true,.181)
  plants.meadow(-21,5,7.36,7.54,58,.419,.152)
  facade(scene,plants)
  shadow(scene,0,-4.982,34,3,.59,.142)
  for(let x of [-11.611,-4.781,5.276,9.869])plants.tree(x,-4.36,5.772,'lime',false,.126)
  return (t,a,cam,car)=>{
    const n=1-ease(.531,1.64,a),u=ease(0,4.18,t),k=ease(3.639,5.694,t)
    const d=13.416*(1-(1-clamp(t/4.105))**2.18),x=d-14.148
    car.root.position.set(x,.008,-1.517-.569*u)
    car.root.rotation.y=.096*sin(PI*u)
    car.drive(d,t,sin(TAU*u)*.071,t<4.305)
    const focus=mix(x+.779,.06,ease(.218,3.722,t))*(1-n)+n*mix(x+.120,-.247+.23*k,ease(2.18,3.622,t))
    cam.position.set(mix(x+6.712,1.692,u)-k*1.361,mix(1.24,1.866,u)+k*1.662,6.212+n*6.244-k*(5.451+.316*n))
    cam.lookAt(focus,mix(1.724,2.36,u)+k*.553,-2.328-u*.826-k*1.971)
    cam.fov=35.71+n*14.51+k*1.51
  }
}
