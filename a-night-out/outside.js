import * as T from './three.js'
import {PI,clamp,ease,mix} from './paint.js'
import {shot, set, twilight} from './design.js'
import {shadow} from './garden.js'
import {opposite} from './opposite.js'
import {tenement} from './tenement.js'
import {bridge} from './bridge.js'
import {club} from './club.js'

const sets=new Map()
const make={flat:tenement,river:bridge,door:club}
export function outdoors(key){
  if(sets.has(key))return sets.get(key)
  const scene=set('#f9f4ff','#e1b5b4',key==='door'?1.29:1.75,'#ffe0bb',[-5,7,5],1.61,'#ffb969',1.45)
  if(key!=='flat')scene.fog=new T.FogExp2(key==='door'?'#27243e':'#c48f93',key==='door'?.022:.015)
  const place=make[key](scene)
  if(key==='flat')place.street=opposite(scene)
  const feet=[0,1].map(()=>shadow(scene,0,0,1.08,.72,.69,.018))
  const item={scene,place,feet}
  sets.set(key,item)
  return item
}
function neighbourhood({scene,feet},couple,fn){
  couple.forEach(({root,pose},i)=>{
    scene.add(root)
    const [x,z,rot,time,walk,look=0,tilt=0,wave=0,laugh=0]=fn(i)
    root.position.set(x,0,z)
    root.rotation.y=rot
    feet[i].position.set(x,.015,z)
    feet[i].rotation.z=rot
    pose(time,walk,look,false,tilt,wave,laugh)
  })
}
function home(s,t,cam,couple,dog){
  const {scene,place}=s
  place.street.visible=t>=12.93&&t<16.15
  const [x,y,z]=place.window
  scene.add(dog.root)
  dog.root.position.set(x,y+.005,z);dog.root.rotation.y=.18
  place.pose(ease(7.21,8.31,t)-ease(10,11.05,t),t)
  const wave=ease(13.13,13.8,t)*ease(16.13,15.66,t)
  const face=ease(12.58,13.54,t)
  neighbourhood(s,couple,i=>{
    // Gregor steps out first. They stop side by side and turn to Kobe.
    const d=Math.max(0,t-7.9-.6*(1-i))
    const speed=1.24, travel=i?5.95:5.24
    const pause=ease(travel/speed-.22,travel/speed+.18,d)
    const X=(i?-.33:.33)*ease(.76,3.98,d)
    const Z=-1.05+Math.min(d*speed,travel)
    const turn=Math.atan2(x-X,z-Z)
    return [X,Z,mix(.11*(1-2*i),turn,face),t*1.13,clamp(d*4)*(1-pause),
      (i?1:-1)*.26*ease(10,12,t)*(1-face), (i?-.043:-.009)*face,wave*(i?1:.92),.27*wave]
  })
  if(t<8.4){
    const f=ease(3.12,7.53,t),v=ease(.25,4.2,t)
    const start=1.59+.29*v
    const distance=Math.exp(mix(Math.log(start),Math.log(25.6),f))
    // Move the eye and the focal point together as the bay recedes.
    const q=(distance-start)/(25.6-start)
    shot(cam,[mix(x+.18+.49*v,1.95,q),mix(y+.588+.65*v,5.75,q),distance+z],
      [mix(x+.048,-1.53,q),mix(y+.451,6.69,q),mix(1.17,.23,q)],
      mix(1.135+.155*v,17.4,q),mix(.84+.16*v,11,q))
    dog.pose(t,{look:-.48+.85*ease(.62,1.21,t)-.45*ease(2.94,3.5,t)+f*.48,tilt:.21*ease(.62,1.32,t)-.35*ease(2.13,2.77,t),pant:ease(1.3,1.89,t),pitch:.03+.12*v-.09*f,wag:1.3})
  }else if(t<12.93){
    const f=clamp((t-8.4)/4.5)
    shot(cam,[-.62+f*.6,1.31-.23*f,5.55+f*3.64],[0,1.148-.14*f,f*4.68],2.958-.43*f,1.953-.185*f)
    dog.pose(t,{look:.7,pitch:.036,wag:1})
  }else if(t<16.15){
    const f=ease(12.9,16.15,t)
    shot(cam,[-4.16+1.4*f,1.96-.26*f,2.1+.85*f],[0,1.019-.041*f,4.58],2.51-.208*f,2.859-.088*f)
    dog.pose(t,{look:.8,pitch:.03})
  }else{
    const f=ease(16.1,19,t)
    shot(cam,[x+1.48-.72*f,y+1.01-.18*f,z+1.62],[x+.064,y+.454,z+.105],1.32-f*.28,1-f*.18)
    dog.pose(t,{look:.62-.36*f,tilt:-.32*ease(16.64,17.13,t)+.45*ease(17.76,18.3,t),pitch:.066+.059*f,wag:1.65,pant:ease(16.52,17.34,t)})
  }
}
function walk(s,t,cam,couple){
  const x=-3.6+t*1.2,f=ease(0,5.78,t)
  const glance=ease(1.48,2.38,t)*ease(5.02,4.1,t)
  // Heather is a half step behind and nearer the camera, so their faces
  // stay separated as we round the lamp and see the pair from the front.
  neighbourhood(s,couple,i=>{
    const laugh=ease(i?2.16:2.55,i?2.83:3.18,t)*ease(5.38,4.45,t)
    return [x+(i?.29:-.27),i?-.34:.34,PI/2-.074,t*1.105,.98,
      (i?-.91:.53)*glance-.088, (i?-.17:.155)*glance,0,.78*laugh]
  })
  shot(cam,[x+2.18+2.3*f,1.94-.48*f,5.84-2.67*f],[x,1.33-.22*f,0],3.54-.94*f,2.54-.58*f)
  s.place(t,cam)
}
function arrive(s,t,cam,couple) {
  const f=ease(.4,5.95,t),wide=clamp((cam.aspect-.48)/1.07)
  const d=4.8-.67*t
  neighbourhood(s,couple,i=>[(i?-.36:.36)*(1+.4*(1-f)),d+(i?.09:-.11),PI+(i?.072:-.072),t*.92, .63*ease(6,5.18,t),(i?1:-1)*.073,.28*ease(1.87,3.67,t),0,0])
  shot(cam,[mix(-.46,2.48,f),mix(1.42,2.5,f),mix(8.35,13.41,f)],
    [0,mix(1.405,3.4+.12*wide,f),mix(d,0,f)],mix(3.43,9.12,f),mix(2.55,6.25,f))
}
export function exterior(t,cam,g,fx,w,h,actors){
  const key=t<19?'flat':t<25?'river':'door',s=outdoors(key)
  twilight(g,w,h,t,key==='door')
  if(key==='flat')home(s,t,cam,actors.couple,actors.dog)
  else if(key==='river')walk(s,t-19,cam,actors.couple)
  else arrive(s,t-25,cam,actors.couple)
  return s.scene
}
