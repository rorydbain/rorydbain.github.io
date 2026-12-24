import * as T from './three.js'
import {paper,ease,clamp,rect} from './paint.js'
import {kobe} from './kobe.js'
import {person} from './pair.js'
import {exterior,outdoors} from './outside.js'
import {indoors,inside} from './rooms.js'
import {titles,bill} from './posters.js'

const $=q=>document.querySelector(q)
const film=$('#stage'),toggle=$('#toggle'),models=$('#models')
const g=$('#horizon').getContext('2d'),fx=$('#breeze').getContext('2d')
const sound=$('#sound'),track=$('#track'),scrub=$('#scrub')
const duration=Number(scrub.max)
const story=[
  [0,'Kobe pricks up his ears at the ground-floor bay window.'],
  [4.1,'Dusk falls over Glasgow.'],
  [8.4,'Gregor and Heather walk out through the green door.'],
  [12.93,'They turn round to wave to Kobe.'],
  [16.15,'Kobe tilts his head.'],
  [19,'They walk together across Kelvinbridge at sunset.'],
  [25,'A sign lights the entrance to The Stand Comedy Club.'],
  [31,'A spotlight finds the microphone.'],
  [33.7,'Paddy Young. Will Sir Be Laughing Alone?'],
  [36.7,'Gregor and Heather are laughing together in the audience.'],
  [41,'Just Kobe. He has the whole sofa to himself.'],
  [45,'For Gregor and Heather. Two unreserved seats for Paddy Young, Will Sir Be Laughing Alone? Friday 19 March 2027 at The Stand Comedy Club, Glasgow. Doors at 6pm. Show at 7pm. Love, Rory x.']
]
let w,h,t=0,last,announced,raf,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,audible=false
const context=models.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
const renderer=context?new T.WebGLRenderer({canvas:models,context,alpha:true,antialias:true}):null
const cam=new T.PerspectiveCamera(36,1,.04,165)
cam.rotation.order='YXZ'
const actors=renderer?{dog:kobe(),couple:[person(true),person(false)]}:null
const review=location.hash==='#review'
$('.paper').style.backgroundImage='url('+paper().toDataURL()+')'
function size(){
  const density=Math.min(2,window.devicePixelRatio,Math.sqrt(2190000/(innerWidth*innerHeight)))
  w=Math.round(innerWidth*density);h=Math.round(innerHeight*density)
  for(const canvas of [g.canvas,fx.canvas]){canvas.width=w;canvas.height=h}
  cam.aspect=w/h
  renderer?.setSize(w,h,false)
}
function draw(){
  const i=story.findLastIndex(([start])=>start<=t)
  if(announced!==i){$('#description').textContent=story[i][1];announced=i}
  scrub.value=t
  scrub.style.setProperty('--amount',t/duration*100+'%')
  scrub.setAttribute('aria-valuetext',Math.floor(t)+' seconds of '+duration)
  fx.clearRect(0,0,w,h)
  if(t>45.69||!renderer){bill(fx,w,h,t-45);return}
  const scene=t<31?exterior(t,cam,g,fx,w,h,actors):indoors(t,cam,actors)
  renderer.render(scene,cam)
  titles(fx,w,h,t)
  for(const cut of [8.4,19,25,31]){
    const d=Math.abs(t-cut)
    if(d<.241){
      fx.globalAlpha=1-ease(0,.241,d)
      rect(fx,cut===31?'#230d21':'#21172e',0,0,w,h)
      fx.globalAlpha=1
    }
  }
}
function tick(now){
  if(last!=null)t=Math.min(duration,t+Math.min(.16,(now-last)/1000))
  last=now
  if(audible&&!track.paused&&track.readyState>=2&&Math.abs(track.currentTime-t)>.25)t=Math.min(duration,track.currentTime)
  draw()
  if(t>=duration){state();return}
  raf=requestAnimationFrame(tick)
}
function sync(){
  const running=audible&&!paused&&t<duration&&!document.hidden
  sound.setAttribute('aria-pressed',String(audible))
  sound.setAttribute('aria-label',audible?'Turn sound off':'Turn sound on')
  if(!running){track.pause();return}
  track.currentTime=t
  if(track.paused) track.play().catch(err=>{
    if(err.name==='AbortError')return
    audible=false;sync()
  })
}
function state(){
  cancelAnimationFrame(raf)
  film.classList.toggle('paused',paused);film.classList.toggle('ended',t===duration)
  toggle.setAttribute('aria-label',t===duration?'Replay':paused?'Play':'Pause')
  last=null
  sync()
  if(!paused&&t<duration&&!document.hidden)raf=requestAnimationFrame(tick)
}
function play(){
  if(t>=duration){t=0;paused=false}
  else paused=!paused
  state()
}
function seek(seconds){
  t=duration*clamp(seconds/duration);state();draw()
  if(renderer)return {calls:renderer.info.render.calls,triangles:renderer.info.render.triangles}
}
function toggleSound(){audible=!audible;sync()}
window.addEventListener('resize',()=>{size();draw()})
size()
if(!renderer){
  $('nav').hidden=true
  t=duration;draw()
}else{
  sound.onclick=toggleSound
  toggle.onclick=play
  scrub.oninput=()=>seek(Number(scrub.value))
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return
    if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();play()}
    if(e.target!==scrub){
      if(e.key==='ArrowRight')seek(t+5)
      if(e.key==='ArrowLeft')seek(t-5)
      if(e.key==='Home')seek(0)
      if(e.key==='End')seek(duration)
    }
    if(e.key==='m')toggleSound()
  })
  document.addEventListener('visibilitychange',state)
  if(review){paused=true;window.seek=seek}
  // A shared time link can cue a particular scene without spoiling the title.
  function cue(){
    const match=location.hash.match(/^#t=(\d+(?:\.\d+)?)$/)
    if(match){t=Math.min(duration,Number(match[1]));return true}
    return false
  }
  cue()
  window.addEventListener('hashchange',()=>{
    if(cue()){draw();state()}
  })
  models.addEventListener('webglcontextrestored',()=>{draw();state()})
  draw();state()
  if(!review){
    const sets=[()=>outdoors('river'),()=>outdoors('door'),()=>inside('stage'),()=>inside('audience'),()=>inside('sofa')]
    const load=()=>{sets.shift()();if(sets.length)setTimeout(idle,2900)}
    const idle=()=>window.requestIdleCallback?requestIdleCallback(load,{timeout:1000}):load()
    setTimeout(idle,1750)
  }
}
