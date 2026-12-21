import * as T from './three.js'
import {group,mesh,build,vec,tex} from './garden.js'
import {canvas,stroke,oval,cos,sin,PI,TAU} from './paint.js'

// In metres, with the drive side on +Z. Each rigid assembly is batched so
// a spoke or chainring tooth costs only the triangles it contributes.
const sides=[-1,1],ink=0x151a28,rubber=0x202534,graphite=0x343c4d,lead=0x606f80,
  chrome=0xbac6d4,cream=0xfff8de,blue=0x46c3ed,red=0xf2222e,wine=0x971733,coral=0xff6643
const up=vec(0,1,0),ball=new T.SphereGeometry(1,14,9),
  disc=new T.CylinderGeometry(1,1,1,32).rotateX(PI/2)
const aPoint=(angle,r,z)=>[r*cos(angle),r*sin(angle),z]

function batch(root){
  const {box,beam,end}=build(root)
  const add=(c,geo,x=0,y=0,z=0)=>box(c,1,1,1,x,y,z,0,0,null,geo)
  const disk=(c,x,y,z,r,d)=>box(c,r,r,d,x,y,z,0,0,null,disc)
  const egg=(c,x,y,z,w,h=w,d=w,a=0)=>box(c,w,h,d,x,y,z,a,0,null,ball)
  const ring=(c,r,w,z,n=48,x=0,y=0)=>add(c,new T.TorusGeometry(r,w,6,n),x,y,z)
  function rod(c,r,start,finish,r2=r,n=12){
    const a=vec(...start),b=vec(...finish),delta=b.clone().sub(a),mid=a.lerp(b,.5)
    const q=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize())
    const geo=new T.CylinderGeometry(r2,r,delta.length(),n)
    box(c,1,1,1,...mid,0,0,q,geo)
  }
  function bend(c,r,points,n=12,s=7){
    const arc=new T.CatmullRomCurve3(points.map(p=>vec(...p)))
    add(c,new T.TubeGeometry(arc,n,r,s,false))
  }
  return {box,beam,end,add,disk,egg,ring,rod,bend}
}

// Enamel lettering, slanted to follow the tubes instead of facing the camera.
const strokes={
  T:[[0,8,10,10],[3.2,0,6.8,8]],
  R:[[0,0,3,10],[3,8,9,10],[7,5,10,9],[3,4,8,6],[5,4,8,6,10,0,7,0]],
  E:[[0,0,3,10],[3,8,10,10],[3,4,8,6],[3,0,10,2]],
  K:[[0,0,3,10],[2,4,7,10,11,10,3,2],[4,5,7,6,11,0,7,0]],
  I:[[3,0,7,10]],C:[[0,0,3,10],[3,8,10,10],[3,0,10,2]],
  D:[[0,0,2,10],[2,8,9,10],[2,0,9,2],[8,1,10,9]],
  O:[[0,0,2,10],[2,8,8,10],[2,0,8,2],[8,0,10,10]],
  M:[[0,0,2,10],[8,0,10,10],[1,10,3,10,6,3,4,3],[4,3,6,3,9,10,7,10]],
  A:[[0,0,2,0,6,10,4,10],[4,10,6,10,10,0,8,0],[2,3,8,5]],
  N:[[0,0,2,10],[8,0,10,10],[0,10,3,10,10,0,7,0]],
  L:[[0,0,2,10],[2,0,10,2]]
}
function mark(m,word,x,y,z,w,h,angle=0,side=1,c=cream){
  const dx=w/(12*word.length-2),dy=h/10
  for(let i=0;i<word.length;i++)for(const stroke of strokes[word[i]]){
    const [a,b,d,e]=stroke
    const points=stroke.length===4?[a,b,d,b,d,e,a,e]:stroke
    const shaped=[]
    for(let j=0;j<points.length;j+=2){
      const v=points[j+1]-5
      shaped.push(new T.Vector2(dx*(12*i+points[j]+.19*v)-w/2,v*dy))
    }
    const geo=new T.ShapeGeometry(new T.Shape(shaped))
    if(side<0)geo.rotateY(PI)
    m.add(c,geo.rotateZ(angle),x,y,z)
  }
}

function chassis(root){
  const b=batch(root)
  // Flatten the sides of the hydroformed down tube for the lettering.
  const slope=Math.atan2(.443,.437)
  function tube(c,start,end){
    const geo=new T.CylinderGeometry(.037,.037,(end-start)/cos(slope),24,1,true)
    const pos=geo.attributes.position
    for(let i=0;i<pos.count;i++)pos.setZ(i,T.MathUtils.clamp(pos.getZ(i),-.025,.025))
    geo.computeVertexNormals()
    const x=.5*(start+end)
    b.add(c,geo.rotateZ(slope-PI/2),x,.27+x*Math.tan(slope),0)
  }
  tube(ink,0,.078)
  tube(wine,.078,.09)
  tube(red,.09,.431)
  b.rod(red,.022,[0,.27,0],[-.147,.789,0],.017)
  b.rod(ink,.0186,[-.136,.75,0],[-.149,.796,0])
  b.rod(red,.017,[-.137,.766,0],[.394,.836,0],.022)
  b.rod(ink,.0177,[-.138,.766,0],[-.039,.779,0],.0186)
  b.rod(coral,.0018,[-.041,.79,.013],[.368,.845,.015])
  b.rod(red,.031,[.442,.681,0],[.386,.852,0],.027)
  b.rod(ink,.0315,[.442,.681,0],[.439,.692,0])
  b.rod(graphite,.022,[.386,.848,0],[.364,.918,0],.018)
  for(let i=0;i<4;i++){
    const x=.384-i*.003,y=.855+i*.009
    b.rod(ink,.023,[x,y,0],[x-.001,y+.003,0])
  }
  b.disk(ink,0,.27,0,.034,.078)
  for(const s of sides){
    mark(b,'TREK',.249,.522,s*.0256,.277,.046,slope,s)
    const logoAngle=Math.atan2(.07,.531)
    mark(b,'DOMANE',.263,.819,s*.021,.126,.014,logoAngle,s)
    mark(b,'AL',.263+s*.092,.819+s*.012,s*.022,.035,.014,logoAngle,s,ink)
    // Seat stays, chain stays and sculpted fork legs.
    b.rod(ink,.010,[-.417,.34,s*.071],[-.13,.739,s*.013],.013)
    b.rod(red,.011,[-.417,.34,s*.071],[-.357,.423,s*.059],.0112)
    b.rod(wine,.014,[-.417,.34,s*.069],[0,.27,s*.025],.018)
    b.disk(red,-.417,.34,s*.07,.021,.015)
    b.disk(graphite,-.417,.34,s*.08,.011,.005)
    b.rod(ink,.019,[.448,.661,s*.032],[.565,.393,s*.052],.0135)
    b.rod(red,.015,[.55,.428,s*.051],[.6,.34,s*.052],.0125)
    b.rod(coral,.015,[.551,.428,s*.051],[.549,.435,s*.051])
    b.rod(ink,.024,[.439,.69,0],[.455,.643,s*.034],.018)
    b.disk(ink,.6,.34,s*.052,.015,.017)
    b.disk(lead,.6,.34,s*.063,.009,.005)
  }
  b.egg(ink,.446,.671,0,.024,.021,.052)
  b.disk(lead,-.129,.791,.018,.005,.006)
  b.bend(ink,.0028,[[.429,.735,.018],[.42,.661,.021],[.28,.498,.021],[.043,.265,.022],[0,.233,.027],[-.369,.314,.075]])
  b.box(rubber,.035,.064,.024,.555,.395,-.041,-.56)
  b.box(rubber,.052,.029,.025,-.376,.396,-.052,-.58)
  b.end()
  const mount=group(root,.043,.418,0)
  mount.rotation.z=-.78
  const bottle=batch(mount)
  const section=(c,y,h,r,r2=r)=>bottle.rod(c,r,[0,y,0],[0,y+h,0],r2,20)
  section(cream,0,.105,.036,.037)
  section(cream,.105,.027,.037,.031)
  section(cream,.132,.024,.031,.036)
  section(lead,.156,.005,.036)
  section(ink,.161,.018,.037,.031)
  section(ink,.179,.01,.028,.011)
  section(red,.189,.012,.01)
  for(let i=0;i<3;i++)section([red,wine,ink][i],.074+.009*i,.008,.0375)
  bottle.box(ink,.016,.132,.019,.046,.054,0)
  for(const s of sides)
    bottle.bend(ink,.004,[[.046,-.004,0],[-.012,-.005,s*.026],[-.026,.018,s*.031],[-.028,.042,s*.029],[-.018,.064,s*.035],[.005,.079,s*.04],[.027,.089,s*.03],[.046,.122,0]],22)
  bottle.end()
}

function saddle(root){
  const seat=group(root),b=batch(seat)
  for(const side of sides){
    b.bend(lead,.0038,[[-.067,-.022,.05*side],[-.043,-.046,.021*side],[.069,-.046,.021*side],[.135,-.023,.009*side]])
  }
  b.egg(ink,.003,-.012,0,.096,.016,.074,-.046)
  b.egg(graphite,.061,-.017,0,.106,.013,.031)
  b.egg(ink,.083,-.013,0,.085,.012,.025)
  b.end()
  const post=group(root,-.146,.78,0),p=batch(post)
  p.rod(ink,.014,[0,0,0],[0,1,0])
  p.end()
  const clamp=group(root),c=batch(clamp)
  c.disk(graphite,0,0,0,.015,.052)
  c.disk(lead,0,0,0,.007,.056)
  c.disk(ink,0,0,0,.003,.057)
  c.end()
  return fit=>{
    seat.position.set(-.20+.035*fit,.985+.018*fit,0)
    clamp.position.set(-.181-.005*fit,.938+.018*fit,0)
    const dx=post.position.x-clamp.position.x,dy=clamp.position.y-post.position.y
    post.scale.y=Math.hypot(dx,dy)
    post.rotation.z=Math.atan2(dx,dy)
  }
}

function cockpit(root){
  const bars=group(root),b=batch(bars)
  b.rod(graphite,.015,[0,0,-.169],[0,0,.169])
  b.disk(rubber,0,0,0,.022,.046)
  for(const s of sides){
    const z=.199*s
    b.disk(lead,0,0,s*.095,.017,.006)
    b.disk(ink,0,0,s*.126,.017,.058)
    b.bend(ink,.017,[[0,0,s*.15],[.006,0,s*.182],[.031,.001,z],[.093,0,z],[.115,-.038,z],[.107,-.082,z],[.057,-.115,z],[-.029,-.132,z]],32,10)
    b.rod(cream,.0175,[-.028,-.132,z],[-.019,-.13,z])
    b.rod(ink,.017,[-.031,-.133,z],[-.028,-.132,z])
    // Hoods and levers are distinct silhouettes in side view.
    b.egg(ink,.114,.012,z,.056,.023,.021,.35)
    b.egg(graphite,.146,.036,z,.024,.035,.022,-.16)
    b.bend(graphite,.009,[[.144,.025,z],[.156,-.035,z],[.148,-.078,z],[.136,-.088,z]])
    b.bend(lead,.0027,[[.153,.01,z+s*.006],[.164,-.034,z+s*.006],[.153,-.079,z+s*.006]])
    b.disk(chrome,.141,.005,z+s*.018,.004,.004)
    for(let j=0;j<5;j++)b.disk(ink,-.002,.008,s*(.108+j*.009),.008,.002)
  }
  b.end()
  const stem=group(root),hardware=batch(stem)
  hardware.box(rubber,1,.027,.032,.5,0,0)
  hardware.box(lead,.6,.003,.033,.46,.008,0)
  hardware.end()
  const clamp=group(root),c=batch(clamp)
  c.rod(ink,.024,[.006,-.019,0],[-.005,.015,0])
  c.rod(lead,.022,[-.005,.015,0],[-.006,.019,0])
  c.rod(ink,.006,[-.005,.015,0],[-.007,.02,0],.006,6)
  c.end()
  const cable=group(root),lines=batch(cable)
  for(const s of sides)lines.bend(ink,.0027,[[.02,.002,.15*s],[.092,-.041,.109*s],[.065,-.132,.038*s],[-.101,-.125,.012*s]],16,6)
  lines.end()
  return fit=>{
    bars.position.set(.52-.085*fit,.894+.055*fit,0)
    clamp.position.set(.372-.01*fit,.891+.03*fit,0)
    stem.position.copy(clamp.position)
    const dx=bars.position.x-clamp.position.x,dy=bars.position.y-clamp.position.y
    stem.scale.x=Math.hypot(dx,dy)
    stem.rotation.z=Math.atan2(dy,dx)
    cable.position.copy(bars.position)
    cable.scale.set(1-.76*fit,1+.31*fit,1)
  }
}

function wheel(parent,x){
  const root=group(parent,x,.34,0),b=batch(root)
  b.ring(rubber,.324,.016,0,72)
  b.ring(ink,.306,.011,0,72)
  for(const s of sides){
    b.ring(graphite,.311,.004,.009*s,72)
    b.ring(0xb19471,.318,.0016,.015*s,72)
    b.ring(0x595968,.3,.0015,.009*s,72)
    for(let i=0;i<3;i++){
      for(let j=0;j<3;j++){
        const angle=TAU*i/3+j*.029
        b.box(j===0?red:cream,.01,.005,.002,...aPoint(angle,.307,.013*s),angle+.56)
      }
    }
    b.disk(lead,0,0,s*.025,.024,.009)
  }
  b.disk(ink,0,0,0,.015,.098)
  b.disk(graphite,0,0,0,.009,.114)
  for(let i=0;i<24;i++){
    const a=TAU*i/24,z=i%2?-.025:.025
    b.beam(i%7===0?lead:graphite,.0028,aPoint(a+(i%4<2?.74:-.74),.019,z),aPoint(a,.304,0))
  }
  b.beam(chrome,.006,[0,.27,0],[0,.302,0])
  b.beam(ink,.005,[0,.264,0],[0,.275,0])
  // Openwork disc brake, on the opposite side to the cassette.
  b.add(chrome,new T.RingGeometry(.068,.079,44),0,0,-.038)
  b.ring(lead,.076,.002,-.038)
  for(let i=0;i<6;i++){
    const a=TAU*i/6
    b.beam(lead,.01,aPoint(a,.018,-.038),aPoint(a+.51,.071,-.038),.005)
    b.disk(ink,...aPoint(a,.073,-.037),.003,.004)
    b.disk(ink,...aPoint(a+.17,.073,-.037),.003,.004)
  }
  b.end()
  return root
}

function kickr(parent){
  const root=group(parent),b=batch(root)
  // Folding outriggers, height selector and the blue locking collars.
  b.box(ink,.45,.051,.057,-.408,.045,0)
  for(const side of sides){
    b.beam(graphite,.043,[-.502,.067,.034*side],[-.66,.038,.355*side],.041)
    b.beam(ink,.045,[-.629,.044,.294*side],[-.66,.038,.355*side],.043)
    b.beam(blue,.046,[-.637,.043,.309*side],[-.64,.043,.315*side],.044)
    for(const [x,z] of [[-.66,.355],[-.193,.054]]){
      b.box(ink,.071,.036,.068,x,.018,z*side)
      b.rod(lead,.015,[x,.029,z*side],[x,.051,z*side])
    }
  }
  b.box(ink,.065,.051,.16,-.193,.047,0)
  b.rod(lead,.009,[-.194,.073,0],[-.194,.089,0])
  b.rod(blue,.021,[-.194,.086,0],[-.194,.097,0])
  b.beam(ink,.089,[-.499,.053,-.032],[-.412,.34,-.032],.103)
  b.beam(graphite,.088,[-.504,.053,-.041],[-.421,.34,-.041],.086)
  for(let i=0;i<4;i++)b.disk(lead,-.477+i*.008,.083+.026*i,.021,.005,.004)
  b.disk(blue,-.462,.136,.021,.012,.012)
  // Belt case sweeps up from the heavy flywheel to the rear axle.
  b.disk(ink,-.417,.34,-.05,.117,.092)
  b.disk(graphite,-.417,.34,-.098,.106,.009)
  b.disk(rubber,-.417,.34,-.102,.094,.009)
  b.disk(lead,-.417,.34,-.104,.034,.012)
  b.disk(ink,-.417,.34,-.114,.016,.011)
  b.disk(ink,-.642,.174,-.044,.139,.114)
  b.beam(ink,.239,[-.642,.174,-.051],[-.417,.34,-.051],.091)
  b.bend(rubber,.015,[[-.676,.276,-.037],[-.685,.334,-.037],[-.647,.361,-.037],[-.544,.427,-.037],[-.498,.427,-.037],[-.47,.384,-.037]])
  b.bend(blue,.004,[[-.683,.34,-.022],[-.644,.364,-.022],[-.54,.429,-.022],[-.516,.431,-.022]])
  b.disk(lead,-.642,.174,.018,.124,.04)
  b.disk(ink,-.642,.174,.044,.117,.02)
  b.ring(blue,.112,.003,.055,48,-.642,.174)
  b.disk(ink,-.642,.174,.057,.091,.021)
  mark(b,'KICKR',-.642,.174,.068,.153,.034)
  b.end()
  const fly=group(root,-.642,.174,.057),f=batch(fly)
  for(let i=0;i<12;i++){
    const a=TAU*i/12
    f.box(i===0?blue:lead,.014,.006,.004,...aPoint(a,.1,0),a-.33)
  }
  f.end()
  return {root,fly}
}

function drivetrain(parent){
  const crank=group(parent,0,.27,0),b=batch(crank),pedals=[]
  for(const [radius,depth,count] of [[.068,.042,34],[.101,.052,50]]){
    b.add(graphite,new T.RingGeometry(radius-.015,radius,56),0,0,depth)
    b.ring(ink,radius-.012,.004,depth)
    b.ring(lead,radius-.002,.002,depth)
    for(let i=0;i<count;i++){
      const a=TAU*i/count
      b.box(chrome,.006,.006,.003,...aPoint(a,radius,depth),a)
    }
  }
  for(let i=0;i<4;i++){
    const a=(i+.5)*PI/2
    b.beam(ink,.021,aPoint(a,.012,.058),aPoint(a+.28,.092,.058),.01)
    b.disk(lead,...aPoint(a+.24,.081,.064),.005,.004)
  }
  for(const s of sides){
    b.rod(rubber,.018,[0,0,s*.066],[s*.17,0,s*.08],.011)
    b.box(graphite,.11,.006,.004,.094*s,.006,s*.084)
    b.disk(lead,.17*s,0,.092*s,.007,.031)
    b.disk(ink,0,0,s*.077,.023,.02)
    b.disk(lead,0,0,s*.089,.01,.006)
    const p=group(crank,.17*s,0,s*.12),m=batch(p)
    m.box(ink,.069,.015,.058,0,0,0)
    m.box(lead,.008,.018,.042,.032,0,0)
    m.end()
    pedals.push(p)
  }
  b.end()
  const cassette=group(parent,-.417,.34,0),c=batch(cassette)
  for(let i=0;i<9;i++){
    const r=.065-.005*i,z=.032+.004*i
    c.disk(i%2?lead:chrome,0,0,z,r,.003)
    c.ring(graphite,r,.0012,z,28)
  }
  for(let i=0;i<16;i++){
    const a=TAU*i/16
    c.box(lead,.009,.003,.003,...aPoint(a,.057,.038),a)
  }
  c.end()
  const d=batch(parent)
  d.beam(ink,.017,[-.418,.34,.078],[-.438,.267,.078],.012)
  d.beam(graphite,.019,[-.438,.267,.078],[-.431,.25,.067],.022)
  d.beam(ink,.017,[-.431,.25,.067],[-.375,.172,.067],.006)
  d.bend(ink,.003,[[-.37,.314,.074],[-.487,.305,.087],[-.493,.247,.085],[-.435,.256,.078]])
  for(const [x,y] of [[-.431,.25],[-.375,.172]]){
    d.disk(graphite,x,y,.052,.022,.007)
    d.disk(ink,x,y,.067,.014,.009)
    d.disk(chrome,x,y,.073,.006,.005)
  }
  d.end()
  const links=chain(parent)
  return angle=>{
    crank.rotation.z=-angle
    for(const p of pedals)p.rotation.z=angle
    cassette.rotation.z=-angle*2.5
    links.offset.x=-angle*25/TAU
  }
}

// Consecutive tangent lines and arcs form a continuous chain path. The
// negative radius reverses the wrap on the derailleur's upper jockey wheel.
function chain(parent){
  const wheels=[[-.417,.34,.0404],[0,.27,.101],[-.375,.172,.022],[-.431,.25,-.022]]
  const normals=wheels.map(([x,y,r],i)=>{
    const [X,Y,R]=wheels[(i+1)%4]
    return Math.atan2(Y-y,X-x)+Math.acos((r-R)/Math.hypot(X-x,Y-y))
  })
  const pos=[],uv=[],idx=[]
  let length=0
  for(const [i,[x,y,r]] of wheels.entries()){
    const a=normals[(i+3)%4],end=normals[i],s=Math.sign(r)
    const turn=-s*((TAU*2+(a-end)*s)%TAU)
    const pieces=Math.max(3,Math.ceil(Math.abs(turn)/.16))
    for(let j=0;j<=pieces;j++){
      const angle=a+turn*j/pieces,u=cos(angle),v=sin(angle)
      const X=x+u*r,Y=y+v*r,next=pos.length/3
      if(next){
        length+=Math.hypot(X-(pos.at(-6)+pos.at(-3))/2,Y-(pos.at(-5)+pos.at(-2))/2)
      }
      for(const side of sides)pos.push(X+u*side*.005,Y+v*side*.005,.053)
      uv.push(length,0,length,1)
      idx.push(next,next+1,next+2,next+2,next+1,next+3)
    }
  }
  length+=Math.hypot((pos.at(-6)+pos.at(-3)-pos[0]-pos[3])/2,(pos.at(-5)+pos.at(-2)-pos[1]-pos[4])/2)
  pos.push(...pos.slice(0,6));uv.push(length,0,length,1)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx)
  const g=canvas(128,48)
  stroke(g,'#353c4c',36,0,24,128,24)
  stroke(g,'#99a0ab',15,0,18,128,18)
  stroke(g,'#d8d8ca',14,32,14,96,14)
  for(const x of [32,96]){
    oval(g,'#263249',x,24,24)
    oval(g,'#b8bfca',x,24,18)
    oval(g,'#414658',x,24,10)
  }
  const map=tex(g.canvas,Math.round(length/.0254)/length,1)
  mesh(parent,geo,new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.38}))
  return map
}

export function bike(){
  const root=new T.Group()
  chassis(root)
  const front=wheel(root,.6),rear=wheel(root,-.417),trainer=kickr(root)
  const seat=saddle(root),bars=cockpit(root),drive=drivetrain(root)
  function pose(angle,fit=0,indoors=true){
    rear.visible=!indoors
    trainer.root.visible=indoors
    trainer.fly.rotation.z=-angle*5
    rear.rotation.z=-angle*2.5
    front.rotation.z=indoors?0:rear.rotation.z
    seat(fit)
    bars(fit)
    drive(angle)
  }
  pose(0)
  return {root,pose}
}
