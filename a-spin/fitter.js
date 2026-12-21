import * as T from './three.js'
import {mesh,vec,group,shadow} from './garden.js'
import {sin,cos,PI,ease,clamp,TAU,stroke,oval,path,rect} from './paint.js'
import {hinge} from './rider.js'
import {ink,aim,limb,oval3,box,form,wire,rod,ring} from './atelier.js'

const denim='#275766',apron='#233347',shirt='#be6b38',skin='#e79e71',hair='#623e34',inkBlue='#192136',metal='#acb6b5',gold='#ffbc43',leather='#824534'
function fitterHead(p){
  const head=group(p)
  oval3(head,skin,0,.012,0,.113,.139,.116)
  oval3(head,hair,0,-.062,.017,.112,.1,.099)
  oval3(head,skin,0,-.001,.042,.109,.083,.089)
  const eyes=group(head)
  for(const s of [-1,1]){
    oval3(head,skin,s*.111,-.009,0,.02,.035,.024)
    oval3(head,hair,s*.098,.001,.025,.013,.063,.037)
    oval3(eyes,inkBlue,s*.048,0,.124,.01,.014,.006)
    oval3(eyes,'#fffbce',s*.048-.003,.004,.13,.003)
    wire(head,hair,.007,[s*.023,.035,.122],[s*.046,.041,.115],[s*.071,.036,.106])
    ring(head,inkBlue,.05*s,-.004,.132,.038,.004).rotation.y=s*.22
    rod(head,inkBlue,.003,[s*.087,.006,.124],[s*.113,.013,0])
    oval3(head,hair,.028*s,-.062,.127,.042,.016,.019).rotation.z=-s*.3
  }
  rod(head,inkBlue,.004,[-.015,0,.14],[.015,0,.14])
  oval3(head,skin,0,-.03,.138,.017,.02,.022)
  wire(head,'#fbd2a6',.004,[-.018,-.081,.117],[0,-.084,.119],[.02,-.078,.115])
  oval3(head,denim,0,.097,-.018,.128,.094,.143)
  form(head,'#2b5359',[[.051,.125,.135,0,-.006],[.057,.136,.144,0,-.006],[.093,.135,.146,0,-.006],[.098,.123,.139,0,-.006]])
  box(head,gold,-.068,.078,.123,.034,.026,.007,.003).rotation.y=-.5
  return {head,eyes}
}
function arm(p){
  const shoulder=limb(p,shirt,[[-.21,0],[-.163,.055],[.086,.078],[.64,.069],[.996,.061],[1.06,.045],[1.1,0]])
  const sleeve=limb(p,shirt,[[-.1,0],[0,.061],[.243,.065],[.3,.059]])
  form(sleeve,'#e7995a',[[.2,.067],[.215,.07],[.345,.064],[.35,.057]])
  form(sleeve,skin,[[.27,.05],[.41,.054],[.74,.04],[1.04,.032],[1.09,0]])
  const fist=group(p)
  oval3(fist,skin,0,0,0,.049,.043,.04)
  for(let i=0;i<4;i++)oval3(fist,skin,-.01,i*.015-.02,.021,.036,.012,.023)
  oval3(fist,skin,-.01,.03,.013,.039,.017,.02).rotation.z=.49
  return (start,point,side=-1)=>{
    const elbow=hinge(start,point,.308,.338,side)
    aim(shoulder,start,elbow);aim(sleeve,elbow,point)
    fist.position.copy(point)
  }
}
export function fitting(){
  const root=new T.Group(),p=group(root,1.31,0,-.27)
  p.rotation.y=-.81
  shadow(root,1.31,-.27,.78,.614)
  const body=group(p,0,.894,0)
  form(body,shirt,[[-.08,.18,.126],[.25,.176,.141],[.491,.205,.136],[.544,.166,.104],[.56,.055,.056]])
  form(body,apron,[[-.253,.198,.157],[.04,.193,.16],[.148,.193,.157]])
  box(body,apron,0,.275,.107,.285,.392,.098,.044)
  box(body,denim,0,.298,.157,.197,.122,.011,.009)
  box(body,shirt,.051,.375,.164,.012,.135,.008,.004).rotation.z=-.076
  for(const s of [-1,1]){
    rod(body,leather,.018,[s*.099,.404,.139],[s*.104,.545,.016])
    oval3(body,gold,s*.099,.429,.153,.011)
    const leg=group(p,s*.117,0,s*.061)
    form(leg,'#495362',[[.075,.074],[.11,.081],[.48,.082],[.7,.101],[.87,.106],[.94,.087]])
    oval3(leg,leather,0,.055,.035,.087,.06,.153)
    oval3(leg,inkBlue,0,.025,.037,.089,.024,.153)
  }
  oval3(body,skin,0,.568,0,.074,.119,.069)
  const {head,eyes}=fitterHead(body);head.position.set(0,.709,.026)
  const point=arm(root),hold=arm(root)
  const clipboard=group(root)
  box(clipboard,leather,0,0,0,.205,.267,.015,.005)
  box(clipboard,'#fff7d6',0,0,-.01,.185,.25,.006)
  box(clipboard,metal,0,.108,0,.09,.046,.027,.007)
  const finger=oval3(root,skin,0,0,0,.057,.013,.014)
  return {root,pose(t){
    const look=ease(1.16,2.93,t)*ease(5.97,5.29,t)
    const lean=.083+look*.235
    body.rotation.x=lean
    head.rotation.x=.183+.258*look+.056*sin(t*3)
    head.rotation.y=-.545+.33*look
    eyes.scale.y=.06+.94*ease(.03,.109,Math.abs(t%2.56-1.05))
    const a=body.localToWorld(vec(-.176,.445,0))
    const target=vec(1.065-.31*look,1.04+.066*sin(t*2.45)-.015*look,-.096+.063*look)
    point(a,target,1)
    finger.position.copy(target);finger.position.x-=.058;finger.position.y+=.018;finger.rotation.z=-.16
    const b=body.localToWorld(vec(.18,.442,0))
    const hand=vec(1.151-.063*look,.98+.028*sin(t*2.41),.169)
    hold(b,hand,1)
    clipboard.position.copy(hand);clipboard.position.y+=.1;clipboard.position.z-=.02
    clipboard.rotation.set(-.383,-.37,.09)
  }}
}
// A T-handle hex key and the fitter's right hand. The rider steps off the bike here.
export function adjust(){
  const root=new T.Group(),driver=group(root)
  rod(driver,metal,.005,[0,-.006,0],[0,.123,0])
  rod(driver,inkBlue,.011,[0,.071,0],[0,.132,0])
  rod(driver,denim,.018,[-.051,.124,0],[.123,.124,0])
  rod(driver,gold,.019,[-.052,.124,0],[-.036,.124,0])
  const reach=arm(root)
  const ticks=[.7,1.26,3.45,4]
  return {root,pose(t,f){
    const lift=1-ease(.02,.53,t)+ease(4.5,5.23,t)
    driver.position.set(.368-.01*f,.913+.03*f+ .425*lift,0)
    let turn=-.36
    for(let [i,k] of ticks.entries())turn+=(i<2?-1:1)*.99*(ease(k-.16,k+.1,t)-ease(k+.13,k+.365,t))
    driver.rotation.y=turn
    const p=driver.localToWorld(vec(.067,.124,0))
    reach(vec(.944,1.422+.312*lift,.032),p,1)
  }}
}

export function trace(fx,cam,W,H,pose,progress,opacity,color,ghost=false){
  if(opacity<=0||progress<=0)return
  function project(v){
    const a=v.clone().project(cam)
    return [(a.x+1)*W*.5,(1-a.y)*H*.5]
  }
  const s=pose.sides[1]
  const joints=[pose.hip,s.upper,s.elbow,s.hand].map(project)
  const u=Math.min(W,H)/610
  fx.save();fx.globalAlpha=opacity;fx.lineCap='round'
  fx.shadowColor='#0c162772';fx.shadowBlur=4*u
  if(ghost)fx.setLineDash([6*u,6*u])
  for(let k=0;k<3;k++){
    const p=clamp(progress*3-k)
    if(p<=0)break
    const [x,y]=joints[k],[X,Y]=joints[k+1]
    stroke(fx,color,u*3,x,y,x+(X-x)*p,y+(Y-y)*p)
  }
  fx.setLineDash([])
  for(let k=0;k<4;k++){
    let r=ease(k-.12,k+.14,progress*3)*u
    oval(fx,color,...joints[k],8*r);oval(fx,ghost?'#953e2c':'#135353',...joints[k],4.3*r)
  }
  fx.restore()
}
