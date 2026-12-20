import * as T from './three.js'
import {RoundedBoxGeometry} from './round.js'
import {vec,group} from './garden.js'
import {sin,cos,PI,rng,ease} from './paint.js'

// The portraits face the positive local z axis. Each rigid part is painted
// with vertex colours before batching so a blink only moves a pair of eyes.
const matte=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const ball=new T.SphereGeometry(1,18,14)
function paint(parent){
  const pos=[],nrm=[],col=[],idx=[],obj=new T.Object3D(),v=vec(),N=new T.Matrix3(),pigment=new T.Color()
  function add(geo,c,x=0,y=0,z=0,w=1,h=1,d=1,rz=0,rx=0,ry=0){
    obj.rotation.set(rx,ry,rz);obj.position.set(x,y,z);obj.scale.set(w,h,d)
    obj.updateMatrix();N.getNormalMatrix(obj.matrix)
    const start=pos.length/3,attr=geo.attributes
    for(let i=0;i<attr.position.count;i++){
      v.fromBufferAttribute(attr.position,i).applyMatrix4(obj.matrix)
      pos.push(v.x,v.y,v.z)
      if(typeof c==='function')c(pigment,v)
      else pigment.set(c)
      col.push(pigment.r,pigment.g,pigment.b)
      v.fromBufferAttribute(attr.normal,i).applyNormalMatrix(N);nrm.push(v.x,v.y,v.z)
    }
    if(geo.index)for(const n of geo.index.array)idx.push(start+n)
    else for(let n=0;n<attr.position.count;n++)idx.push(start+n)
  }
  function oval(c,...args){add(ball,c,...args)}
  function line(c,width,points,closed=false){
    const curve=new T.CatmullRomCurve3(points.map(x=>vec(...x)),closed)
    add(new T.TubeGeometry(curve,Math.max(8,points.length*2),width,6,closed),c)
  }
  function finish(){
    const geo=new T.BufferGeometry()
    geo.setIndex(idx)
    for(const [key,data] of [['position',pos],['normal',nrm],['color',col]])geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
    const m=new T.Mesh(geo,matte);parent.add(m);return m
  }
  return {add,oval,line,finish}
}
function portrait(root,eddie){
  const head=group(root,0,eddie?1.255:1.215,.091),p=paint(head),r=rng(eddie?82:54)
  const {oval,line}=p
  head.scale.setScalar(eddie?.177:.174)
  const complexion=eddie?'#f7b78d':'#ffc9a0',lip=eddie?'#983f33':'#b74344',iris=eddie?'#563728':'#3b5555'
  const rouge=new T.Color('#f38a73'),chin=new T.Color('#c78369')
  const face=new T.SphereGeometry(1,56,40)
  const points=face.attributes.position
  for(let i=0;i<points.count;i++){
    const x=points.getX(i),y=points.getY(i),z=points.getZ(i)
    const cheeks=1+.09*Math.exp(-((y+.31)**2)/.057)-.04*Math.max(0,-y)
    points.setXYZ(i,x*(eddie?.785:.79)*cheeks,y*(eddie?.999:.933),z*.809)
  }
  face.computeVertexNormals()
  p.add(face,(c,v)=>{
    c.set(complexion).lerp(rouge,.58*Math.exp(-((Math.abs(v.x)-.48)**2/.033+(v.y+.242)**2/.017))*Math.max(0,v.z*1.6))
    if(eddie&&v.y<-.31)c.lerp(chin,.19)
  })
  for(const s of [-1,1]){
    oval(complexion,.768*s,-.122,-.024,.136,.215,.122,-s*.13)
    oval('#e59077',.816*s,-.135,.059,.069,.112,.046)
    if(!eddie)oval('#ffedb9',.798*s,-.282,.154,.052,.054,.047)
  }
  // The lids, little crinkles and eyebrows follow the curve of the face.
  const eyes=[]
  for(const s of [-1,1]){
    const brow=eddie?'#92705f':'#926247'
    line(brow,eddie?.032:.026,[[.15*s,.22,.775],[.31*s,.263,.73],[.465*s,.258,.634],[.55*s,.206,.547]])
    line('#ca8568',.008,[[.449*s,-.126,.666],[.534*s,-.134,.61],[.565*s,-.107,.561]])
    const eye=group(head,.331*s,-.035,.74),e=paint(eye)
    eye.rotation.y=.405*s
    e.oval('#ffeedb',0,0,0,.146,.094,.035)
    e.oval(iris,0,.008,.027,.093,.092,.03)
    e.oval('#352225',0,.015,.05,.063,.071,.022)
    e.oval('#fffde8',-.031,.055,.074,.027,.024,.01)
    e.oval('#f6d8ad',.04,-.026,.067,.012,.012,.007)
    e.line('#462d2a',.017,[[-.144*s,-.003,.015],[-.059*s,.084,.052],[.066*s,.093,.045],[.15*s,.037,.021]])
    if(!eddie)e.line('#452827',.018,[[.095*s,.079,.045],[.151*s,.068,.017],[.192*s,.097,0]])
    e.finish();eyes.push(eye)
    if(eddie){
      const lens=[[.084,.074,.91],[.155,.125,.917],[.54,.12,.797],[.631,.065,.75],[.615,-.107,.738],[.565,-.195,.758],[.247,-.222,.877],[.141,-.169,.912]].map(([x,y,z])=>[x*s,y,z])
      line('#2b2125',.022,lens,true)
      line('#30272b',.025,[[.621*s,.067,.745],[.724*s,.079,.47],[.791*s,.064,.11],[.822*s,.047,0]])
      line('#fff0ce',.008,[[.226*s,.111,.912],[.333*s,.111,.88],[.446*s,.103,.837]])
    }
  }
  if(eddie)line('#342629',.023,[[-.094,.06,.91],[0,.087,.936],[.094,.06,.91]])
  oval(complexion,0,-.139,.777,.094,.15,.089,0,-.32)
  oval(eddie?'#f5ac83':'#ffb88f',0,-.205,.833,eddie?.136:.107,.082,.086)
  const lipY=eddie?-.403:-.389
  function smile(d,depth){
    const pts=[]
    for(let i=-6;i<=6;i++){
      const u=i/6;pts.push([.313*u,lipY-d*(1-u*u),.764-.052*u*u-.56*d])
    }
    line(depth[0],depth[1],pts)
  }
  smile(.098,[lip,.037]);smile(.047,['#753632',.036]);smile(.063,['#fff9e2',.024])
  for(const s of [-1,1])line('#c97a62',.009,[[.311*s,-.34,.71],[.36*s,-.411,.651],[.35*s,-.458,.64]])
  const silver=eddie?'#e4dfd1':'#fff0cf'
  if(eddie){
    oval('#b3aea2',0,.233,-.193,.861,.875,.782)
    for(const s of [-1,1]){
      oval('#d1c9be',.69*s,.335,-.014,.161,.46,.429,s*.256)
      for(let j=0;j<7;j++){
        const a=j/7
        oval(j%2?'#dedcd0':'#f3edde',s*(.55+.21*a),.737-.415*a,.179-.06*a,.128,.339,.313,s*(.63-.43*a),-.21)
      }
    }
    for(let i=0;i<13;i++){
      const x=(i-6)*.086
      oval(i%3?'#e8e4d7':'#fff9e6',x,.942-.638*x*x,.119+r(-.054,.05),.195,.19,.433,.14-x*.64,.21+.2*cos(i))
    }
    for(let i=0;i<12;i++){
      const X=r(-.56,.55),y=.892-.67*X*X
      line(silver,.009,[[X,y,.542],[X-.07,y+.125,.48],[X-.24,y+.19,.26]])
    }
  }else{
    // One continuous rounded bob with the side locks swept down towards the chin.
    oval('#e3d3bb',0,.135,-.231,1.008,1.002,.86)
    for(const s of [-1,1]){
      oval('#e3cdab',s*.717,-.183,-.122,.286,.632,.508,-s*.09)
      oval('#f3e5c9',s*.695,.162,.204,.279,.708,.422,s*.234,-.07)
      oval('#f6e8cc',s*.624,.491,.245,.242,.484,.369,s*.586,-.21)
      oval('#e9d8b8',s*.752,-.27,.14,.21,.379,.336,-s*.278,-.21)
    }
    oval(silver,0,.635,.003,.813,.479,.729)
    for(let i=-6;i<=6;i++){
      const x=i*.098,y=.686-.61*x*x
      const shade=i%3?'#f9e9c9':'#fff6dc'
      oval(shade,x,y,.533-.56*x*x,.141,.359,.192,x*.82-.136,-.6)
      const l=i<0?-1:1
      line('#efdab6',.018,[[x,y+.19,.616-.6*x*x],[x+.058*l,y-.114,.759-.6*x*x],[x+.136*l,y-.365+r(0,.1),.746-.72*x*x]])
    }
  }
  p.finish()
  return (t,look)=>{
    const phase=t+(eddie?.6:1.67)
    const blink=Math.abs((phase%3.8)-1.9)
    for(const e of eyes)e.scale.y=.047+.953*ease(0,.111,blink)
    head.rotation.set(.019*sin(3*phase)+.066*look*sin(5*t),.047*sin(phase*1.82)+(eddie?.6:-.71)*look,(eddie?-.05:.045)*look+.025*sin(phase*1.95))
  }
}

function passenger(root,eddie){
  const torso=group(root,eddie?-.305:.305,0,0),p=paint(torso),{oval,line}=p
  const side=eddie?-1:1,c=eddie?'#275465':'#bb4942'
  p.add(new RoundedBoxGeometry(.476,.66,.205,3,.097),'#394954',0,.81,-.219)
  p.add(new RoundedBoxGeometry(.35,.349,.161,3,.067),'#293742',0,1.195,-.159)
  oval(c,0,.852,.046,.262,.245,.188)
  oval('#e89d77',0,1.095,.087,.078,.115,.076)
  if(eddie){
    oval('#204551',0,1.039,.091,.143,.092,.129)
    for(let s of [-1,1])oval(c,.071*s,1.053,.127,.067,.067,.111,-s*.45)
    line('#94afb0',.006,[[0,.96,.234],[0,1.034,.22],[.024,1.088,.213]])
    oval('#d1c091',0,1.028,.23,.012,.021,.005)
  }else{
    oval('#b64436',0,1.035,.084,.132,.061,.118)
    for(let j=0;j<2;j++){
      const arc=[]
      for(let i=-11;i<=11;i++){
        const a=i*.019
        arc.push([a,.988+a*a*.96-j*.02+.013*(i%2===0?1:0),.208-.66*a*a])
      }
      line(j?'#ea9a69':'#ffe6c4',.006,arc)
    }
  }
  line('#26343e',.021,[[side*.412,1.215,-.265],[side*.28,1.144,-.062],[side*.179,1.036,.159],[.003*side,.89,.246],[-side*.145,.745,.224]])
  for(let s of [-1,1]){
    oval(c,s*.217,.908,.119,.086,.165,.108,s*.12,-.45)
    if(eddie){
      line(c,.065,[[s*.239,.89,.134],[s*.227,.865,.239],[s*.145,1.036,.382]])
      oval('#efa77a',s*.139,1.047,.414,.046,.048,.045,s*.19)
      for(let j=0;j<4;j++){
        oval('#ffc69b',s*(.13+j*.006),1.071-j*.014,.46,.023,.009,.012,-s*.36)
      }
      oval('#ffbc8f',s*.105,1.055,.44,.014,.028,.017,s*.68)
    }
  }
  if(eddie){
    p.add(new T.TorusGeometry(.164,.019,10,40),'#242932',0,.963,.45,1,1,1,0,-.22)
    oval('#273038',0,1,.459,.084,.059,.025)
  }
  p.finish()
  return portrait(torso,eddie)
}
export function occupants(car){
  const root=group(car)
  root.rotation.y=PI/2
  const eddie=passenger(root,true),liz=passenger(root,false)
  return (t,glance=0)=>{
    eddie(t,glance);liz(t+.47,glance)
    root.position.y=.002*sin(t*4.11)
  }
}
