import {gift} from './gift.js'
import {loch} from './loch.js'
import {fitting,adjust,trace} from './fitter.js'
import {bike} from './bike.js'
import * as T from './three.js'
import {racer,skeleton} from './rider.js'
import {room} from './room.js'
import {rect,oval,stroke,ease,mix,sin,cos,TAU,PI,clamp,rng} from './paint.js'
import {vec,group} from './garden.js'

function frame(cam,pos,target,height,width){
  cam.position.set(...pos);cam.lookAt(...target)
  const D=cam.position.distanceTo(vec(...target))
  const f=Math.max(height,width/cam.aspect)
  cam.fov=360/PI*Math.atan(f/(2*D))
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
const scene=new T.Scene()
const sun=new T.DirectionalLight('#fff3db',1.68),back=new T.DirectionalLight('#ffda93',1.65)
const fill=new T.HemisphereLight('#fff8ef','#dedaf4',1.74)
scene.add(sun,back,fill)
const objects=group(scene),cache={}
const get=(key,fn)=>cache[key]??=fn()
const random=rng(29)
const motes=Array.from({length:62},()=>[random(),random(),random(.37,1.85)])
function dust(g,w,h,t){
  for(let [x,y,s] of motes)oval(g,'#fffacf65',w*((x+.006*t*s)%1),h*((y+.013*t*s+.023*cos(t+x*77))%1),s*h/870)
}

export function prepareStudio(key) {
  if(key==='valley')get('valley',loch)
  if(key==='workshop'){
    get('shop',()=>room(true));get('helper',fitting)
    get('tool',adjust);get('stand',bike)
  }
}

export function studio(shot,t,cam,g,fx,w,h,clock) {
  objects.clear()
  const slim=clamp((1.32-cam.aspect)/.9)
  const outside=shot==='ride',home=clock<14, angus=get('angus',racer)
  let a=TAU*(clock*1.28+.14),f=0,joy=.12,turn=.095
  objects.add(angus.root)
  sun.position.set(4,7,4);back.position.set(-6,4,-5)
  rect(g,'#cfcaab',0,0,w,h)
  if(!outside){
    const set=get(home?'home':'shop',()=>room(!home))
    objects.add(set.root);set.update(clock,a)
    dust(fx,w,h,clock)
  }
  if(shot==='screen'){
    const e=ease(0,4.35,t)
    frame(cam,[-.67-e*.93,1.87-.14*e,.58+e*.6],[1.32-.37*e,1.36-.15*e,-.02],.93+.53*e,1.375+.3*e)
    joy=.43-e*.35
  }else if(shot==='trainer'){
    const e=ease(0,3,t)
    frame(cam,[-.68+.81*e,.44+.4*e,2.38+.63*e],[-.293+.36*e-slim*.061*(1-e),.32+.51*e,0],.788+1.239*e,1.276+.838*e-slim*.308*(1-e))
  }else if(shot==='effort'){
    const e=ease(0,3.3,t)
    frame(cam,[1.91-.527*e,1.496+.156*e,1.23-.42*e],[.321,1.283+.167*e,.032],1.019-.421*e,.75-.259*e)
    turn=.15+ease(1.12,2.8,t)*.409;joy=.06+.26*ease(1,3,t)
  }else if(shot==='measure'){
    const helper=get('helper',fitting)
    objects.add(helper.root);helper.pose(t)
    frame(cam,[1.13-1.41*ease(0,6,t),1.38,3.63],[.395,.89,0],2.19,2.72)
    turn=.16
  }else if(shot==='stem'){
    f=ease(1.57,3.73,t)
    const tool=get('tool',adjust),mount=get('stand',bike)
    objects.remove(angus.root);objects.add(tool.root,mount.root)
    mount.pose(.12,f,true);tool.pose(t,f)
    frame(cam,[.931-.51*ease(0,5.4,t),1.366,.737],[.399,.906,.034],.641,.728)
    return scene
  }else if(shot==='better'){
    f=ease(1.25,3.58,t)
    frame(cam,[.107,.87,3.4],[ .067,.901,0],2.067,2.15)
    turn=.08+.68*ease(4,6,t);joy=.1+.9*f
  }else if(shot==='ride'){
    const view=get('valley',loch)
    objects.add(view.root)
    const panorama=ease(.25,5.41,t),show=ease(5.25,7.77,t)
    const portrait=cam.aspect<1.065
    turn=.08+.75*ease(.2,1.87,t)*ease(4.12,2.26,t)+.904*ease(11.38,13.54,t)
    f=1;joy=1;a=TAU*(.121+t*1.363)
    const height=mix(1.07,2.24,panorama)+show*(portrait?2.04:.57)
    const width=mix(.934,2.23,panorama)+show*(portrait?.18:2.16)
    const span=Math.max(height*cam.aspect,width)
    const tx=mix(.251,.084,panorama)-(portrait?0:span*.212*show)
    const ty=mix(1.33,.962,panorama)+show*(portrait?Math.max(height,width/cam.aspect)*.128:.092)
    frame(cam,[tx+mix(1.67,.361,panorama)-show*.019,mix(1.475,.795,panorama),mix(1.24,3.83,panorama)],
      [tx,ty,0],height,width)
    view.paint(g,fx,w,h,t,cam,.85*TAU*t*1.363,show)
    gift(fx,w,h,t,portrait)
  }
  const rig=angus.pose(clock,a,f,joy,outside,turn)
  if(shot==='better'){
    trace(fx,cam,w,h,skeleton(clock,0,a),1,ease(4.7,2.96,t)*.83,'#ff9a73',true)
    trace(fx,cam,w,h,rig,ease(.67,1.9,t),ease(5.58,4.59,t),'#ecffc9')
  }
  if(shot==='measure')trace(fx,cam,w,h,rig,ease(1.68,3.17,t),ease(5.99,5.03,t),'#ff9767',true)
  return scene
}
