import * as T from './three.js'
import {RoundedBoxGeometry} from './round.js'
import {group,mesh,tex,shadow,vec} from './garden.js'
import {canvas,gradient,rect,path,sin,cos,PI,TAU} from './paint.js'

// Metres, facing along +X. The passenger side is +Z. One shared mesh
// for each rigid part keeps the little fittings cheap at street scale.
const sides=[-1,1], ruby=0xe92c39, claret=0xa82036,
  ink=0x202236, rubber=0x28293e, silver=0xabbccb, cream=0xfff2d5, brass=0xf5ac42
const enamel=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const luminous=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
const unit=new T.BoxGeometry(), globe=new T.SphereGeometry(1,14,9),
  disc=new T.CylinderGeometry(1,1,1,30).rotateX(PI/2), up=vec(0,1,0)
function parts(parent,mat=enamel){
  const pos=[],nrm=[],col=[],idx=[],v=vec(),color=new T.Color(),body=new T.Object3D(),normal=new T.Matrix3()
  function add(c,geo,x,y,z,w=1,h=1,d=1,angle=0,tilt=0) {
    const first=pos.length/3, a=geo.attributes
    color.set(c)
    body.position.set(x,y,z);body.scale.set(w,h,d)
    if(angle?.isQuaternion)body.quaternion.copy(angle)
    else body.rotation.set(tilt,0,angle)
    body.updateMatrix();normal.getNormalMatrix(body.matrix)
    for(let i=0;i<a.position.count;i++){
      v.fromBufferAttribute(a.position,i).applyMatrix4(body.matrix);pos.push(v.x,v.y,v.z)
      v.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal);nrm.push(v.x,v.y,v.z)
      col.push(color.r,color.g,color.b)
    }
    if(geo.index)for(const i of geo.index.array)idx.push(i+first)
    else for(let i=0;i<a.position.count;i++)idx.push(i+first)
  }
  function box(c,w,h,d,x,y,z,angle=0,tilt=0){add(c,unit,x,y,z,w,h,d,angle,tilt)}
  function soft(c,w,h,d,x,y,z,r=.06){add(c,new RoundedBoxGeometry(w,h,d,2,r),x,y,z)}
  function egg(c,x,y,z,w,h=w,d=w){add(c,globe,x,y,z,w,h,d)}
  function beam(c,width,a,b,depth=width){
    const l=vec(...a),h=vec(...b),dir=h.clone().sub(l),mid=l.lerp(h,.5)
    add(c,unit,mid.x,mid.y,mid.z,width,dir.length(),depth,new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
  }
  function finish(){
    const geo=new T.BufferGeometry()
    for(const [k,a] of [['position',pos],['normal',nrm],['color',col]])geo.setAttribute(k,new T.Float32BufferAttribute(a,3))
    geo.setIndex(idx);return mesh(parent,geo,mat)
  }
  return {add,box,soft,egg,beam,finish}
}

function plaque(p,paint,w,h,x,y,z,angle=0,glass=false){
  const m=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
    map:tex(paint.canvas),transparent:glass,depthWrite:!glass,side:T.FrontSide
  }),x,y,z)
  m.rotation.y=angle
  return m
}
function pane(clear=false){
  const g=canvas(512,256)
  rect(g,gradient(g,0,256,...(clear?
    ['#aed5ed68','#adcde512','#e3cda90d','#8aaabc2a']:
    ['#718aaa99','#5574927a','#3355759e','#293a58c3'])),0,0,512,256)
  for(const [x,w] of [[-12,80],[80,11],[260,34],[430,104]]){
    path(g,clear?'#ffffe711':'#e5ffff1b','M'+x+' 0 h'+w+' l-129 256 h-'+w+' Z')
  }
  rect(g,'#e1fff54a',0,2,512,3)
  return g
}
function headlight(p,x,y,z){
  const g=canvas(128),r=g.createRadialGradient(64,64,3,64,64,64)
  for(const [a,c] of [[0,'#fffffe'],[.16,'#ffeaaa9f'],[.5,'#ffb53731'],[1,'#ffcc7c00']])r.addColorStop(a,c)
  rect(g,r,0,0,128,128)
  const light=new T.Sprite(new T.SpriteMaterial({map:tex(g.canvas),transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  light.position.set(x,y,z); light.scale.setScalar(1.34); p.add(light)
  return light
}
function sideBadge(m,x,y,z){
  m.add(cream,new T.RingGeometry(.117,.168,32),x,y,z)
  m.box(cream,.454,.078,.008,x,y,z)
}

function destination(day){
  const g=canvas(1024,180)
  rect(g,'#131622',0,0,1024,180)
  g.fillStyle='#ffedbe';g.textAlign='center';g.textBaseline='middle'
  g.font='bold 143px Arial,sans-serif'
  g.fillText(day?'476':'149',869,99,270)
  g.font='bold 101px Arial,sans-serif'
  g.fillText(day?'King’s Cross':'London Bridge',354,97,650)
  return tex(g.canvas)
}
function busWheel(parent,x,s){
  const hub=group(parent,x,.494,s*1.082)
  const m=parts(hub)
  m.add(0x171929,disc,0,0,0,.49,.49,.266)
  m.add(rubber,new T.TorusGeometry(.391,.103,8,36),0,0,.09*s)
  m.add(ink,disc,0,0,s*.14,.336,.336,.061)
  m.add(silver,disc,0,0,s*.174,.294,.294,.032)
  m.add(0x657282,disc,0,0,s*.182,.251,.251,.037)
  m.add(silver,disc,0,0,s*.193,.148,.148,.067)
  for(let i=0;i<10;i++){
    const a=TAU*i/10
    m.add(ink,disc,.208*cos(a),.208*sin(a),.202*s,.032,.032,.012)
    m.box(cream,.026,.026,.018,.115*cos(a),.115*sin(a),.228*s,a)
  }
  m.add(0x435169,disc,0,0,s*.23,.076,.076,.018)
  m.finish()
  shadow(parent,x,1.08*s,1.55,.91,.92,.013)
  return hub
}

function busEntrance(root,x,vanes,glass){
  for(const sign of sides){
    const pivot=group(root,x+sign*.61,.32,1.263)
    const fold=group(pivot,-sign*.305,0,0)
    for(const obj of [pivot,fold]){
      const m=parts(obj),mid=-sign*.1525
      m.box(ink,.309,.16,.041,mid,.08,0)
      m.box(ink,.309,.108,.041,mid,1.901,0)
      m.box(ink,.309,.053,.041,mid,1.08,0)
      m.box(ink,.034,1.79,.041,mid+sign*.14,.995,0)
      m.box(ink,.034,1.79,.041,mid-sign*.14,.995,0)
      m.box(brass,.031,.88,.03,mid+sign*.105,1.18,-.045)
      m.box(claret,.295,.042,.044,mid,.052,0)
      m.finish()
      plaque(obj,glass,.3,1.77,mid,1,0,0,true)
    }
    vanes.push({pivot,fold,sign})
  }
}

function driver(m){
  const skin=0x985032,hair=0x331e24
  m.soft(0x243854,.147,1.067,.602,4.291,1.127,-.565)
  m.soft(0x233141,.514,.116,.581,4.506,.847,-.565)
  m.box(ink,.281,.52,.313,4.5,.562,-.565)
  m.box(0x273446,.472,.665,.453,4.765,.627,-.565)
  m.box(0x223447,1.318,.779,.097,4.621,.716,-.061)
  m.box(brass,1.319,.043,.095,4.621,1.124,-.061)
  m.egg(0x28455d,4.52,1.177,-.565,.241,.374,.275)
  m.box(cream,.105,.215,.145,4.698,1.405,-.565)
  m.egg(skin,4.58,1.67,-.565,.199,.238,.202)
  m.egg(hair,4.535,1.781,-.565,.197,.167,.195)
  m.egg(skin,4.79,1.639,-.565,.043,.039,.037)
  m.egg(ink,4.579,1.862,-.565,.237,.061,.215)
  m.egg(0x37536e,4.67,1.812,-.565,.274,.021,.229)
  m.add(ink,new T.TorusGeometry(.178,.019,6,24).rotateX(1.12).rotateY(PI/2),4.97,1.281,-.565)
  for(const s of sides){
    m.egg(hair,4.762,1.69,-.565+s*.083,.016,.027,.02)
    m.egg(cream,4.775,1.697,-.565+s*.083,.006)
    m.egg(skin,4.566,1.657,-.565+s*.194,.04,.064,.03)
    m.beam(0x22334b,.125,[4.565,1.36,-.565+.22*s],[4.727,1.145,-.565+.206*s])
    m.beam(0x274168,.12,[4.727,1.145,-.565+.206*s],[4.934,1.259,-.565+.162*s])
    m.egg(skin,4.949,1.271,-.565+.166*s,.067)
  }
}

export function bus(){
  const root=new T.Group(),m=parts(root),bright=parts(root,luminous)
  const signs=[],vanes=[],wheels=[],lamps=[],blinds=[destination(false),destination(true)]
  const {box,beam,soft}=m,glass=pane(),clear=pane(true)
  function blind(w,h,x,y,z,a=0){
    const mat=new T.MeshBasicMaterial({map:blinds[0]})
    mesh(root,new T.PlaneGeometry(w,h),mat,x,y,z).rotation.y=a
    signs.push(mat)
  }
  shadow(root,.1,0,14.4,4.41,.84,.008)
  shadow(root,.1,0,12.8,3.8,.85,.009)
  // Roof, chassis and the curved bands of red enamel.
  soft(ink,10.72,.138,2.38,-.04,.218,0,.063)
  box(0x506075,10.65,.052,2.45,0,.277,0)
  soft(ink,10.83,.77,2.53,-.01,2.666,0,.115)
  soft(ruby,10.91,.612,2.566,0,2.66,0,.107)
  soft(0xbd2b38,10.91,.06,2.57,0,2.389,0,.028)
  soft(ink,10.77,.16,2.54,-.007,4.292,0,.074)
  soft(ruby,10.84,.182,2.56,-.01,4.373,0,.089)
  soft(0xff664e,10.26,.052,2.255,-.02,4.452,0,.026)
  soft(ruby,.36,4.16,2.55,-5.27,2.362,0,.17)
  soft(0x922438,.1,1.38,2.112,-5.414,1.644,0,.049)
  soft(ink,.082,.46,2.174,-5.45,2.655,0,.04)
  blind(1.991,.35,-5.5,2.65,0,-PI/2)
  soft(ink,.069,1.076,2.16,-5.464,3.628,0,.035)
  for(let i=0;i<12;i++)box(ink,.025,.051,1.89,-5.468,1.217+i*.083,0)
  // Warm interior, with handrails and tartan seat backs.
  box(0x6a5560,10.22,.04,2.318,.032,3.001,0)
  for(const s of sides){
    const z=s*1.245
    for(const y of [2.26,4.215]){
      box(0x956451,10.49,.045,2.33,.02,y,0)
      bright.box(0xffdfa4,9.81,.049,.112,0,y-.029,.669*s)
      box(brass,9.6,.03,.03,-.21,y-.18,.49*s)
      for(let i=0;i<5;i++){
        const x=3.331-1.865*i
        if(y<3 && s===1 && i===2)continue
        box(brass,.029,1.38,.029,x,y-.715,.54*s)
        box(0xd96329,.057,.091,.057,x,y-.808,.54*s)
      }
    }
    for(let deck=0;deck<2;deck++){
      const y=deck?3.04:1.034
      for(let i=0;i<11;i++){
        const x=4.625-.906*i
        if(!deck && (i<=1 || (s===1&&i>4&&i<8)))continue
        box(0x223449,.124,.757,.923,x-.226,y+.248,.701*s,.098)
        box(0x344263,.34,.11,.918,x-.038,y-.041,.701*s)
        box(0x694255,.098,.635,.853,x-.194,y+.256,.701*s,.098)
        box(0xe08442,.053,.032,.902,x-.194,y+.625,.701*s,.096)
        if(i>1 && (i+deck+(s+1)/2)%3===1){
          const c=i%2?0x412c36:0x443746
          m.egg(0x354752,x,y+.356,.898*s,.197,.276,.247)
          m.egg(i%2?0xb97650:0xd9a583,x+.02,y+.643,.898*s,.151,.184,.146)
          m.egg(c,x-.027,y+.733,.898*s,.174,.122,.16)
          for(const j of sides)m.egg(ink,x+.163,y+.646,.898*s+.058*j,.011,.018,.013)
          m.egg(0x925746,x+.169,y+.606,.898*s,.017,.009,.04)
        }
      }
    }
    // Side window frames.
    box(ink,10.42,.099,.063,.029,3.047,z)
    box(ink,10.365,.087,.063,.005,4.236,z)
    for(const x of [-5.011,-3.78,-2.36,-.94,.48,1.9,3.359,5.235]){
      box(ink,.087,1.13,.061,x,3.646,z)
      if(x<3.36&&x>-5)box(ink,.031,.95,.051,x,1.702,z)
    }
    box(ink,8.35,.032,.038,-.817,3.968,s*1.26)
    box(ink,8.35,.026,.038,-.817,3.931,s*1.26)
    plaque(root,glass,8.38,1.141,-.829,3.654,1.264*s,s===1?0:PI,true)
    plaque(root,clear,1.879,1.16,4.304,3.651,1.264*s,s===1?0:PI,true)
    const ranges=s===1?[[-5.151,-1.162],[-.056,3.711]]:[[-5.151,5.291]]
    for(const [a,b] of ranges){
      const x=(a+b)/2,w=b-a
      box(ink,w,.097,.07,x,2.233,z)
      box(ink,w,.1,.07,x,1.221,z)
      box(0x982e3c,w,.698,.12,x,.738,z*.692)
      box(ruby,w,.245,.141,x,1.071,z-.058*s)
      plaque(root,glass,w,.97,x,1.725,1.26*s,s===1?0:PI,true)
      for(let v=a;v<=b;v+=1.36)box(ink,.065,.955,.067,v,1.721,z)
      box(0xf24a3f,w,.039,.058,x,1.168,1.253*s)
    }
    for(const x of [-2.967,2.613]){
      wheels.push(busWheel(root,x,s))
      let a=x-1.0,b=x+1.0
      if(x<0){a=-5.195;b=s===1?-1.162:0}
      else {a=s===1?-.056:0;b=s===1?3.711:5.256}
      for(const [l,h] of [[a,x-.558],[x+.558,b]]){
        box(ruby,h-l,.789,.105,(h+l)/2,.613,1.217*s)
        box(claret,h-l,.073,.12,(h+l)/2,.271,1.216*s)
        box(0xffbd4d,.116,.044,.027,h-.217,.399,1.266*s)
      }
      m.add(ink,disc,x,.486,1.031*s,.56,.56,.158)
      for(let i=0;i<18;i++){
        const t=i/18*PI,u=(i+1)/18*PI
        beam(ink,.067,[x+.531*cos(t),.482+.531*sin(t),1.252*s],[x+.531*cos(u),.482+.531*sin(u),1.252*s],.064)
        const lx=x+.562*cos(t),rx=x+.562*cos(u),height=1.09-(.48+.562*sin(t))
        box(ruby,lx-rx+.012,height,.1,(lx+rx)/2,1.09-height*.5,1.218*s)
      }
    }
    soft(ink,.192,2.216,.164,5.23,1.259,1.169*s,.069)
    soft(ink,.119,1.348,.141,5.285,3.656,1.179*s,.053)
    beam(ink,.069,[5.262,2.175,1.172*s],[5.571,2.273,1.477*s])
    soft(ink,.124,.352,.225,5.588,2.121,1.466*s,.056)
    soft(0x52667c,.074,.294,.172,5.541,2.137,1.469*s,.036)
    sideBadge(bright,1.02,.75,1.279*s)
    bright.box(cream,.118,.043,.035,5.187,4.374,1.256*s)
    bright.box(0xff573b,.094,.035,.038,-5.267,4.374,1.251*s)
    for(let i=0;i<3;i++)bright.egg(i===1?0xff9a22:0xff3635,-5.438,.39+.167*i,.971*s,.04,.063,.065)
  }
  // Passenger entrance, centre exit, and a card reader on a pedestal.
  for(const x of [3.684,4.996,-1.148,-.067])box(ink,.107,2.12,.088,x,1.275,1.24)
  box(ink,1.04,2.081,.074,-.607,1.275,1.222)
  for(const x of [-.87,-.343]){
    box(0x4e6378,.434,1.765,.075,x,1.259,1.235)
    box(ink,.446,.065,.083,x,1.408,1.236)
    box(brass,.024,.809,.014,x,1.389,1.274)
  }
  soft(ruby,.213,.979,.112,5.116,.676,1.199,.045)
  box(brass,1.22,.034,.081,4.34,.3,1.229)
  box(ink,1.242,.119,.078,4.34,2.274,1.235)
  box(0x78554b,.065,1.97,.978,3.703,1.278,.709)
  box(brass,.051,1.962,.04,3.751,1.278,1.101)
  box(brass,.07,.921,.066,4.906,.756,.615)
  soft(ink,.209,.242,.112,4.906,1.181,.612,.046)
  m.add(brass,disc,4.906,1.188,.673,.081,.081,.013)
  busEntrance(root,4.34,vanes,glass)
  soft(ink,2.067,.39,.067,.57,2.608,1.277,.03)
  blind(1.926,.338,.57,2.608,1.316)
  // Driver, cab, headlamps and the big continuous windscreens.
  driver(m)
  soft(ink,.473,.953,2.449,5.217,.761,0,.115)
  soft(ruby,.561,.717,2.51,5.204,.579,0,.135)
  soft(claret,.128,.169,2.381,5.442,.353,0,.057)
  soft(ink,.161,.465,2.396,5.398,2.676,0,.078)
  blind(2.24,.39,5.483,2.676,0,PI/2)
  soft(ink,.137,.226,2.446,5.345,2.322,0,.063)
  soft(ink,.121,.121,2.419,5.334,3.019,0,.056)
  box(ink,.058,1.161,.049,5.371,1.727,.124)
  for(const s of sides){
    soft(ink,.103,.27,.54,5.453,.685,.863*s,.051)
    bright.egg(cream,5.518,.691,.959*s,.033,.086,.084)
    bright.egg(0xffb637,5.514,.688,.725*s,.026,.043,.057)
    lamps.push(headlight(root,5.549,.695,.959*s))
    beam(rubber,.021,[5.437,1.168,.542*s],[5.412,1.324,.213*s])
    beam(ink,.026,[5.417,1.239,.263*s],[5.411,1.476,.798*s])
  }
  for(let i=0;i<4;i++)box(ink,.023,.023,.796,5.487,.453+.057*i,0)
  plaque(root,clear,2.362,1.22,5.387,3.656,0,PI/2,true)
  plaque(root,glass,2.37,1.105,5.39,1.733,0,PI/2,true)
  m.finish();bright.finish()
  function pose(distance,doors=0,day=false){
    for(const wheel of wheels)wheel.rotation.z=-distance/.494
    for(const {pivot,fold,sign} of vanes){
      pivot.rotation.y=-sign*doors*1.484
      fold.rotation.y=-2*pivot.rotation.y
    }
    for(const mat of signs)mat.map=blinds[day?1:0]
    for(const lamp of lamps)lamp.material.opacity=day?.35:.89
  }
  return {root,pose}
}


const navy=0x203b70, cobalt=0x305b99
function cabPaint(){
  const g=canvas(1024)
  rect(g,'#203b70',0,0,1024,1024)
  for(const s of sides){
    g.save();g.translate(0,512);g.scale(1,s)
    path(g,'#1c2a46','M0 314Q635 314 1024 373V512H0Z')
    path(g,'#385486','M0 126L360 148L704 73L724 -3H0Z')
    path(g,'#ff9e3a','M0 159Q346 132 732 214',4)
    path(g,'#121e38','M281 0Q288 140 431 170Q672 202 788 116L778 -3H281Z')
    path(g,'#7597ab','M0 301Q540 302 934 263',4)
    path(g,'#0f203c','M71 188L415 204Q656 212 785 165L788 263L71 271Z')
    path(g,'#223f64','M93 196L419 214Q628 222 754 182L747 236L93 265Z')
    path(g,'#6285a0','M330 203L363 205L321 255L295 257Z')
    path(g,'#203b70','M256 178L274 179L274 298H257Z')
    path(g,'#ffbe27','M713 -2Q734 104 803 147C919 211 996 236 1010 318L1024 390L1024 -2Z')
    path(g,'#ffd349','M731 3Q759 112 843 151Q998 211 1015 247Q912 146 850 96L880 117Q761 73 740 1Z')
    g.restore()
  }
  const shine=g.createLinearGradient(272,512,728,512)
  shine.addColorStop(0,'#1f3355');shine.addColorStop(.55,'#527b9c');shine.addColorStop(.59,'#365477');shine.addColorStop(1,'#162648')
  path(g,shine,'M364 431Q380 392 489 384Q625 362 726 420L726 604Q625 662 489 640Q380 632 364 593Z')
  path(g,'#ffffff26','M377 536L592 388L638 404L394 575H377Z')
  path(g,'#ffffff33','M420 576L659 411L678 419L450 576Z')
  path(g,'#132139','M365 512H728',5)
  const map=tex(g.canvas)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  return new T.MeshLambertMaterial({map,side:T.DoubleSide})
}
// A tapered shell swept through the cab cross-sections. The dark blue
// face wraps around the yellow nose, curving into the rake of the glass.
function nose(m,bright,parent){
  // distance, keel, roof, half-width.
  const stations=[[5.84,.49,3.737,1.406],[6.68,.481,3.702,1.394],[7.2,.46,3.594,1.377],
    [7.6,.45,3.434,1.351],[8,.43,3.217,1.308],[8.46,.42,2.875,1.259],[8.984,.44,2.398,1.184],
    [9.47,.473,2.05,1.077],[9.787,.548,1.843,.952],[9.95,.678,1.665,.834],
    [10,.856,1.487,.658],[10.004,1.09,1.26,.411],[10.005,1.171,1.172,.003]]
  const vertices=[],ids=[],uvs=[],count=53
  const power=(u,n)=>Math.sign(u)*Math.abs(u)**n
  for(let i=0;i<stations.length;i++){
    const [x,b,t,w]=stations[i]
    for(let k=0;k<count;k++){
      const a=TAU*k/(count-1)-PI,n=.445+i*.028,h=power(cos(a),n),z=power(sin(a),n)
      const y=b+(t-b)*(.5+.5*h)
      vertices.push(x,y,w*z)
      uvs.push((x-5.84)/4.165,k/(count-1))
      if(i&&k<count-1){
        const p=i*count+k,q=p+1
        ids.push(p-count,q-count,q,p-count,q,p)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  geo.setIndex(ids);geo.computeVertexNormals()
  mesh(parent,geo,cabPaint())
  m.soft(ink,.109,.44,1.093,9.996,1.054,0,.052)
  m.soft(0x3e4960,.06,.24,.782,10.05,1.042,0,.028)
  for(const s of sides){
    m.egg(0x152338,9.546,1.794,.781*s,.246,.167,.224)
    bright.egg(cream,9.709,1.856,.905*s,.102,.069,.089)
    bright.egg(cream,9.74,1.825,.69*s,.071,.049,.044)
    headlight(parent,9.822,1.912,.992*s).material.opacity=.37
    m.beam(ink,.026,[8.793,2.59,.487*s],[8.402,2.937,.392*s])
    m.beam(rubber,.032,[8.435,2.932,.134*s],[8.435,2.895,.746*s])

  }
}

function bogie(m,x){
  m.box(ink,3.052,.32,1.412,x,.703,0)
  for(const s of sides){
    for(const f of sides){
      const a=x+.918*f
      m.add(ink,disc,a,.412,.722*s,.412,.412,.182)
      m.add(0x657185,disc,a,.412,.811*s,.328,.328,.079)
      m.add(ink,disc,a,.412,.86*s,.232,.232,.085)
      m.box(0x445065,.434,.265,.182,a,.406,1.019*s)
      m.add(0x828a9a,disc,a,.414,1.138*s,.088,.088,.066)
    }
    m.box(rubber,2.372,.238,.126,x,.481,.92*s)
  }
}

function carriage(parent,cab,vanes,glass,clear){
  const m=parts(parent),bright=parts(parent,luminous),{soft,box}=m
  const end=cab?5.988:9.97,w=end+9.97,mid=end-w/2
  // Leave the passenger bay hollow, so expressions read through the
  // transparent front-side window when the camera travels with the train.
  soft(navy,w,.678,2.805,mid,.811,0,.135)
  soft(0x1e3566,w,.643,2.812,mid,3.404,0,.262)
  soft(0x657da5,w-.245,.152,2.328,mid,3.67,0,.076)
  soft(rubber,w-6.121,.585,2.402,mid,.531,0,.151)
  box(0x33394c,w,.134,2.529,mid,1.054,0)
  box(navy,.161,2.205,2.527,-9.897,2.112,0)
  box(navy,.098,2.205,2.527,end-.068,2.112,0)
  for(let i=0;i<11;i++)box(0x7087a0,.036,.348,2.413,mid+i*.099,.539,0)
  for(let i=0;i<2;i++){
    const x=i?end-3.23:-6.812
    soft(0x506080,3.258,.199,1.941,x,3.751,0,.088)
    for(let j=0;j<20;j++)box(0x39435c,.074,.013,1.55,x-1.11+j*.115,3.852,0)
  }
  bogie(m,6.646);bogie(m,-7.063)
  for(const s of sides){
    const z=1.358*s
    box(0xff9f3c,w,.037,.033,mid,3.328,s*1.404)
    box(0x6da2cb,w,.042,.024,mid,.921,1.4*s)
    bright.box(cream,w-.637,.041,.09,mid,3.089,.806*s)
    for(const [a,b] of [[-9.953,-7.67],[-6.47,4.55],[5.75,end-.013]]){
      const u=b-a,x=(a+b)/2
      box(navy,u,.909,.092,x,1.503,z)
      box(cobalt,u,.052,.061,x,1.202,z+.024*s)
      box(ink,u,.091,.092,x,1.984,z)
      box(ink,u,.078,.092,x,3.092,z)
      if(u<3){
        box(navy,u,1.214,.111,x,2.502,z)
        continue
      }
      const n=u>10?4:2
      for(let i=0;i<=n;i++){
        const X=i===n-1?1.413:a+.069+(u-.138)*i/n
        box(navy,.141,1.21,.098,X,2.508,z)
        box(ink,.2,1.061,.086,X,2.53,z)
      }
      const win=cab&&s===1
      plaque(parent,win?clear:glass,u-.119,1.064,x,2.526,s*1.398,s===1?0:PI,true)
      for(let i=0;i<n*2;i++){
        const X=a+.512+i*(u-.024)/(n*2)
        if(win && X>1.3) continue
        box(0x354269,.124,1.14,.91,X,1.8,.762*s,.084)
        box(0x638097,.134,.21,.921,X-.038,2.376,.762*s,.084)
      }
    }
    for(const x of [-7.07,5.15]){
      box(0xfbbc36,1.184,.057,.168,x,1.112,1.38*s)
      box(ink,1.22,.169,.15,x,3.18,z)
      for(const sign of sides){
        // Paired plug doors slide clear of the coachwork.
        const panel=cab&&s===1&&x>0?group(parent,x+sign*.299,0,z):null
        const work=panel?parts(panel):m
        const px=panel?0:x+sign*.299,pz=panel?0:z
        work.box(0xb0c3d6,.585,1.96,.122,px,2.13,pz)
        work.box(ink,.394,.808,.133,px,2.499,pz+.014*s)
        work.box(0x486684,.344,.749,.143,px,2.499,pz+.018*s)
        work.box(brass,.043,.115,.149,px-.201*sign,1.913,pz+.021*s)
        if(panel){work.finish();vanes.push({panel,sign})}
      }
    }
    if(cab&&s===1){
      box(0x364673,1.833,.122,.579,2.492,1.582,.554)
      box(0x324267,1.833,1.105,.18,2.492,1.983,.304)
      box(0x6d8fa7,1.833,.146,.19,2.492,2.493,.304)
    }
    // A racing stripe echoes the headlight colour.
    for(let i=0;i<3;i++)m.beam(i===1?0x8dd3f2:cream,.064,[-5.825+i*.221,1.456,1.413*s],[-5.433+i*.221,1.765,1.413*s])
  }
  if(cab)nose(m,bright,parent)
  m.finish();bright.finish()
}

export function train(){
  const root=new T.Group(),vanes=[],glass=pane(),clear=pane(true)
  const front=group(root),mid=group(root,-20.4,0,0)
  carriage(front,true,vanes,glass,clear)
  carriage(mid,false,vanes,glass,clear)
  const next=mid.clone();next.position.x=-40.8;root.add(next)
  const tail=front.clone();tail.position.x=-61.2;tail.rotation.y=PI;root.add(tail)
  const m=parts(root)
  for(let i=0;i<3;i++){
    const x=-10.2-20.4*i
    m.box(ink,.63,2.809,2.399,x,2.066,0)
    for(let j=-2;j<3;j++)m.box(0x3d4558,.045,2.825,2.458,x+j*.093,2.066,0)
  }
  m.finish()
  function pose(distance,doors=0){
    for(const {panel,sign} of vanes){
      panel.position.set(5.15+sign*(.299+.617*doors),0,1.358+.119*Math.min(1,doors*6))
    }
  }
  return {root,pose}
}
