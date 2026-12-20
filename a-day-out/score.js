// A little original 6/8 tune. Schedule a short distance ahead so the film can
// stop on a frame, go into the background or start again without losing time.
import {rng,PI} from './paint.js'

const harmony=[
  [50,57,62,66],[47,54,59,62],[43,55,59,62],[45,52,57,61],
  [50,57,62,66],[43,55,59,62],[45,52,57,61],
  [50,57,62,66],[47,54,59,62],[43,50,59,62],[45,52,57,61],
  [42,54,57,62],[43,50,55,59],[40,52,55,59],[45,52,57,64],
  [47,54,59,62],[43,50,55,59],[50,57,62,66],[45,52,57,61],
  [43,50,55,59],[50,57,62,66]
]
const air=[
  [78,0,76,74,0,69],[71,0,74,78,0,0],[79,0,78,76,74,71],[73,0,0,69,0,0],
  [74,0,69,66,0,0],[67,71,74,0,0,0],[73,76,0,69,0,0],
  [66,69,74,76,0,78],[74,0,71,69,0,66],[67,71,74,79,0,78],[76,0,73,69,0,0],
  [74,0,76,78,81,0],[79,0,78,74,0,71],[76,0,79,83,0,81],[76,0,73,69,0,0],
  [71,0,74,78,0,74],[79,0,78,76,74,71],[69,0,66,74,0,0],[73,0,69,0,0,0],
  [67,71,74,79,0,76],[74,0,0,0,0,0]
]
function compose(){
  const cues=[],r=rng(496)
  function add(t,n,v,d,bright=0){
    cues.push({t,n,v,d,bright})
  }
  harmony.forEach((chord,i)=>{
    const start=i*2.2+.08,beat=2.2/6
    add(start,chord[0]-12,.122,2.4)
    for(let j=0;j<6;j++){
      const t=start+beat*j
      const tune=air[i][j]
      if(tune)add(t,tune,r(.081,.105),j===0||j===3?1.87:1.04,1)
      if(i===20){
        if(j<5)add(start+.058*j,[50,57,62,66,81][j],.092,2.1,j===4)
      }else if(j===0||j===3||i>2&&i<17||i===19){
        add(t+r(.011,.026),chord[[0,1,2,3,2,1][j]],j===0?.077:r(.035,.056),1.53)
      }
    }
  })
  for(const t of [1.22,2.24,3.29,4.34,5.35,8.08,40.86,42.15,43.48,44.24]){
    cues.push({t,d:t>7?.54:.27,v:.055,f:1640,type:'paper'})
  }
  for(const t of [7.32,10.05,15.46,26.24,29.43,31.9,35.8]){
    for(let j=0;j<3;j++)cues.push({t:t+j*.144,d:r(.078,.158),v:.017,f:r(1330,2120),type:'trill'})
  }
  return cues.sort((a,b)=>a.t-b.t)
}

export function score(button){
  const events=compose()
  let ctx,bus,buffer,enabled=false,index=0,active=false
  const playing=new Set()
  function note(cue,start){
    const {d,v,n,bright,type}=cue
    function voice(source,level,attack,decay,out=bus){
      const gain=ctx.createGain(),a=gain.gain
      source.connect(gain);gain.connect(out)
      a.setValueAtTime(.00001,start)
      a.linearRampToValueAtTime(level,start+attack)
      a.exponentialRampToValueAtTime(.00001,start+decay)
      playing.add(source);source.onended=()=>playing.delete(source)
      source.start(start);source.stop(start+decay+.02)
    }
    if(type==='paper'){
      const fx=ctx.createBiquadFilter();fx.type='bandpass'
      fx.frequency.setValueAtTime(cue.f,start);fx.frequency.exponentialRampToValueAtTime(420,start+d);fx.connect(bus)
      const noise=ctx.createBufferSource();noise.buffer=buffer
      voice(noise,v,.065,d,fx);return
    }
    if(type==='trill'){
      const osc=ctx.createOscillator(),freq=osc.frequency
      freq.setValueAtTime(cue.f,start);freq.linearRampToValueAtTime(cue.f*1.29,start+d*.32)
      freq.linearRampToValueAtTime(cue.f*.9,start+d);voice(osc,v,.018,d);return
    }
    const freq=440*2**((n-69)/12)
    for(let j=1;j<=3;j++){
      const part=ctx.createOscillator();part.frequency.value=freq*[0,1,2.002,bright?3.014:3.006][j]
      voice(part,v*[0,1,bright?.23:.33,.092][j],j===1?.018:.007,d*[0,1.3,.7,.39][j])
    }
  }
  function stop(){
    if(!ctx)return
    for(const src of playing){try{src.stop()}catch{}}
    playing.clear()
  }
  function position(t,running) {
    active=running
    if(!enabled)return
    stop();index=events.findIndex(c=>c.t>=t-.045)
    if(index<0)index=events.length
    if(!active && t<45.5)ctx.suspend()
    else if(ctx.state==='suspended')ctx.resume()
  }
  function tick(t){
    if(!enabled||!active||ctx.state!=='running')return
    while(index<events.length&&events[index].t<t+.18){
      const next=events[index++]
      if(next.t>=t-.13)note(next,ctx.currentTime+Math.max(.006,next.t-t))
    }
  }
  function toggle(t){
    if(!ctx){
      ctx=new AudioContext()
      bus=ctx.createGain();bus.gain.value=.54;bus.connect(ctx.destination)
      const tail=ctx.createConvolver(),r=rng(481),length=Math.round(ctx.sampleRate*1.38)
      const ir=ctx.createBuffer(2,length,ctx.sampleRate)
      for(let j=0;j<2;j++){
        const data=ir.getChannelData(j)
        for(let i=0;i<length;i++)data[i]=r(-1,1)*(1-i/length)**3
      }
      tail.buffer=ir
      const wet=ctx.createGain();wet.gain.value=.24
      bus.connect(tail);tail.connect(wet);wet.connect(ctx.destination)
      buffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
      const data=buffer.getChannelData(0)
      for(let i=0;i<data.length;i++)data[i]=r(-1,1)
    }
    enabled=!enabled
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',enabled?'Turn sound off':'Turn sound on')
    if(!enabled){stop();ctx.suspend()}
    else {ctx.resume();position(t,active)}
  }
  return {toggle,position,tick}
}
