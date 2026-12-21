import * as T from './three.js'
import {studio,prepareStudio} from './studio.js'
import {drive,prepareDrive} from './drive.js'
import {score} from './score.js'
import {clamp,ease,paper,rect} from './paint.js'

const $=q=>document.querySelector(q), film=$('#stage'),toggle=$('#toggle'),drawing=$('#models')
const g=$('#horizon').getContext('2d'),fx=$('#breeze').getContext('2d')
const sound=$('#sound'),music=score(sound)
const context=drawing.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
if(!context){
  film.querySelector('nav').hidden=true
  film.insertAdjacentHTML('beforeend','<p>This little film needs WebGL 2. Try opening it in Safari or Chrome with hardware acceleration on.</p>')
}else run()

function run(){
  const renderer=new T.WebGLRenderer({canvas:drawing,context,alpha:true,antialias:true})
  const cam=new T.PerspectiveCamera(36,1,.05,480)
  cam.rotation.order='YXZ'
  $('.paper').style.backgroundImage='url('+paper().toDataURL()+')'
  const scrub=$('#scrub'),length=Number(scrub.max)
  const story=[
    [0,'screen','Angus is riding on Zwift in a corner of his bedroom.'],
    [4.4,'trainer','His red and black Trek Domane AL is mounted on a KICKR.'],
    [10,'effort','He’s stretched out to reach the bars.'],
    [14,'driveway','Angus leaves home in his black Polo with the bike on top.'],
    [19.8,'doune','He passes the castle on his way to Doune.'],
    [25.8,'shop','He stops outside Roots Cycles in Doune.'],
    [31.3,'measure','A bike fitter watches Angus pedal and checks his reach.'],
    [37.3,'stem','The fitter brings the bars closer.'],
    [42.7,'better','His shoulders relax and his elbows soften.'],
    [50,'ride','Angus heads out for a spin in the hills.'],
    [57,'ride','A bike fit at Roots Cycles in Doune for Angus, from Rory.']
  ]
  let W,H,t=0,last,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,raf
  const review=location.hash==='#review'
  let announced
  function size(){
    const density=Math.min(2,window.devicePixelRatio,Math.sqrt(2190000/(innerWidth*innerHeight)))
    W=Math.round(innerWidth*density);H=Math.round(innerHeight*density)
    for(const el of [g.canvas,fx.canvas]){el.width=W;el.height=H}
    renderer.setSize(W,H,false);cam.aspect=W/H
  }
  function draw(){
    const i=story.findLastIndex(([start])=>start<=t),[start,id,caption]=story[i]
    if(announced!==i){$('#description').textContent=caption;announced=i}
    scrub.value=t
    scrub.style.setProperty('--amount',t/length*100+'%')
    fx.clearRect(0,0,W,H)
    const u=t-(id==='ride'?50:start)
    const drawShot=t>=14&&t<31.3?drive:studio
    const scene=drawShot(id,u,cam,g,fx,W,H,t)
    cam.updateProjectionMatrix();renderer.render(scene,cam)
    for (const cut of [14,31.3,50]){
      const d=Math.abs(cut-t)
      if(d<.34){
        fx.globalAlpha=1-ease(0,.34,d)
        rect(fx,cut===50?'#fff0cb':'#132233',0,0,W,H)
        fx.globalAlpha=1
      }
    }
  }
  function tick(now){
    if(last!=null)t=Math.min(length,t+Math.min(.15,(now-last)/1000))
    last=now;draw();music.tick(t)
    if(t===length){state();return}
    raf=requestAnimationFrame(tick)
  }
  function state(){
    cancelAnimationFrame(raf)
    film.classList.toggle('paused',paused);film.classList.toggle('ended',t===length)
    toggle.setAttribute('aria-label',t===length?'Replay':paused?'Play':'Pause')
    last=null
    const running=!paused&&t<length&&!document.hidden
    if(t<length)music.position(t,running)
    if(running)raf=requestAnimationFrame(tick)
  }
  function play(){
    if(t===length){t=0;paused=false}else paused=!paused
    state()
  }
  function seek(seconds){t=length*clamp(seconds/length);state();draw();return renderer.info.render}
  sound.onclick=()=>music.toggle(t)
  toggle.onclick=play
  scrub.oninput=()=>seek(Number(scrub.value))
  document.addEventListener('keydown',e=>{
    if(e.target===scrub&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key))e.preventDefault()
    if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();play()}
    if(e.key==='ArrowRight')seek(t+5)
    if(e.key==='ArrowLeft')seek(t-5)
    if(e.key==='Home')seek(0)
    if(e.key==='End')seek(length)
    if(e.key==='m')music.toggle(t)
  })
  document.addEventListener('visibilitychange',state)
  window.addEventListener('resize',()=>{size();draw()})
  size()
  if(review){paused=true;window.seek=seek}
  drawing.addEventListener('webglcontextrestored',()=>{draw();state()})
  draw();state()
  // Prepare the next set in the gaps between shots.
  if(!review) {
    const queue=['driveway','doune','shop','workshop','valley']
    const prepare=()=>{
      const part=queue.shift()
      if(part==='workshop'||part==='valley')prepareStudio(part)
      else prepareDrive(part)
      if(queue.length)setTimeout(idle,2100)
    }
    const idle=()=>window.requestIdleCallback?requestIdleCallback(prepare,{timeout:1150}):prepare()
    setTimeout(idle,1200)
  }
}
