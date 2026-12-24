import * as T from './three.js'
import {group,vec} from './garden.js'
import {clamp,ease,mix,PI,sin,cos,rng,TAU} from './paint.js'

// Each moving bone gets one mesh. Curved surfaces, hair, cloth and the tiny
// brush marks on the cheeks all share the same soft, matte shading.
const velvet=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const sphere=new T.SphereGeometry(1,16,10)
const bead=new T.SphereGeometry(1,8,5)
const sides=[-1,1]
function surface(n,m,sample,wrap=false) {
  const geo=new T.BufferGeometry(),pts=[],idx=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=(wrap?n-1:n);i++) {
    pts.push(...sample(i/n,j/m))
    if(i==n||j==m)continue
    const a=pts.length/3-1,w=wrap?n:n+1,b=wrap&&i===n-1?a-n+1:a+1
    idx.push(a,b,a+w,b,b+w,a+w)
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
function kit(parent) {
  const positions=[],colors=[],normals=[],indexes=[],obj=new T.Object3D()
  const v=vec(),N=new T.Matrix3(),pigment=new T.Color()
  function add(geo,c,x=0,y=0,z=0,w=1,h=1,d=1,rz=0,rx=0,ry=0) {
    obj.rotation.set(rx,ry,rz);obj.position.set(x,y,z);obj.scale.set(w,h,d)
    obj.updateMatrix();N.getNormalMatrix(obj.matrix)
    const start=positions.length/3,attr=geo.attributes
    for(let i=0;i<attr.position.count;i++){
      v.fromBufferAttribute(attr.position,i).applyMatrix4(obj.matrix)
      positions.push(v.x,v.y,v.z)
      if(typeof c==='function')c(pigment,v)
      else pigment.set(c)
      colors.push(pigment.r,pigment.g,pigment.b)
      v.fromBufferAttribute(attr.normal,i).applyNormalMatrix(N);normals.push(v.x,v.y,v.z)
    }
    for(const n of geo.index.array)indexes.push(start+n)
  }
  function oval(c,...args){add(sphere,c,...args)}
  function dot(c,...args){add(bead,c,...args)}
  function line(c,width,points,closed=false){
    const curve=new T.CatmullRomCurve3(points.map(x=>vec(...x)),closed)
    add(new T.TubeGeometry(curve,Math.max(7,points.length*2),width,6,closed),c)
  }
  function rings(c,profile,at=[0,0,0]){
    const path=new T.CatmullRomCurve3(profile.map(([y,w,d])=>vec(w,y,d)),false,'catmullrom')
    add(surface(22,profile.length*3,(u,v)=>{
      const p=path.getPoint(v)
      return [p.x*sin(TAU*u),p.y,p.z*cos(TAU*u)]
    },true),c,...at)
  }
  function finish(){
    const geo=new T.BufferGeometry()
    geo.setIndex(indexes)
    for(const [key,data] of [['position',positions],['normal',normals],['color',colors]])geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
    parent.add(new T.Mesh(geo,velvet))
  }
  return {add,oval,dot,line,rings,finish}
}

// A lock has a tapered elliptical section and an optional painted ribbon
// of light that travels down its length, following its own curl.
function lock(p,color,points,width,depth,glint){
  const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>vec(x,y,z)))
  function brush(u,a,raise){
    const q=path.getPoint(u),dir=path.getTangent(u)
    const w=vec(-dir.y,dir.x,0).normalize(),n=w.clone().cross(dir).normalize().negate()
    const factor=Math.pow(Math.max(.0001,sin(u*PI)),.55)*(1.2-.48*u)
    return q.addScaledVector(w,width*cos(a)*factor).addScaledVector(n,(depth*factor+raise)*sin(a)).toArray()
  }
  p.add(surface(10,18,(u,v)=>brush(v,TAU*u,0),true),color)
  if(glint){
    for(let i=0;i<2;i++)p.add(surface(2,18,(u,v)=>brush(.11+i*.09+v*(.6-.23*i),1.6-.34*i+(u-.5)*(.17-i*.11)*sin(PI*v),.002)),glint)
  }
}

function hair(p,b){
  const {oval}=p
  if(b){
    const deep='#bf823f',mid='#f3c574',bright='#fff3b0'
    oval(deep,0,.022,-.253,.922,1.005,.741)
    oval(deep,0,-.606,-.464,.89,.962,.44)
    oval('#db9f53',0,.615,-.054,.76,.447,.64)
    // Soft waves, turned out just above the shoulders.
    for(let i=-3;i<=3;i++){
      const x=i*.213,z=-.95+.54*x*x
      lock(p,i%2?deep:'#d89b50',[[x*.6,.86,z*.54],[x+.043,.416,z*.91],[x-.025,-.29,z],[x+.038,-.956,z],[x-.025,-1.47+.235*x*x,z-.026],[x+.09,-1.588+.078*sin(i*1.35),z+.035]],.182,.155,'#ffe497')
    }
    for(const s of sides){
      const bend=s>0?.078:0
      lock(p,mid,[[s*.34,.91,-.312],[s*.73,.506,-.42],[s*.837,-.246,-.502],[s*.846,-.802,-.366],[s*.748,-1.314,-.522],[s*.691,-1.69,-.369]],.183,.219,'#ffe9b1')
      lock(p,deep,[[s*.34,.77,-.32],[s*.769,.25,-.21],[s*.896,-.63,-.18],[s*.838,-1.25,-.14],[s*.67,-1.6,-.08]],.28,.537)
      lock(p,'#d89a48',[[s*.27,.908,-.22],[s*.799,.35,-.1],[s*.888,-.48,-.22],[s*.981,-1.17,-.1],[s*1.123,-1.311,-.096]],.167,.36,'#fed991')
      lock(p,mid,[[s*.036,.973,.182],[s*.496,.831,.361],[s*.796,.332,.331],[s*.88,-.226,.216],[s*.913,-.82,.319],[s*1.13,-1.43,.178]],.185,.285,bright)
      lock(p,'#f3c774',[[s*.028,.916,.303],[s*.485,.770,.447],[s*.722,.282,.390],[s*.766,-.234,.252],[s*(.864+bend),-.788,.433],[s*.931,-1.22,.433],[s*1.113,-1.418,.224]],.121,.163,'#fff6bd')
      lock(p,'#e4ab5c',[[s*.011,.86,.406],[s*.431,.705,.478],[s*.695,.324,.387],[s*.728,-.173,.292],[s*.856,-.601,.38]],.059,.104,'#ffe594')
      lock(p,'#e5ac5c',[[s*.815,-.581,.44],[s*.854,-.867,.548],[s*.891,-1.128,.553],[s*.967,-1.288,.491],[s*1.073,-1.354,.376]],.092,.131,bright)
    }
  }else{
    // Ash-blond taper at the temples, a long side-swept forelock.
    oval('#927054',0,.19,-.198,.782,.842,.726)
    oval('#8c684e',0,-.074,-.39,.704,.681,.484)
    oval('#b1875c',0,.601,-.017,.773,.487,.687)
    for(const s of sides){
      oval('#a27d56',s*.668,.253,-.02,.148,.365,.391,s*.129)
      lock(p,'#9b7955',[[s*.34,.947,-.13],[s*.68,.648,.119],[s*.729,.259,.203],[s*.732,-.056,.168]],.116,.162,'#c7a576')
      lock(p,'#b48958',[[s*.54,.843,.312],[s*.71,.617,.319],[s*.742,.332,.341],[s*.738,.117,.23]],.119,.114,'#d7ad76')
    }
    const gold='#efcc90'
    lock(p,'#cda36b',[[.697,.492,.216],[.486,.924,.213],[.157,1.087,.142],[-.331,1.074,.133],[-.664,.857,.109],[-.758,.392,.151]],.168,.352,gold)
    lock(p,'#d6a86a',[[.596,.654,.19],[.372,.976,.399],[-.091,1.026,.452],[-.541,.887,.429],[-.775,.637,.243]],.153,.28,'#ffe0a2')
    lock(p,'#c4985f',[[.584,.734,.439],[.361,.897,.541],[.046,.865,.553],[-.461,.718,.613],[-.712,.576,.435],[-.78,.412,.303]],.191,.212,gold)
    lock(p,'#d2a368',[[.484,.821,.472],[.246,.796,.626],[-.12,.666,.682],[-.397,.549,.705],[-.658,.592,.582]],.107,.145,'#ffdea4')
    lock(p,'#c99b64',[[.493,.789,.536],[.34,.752,.682],[.131,.587,.692],[-.009,.524,.726],[-.17,.496,.698]],.078,.097,gold)
    lock(p,'#dcb479',[[.533,.693,.437],[.439,.904,.335],[.202,1.099,.267],[-.169,1.19,.135],[-.522,1.114,.144]],.043,.061,'#f8dda0')
    lock(p,'#b78e5c',[[.418,.73,.279],[.595,.753,.401],[.735,.613,.27],[.777,.359,.256]],.108,.178,gold)
  }
}

function portrait(body,b,skin) {
  const scale=b?.183:.189, head=group(body,0,b?1.427:1.625,.029)
  head.scale.setScalar(scale)
  const p=kit(head),{oval,dot,line}=p,r=rng(b?91:87)
  const warm=new T.Color('#f3776a'),brown=new T.Color('#a85145')
  const h=b?.931:1.04
  function section(y){
    const arc=Math.sqrt(Math.max(.00005,1-(y/h)**2))
    const cheek=Math.exp(-((y+.275)**2)/.068)
    const w=arc*(b?.776:.726)*(1+(b?.088:.031)*cheek+(b?0:.027*ease(-.39,-.76,y)))
    const d=.788*arc+.109*ease(-.09,-.65,y)*ease(-h,-.76,y)
    return [w,d]
  }
  function raised(x,y){
    return .041*Math.exp(-((Math.abs(x)-.378)**2/.043+(y+.219)**2/.017))
      +.147*Math.exp(-(x*x/.009+(y+.22)**2/.005))
      +.066*Math.exp(-(x*x/.004+(y+.132)**2/.035))
  }
  function front(x,y){
    const [w,d]=section(y)
    return d*Math.sqrt(Math.max(0,1-x*x/(w*w)))+raised(x,y)
  }
  p.add(surface(76,56,(u,v)=>{
    const y=h*(2*v-1),[w,d]=section(y),a=(u-.5)*TAU
    const x=w*sin(a)
    return [x,y,d*cos(a)+(cos(a)>0?raised(x,y):0)]
  },true),(color,v)=>{
    const x=Math.abs(v.x),y=v.y
    const flush=.66*Math.exp(-((x-.48)**2/.035+(y+.229)**2/.019))
    const nose=.36*Math.exp(-(x*x/.023+(y+.231)**2/.006))
    color.set(skin).lerp(warm,(flush+nose)*ease(.31,.6,v.z)).lerp(brown,.17*ease(-.57,-1,y))
  })
  for(const s of sides){
    oval(skin,.753*s,-.104,-.012,.12,.188,.104,-s*.116)
    oval('#e5856d',.794*s,-.132,.059,.067,.111,.041)
    if(b) {
      oval('#ffdd8a',.754*s,-.337,.43,.024,.044,.023)
      line('#d99e47',.01,[[.78*s,-.243,.117],[.754*s,-.325,.42],[.746*s,-.46,.546]])
      p.add(new T.TorusGeometry(.079,.016,7,20),'#ffd173',.752*s,-.489,.565,1,1.22,1,0,0,s*.31)
    }
    for(let i=0;i<(b?5:7);i++){
      const x=r(.231,.575)*s,y=r(-.293,-.175)
      const size=r(.005,.012)
      dot(b?'#d88163':'#ce8262',x,y,front(x,y)+.001,size,size*.84,size*.7)
    }
    const arch=b?.258:.195
    p.add(surface(24,5,(u,v)=>{
      const x=s*(.129+.457*u)
      const y=arch+.054*sin(PI*u)-.015*u+(v-.5)*(.076-.046*u)*(ease(0,.1,u)*ease(1,.8,u))**.35
      return [x,y,front(x,y)+.008]
    }),b?'#925b39':'#94623c')
  }
  // A sandy ginger moustache with a shallow centre part.
  if(!b) for(const s of sides){
    function tuft(u,v){
      const x=s*(.008+.324*u),y=-.314-.088*u*u+.049*sin(PI*u)-v*(.082+.028*sin(PI*u)-.062*u*u)
      return [x,y,front(x,y)+.031+.025*sin(PI*v)]
    }
    const chestnut=new T.Color('#d48b4e')
    p.add(surface(40,8,tuft),(c,q)=>c.set('#91502b').lerp(chestnut,.19+.113*sin(q.x*307+q.y*41)))
    line('#844326',.009,[tuft(0,.92),tuft(.46,.93),tuft(.89,.94),tuft(1,1)])
  }
  // The corners draw out and up into a single sustained grin.
  const half=b?.347:.334,base=b?-.412:-.442
  const lips=group(head),mouth=kit(lips),relaxed=[],open=[]
  function lip(c,w,y1,y2,d,extra){
    const sample=(u,v,laugh)=>{
      const a=2*u-1,x=(w+.048*laugh)*a,arch=(1-a*a)**.76
      const y=base+.012*a+mix(y1-extra*laugh,y2+.008*laugh,v)*arch+(b?.088:.064)*a*a*laugh
      return [x,y,front(x,y)+d+.018*arch]
    }
    const shape=surface(32,4,(u,v)=>sample(u,v,0))
    mouth.add(shape,c)
    relaxed.push(...shape.attributes.position.array)
    open.push(...surface(32,4,(u,v)=>sample(u,v,1)).attributes.position.array)
  }
  lip(b?'#c44249':'#ae5441',half+.017,b?-.171:-.124,.01,.009,.031)
  lip('#692929',half,b?-.133:-.096,-.021,.015,.037)
  lip('#fff6de',half*.898,b?-.105:-.074,-.023,.024,.024)
  mouth.finish()
  const smile=lips.children[0].geometry.attributes.position
  let last=-1
  for(const s of sides) oval('#c6755d',s*.057,-.256,front(s*.057,-.256),.024,.012,.008,s*.13)
  const eyes=[]
  for(const s of sides){
    const x=s*(b?.336:.309),eye=group(head,x,-.036,front(x,-.036)+.006)
    eye.rotation.y=.462*s
    const e=kit(eye),size=b?1.05:1,iris=group(eye),ink=kit(iris)
    e.oval('#fff3e4',0,0,0,.162,.101*size,.036)
    ink.oval('#312125',-.003*s,.008,.024,.101,.1*size,.028)
    ink.oval(b?'#7197aa':'#5288a4',-.003*s,.001,.031,.087,.089*size,.029)
    ink.oval('#20171b',-.005*s,.015,.048,.067,.074*size,.018)
    ink.oval('#fffde7',-.037,.06,.065,.028,.027,.009)
    ink.dot('#ffe5ac',.035,-.028,.065,.011,.011,.006)
    ink.finish()
    e.line('#351f21',b?.019:.015,[[-.161*s,-.012,.006],[-.089*s,.083,.045],[.022*s,.105,.044],[.108*s,.084,.026],[.166*s,.028,.003]])
    if(b){
      e.line('#331e22',.012,[[.095*s,.093,.027],[.145*s,.089,.012],[.183*s,.131,-.009]])
      e.line('#331e22',.011,[[.109*s,.076,.025],[.17*s,.06,.009],[.199*s,.089,-.014]])
    }
    e.finish()
    // At full squeeze the lash line curls into an arch above the cheek.
    const shut=group(head,x,-.036,eye.position.z)
    shut.rotation.y=eye.rotation.y
    const lid=kit(shut)
    lid.line('#351f21',b?.023:.021,[[-.146*s,-.043,.005],[-.086*s,.011,.013],[.003*s,.032,.016],[.087*s,.019,.016],[.159*s,-.024,.002]])
    if(b)lid.line('#351f21',.013,[[.089*s,.019,.017],[.138*s,.009,.012],[.183*s,.034,-.001]])
    lid.finish();eyes.push({eye,shut,iris})
  }
  p.finish()
  const locks=group(head),tresses=kit(locks)
  hair(tresses,b);tresses.finish()
  function move(time,look,tilt,step,laugh,squeeze,nod) {
    const phase=time+(b?1.7:.3)
    const blink=ease(.108,0,Math.abs((phase%(b?3.7:4.2))-2))*ease(.58,.1,laugh)
    for(const {eye,shut,iris} of eyes){
      iris.position.x=.062*look
      eye.scale.y=(1-.96*blink)*(1-.24*laugh)*ease(.73,0,squeeze)
      eye.visible=eye.scale.y>.035
      shut.visible=squeeze>.34
      shut.scale.y=ease(.34,.85,squeeze)
    }
    head.rotation.set(.022*sin(phase*3.5)+.028*step-tilt-.057*laugh+nod,look+.032*sin(phase*1.72),.022*sin(phase*2)+(b?-.039:.023)*(1+1.6*laugh),'YXZ')
    const grin=ease(0,.78,laugh)
    if(grin!==last){
      for(let i=0;i<smile.array.length;i++)smile.array[i]=mix(relaxed[i],open[i],grin)
      smile.needsUpdate=true
      last=grin
    }
  }
  return {move}
}

// Printed at two scales and curved to follow the chest and back panels.
function palace(body){
  const c=document.createElement('canvas');c.width=c.height=512
  const p=c.getContext('2d')
  p.translate(256,279)
  for(let side=0;side<3;side++){
    p.beginPath()
    p.moveTo(-225,129);p.lineTo(225,129);p.lineTo(185,61);p.lineTo(-108,61)
    p.lineTo(31,-181);p.lineTo(-8,-247);p.closePath()
    p.fillStyle=['#fff5df','#e7e0ce','#c4bcaa'][side];p.fill()
    p.lineWidth=7;p.strokeStyle='#191e22';p.stroke()
    p.rotate(TAU/3)
  }
  for(let side=0;side<3;side++){
    p.save();p.translate(18,95);p.scale(-1,-1)
    p.font='italic 900 60px Arial';p.textAlign='center';p.fillStyle='#192025';p.fillText('PALACE',0,21,228)
    p.restore();p.rotate(TAU/3)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const material=new T.MeshLambertMaterial({map,alphaTest:.49,side:T.DoubleSide})
  for(const s of sides){
    const small=s>0,w=small?.084:.31,uv=[]
    const shape=surface(18,16,(u,v)=>{
      const x=(small?.106:0)+s*(u-.5)*w,y=(small?1.153:1.04)+(v-.5)*w
      const d=.159+.009*cos((y-1.2)*12)
      return [x,y,s*(d*Math.sqrt(1-(x/.24)**2)+.007)]
    })
    for(let i=0;i<=16;i++)for(let j=0;j<=18;j++)uv.push(j/18,i/16)
    shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    body.add(new T.Mesh(shape,material))
  }
}

function jackets(body,b,skin,coat,seam) {
  const scale=b?.885:1
  const p=kit(group(body)),{oval,dot,line,rings}=p
  const trim=b?'#faf4e9':'#f8edd9',brass='#c49d65'
  const hem=b?.665:.765,height=b?1.195:1.362,w=b?.219:.237
  const placket=b?'#101724':'#34342e'
  rings(coat,[
    [hem,.015,.015],[hem+.009,w+(b?-.014:.009),b?.133:.153],[hem+.066,w+.013,.158],
    [.94*scale,w,.15],[1.022*scale,w-.004,.15],[1.203*scale,w,.168],
    [1.32*scale,w-.01,.145],[height,.12,.099],[height+.007,0,0]
  ])
  oval(skin,0,height+.019,.024,.094,.142,.094)
  for(const s of sides){
    oval(placket,s*.152,.894*scale,.115,.018,.074,.012,-s*.474)
    oval(seam,s*.15,.908*scale,.121,.012,.074,.015,-s*.474)
    line(seam,.004,[[s*.207,1.18*scale,.081],[s*.195,1.274*scale,.088],[s*.122,1.344*scale,.09]])
  }
  line(seam,.004,[[0,hem+.018,-.153],[0,.93*scale,-.15],[0,1.043*scale,-.151],[0,1.203*scale,-.168]])
  line(seam,.007,[[-.196,1.26*scale,-.077],[-.129,1.25*scale,-.134],[0,1.218*scale,-.168],[.129,1.25*scale,-.134],[.196,1.26*scale,-.077]])
  if(b){
    const open=(u,v)=>{
      const y=.696+.52*v,x=(2*u-1)*(.087+.031*v+.009*sin(v*8))
      return [x,y-.034*(1-(2*u-1)**2)*v**5,.029+(.158+.011*sin(v*8))*Math.sqrt(1-(x/.216)**2)]
    }
    const navy='#202237',cream='#fff0d4'
    for(let i=0;i<18;i++)p.add(surface(12,3,(u,v)=>open(u,(i+v)/18)),i%2?navy:cream)
    for(const s of sides){
      const edge=Array.from({length:16},(_,i)=>open((s+1)/2,i/15))
      line('#74252f',.013,edge)
      line('#dd6762',.006,edge.map(([x,y,z])=>[x+s*.004,y,z+.01]))
      for(let i=0;i<4;i++){
        const [x,y,z]=edge[2+i*3]
        dot(s==1?brass:'#642534',x+s*.018,y,z,.011,.011,.007)
      }
      oval(coat,s*.146,1.121,.13,.041,.117,.038,s*-.415)
    }
    line('#f8c56d',.002,[[.106,1.212,.118],[.082,1.187,.174],[.064,1.162,.19],[0,1.122,.202],[-.064,1.162,.19],[-.082,1.187,.174],[-.106,1.212,.118]])
    oval('#e3ab4f',0,1.113,.202,.013,.017,.007)
  }else{
    palace(body)
    rings(trim,[[1.262,.078,.07],[1.298,.123,.126],[1.403,.112,.116],[1.411,.105,.102],[1.418,.052,.053]],[0,0,.021])
    oval(trim,0,1.325,.089,.092,.067,.086)
    // Raised chocolate corduroy collar and a strip of brass zip teeth.
    oval('#392722',0,1.356,-.033,.17,.116,.118)
    for(const s of sides){
      function collar(u,v){
        const x=.031+.104*u+.072*v-.019*u*v
        return [s*x,1.416-.031*u-v*(.118+.055*u),.161-.055*u+.04*v+.02*sin(u*PI)-.03*u*v]
      }
      const thread=new T.Color('#8d5c45')
      p.add(surface(36,8,collar),(c,q)=>c.set('#4a3028').lerp(thread,.08+.073*sin(570*q.x-208*q.y)))
      p.add(surface(10,6,(u,v)=>{
        const [x,y,z]=collar(u,0)
        return [x,y-.019*v,z-.139*v]
      }),'#3e2925')
      p.add(surface(5,12,(u,v)=>{
        const [x,y,z]=collar(0,v)
        return [x,y-.012*u,z-.145*u]
      }),'#301f20')
      line('#332126',.005,[collar(0,1),collar(.5,1),collar(1,1)])
      line('#362625',.005,[collar(0,1),collar(0,.55),collar(0,0)])
      dot(brass,s*.105,1.344,.163,.011,.011,.008)
    }
    const zip=(y)=>.157+.013*cos((y-1.21)*13)+.005
    p.add(surface(2,24,(u,v)=>{
      const y=.78+.501*v
      return [(u-.5)*.053,y,zip(y)]
    }),placket)
    p.add(surface(2,104,(u,v)=>{
      const y=.78+.501*v
      return [(u-.5)*.011,y,zip(y)+.003]
    }),(c,q)=>c.set(sin(q.y*612)>.3?'#c6ac83':'#554735'))
    line('#72604a',.004,[[-.051,.776,.155],[-.051,.928,.15],[-.051,1.033,.151],[-.051,1.201,.165]])
    for(let i=0;i<5;i++){
      const y=1.194-i*.091,z=zip(y)
      dot('#383126',-.036,y,z,.016,.016,.007)
      oval('#b69863',-.036,y,z+.004,.012,.012,.006)
    }
    p.add(new T.TorusGeometry(.012,.0034,8,16),brass,.003,1.232,.192,1,1.65,1)
    oval('#b99a65',0,1.26,.182,.011,.015,.008)
  }
  p.finish()
}

function limb(root,b,s,skin,coat,seam,hips) {
  const length=(hips-.085)/2
  const leg=group(root,s*.101,hips,-.006),shin=group(leg,0,-length,0),shoe=group(shin,0,-length,0)
  const width=b?.09:.096,denim=b?'#51779a':'#273650',leather=b?'#622a34':'#26232b'
  let p=kit(leg)
  p.rings(denim,[[-length-.054,.032,.039],[-length,width*.99,.084],[-length*.68,width,.094],[-.065,width+.002,.084],[.022,width,.082],[.036,0,0]])
  p.finish();p=kit(shin)
  p.rings(denim,[[-length+.019,width,.091],[-length+.062,width+.004,.104],[-length+.095,width-.005,.093],[-length*.47,width,.101],[0,width,.09],[.06,0,0]])
  p.rings(leather,[[-length-.02,.071,.074],[-length+.023,.076,.073],[-length+.045,.077,.078]])
  p.finish();p=kit(shoe)
  p.oval(leather,0,-.009,.039,.084,.071,.151,0,.138)
  p.oval('#faebce',0,-.051,.045,.091,.032,.155)
  p.oval('#fff2d6',0,-.036,.045,.089,.018,.154)
  for(let i=0;i<7;i++)p.dot('#8b5734',0,-.073,-.066+.037*i,.084,.013,.038)
  for(let i=0;i<3;i++){
    const z=.066+i*.024,y=.055-.006*i
    p.line('#f5efdd',.004,[[-.042,y-.011,z],[0,y,z],[.042,y-.011,z]])
  }
  for(const i of sides){
    p.line('#fce9c7',.009,[[.068*i,.006,-.049],[.084*i,-.003,.013],[.084*i,.003,.065],[.076*i,-.012,.094]])
  }
  p.finish()
  const upper=b?.214:.242,lower=b?.206:.233
  const arm=group(root,s*(b?.204:.226),b?1.132:1.284,0)
  arm.rotation.order='ZXY'
  const fore=group(arm,0,-upper,0)
  p=kit(arm)
  p.rings(coat,[[-upper-.03,.042,.043],[-upper,.079,.086],[-.067,.092,.097],[.028,.076,.081],[.072,.035,.038],[.079,.001,.001]])
  p.finish();p=kit(fore)
  p.rings(coat,[[-lower,.063,.071],[-lower+.042,.082,.084],[-.056,.082,.088],[0,.078,.086],[.053,.052,.059],[.062,.002,.002]])
  p.rings(seam,[[-lower-.014,.012,.014],[-lower,.075,.076],[-lower+.036,.076,.082]])
  p.oval(skin,0,-lower-.065,0,.05,.083,.062)
  p.oval(skin,-s*.044,-lower-.056,.036,.027,.049,.026,-s*.17,-.291)
  p.dot('#d89952',s*.076,-lower+.019,.014,.009,.013,.012)
  p.finish()
  return (a,walk,drop,seated,wave,a0,shrug)=>{
    // Two-link inverse kinematics keep the sole at ground height in stance.
    // In swing the toe leaves the ground, then the heel reaches forward.
    const stride=2/PI*Math.asin(.974*cos(a))
    const z=.317*stride*walk
    const lift=.091*Math.max(0,-sin(a))*walk
    const reach=2*length+drop-lift
    const bend=seated?0:Math.acos(clamp(Math.hypot(reach,z)/(2*length)))
    leg.rotation.x=seated?(b?-1.59:-1.415):-Math.atan2(z,reach)-bend
    shin.rotation.x=seated?(b?1.393:1.236):bend*2
    shoe.rotation.x=seated?.175:-leg.rotation.x-shin.rotation.x-.37*lift*cos(a)*walk
    const hello=Math.sign(wave)===(b?-s:s)?Math.abs(wave):0
    arm.position.y=(b?1.132:1.284)+shrug*(1+s*.15)
    arm.rotation.z=mix(seated?-.102*s:s*(.10+.026*sin(a)),s*1.41,hello)
    arm.rotation.x=mix(seated?-.198:.117+.385*walk*cos(a),-.35,hello)
    fore.rotation.x=mix(seated?(b?-1.15:-.93):-.249-.131*walk*(1-cos(a)),-.27,hello)
    fore.rotation.z=hello*s*(1.68+.262*sin(11*a0))
  }
}

export function person(heather=false){
  const b=heather,root=new T.Group(),body=group(root)
  const hips=b?.692:.796,skin=b?'#ffbf9f':'#ffc4a4',coat=b?'#bb3842':'#646b49',seam=b?'#8a2733':'#4c5138'
  jackets(body,b,skin,coat,seam)
  const face=portrait(body,b,skin)
  const limbs=sides.map(s=>limb(body,b,s,skin,coat,seam,hips))
  // Tilt raises the chin. Negative wave values swap the waving arm.
  function pose(seconds,walk=0,look=0,seated=false,tilt=0,wave=0,laugh=0){
    const t=seconds+(b?.33:0),a=t*TAU
    const step=walk*cos(a),drop=seated?.526-hips:-.006-(b?.062:.052)*step*step
    // A catch of breath, two smaller shoulder lifts and a release. Their
    // reactions overlap, with Heather usually the first to crack up.
    const u=seconds-(seated?(b?1.05:1.53):(b?3.12:3.59))
    const pulse=(at,width)=>Math.exp(-(((u-at)/width)**2))
    const squeeze=ease(.32,.68,laugh)*ease(-.18,.005,u)*ease(b?.55:.49,.27,u)
    const shrug=laugh*(.026*pulse(.06,.099)+.019*pulse(.35,.087)+.011*pulse(.72,.12))
    const nod=laugh*(.103*pulse(.22,.23)+.048*pulse(.64,.2)-.04*pulse(.98,.35))
    const lean=seated?.047*laugh*(b?-1:1)*ease(.05,.46,Math.abs(look)):0
    body.position.set(.011*sin(a)*walk,drop,.0019*cos(3*t))
    body.rotation.y=.048*step
    body.rotation.z=.017*sin(a)*walk+.006*sin(2*t)+lean
    for(let i=0;i<2;i++)limbs[i](a+PI*i,walk,drop,seated,wave,t,shrug)
    face.move(t,look,tilt-3.1*lean,step,laugh,squeeze,nod)
  }
  pose(0)
  return {root,pose}
}
