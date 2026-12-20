import {score} from './score.js'
import {invitation} from './letter.js'
import * as T from './three.js'
import {paper,treePainting,clamp} from './paint.js'
import {tex} from './garden.js'
import {backdrop,wind} from './backdrop.js'
import {scenes} from './journey.js'

const $=q=>document.querySelector(q), stage=$('#stage'),toggle=$('#toggle')
const showCard=invitation($('#gift'),$('#landscape'))
const drawing=$('#models')
const context=drawing.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
if(!context){
  // The present remains readable in browsers without 3D acceleration.
  $('#stage nav').hidden=true
  showCard(6.5)
}else{
  runFilm(context)
}
function runFilm(context){
  const renderer=new T.WebGLRenderer({canvas:drawing,context,alpha:true,antialias:true})
  const cam=new T.PerspectiveCamera(36,1,.08,260)
  cam.rotation.order='YXZ'
  const sky=backdrop($('#horizon')),breeze=wind($('#breeze'))
  $('.paper').style.backgroundImage='url('+paper().toDataURL()+')'
  const length=45.5
  const sound=$('#sound'),music=score(sound)
  sound.onclick=()=>music.toggle(t)
  let W,H,t=0,last,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,raf
  function size(){
    const density=Math.min(2,window.devicePixelRatio,Math.sqrt(2350000/(innerWidth*innerHeight)))
    W=Math.round(innerWidth*density);H=Math.round(innerHeight*density)
    for(const el of [$('#horizon'),$('#breeze')]){el.width=W;el.height=H}
    renderer.setSize(W,H,false);cam.aspect=W/H
  }
  function draw(){
    let shot=scenes[0]
    for(const s of scenes)if(t>=s.start)shot=s
    const {scene,pose}=shot.instance ||= shot.create()
    let [h,p]=pose(t-shot.start,W/H,cam)
    cam.updateProjectionMatrix()
    sky(t,shot.id,W,H,h,p);renderer.render(scene,cam)
    breeze(t,shot.id,W,H,shot.id==='bridge'?0:1)
    showCard(t-39)
  }
  function tick(now){
    if(last!=null)t=Math.min(length,t+Math.min(.09,(now-last)/1000))
    last=now;draw();music.tick(t)
    if(t===length){state();return}
    raf=requestAnimationFrame(tick)
  }
  function state(){
    cancelAnimationFrame(raf)
    stage.classList.toggle('paused',paused);stage.classList.toggle('ended',t===length)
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
  toggle.onclick=play
  document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='BUTTON'&&!e.target.closest('#gift')){e.preventDefault();play()}})
  document.addEventListener('visibilitychange',state)
  window.addEventListener('resize',()=>{size();draw()})
  size()
  if(location.hash==='#review'){
    paused=true
    window.seek=seconds=>{t=length*clamp(seconds/length);state();draw();return renderer.info.render}
  }
  drawing.addEventListener('webglcontextrestored',()=>{draw();state()})
  draw();state()

  // Prepare the next view a few assets at a time, away from the cuts.
  if(location.hash!=='#review'){
    const prep=[]
    for(const type of ['lime','oak','apple','pink']){
      for(let i=1;i<=3;i++){
        prep.push(()=>renderer.initTexture(tex(treePainting(type,i))))
        if(type!=='lime')prep.push(()=>renderer.initTexture(tex(treePainting(type,i,true))))
      }
    }
    for(const shot of scenes.slice(1)){
      prep.push(()=>{shot.instance ||= shot.create()})
      prep.push(()=>{
        const camera=cam.clone()
        const {scene,pose}=shot.instance
        pose(0,W/H,camera);camera.updateProjectionMatrix()
        const maps=new Set()
        scene.traverse(m=>{if(m.material?.map)maps.add(m.material.map)})
        for(const map of maps)prep.unshift(()=>renderer.initTexture(map))
        renderer.compile(scene,camera)
      })
    }
    function prepare(){
      const job=prep.shift()
      if(!job)return
      if(window.requestIdleCallback)requestIdleCallback(()=>{job();prepare()},{timeout:125})
      else setTimeout(()=>{job();prepare()},54)
    }
    setTimeout(prepare,270)
  }
}
