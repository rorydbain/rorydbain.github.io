import * as T from './three.js'
import {group,vec} from './garden.js'
import {clamp,ease,mix,PI,sin,cos,rng,TAU} from './paint.js'

// Each moving bone gets one mesh. Curved surfaces, hair, cloth and the tiny
// brush marks on the cheeks all share the same soft, matte shading.
const velvet=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const sphere=new T.SphereGeometry(1,18,12)
const bead=new T.SphereGeometry(1,9,6)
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
    add(surface(28,profile.length*3,(u,v)=>{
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
  p.add(surface(12,24,(u,v)=>brush(v,TAU*u,0),true),color)
  if(glint){
    for(let i=0;i<2;i++)p.add(surface(2,18,(u,v)=>brush(.11+i*.09+v*(.6-.23*i),1.6-.34*i+(u-.5)*(.17-i*.11)*sin(PI*v),.002)),glint)
  }
}

function hair(p,b){
  const {oval}=p
  if(b){
    const deep='#271820',mid='#3a2526',bright='#654137'
    oval(deep,0,.022,-.253,.922,1.005,.741)
    oval(deep,0,-.606,-.464,.89,.962,.44)
    oval('#302026',0,.615,-.054,.76,.447,.64)
    // Longer waves over the back of the winter coat.
    for(let i=-3;i<=3;i++){
      const x=i*.213,z=-.95+.54*x*x
      lock(p,i%2?deep:'#342025',[[x*.6,.86,z*.54],[x+.043,.416,z*.91],[x-.025,-.29,z],[x+.038,-.956,z],[x-.025,-1.47+.235*x*x,z-.026],[x+.09,-1.776+.189*sin(i*1.35),z+.035]],.182,.155,'#563129')
    }
    for(const s of sides){
      const bend=s>0?.078:0
      lock(p,mid,[[s*.34,.91,-.312],[s*.73,.506,-.42],[s*.837,-.246,-.502],[s*.846,-.802,-.366],[s*.748,-1.314,-.522],[s*.691,-1.69,-.369]],.183,.219,'#61392c')
      lock(p,deep,[[s*.34,.77,-.32],[s*.769,.25,-.21],[s*.896,-.63,-.18],[s*.838,-1.25,-.14],[s*.67,-1.6,-.08]],.28,.537)
      lock(p,'#352025',[[s*.27,.908,-.22],[s*.799,.35,-.1],[s*.888,-.48,-.22],[s*.981,-1.17,-.1],[s*.83,-1.52,-.126]],.167,.36,'#483034')
      lock(p,mid,[[s*.036,.973,.182],[s*.496,.831,.361],[s*.796,.332,.331],[s*.88,-.226,.216],[s*.913,-.82,.319],[s*.678,-1.37,.342]],.185,.285,bright)
      lock(p,'#402727',[[s*.028,.916,.303],[s*.485,.770,.447],[s*.722,.282,.390],[s*.766,-.234,.252],[s*(.864+bend),-.788,.433],[s*.753,-1.264,.526],[s*.844,-1.656,.432]],.121,.163,'#754633')
      lock(p,'#362222',[[s*.011,.86,.406],[s*.431,.705,.478],[s*.695,.324,.387],[s*.728,-.173,.292],[s*.856,-.601,.38]],.059,.104,'#56312b')
      lock(p,'#4e3028',[[s*.815,-.581,.44],[s*.854,-.867,.548],[s*.81,-1.24,.72],[s*.853,-1.542,.873],[s*.837,-1.687,1.021]],.092,.131,bright)
    }
  }else{
    oval('#39211d',0,.158,-.247,.843,.899,.743)
    oval('#3d221d',0,-.116,-.422,.712,.665,.446)
    oval('#46271f',0,.596,-.039,.832,.509,.704)
    for(const s of sides){
      oval('#47281f',s*.69,.284,.003,.164,.441,.423,s*.175)
      lock(p,'#4a2d24',[[s*.325,.941,-.15],[s*.704,.628,.209],[s*.773,.34,.201],[s*.755,.003,.194]],.142,.232,'#71442b')
      lock(p,'#573125',[[s*.4,.916,.176],[s*.748,.623,.308],[s*.777,.345,.33],[s*.761,.061,.163]],.093,.165,'#865039')
    }
    // Rory's swept, parted wave and the small quiff above the right temple.
    lock(p,'#573023',[[-.768,.408,.178],[-.724,.835,.276],[-.499,1.002,.214],[-.121,1.004,.253],[.093,.76,.417]],.17,.327,'#8e512f')
    lock(p,'#613a2a',[[-.78,.52,.217],[-.624,.789,.43],[-.264,.915,.48],[.02,.873,.505],[.172,.683,.561]],.158,.236,'#955b37')
    lock(p,'#452821',[[-.742,.543,.368],[-.498,.761,.511],[-.192,.787,.602],[.047,.704,.591],[.152,.614,.54]],.112,.15,'#744732')
    lock(p,'#5b3325',[[.022,.763,.402],[.202,1.033,.22],[.556,1.013,.152],[.789,.759,.057],[.812,.464,.104]],.146,.322,'#a1673e')
    lock(p,'#643829',[[.066,.741,.469],[.284,.899,.54],[.587,.824,.398],[.748,.657,.324],[.793,.381,.258]],.168,.218,'#99623e')
    lock(p,'#4e2c22',[[.092,.657,.564],[.302,.74,.564],[.56,.711,.466],[.742,.491,.347],[.733,.191,.317]],.094,.137,'#865539')
    lock(p,'#673b2d',[[.106,.84,.603],[.185,1.051,.419],[.414,1.15,.282],[.56,1.113,.219],[.653,1.008,.224]],.036,.07,'#b87842')
  }
}

// The face is shaped around a single curved surface. Eyebrows and lips
// are painted onto that curvature so the smile holds in a three-quarter view.
function knitHat(head,b){
  const hat=group(head),p=kit(hat)
  const navy=b?'#202439':'#2b3146',shade=new T.Color('#0d0f19')
  const count=b?48:62
  function point(a,v,w,rib=0) {
    const lower=.432-.412*(1-cos(a))-.022*sin(2*a)
    const width=w+(b?.029:0)+rib
    return [width*sin(a),mix(lower,b?1.395:1.34,v),width*cos(a)-(b?.139:.049)]
  }
  function layer(profile){
    p.add(surface(count*4,profile.length-1,(u,v)=>{
      const [h,w]=profile[Math.round(v*(profile.length-1))]
      return point(TAU*u,h,w,.009*w*cos(u*TAU*count))
    },true),(c,v)=>{
      const a=Math.atan2(v.x,v.z+(b?.139:.049))
      c.set(navy).lerp(shade,.218*(1-cos(a*count)))
    })
  }
  layer([[.18,.885],[.34,.917],[.49,.866],[.64,.76],[.78,.596],[.88,.404],[.939,.238],[.972,.13],[.996,.042],[1,b?-.029:0]])
  layer([[.035,.738],[.009,.805],[0,.919],[.027,.981],[.081,.997],[.26,.99],[.353,.963],[.375,.941],[.383,.89],[.361,.846]])
  p.finish()
  if(b){
    const g=document.createElement('canvas');g.width=256;g.height=86
    const ctx=g.getContext('2d')
    ctx.fillStyle='#f7f6ed';ctx.fillRect(0,0,256,86)
    ctx.strokeStyle='#151a27';ctx.lineWidth=7.5;ctx.lineCap='square'
    ctx.stroke(new Path2D('M51 23 C19 -1 3 66 35 67 Q44 67 52 62 L52 45 H38 M65 67 L83 18 H87 L105 67 M72 53 H98 M122 67 V18 L157 67 V18 M176 67 V18 L211 67 V18 M235 18 V67'))
    const map=new T.CanvasTexture(g);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    const label=surface(10,4,(u,v)=>point(.341+u*.507,.108+v*.161,1.036))
    const uv=[]
    for(let i=0;i<5;i++)for(let j=0;j<11;j++)uv.push(j/10,i/4)
    label.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    hat.add(new T.Mesh(label,new T.MeshLambertMaterial({map,side:T.DoubleSide})))
  }
  return hat
}

function shades(head){
  const glasses=group(head),p=kit(glasses)
  const maroon=new T.Color('#641f1c'),sky=new T.Color('#9da1a3'),honey=new T.Color('#c07931')
  for(const s of sides){
    const edge=new T.CatmullRomCurve3([
      [.079,.083,.95],[.184,.18,.938],[.466,.204,.858],[.751,.193,.749],
      [.713,-.06,.735],[.619,-.261,.779],[.426,-.33,.848],[.206,-.256,.91]
    ].map(([x,y,z])=>vec(s*x,y,z)),true)
    const centre=vec(s*.4,-.051,.91)
    p.add(surface(48,13,(u,v)=>edge.getPoint(u).lerp(centre,v).toArray(),true),(color,q)=>{
      color.set('#231b23').lerp(maroon,clamp(-q.y*1.32))
      const ridge=q.y+.053*Math.cos(q.x*11)
      color.lerp(sky,.51*ease(.048,.135,ridge))
      color.lerp(sky,.071*ease(.058,.013,Math.abs(Math.abs(q.x)-q.y*.45-.31)))
    })
    const tortoise=(c,q)=>c.set('#291414').lerp(honey,Math.max(0,sin(q.x*35+q.y*49)*cos(q.y*31)+.14)*.75)
    p.add(new T.TubeGeometry(edge,80,.024,7,true),tortoise)
    p.line(tortoise,.029,[[s*.75,.151,.745],[s*.803,.136,.53],[s*.844,.093,.19]])
    p.dot('#fcd594',s*.724,.165,.756,.018,.011,.011)
  }
  p.line('#e7bb83',.014,[[-.089,.052,.95],[0,.067,.963],[.089,.052,.95]])
  p.finish()
  return glasses
}

function portrait(body,b,skin) {
  const scale=b?.183:.189, head=group(body,0,b?1.427:1.625,.029)
  head.scale.setScalar(scale)
  const p=kit(head),{oval,dot,line}=p,r=rng(b?91:87)
  const warm=new T.Color('#f3776a'),brown=new T.Color('#a85145')
  const h=b?.919:.97
  function section(y){
    const arc=Math.sqrt(Math.max(.00005,1-(y/h)**2))
    const cheek=Math.exp(-((y+.275)**2)/.068)
    const w=arc*(b?.767:.762)*(1+.086*cheek+(b?0:.065*ease(-.39,-.76,y)))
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
  p.add(surface(120,74,(u,v)=>{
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
      line('#f5bc68',.009,[[.782*s,-.235,.11],[.754*s,-.325,.43],[.74*s,-.462,.465]])
      oval('#fff1ca',.74*s,-.46,.47,.036,.055,.037)
    }
    for(let i=0;i<(b?4:14);i++){
      const x=r(.231,.575)*s,y=r(-.293,-.175)
      const size=r(.005,.012)
      dot(b?'#d88163':'#ce8262',x,y,front(x,y)+.001,size,size*.84,size*.7)
    }
    const arch=b?.257:.236
    p.add(surface(24,5,(u,v)=>{
      const x=s*(.129+.457*u)
      const y=arch+.054*sin(PI*u)-.015*u+(v-.5)*(.076-.046*u)*(ease(0,.1,u)*ease(1,.8,u))**.35
      return [x,y,front(x,y)+.008]
    }),b?'#472726':'#613322')
  }
  // Smile, tooth line and the little dimple at each corner.
  const half=b?.336:.328,base=b?-.413:-.424
  function lip(c,w,y1,y2,d){
    p.add(surface(44,4,(u,v)=>{
      const a=2*u-1,x=w*a,arch=(1-a*a)**.76
      const y=base+.013*a+mix(y1,y2,v)*arch
      return [x,y,front(x,y)+d+.018*arch]
    }),c)
  }
  lip(b?'#c44249':'#ae5441',half+.017,b?-.19:-.169,.009,.009)
  lip('#692929',half,-.143,-.021,.015)
  lip('#fff6de',half*.898,-.108,-.023,.024)
  for(const s of sides){
    const x=(half+.043)*s
    line('#d88366',.006,[-.029,.015,.045].map(d=>{
      const y=base+d,px=x-s*(d*.19+8*d*d)
      return [px,y,front(px,y)+.005]
    }))
    oval('#c6755d',s*.057,-.256,front(s*.057,-.256),.024,.012,.008,s*.13)
  }

  const eyes=[]
  for(const s of sides){
    const x=s*.331,eye=group(head,x,-.036,front(x,-.036)+.006)
    eye.rotation.y=.462*s
    const e=kit(eye),size=b?1.05:1
    e.oval('#fff3e4',0,0,0,.162,.101*size,.036)
    e.oval('#312125',-.003*s,.008,.024,.101,.1*size,.028)
    e.oval(b?'#865029':'#508598',-.003*s,.001,.031,.087,.089*size,.029)
    e.oval('#20171b',-.005*s,.015,.048,.067,.074*size,.018)
    e.oval('#fffde7',-.037,.06,.065,.028,.027,.009)
    e.dot('#ffe5ac',.035,-.028,.065,.011,.011,.006)
    e.line('#351f21',b?.019:.015,[[-.161*s,-.012,.006],[-.089*s,.083,.045],[.022*s,.105,.044],[.108*s,.084,.026],[.166*s,.028,.003]])
    if(b){
      e.line('#331e22',.012,[[.095*s,.093,.027],[.145*s,.089,.012],[.183*s,.131,-.009]])
      e.line('#331e22',.011,[[.109*s,.076,.025],[.17*s,.06,.009],[.199*s,.089,-.014]])
    }
    e.finish();eyes.push(eye)
  }
  p.finish()
  const locks=group(head),tresses=kit(locks)
  hair(tresses,b);tresses.finish()
  const hat=knitHat(head,b),glasses=b?shades(head):null
  if(b){
    // Tuck the crown and the waves into the turned-up ribbing while
    // preserving their length below the hat, including at the nape.
    const tucked=locks.children[0].geometry.clone(),a=tucked.attributes.position
    for(let i=0;i<a.count;i++){
      const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
      const angle=Math.atan2(x,z+.139)
      const lower=.432-.412*(1-cos(angle))-.022*sin(2*angle)
      const factor=1-.413*ease(lower-.19,lower+.081,y)
      a.setXYZ(i,x*factor,y,(z+.139)*factor-.139)
    }
    tucked.computeVertexNormals();hat.add(new T.Mesh(tucked,velvet))
  }else{
    const crop=kit(hat)
    crop.oval('#4a2c21',0,-.064,-.434,.699,.681,.409)
    for(const s of sides)crop.oval('#4b2b21',s*.711,.11,.176,.066,.188,.144,s*.07)
    crop.finish()
  }
  function style(day=false,sunglasses=false){
    hat.visible=day
    locks.visible=!day
    if(glasses)glasses.visible=sunglasses
  }
  function move(time,look,tilt,step){
    const phase=time+(b?1.7:.3)
    const t=Math.abs((phase%(b?3.7:4.2))-2)
    for(const eye of eyes)eye.scale.y=.043+.957*ease(0,.108,t)
    head.rotation.set(.022*sin(phase*3.5)+.028*step+(b?-.156:.115)*Math.abs(look), look+.038*sin(phase*1.72),tilt+.026*sin(phase*2)+(b?-.043:.042))
  }
  style()
  return {move,style}
}

// Two softly flared panels meet at the hips and open into a vent below
// the knee. The drape follows the actual thigh and shin joint positions.
function woolPanels(body,coat) {
  const cols=32,rows=22,uniform=new T.Color(coat)
  const panels=sides.map(side=>{
    const geo=surface(cols,rows,(u,v)=>[u,v,0])
    const colors=[]
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const hem=j===0?.76:1,edge=i===0||i===cols?.51:1
      const c=uniform.clone().multiplyScalar(hem*edge*(.95+.095*sin(i*1.31))*(.88+.12*j/rows))
      colors.push(c.r,c.g,c.b)
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    geo.attributes.position.setUsage(T.DynamicDrawUsage)
    geo.boundingSphere=new T.Sphere(vec(0,.53,.1),.64)
    body.add(new T.Mesh(geo,velvet))
    return geo
  })
  return (legs,t,walk,seated)=>{
    const front=Math.max(0,legs[0].knee,legs[1].knee)
    const back=Math.max(0,-legs[0].knee,-legs[1].knee)
    const toes=Math.max(0,legs[0].ankle,legs[1].ankle)
    const heel=Math.max(0,-legs[0].ankle,-legs[1].ankle)
    const stride=walk*sin(t*TAU-.4)
    for(let k=0;k<2;k++){
      const side=sides[k],geo=panels[k],position=geo.attributes.position
      for(let j=0;j<=rows;j++){
        const fall=1-j/rows,loose=fall*fall
        const slit=ease(.37,1,fall)*(.035+.034*walk)
        const vent=ease(.42,1,fall)*(.06+.062*walk)
        const width=.231+.033*fall+.016*loose
        const knee=ease(.028,.63,fall)
        const taper=ease(.633,1,fall)
        const F=mix(front,.45*front+.55*toes,taper)
        const B=mix(back,.25*back+.75*heel,ease(.51,1,fall))+.018*walk*fall
        for(let i=0;i<=cols;i++){
          const a=mix(slit,PI-vent,i/cols)
          const x=sin(a),z=cos(a)
          const fold=fall*(.006*cos(8*a+side*stride)+.003*cos(a*15))
          const n=j*(cols+1)+i
          if(seated){
            // Fold the fabric forward onto her lap, then over her knees.
            const f=Math.max(0,z),r=Math.max(0,-z)
            const hip=ease(0,.53,fall),drop=ease(.43,1,fall)
            const px=(.231+.011*fall)*x
            const y=.746+.083*ease(.02,.59,f)*ease(0,.215,fall)-.131*(r+.23*x)*hip-(.253*f+.107*x)*drop
            const depth=.159*z+hip*(.185*f+.198*x)+drop*(.095*f+.094*x+.29*r)+fold
            position.setXYZ(n,side*px,y,depth)
          }else{
            const px=(width+fold)*x+.014*loose*stride
            const depth=(.159+.019*fall+fold)*z
            const motion=(z>=0?.94*F:-B)*knee*Math.pow(Math.abs(z),.64)
            const sway=.017*loose*stride
            const hem=loose*(.006*sin(5*a)+side*sway+.038*walk)
            position.setXYZ(n,side*px,.746-.507*fall+hem,depth+motion+sway)
          }
        }
      }
      position.needsUpdate=true;geo.computeVertexNormals()
    }
  }
}

// Soft calfskin with a pinched top, a single broad handle and the two
// folded side knots. Ribbon controls give the centre and one half-width.
function musubi(body) {
  const bag=group(body),p=kit(bag),leather='#222028',glow='#544d52'
  function ribbon(k,points,color,edge,bulge=.003) {
    const curve=new T.CatmullRomCurve3(points.map(([x,y,z])=>vec(x,y,z)))
    const span=new T.CatmullRomCurve3(points.map(row=>vec(...row.slice(3))),false,'catmullrom')
    const sample=(u,v)=>{
      const a=u*2-1,q=curve.getPoint(v).addScaledVector(span.getPoint(v),a)
      q.z+=bulge*(1-a*a)
      return q.toArray()
    }
    k.add(surface(6,points.length*4,sample),color)
    for(const i of sides)k.line(i<0?edge:'#100e16',.0016,
      Array.from({length:points.length*3+1},(_,j)=>sample((i+1)/2,j/(points.length*3))))
  }

  // The rolled gussets are wider at the foot and draw together at the top.
  const soft=x=>Math.sign(x)*Math.abs(x)**.46
  const shell=(u,v)=>{
    const x=soft(sin(TAU*u)),z=soft(cos(TAU*u)),a=Math.abs(x)
    const lip=ease(.58,1,v),foot=ease(0,.105,v)
    const w=.11-.009*v-.014*(1-foot)-.006*lip
    const d=.063+.007*sin(PI*v)-.012*(1-foot)-.034*lip*(1-.4*a)
    return [x*w,-.104+.198*v+.012*lip*a*a+.004*foot,z*d]
  }
  const glaze=new T.Color('#5b5459')
  p.add(surface(56,22,shell,true),(c,q)=>{
    const f=Math.abs(q.x)
    c.set('#1b1920').lerp(glaze,.11+.09*Math.cos(f*38)+.17*ease(.061,.101,f))
  })
  p.oval('#17151e',0,-.099,0,.104,.01,.061)
  p.oval('#0c0b0e',0,.097,0,.094,.005,.032)
  p.line('#413c43',.0027,Array.from({length:40},(_,i)=>shell(i/40,1)),true)
  ribbon(p,[
    [-.105,.064,.021,-.017,-.003,-.012],[-.099,.134,.015,-.015,.004,-.014],
    [-.064,.176,.009,-.006,.009,-.021],[0,.186,.007,0,.009,-.022],
    [.068,.174,.009,.006,.009,-.021],[.098,.131,.016,.015,.004,-.014],
    [.105,.061,.019,.017,-.003,-.012]
  ],leather,glow,.005)
  for(const s of sides){
    function knot(points,color,edge){
      ribbon(p,points.map(([x,y,z,a,b,c])=>[s*x,y,z,s*a,b,c]),color,edge,.006)
    }
    // Diagonal folds overlap and wrap behind the handle at the gusset.
    knot([[.077,.092,.018,.014,.002,.01],[.114,.074,.019,.019,.012,.013],
      [.124,.039,.024,.009,-.021,-.012],[.14,.015,.012,.006,-.026,-.014]],'#211e24','#605760')
    knot([[.101,.13,.015,.019,-.005,.001],[.101,.087,.039,.024,.001,-.011],
      [.121,.037,.055,.014,.016,-.008],[.122,.009,.059,.013,.006,-.002],
      [.104,-.026,.05,.016,-.009,-.021]],'#393339','#675c60')
    knot([[.125,.118,-.015,-.016,.009,-.006],[.131,.076,.022,.014,-.01,-.003],
      [.107,.053,.06,.014,-.026,-.003],[.076,.042,.064,-.003,-.022,.009],
      [.059,.065,.046,-.015,-.014,.003]],'#2d2931','#675f65')
    p.line('#17141c',.002,[[.096*s,-.091,.05],[.102*s,-.021,.058],[.092*s,.036,.061]])
  }
  p.finish()

  const strap=kit(group(body))
  ribbon(strap,[
    [.148,1.194,.106,.021,.013,0],[.088,1.119,.164,.021,.013,0],
    [.045,1.038,.177,.021,.012,0],[.002,.957,.174,.021,.009,0],
    [-.026,.864,.195,.021,.004,0]
  ],'#17171e','#413f45')
  ribbon(strap,[
    [.148,1.194,-.097,.022,.015,0],[.032,1.044,-.166,.021,.017,0],
    [-.142,.91,-.132,.02,.014,-.004],[-.223,.861,-.053,.002,.022,-.013],
    [-.236,.858,.064,.002,.022,.007],[-.223,.861,.167,.009,.021,.002]
  ],'#17171e','#39353b')
  strap.line('#8a857d',.0032,[[.027,1.015,.186],[.076,1.04,.186],
    [.058,1.074,.186],[.009,1.049,.186]],true)
  strap.line('#49434b',.003,[[.022,1.033,.186],[.065,1.055,.186]])
  for(let i=0;i<3;i++)strap.dot('#07070b',.024-i*.009,.996-i*.019,.184,.003,.003,.002)
  strap.finish()
  return (time,step,seated)=>{
    bag.position.set(-.123,seated?.919:.783+.002*sin(time*4),seated?.236:.218)
    bag.rotation.set(seated?.028:-.053,-.142,.067+.049*step)
  }
}

function overcoat(body,b,skin,coat,seam) {
  const scale=b?.885:1
  const p=kit(group(body)),{oval,dot,line,rings}=p
  const trim=b?'#faf4e9':'#151823',brass='#c49d65'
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
  const neck=1.359*scale
  const scarf=group(body,.128,neck-.039,.163)
  if(b){
    for(const s of sides){
      oval(seam,s*.105,1.074,.131,.069,.132,.034,-s*.52)
      for(let j=0;j<3;j++)oval('#080d19',.066*s,.959-.118*j,.154,.014,.014,.006)
    }
    // Oversized ivory wrap, soft fluted ends and a fringed selvage.
    oval('#dfd9cf',0,neck-.047,.025,.193,.109,.176,-.063)
    oval(trim,-.022,neck-.037,.052,.176,.078,.175,-.327)
    oval(trim,.076,neck-.051,.086,.083,.134,.123,-.434)
    const k=kit(scarf)
    function strip(u,v){
      return [(u-.5)*(.128+.018*v)-.048*(1-v)+.036*sin(v*3),-.411*v,.039+.013*cos(v*4.9)+.006*cos(u*14)+.01*ease(0,.3,v)]
    }
    k.add(surface(28,22,strip),trim)
    for(let i=0;i<16;i++){
      const [x,y,z]=strip((i+.5)/16,1)
      k.line(trim,.003,[[x,y,z],[x+.006,y-.041+.007*sin(i),z+.006*sin(i)]])
    }
    k.finish()
  }else{
    rings(trim,[[1.262,.078,.07],[1.298,.123,.126],[1.403,.112,.116],[1.439,.105,.102],[1.44,.052,.053]],[0,0,.021])
    oval(trim,0,1.319,.09,.095,.067,.09)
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
  return scarf
}

function limb(root,b,s,skin,coat,seam,hips) {
  const length=(hips-.085)/2
  const leg=group(root,s*.099,hips,-.006),shin=group(leg,0,-length,0),shoe=group(shin,0,-length,0)
  const width=b?.087:.093,denim=b?'#41607a':'#40536a',leather=b?'#22202a':'#54382d'
  let p=kit(leg)
  p.rings(denim,[[-length-.054,.032,.039],[-length,width*.85,.084],[-length*.68,width,.094],[-.065,width+.002,.084],[.022,width,.082],[.036,0,0]])
  p.finish();p=kit(shin)
  p.rings(denim,[[-length+.019,width,.091],[-length+.062,width+.004,.104],[-length+.095,width-.005,.093],[-length*.47,width,.101],[0,width*.9,.09],[.06,0,0]])
  p.rings(leather,[[-length-.02,.071,.074],[-length+.023,.076,.073],[-length+.045,.077,.078]])
  p.finish();p=kit(shoe)
  p.oval(leather,0,-.009,.039,.084,.071,.151,0,.138)
  p.oval('#201c21',0,-.052,.045,.092,.034,.155)
  p.oval(b?'#484345':'#b48758',0,-.036,.045,.089,.018,.154)
  for(let i=0;i<7;i++)p.dot('#211e21',0,-.064,-.066+.037*i,.088,.024,.039)
  for(let i=0;i<3;i++){
    const z=.066+i*.024,y=.055-.006*i
    p.line(b?'#4e4a54':'#cfb590',.004,[[-.042,y-.011,z],[0,y,z],[.042,y-.011,z]])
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
  p.oval(skin,-s*.027,-lower-.052,.041,.035,.055,.033,0,-.291)
  p.dot('#d89952',s*.076,-lower+.019,.014,.009,.013,.012)
  p.finish()
  const joints={knee:0,ankle:0}
  return (a,walk,drop,seated)=>{
    // Two-link inverse kinematics keep the sole at ground height in stance.
    // In swing the toe leaves the ground, then the heel reaches forward.
    const stride=2/PI*Math.asin(.974*cos(a))
    const z=.317*stride*walk
    const lift=.091*Math.max(0,-sin(a))*walk
    const reach=2*length+drop-lift
    const bend=Math.acos(clamp(Math.hypot(reach,z)/(2*length)))
    leg.rotation.x=seated?-1.553:-Math.atan2(z,reach)-bend
    shin.rotation.x=seated?1.415:bend*2
    shoe.rotation.x=seated?.135:-leg.rotation.x-shin.rotation.x-.37*lift*cos(a)*walk
    arm.rotation.z=seated?-.102*s:s*(.10+.026*sin(a))
    arm.rotation.x=seated?-.198:.117+.385*walk*cos(a)
    fore.rotation.x=seated?(b?-1.15:-.93):-.249-.131*walk*(1-cos(a))
    joints.knee=-length*sin(leg.rotation.x)
    joints.ankle=z
    return joints
  }
}

export function person(becca=false){
  const b=becca,root=new T.Group(),body=group(root)
  const hips=b?.692:.796,skin=b?'#ffba90':'#ffc398',coat=b?'#1c2942':'#555543',seam=b?'#293855':'#68634b'
  const scarf=overcoat(body,b,skin,coat,seam)
  const bag=b?musubi(body):null
  const face=portrait(body,b,skin)
  const panels=b?woolPanels(body,coat):null,legs=[]
  const limbs=sides.map(s=>limb(body,b,s,skin,coat,seam,hips))
  function pose(seconds,walk=0,look=0,seated=false,tilt=0) {
    const t=seconds+(b?.33:0),a=t*TAU
    const step=walk*cos(a),drop=seated?0:-.006-(b?.062:.052)*step*step
    body.position.set(.011*sin(a)*walk,drop,.0019*cos(3*t))
    body.rotation.y=.048*step
    body.rotation.z=.017*sin(a)*walk+.006*sin(2*t)
    for(let i=0;i<2;i++)legs[i]=limbs[i](a+PI*i,walk,drop,seated)
    if(panels)panels(legs,t,walk,seated)
    if(bag)bag(t,step,seated)
    face.move(t,look,tilt,step)
    scarf.rotation.x=seated&&b?-.827:-.048-.033*sin(2.31*t)-.19*step*step
    scarf.rotation.z=.069*step+.039*sin(t*3)
  }
  pose(0)
  return {root,pose,style:face.style}
}
