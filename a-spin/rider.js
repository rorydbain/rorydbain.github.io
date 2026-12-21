import * as T from './three.js'
import {sin,cos,PI,canvas,oval,rect,stroke,gradient,path} from './paint.js'
import {vec,group,tex} from './garden.js'
import {angus} from './angus.js'
import {bike} from './bike.js'
import {aim,limb,oval3,box,form,wire} from './atelier.js'
import {yellow,black as bib,graphite as panel,chalk as cream} from './kit.js'

const tan='#ffc398'
function jersey(){
  const g=canvas(1024,520)
  rect(g,gradient(g,0,520,'#ffea36',yellow,'#ffd200','#f2b100'),0,0,1024,520)
  // Fine warp lines follow the diagonal of the dark side gussets.
  for(let x of [256,768]){
    g.save();g.translate(x,0)
    if(x>512)g.scale(-1,1)
    for(let i=0;i<18;i++){
      const z=32+i*5
      path(g,'#90611848',`M${z} 75l-40 314 13 -207Z`)
    }
    path(g,bib,'M-13 65Q75 152 4 399L-16 520H-78Q19 263 -13 65Z')
    path(g,panel,'M-12 94Q32 224 -35 410Q8 241 -12 94Z')
    g.restore()
  }
  stroke(g,bib,7,512,0,512,520)
  rect(g,bib,0,477,1024,43);rect(g,bib,506,18,12,63)
  rect(g,'#e7dbc9',508,18,8,28)
  for(let x of [72,597]){
    oval(g,bib,x,141,45,36)
    oval(g,yellow,x+8,133,11,10)
    path(g,cream,`M${x-30} 148 l21 -25 12 14 8 -6 19 17 Z`)
    stroke(g,yellow,3,x-17,153,x+15,153)
  }
  return new T.MeshLambertMaterial({map:tex(g.canvas)})
}
function shoe(p,s){
  const o=group(p)
  for(let [c,y,h] of [[bib,.013,.018],['#fffbef',.045,.034]]){
    oval3(o,c,-.022,y,0,.139,h,.048)
  }
  oval3(o,'#e4e8db',-.077,.065,0,.082,.047,.046)
  oval3(o,cream,-.118,.058,0,.045,.045,.045)
  // Instep dials and carbon sole
  for(let i=0;i<2;i++){
    const x=-.055+i*.041
    oval3(o,bib,x,.086-.012*i,s*.035,.013,.013,.007)
    oval3(o,panel,x,.087-.012*i,s*.04,.008,.008,.004)
    wire(o,'#b6bfba',.003,[x,.081-.01*i,s*.037],[x+.012,.11-.014*i,0],[x+.014,.077-.008*i,-s*.031])
  }
  wire(o,yellow,.004,[-.155,.049,s*.026],[-.123,.057,s*.044],[-.1,.051,s*.048])
  return o
}
// Pick the forward knee or the low elbow at the intersection of the two limb arcs.
export function hinge(a,b,l1,l2,side){
  const v=b.clone().sub(a),d=v.length()
  const along=(l1*l1-l2*l2+d*d)/(2*d)
  const across=Math.sqrt(Math.max(0,l1*l1-along*along))
  const n=vec(-v.y,v.x,0).normalize()
  return a.clone().addScaledVector(v,along/d).addScaledVector(n,across*side)
}
export function skeleton(t,f,angle){
  const roll=sin(angle)*.009,breath=sin(t*4.3)*.004
  const hip=vec(-.188+.035*f,1.059+.018*f+cos(2*angle)*.002,roll)
  const shoulder=hip.clone().add(vec(.352-.047*f+.002*cos(angle*2),.338+.045*f+breath,-roll*1.8))
  const head=shoulder.clone().add(vec(.15-.028*f,.14+.034*f+breath,-roll))
  const sides=[-1,1].map(s=>{
    const seat=hip.clone().add(vec(0,0,s*.08))
    const pedal=vec(s*.17*cos(angle),.27-s*.17*sin(angle),s*.12)
    const pitch=-.165-.137*s*sin(angle)+.045*s*cos(angle)
    const ankle=pedal.clone().add(vec(-.106*cos(pitch)-.085*sin(pitch),-.106*sin(pitch)+.085*cos(pitch),0))
    const knee=hinge(seat,ankle,.451,.456,1);knee.z+=.019*s
    const upper=shoulder.clone().add(vec(.004,roll*s,.164*s))
    const hand=vec(.655-.085*f,.935+.055*f,.199*s)
    const elbow=hinge(upper,hand,.309,.355,-1);elbow.z+=s*.027
    const wrist=elbow.clone().lerp(hand,.833)
    return {seat,knee,ankle,pedal,pitch,upper,elbow,wrist,hand}
  })
  return {hip,shoulder,head,sides}
}
export function racer(){
  const root=new T.Group(),cycle=bike(),face=angus()
  root.add(cycle.root,face.root)
  const core=group(root),chest=group(core)
  chest.rotation.y=PI/2
  form(chest,jersey(),[
    [-.027,.137,.117],[.035,.14,.115],[.129,.126,.114,0,-.013],
    [.235,.131,.12,0,-.021],[.36,.165,.123,0,-.012],[.427,.182,.116],
    [.477,.182,.098],[.505,.15,.08],[.535,.066,.055],[.536,0,0]
  ],44)
  oval3(chest,bib,0,.027,-.011,.129,.091,.11)
  const pelvis=oval3(root,bib,0,0,0,.121,.101,.156)
  const neck=limb(root,tan,[[-.12,.06],[.3,.066],[.84,.054],[1.06,.063]])
  form(chest,bib,[[.492,.093,.075],[.54,.081,.068],[.554,.076,.061],[.554,.059,.05]])
  for(let k=0;k<3;k++){
    const p=box(chest,'#f5be00',(k-1)*.085,.104,-.119+(k===1?0:.017),.085,.145,.044,.014)
    p.rotation.y=-(k-1)*.43
  }
  const both=[-1,1].map(s=>{
    const thigh=limb(root,bib,[[-.146,0],[-.12,.065],[-.013,.087],[.22,.092],[.43,.088],[.676,.073],[.711,.069],[.713,0]])
    form(thigh,panel,[[.57,.0815],[.65,.078],[.71,.072]],20)
    form(thigh,yellow,[[.61,.081],[.627,.0805]],20)
    form(thigh,tan,[[.68,.066],[.84,.063],[.993,.054],[1.056,.043],[1.09,.021],[1.1,0]],24)
    const shin=limb(root,tan,[[-.092,0],[-.05,.039],[.04,.054],[.21,.054],[.33,.059],[.5,.049],[.696,.034],[.99,.031]])
    form(shin,cream,[[.636,.041],[.65,.043],[.81,.037],[1.04,.035],[1.063,0]],24)
    for(let [y,c] of [[.677,bib],[.724,yellow]])form(shin,c,[[y,.043],[y+.024,.042]],22)
    const foot=shoe(root,s)
    const sleeve=limb(root,yellow,[[-.21,0],[-.171,.049],[-.08,.065],[.14,.067],[.44,.062],[.675,.055],[.68,.01]],24)
    for(const [lo,hi,w,c] of [[.39,.455,.065,bib],[.455,.507,.063,yellow],[.507,.681,.062,bib]]){
      form(sleeve,c,[[lo,w],[hi,w-.003]],24)
    }
    form(sleeve,tan,[[.65,.052],[.865,.044],[1,.042],[1.09,.026],[1.12,0]],22)
    const fore=limb(root,tan,[[-.116,.012],[-.077,.033],[.035,.043],[.238,.048],[.523,.04],[.88,.028],[1.12,.026]],22)
    if(s===-1){
      form(fore,bib,[[.801,.032],[.893,.031]],18)
      box(fore,panel,-.026,.847,0,.018,.084,.038,.006)
    }
    const palm=group(root)
    oval3(palm,tan,-.012,.016,0,.053,.032,.037)
    for(let i=0;i<4;i++)oval3(palm,i===3?'#efaa84':tan,.008+i*.006,.035-i*.014,s*.012,.030,.012,.024).rotation.z=-.26
    oval3(palm,tan,.002,-.013,-s*.028,.028,.014,.013)
    return function update({seat,knee,ankle,pedal,pitch,upper,elbow,wrist,hand}){
      aim(thigh,seat,knee);aim(shin,knee,ankle);foot.position.copy(pedal);foot.rotation.z=pitch
      aim(sleeve,upper,elbow);aim(fore,elbow,wrist);palm.position.copy(hand)
      palm.rotation.z=Math.atan2(hand.y-wrist.y,hand.x-wrist.x)*.4
    }
  })
  function pose(t,angle,f,joy,road=false,turn=0){
    cycle.pose(angle,f,!road)
    const rig=skeleton(t,f,angle),{hip,shoulder,head,sides}=rig
    pelvis.position.copy(hip);aim(core,hip,shoulder,.477)
    aim(neck,shoulder,head.clone().add(vec(-.026,-.015,0)))
    face.pose(t,joy,road);face.root.position.copy(head)
    face.root.rotation.set(.12-.13*f+.017*sin(t*3.8),PI/2-turn,.021*cos(angle),'YXZ')
    both.forEach((update,i)=>update(sides[i]))
    return rig
  }
  return {root,pose}
}
