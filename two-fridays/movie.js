import * as T from './three.js'
import {score} from './score.js'
import {calendar} from './calendar.js'
import {clamp,ease,paper,rect} from './paint.js'
import {journey,prepareJourney} from './journey.js'
import {stageShow} from './stage.js'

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
  const pages=calendar(), scrub=$('#scrub'), length=Number(scrub.max)
  const secondFriday=44
  const story=[
    [0,'date'],[4.8,'home'],[10,'stop'],[14,'pancras'],[17.2,'platform'],[21,'kent'],
    [26,'window'],[29.2,'brake'],[31.5,'arrive'],[35.7,'deal'],
    [secondFriday,'date'],[48.6,'home'],[54.2,'stop'],[58.6,'liverpool'],[62.5,'deck'],
    [65.6,'bridge'],[70,'theatre'],[75.2,'pride']
  ]
  const cut=new Set([4.8,17.2,35.7,secondFriday,48.6,70,75.2])
  let W,H,t=0,last,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,raf
  const review=location.hash==='#review'
  const sceneDescription={
    date:'The pages of a January 2027 calendar turn.',
    home:'Becca and Rory step out from beneath the stairs and walk up the path.',
    stop:'They board a red double-decker.',
    pancras:'The bus passes St Pancras.',
    platform:'They board a high-speed train.',
    kent:'The train runs between chalk cliffs and the sea.',
    window:'They exchange smiles through the carriage window.',
    brake:'The train slows to a stop.',
    arrive:'They step onto the platform at Deal.',
    deal:'A postcard from Deal. Friday 8th to Saturday 9th of January.',
    liverpool:'The 149 passes Liverpool Street.',
    deck:'They have the front seats upstairs.',
    bridge:'They cross London Bridge, looking out towards Tower Bridge.',
    theatre:'They pause at the glowing entrance to the Bridge Theatre.',
    pride:'The curtain rises on Pride The Musical. Friday 15 January 2027 at 19:30 GMT.'
  }
  let announced
  function size(){
    const density=Math.min(2,window.devicePixelRatio,Math.sqrt(2190000/(innerWidth*innerHeight)))
    W=Math.round(innerWidth*density);H=Math.round(innerHeight*density)
    for(const el of [g.canvas,fx.canvas]){el.width=W;el.height=H}
    renderer.setSize(W,H,false);cam.aspect=W/H
  }
  function draw(){
    const i=story.findLastIndex(([start])=>start<=t),[start,id]=story[i],u=t-start,next=story[i+1]?.[0]
    if(announced!==i){
      $('#description').textContent=sceneDescription[id]
      announced=i
    }
    scrub.value=t
    scrub.style.setProperty('--amount',t/length*100+'%')
    fx.clearRect(0,0,W,H)
    let scene
    if(id==='date'){
      pages.pose(u,W/H,cam,t>=secondFriday,g,W,H);scene=pages.scene
    }else if(id==='pride'){
      stageShow(g,W,H,u)
    }else {
      scene=journey(id,u,t<secondFriday,cam,g,fx,W,H)
    }
    if(scene){
      cam.updateProjectionMatrix();renderer.render(scene,cam)
    }else renderer.clear()
    if(cut.has(start)&&u<.36||cut.has(next)&&next-t<.32){
      fx.globalAlpha=cut.has(start)&&u<.36?ease(.36,0,u):ease(.32,0,next-t)
      rect(fx,start===35.7||next===35.7?'#ffebc5':'#130e28',0,0,W,H)
      fx.globalAlpha=1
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
  if(!review)prepareJourney(renderer)
}
