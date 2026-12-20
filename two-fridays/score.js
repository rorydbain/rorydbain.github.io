// A small waltz for two journeys. The rising chimes turn forward one week,
// then the second half picks up the same tune in a higher key.
import {rng} from './paint.js'

function compose(){
  const cues=[],r=rng(91)
  const chords=[
    [48,55,60,64,71], [45,52,60,64,69], [41,53,57,60,67],
    [43,50,59,62,69], [40,52,55,59,67], [38,50,53,57,64]
  ]
  const bars=[
    [0,67,0,0,72,0,71],[1,69,0,64,0,0,0],
    [2,65,69,72,76,0,74],[3,71,0,0,67,0,0],
    [0,72,0,76,79,0,76],[4,74,71,0,67,0,0],
    [1,69,72,0,76,0,79],[2,77,0,76,72,0,69],
    [5,65,69,0,74,0,77],[3,76,0,74,71,67,0],
    [0,76,0,0,74,0,72],[4,71,67,0,64,0,0],
    [2,69,72,0,77,76,0],[3,74,0,69,67,0,71],
    [1,72,0,0,69,0,67],[2,65,0,69,72,0,0],
    [5,74,0,77,81,0,84],[3,83,79,0,74,0,71],
    [0,72,0,0,0,0,0]
  ]
  const note=(t,n,v,d,bright=0)=>cues.push({t,n,v,d,bright})
  function play(section,start,bar,transpose){
    section.forEach(([i,...melody],j)=>{
      const chord=chords[i],at=start+j*bar
      note(at,chord[0]+transpose,.114,2.5)
      const final=j===section.length-1
      if(final){
        for(let k=0;k<5;k++)note(at+.06*k,chord[k]+transpose,r(.061,.086),2.7)
        note(at+.3,84+transpose,.056,2.8,1)
      }
      for(let beat=0;beat<6;beat++){
        const t=at+beat*bar/6
        if(melody[beat])note(t,melody[beat]+transpose,r(.073,.103),beat%3?1.16:1.91,1)
        if(!final&&(beat%2===0||j>1&&j<15)){
          const index=[1,2,3,4,3,2][beat]
          note(t+r(.01,.024),chord[index]+transpose,r(.035,.053),1.56)
        }
      }
    })
  }
  play(bars,.12,2.26,0)
  play([2,3,4,5,6,7,8,9,10,11,12,13,14,15,0,1,2,16,17,18].map(i=>bars[i]),45.09,1.895,2)
  for(let i=0;i<7;i++)note(44.91+i*.31,[72,74,76,77,79,81,83][i],.06,1.5,1)
  for(const t of [1.13,1.61,2.09,44.91,45.22,45.53,45.84,46.15,46.46,46.77,75.79]){
    cues.push({t,d:t===75.79?.94:.32,v:.049,f:1640,type:'paper'})
  }
  for(const t of [13.24,20.08,31.62,57.49]){
    note(t,88,.033,.74,1);note(t+.209,84,.031,.96,1)
  }
  for(const t of [6.19,8.56]){
    for(let j=0;j<3;j++)cues.push({t:t+j*.144,d:r(.078,.158),v:.017,f:r(1330,2120),type:'trill'})
  }
  for(let t=35.6;t<42.5;t+=2.95)cues.push({t,d:3.4,v:.06,f:1260,type:'surf'})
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
    if(type==='paper'||type==='surf'){
      const fx=ctx.createBiquadFilter();fx.type='bandpass'
      fx.frequency.setValueAtTime(cue.f,start);fx.frequency.exponentialRampToValueAtTime(420,start+d);fx.connect(bus)
      const noise=ctx.createBufferSource();noise.buffer=buffer;noise.loop=true
      voice(noise,v,type==='surf'?1.2:.065,d,fx);return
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
    if(!active)ctx.suspend()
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
