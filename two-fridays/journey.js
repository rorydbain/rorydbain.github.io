import * as T from './three.js'
import {platform,arrival} from './platform.js'
import {railway,beach,coastSky,postcard} from './coast.js'
import {flat} from './flat.js'
import {person} from './couple.js'
import {bus,train} from './transport.js'
import {station} from './stations.js'
import {shadow,vec,group} from './garden.js'
import {horizon,river,crossing,avenue,theatre} from './london.js'
import {sin,PI,ease,clamp,mix} from './paint.js'

const scene=new T.Scene(),hemi=new T.HemisphereLight('#fffaf1','#dfdcff',1.8),sun=new T.DirectionalLight('#fff1d2',1.7),rim=new T.DirectionalLight('#ffbd71',1.25)
sun.position.set(-5,9,5);rim.position.set(3,6,-9)
scene.add(hemi,sun,rim)
const set=group(scene),props={}
const asset=(id,fn)=>props[id] ||= fn()
function framing(cam,eye,target,fov=36,minAspect=1){
  cam.position.set(...eye);cam.lookAt(...target)
  cam.fov=Math.min(76,360/PI*Math.atan(Math.tan(fov*PI/360)*Math.max(1,minAspect/cam.aspect)))
}
function atStation(day){
  const root=avenue(day)
  const building=station(day);building.position.z=-7
  root.add(building)
  return root
}
function light(day,indoor){
  hemi.color.set(day?'#fffaf1':indoor?'#ffe4d1':'#c6caff')
  hemi.groundColor.set(day?'#dfdcff':'#b39ed5')
  hemi.intensity=day?1.85:indoor?1.56:1.38
  sun.color.set(day?'#fff2de':indoor?'#ffe7c7':'#ffd1aa')
  sun.intensity=day?1.61:indoor?1.82:1.17
  rim.intensity=day?.63:1.37
  sun.position.set(-5,9,5)
}
export function journey(id,t,day,cam,g,fx,w,h){
  set.clear()
  const narrow=clamp((1.5-cam.aspect)/.95)
  const two=asset('pair',()=>[person(true),person(false)])
  const feet=asset('feet',()=>two.map(()=>shadow(set,0,0,.91,.6,.81)))
  for(const actor of two){
    actor.root.rotation.set(0,0,0)
    actor.style(day,id==='deal')
  }
  function place(i,pos,rot,walk,look=0,seconds=t,lean=0){
    const a=two[i],s=feet[i]
    set.add(a.root,s);a.root.position.copy(pos);a.root.rotation.y=rot
    a.pose(seconds,walk,look,false,lean)
    s.position.copy(pos);s.position.y+=.021
  }
  const isRail=['platform','kent','window','brake','arrive'].includes(id)
  function vehicle(x,doors=0,aboard=true){
    const v=isRail?asset('train',train):asset('bus',bus)
    set.add(v.root);v.root.position.x=x;v.pose(x,doors,day)
    for(let i=0;i<2;i++){
      const {root,pose}=two[i],s=i?-1:1
      if(!aboard){root.removeFromParent();continue}
      v.root.add(root)
      const turn=ease(.34,1.25,t)*ease(2.97,2.13,t)
      pose(t,0,s*(turn*.56-.055),true,-s*turn*.084)
      root.rotation.y=isRail?s*.125:PI/2
      if(isRail)root.position.set(2.16+.69*i,.92,.60)
      else root.position.set(4.67,2.32,i?.30:.92)
    }
  }
  const frame=(...args)=>framing(cam,...args)
  light(day,id==='theatre'||id==='deck')
  if(id!=='bridge'&&id!=='deal')horizon(g,w,h,day?'day':'city',t*16)
  if(id==='home'){
    const house=asset('flat',flat)
    set.add(house.root);house.pose(t,ease(.2,.81,t)*ease(2.31,1.78,t),!day)
    const u=Math.min(1,(t-.64)/(day?4.55:4.95))
    for(let i=0;i<2;i++){
      const v=u-i*.132*(1-ease(.3,.87,u)),s=i?-1:1
      if(v<-.044)continue
      const pos=house.route(v)
      pos.x-=s*.341*ease(.14,.42,v)
      place(i,pos,-PI/2*ease(.18,0,v),1,-.12+s*.52*ease(.54,.73,v)*ease(.99,.84,v),u*5.42)
    }
    const e=ease(.13,1,u)
    frame([mix(-3.15,day?1.06:-.18,e),mix(2.18,1.29,e),mix(9.2,9.56,e)],[0,mix(1.13,.97,e),mix(1.03,6.15,e)],mix(38,33,e),.71)
  }else if(id==='stop'||id==='platform'){
    const rail=isRail,door=rail?5.15:4.34,enter=rail?.24:.94
    set.add(asset(id+day,()=>rail?platform():avenue(day,true)))
    const open=(rail?1:ease(.15,.89,t))*ease(rail?2.97:3.88,rail?2.38:3.21,t)
    vehicle(rail?0:2.3*Math.max(0,t-3.62)**2,open,false)
    for(let i=0;i<2;i++){
      const v=(t-enter-.72*i)/1.55
      if(v>1.39)continue
      const p=clamp(v),inside=ease(.76,1.4,v),z=2.46-1.91*Math.min(v,1)
      const x=door-.75*(1-ease(-.46,.53,v))+i*.16-.08-1.12*inside
      const y=rail?1.10:mix(.11,.31,ease(.42,.69,p))
      place(i,vec(x,y,z),PI-.47*(1-ease(-.52,.51,v))+PI*.49*ease(.64,1.06,v),1,0,t*1.1)
    }
    const q=ease(0,rail?3.8:4.36,t)
    if(!rail)frame([mix(7.25,10.6,q),2.4+q,8.75+q*1.67],[3.55-.94*q,2.03,.58],36,.86)
    else frame([8.45+q*2.2,2.63+q,11.5],[4.74,3.1,.7],35,.86)
  }else if(id==='liverpool'||id==='pancras'){
    const u=t/(day?3.2:3.9),x=mix(-9,8,u)
    set.add(asset(id,()=>atStation(day)))
    vehicle(x)
    frame([x*.68+8,4.7+sin(u*PI)*1.56,22.3+u*2],[x*.54+1,6.31,-1.84],40,1.05)
  }else if(id==='deck'){
    const x=t*8-12
    sun.position.set(6,4,2)
    set.add(asset('liverpool',()=>atStation(false)))
    vehicle(x)
    frame([x+8.2-(.8-.56*narrow)*ease(0,3,t),3.85+.035*sin(3*t),1.39-.8*ease(0,3,t)],[x+4.67,3.805,.62],22,1.15)
  }else if(id==='bridge'){
    river(g,w,h,t)
    set.add(asset('bridge',crossing))
    const u=t/4.4,x=mix(-20,20,u)
    vehicle(x)
    frame([x+5-4*u,3.64+sin(u*PI)*2.1,19.3+7*u],[x+(1.5-3*u)*(1-narrow),4.72+u*1.87,0],37,1.02)
  }else if(id==='theatre'){
    set.add(asset('foyer',theatre))
    const u=ease(.52,4.64,t),walk=ease(2.66,1.52,t),turn=ease(2.12,3.21,t)*ease(5.14,4.32,t)
    for(let i=0;i<2;i++){
      const s=i?-1:1,x=-(.32-.04*u)*s
      const z=1.21+2.1*clamp((t-.22)/2.05)
      place(i,vec(x,0,z),s*(.08+turn*.12),walk,s*turn*.54,t,-s*.103*turn)
    }
    frame([mix(-2.11,.02,u),mix(2.68,1.52,u),mix(16.7+4*narrow,5.26,u)],[0,mix(3.75,1.487,ease(.3,4.38,t))-.65*sin(PI*u),mix(0,3.32,u)],mix(31.9,28,u),mix(1.1,1.3,u))
  }else if(id==='kent'||id==='window'){
    const coast=asset('railway',railway)
    const close=id==='window',x=close?35+16*t:-51+17*t
    set.add(coast.root);vehicle(x);coast.waves(t)
    sun.position.set(4,7,5)
    if(close){
      const u=ease(0,3.3,t)
      frame([x+3.14-u,.012*sin(t*4)+2.57,5.38-u*1.63],[x+2.5,2.42,.85],27,1.14)
    }else{
      const u=clamp(t/5)
      frame([x+25-u*17,6.55-3.63*u,23.2-9*u],[x+3.55+2.06*narrow,2.13,0],32,.94)
    }
  }else if(id==='brake'||id==='arrive'){
    const stop=asset('arrival',arrival),parked=id==='arrive'
    set.add(stop.root);stop.name.visible=parked
    if(!parked){
      const x=-17*(1-clamp(t/2.22))**2
      vehicle(x)
      frame([.3+x*.22,2.91,10.6],[2.28+x*.33,2.37,1],28,.9)
    }else{
      const u=ease(.43,3.71,t)
      vehicle(0,ease(.14,.73,t),false)
      for(let i=0;i<2;i++){
        const a=t-.83-i*.72
        if(a<-.76)continue
        const x=5.15+(i?1:-1)*.41*ease(.39,1.69,a)-.56*ease(-.2,-.73,a)
        place(i,vec(x,1.104,.94+a*1.15),.12,1,(i?-.54:.54)*ease(1.34,2.07,a))
      }
      frame([mix(8.16,6.2,u),mix(2.95,2.19,u),mix(12.9,10.74+1.13*narrow,u)],[6.61-(.27-.39*narrow)*u,2.47,2.52],30,1.45)
    }
  }else if(id==='deal'){
    const sea=asset('beach',beach);set.add(sea.root);sea.tide(t)
    coastSky(g,w,h,t);postcard(fx,w,h,t)
    sun.position.set(4,5,5);sun.color.set('#ffe5c8');rim.intensity=1.6
    const u=ease(.44,6.2,t),v=ease(2.9,5.35,t),walk=ease(2.7,1.85,t)
    const z=-1.46+Math.min(2.22,t)*1.1+.22*ease(2.22,2.72,t)
    for(let i=0;i<2;i++){
      const s=i?1:-1,look=ease(.26,1.25,t)*ease(4.82,3.42,t)
      place(i,vec(-.4-s*mix(.346,.284,v),0,z+(i?-.058:.088)),s*(.135+.046*v),walk,s*look*.52+.095,t,-s*(.045+.126*v))
      two[i].root.rotation.z=-s*v*.064
    }
    frame([mix(6.85,-.11,u),mix(2.68,1.36,u),mix(8.14,4.04-.85*narrow,u)],[mix(-2.36,-.4,u),mix(1.56,1.64-.23*narrow,u),mix(-1,z,u)],mix(42,34,u),mix(.95,.91,u))
  }
  return scene
}

// Assemble upcoming models between frames, while the previous scene is playing.
// Only the actor pair is shared across sets. No visible pose is touched here.
export function prepareJourney(renderer){
  const pending=[
    ()=>asset('pair',()=>[person(true),person(false)]).map(a=>a.root),
    ()=>asset('flat',flat).root,
    ()=>asset('bus',bus).root,
    ()=>asset('stoptrue',()=>avenue(true,true)),
    ()=>asset('pancras',()=>atStation(true)),
    ()=>asset('train',train).root,
    ()=>asset('platformtrue',platform),
    ()=>asset('railway',railway).root,
    ()=>asset('arrival',arrival).root,
    ()=>asset('beach',beach).root,
    ()=>asset('stopfalse',()=>avenue(false,true)),
    ()=>asset('liverpool',()=>atStation(false)),
    ()=>asset('bridge',crossing),
    ()=>asset('foyer',theatre)
  ]
  const done=new Set()
  function work(){
    const build=pending.shift()
    if(!build)return
    const models=build()
    if(models){
      for(const model of [models].flat())model.traverse(part=>{
        const map=part.material?.map
        if(!map||done.has(map))return
        done.add(map);pending.unshift(()=>{renderer.initTexture(map)})
      })
    }
    if(window.requestIdleCallback)requestIdleCallback(work,{timeout:250})
    else setTimeout(work,95)
  }
  setTimeout(work,350)
}
