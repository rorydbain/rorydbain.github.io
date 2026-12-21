// 'Over the Teith', a little original air in D. The first phrase keeps
// reaching for a high A. On the open road it gets there on the downbeat.
import {rng,TAU,sin} from './paint.js'

function compose(){
  const cues=[],r=rng(419)
  const add=(type,t,n,v,d,pan=0)=>cues.push({type,t,n,v,d,pan})
  const tuning={
    D:[38,45,50,54,57,62], G:[43,50,55,59,62,69], Bm:[47,54,57,62,66,69],
    A:[45,52,57,61,64,69], F:[42,49,54,57,62,66], Em:[40,47,52,55,59,62],
    Asus:[45,52,55,57,62,64]
  }
  // Six quavers per bar, with slightly delayed upstrokes. The lower
  // strings ring on under the melody. Zeroes leave the hand at rest.
  function line(start,end,bars,mode){
    const length=(end-start)/bars.length
    const soft=mode==='quiet',bright=mode==='road',lilt=mode==='drive'||bright
    bars.forEach(([h,...tune],i)=>{
      const startBar=start+i*length,chord=tuning[h]
      const pattern=i%2?[0,3,2,1,4,3]:[0,2,4,1,3,2]
      const rest=soft&&i>=3
      for(let k=0;k<6;k++){
        const t=startBar+length/6*(k+[0,.044,.006,.0,.043,-.013][k])
        const strong=k%3===0
        const n=tune[k]
        if(n){
          const volume=(soft?.068:bright?.108:.092)*r(.88,1.04)
          const held=tune[k+1]?1.1:strong?2.64:1.86
          add('keys',t,n,volume,held,.09)
          if(bright&&strong)add('chime',t+.018,n+12,.023,1.38,.29)
        }
        if(rest&&!strong)continue
        const bass=k===0,level=(bass?.113:strong?.078:.065)*(soft?.78:1)
        const picked=chord[pattern[k]]
        add('guitar',t+r(.004,.018),picked,level*r(.93,1.06),bass?2.78:1.48,bass?-.08:-.29)
        if(strong&&lilt){
          for(let s=2;s<=(bright?5:4);s++){
            add('guitar',t+s*.012,chord[s],r(.018,.031),1.25,.25)
          }
          add('pulse',t,99,.056,.32)
        }
        if(lilt&&k%3===2)add('brush',t,5300,.028,.16,-.27)
      }
    })
  }

  line(.09,14,[
    ['Bm',0,0,62,66,0,64],['G',62,0,0,59,0,0],
    ['D',57,0,62,66,0,69],['A',64,0,0,0,0,61],
    ['Bm',62,0,66,69,0,71],['G',67,0,66,62,0,59],
    ['Em',64,0,0,62,59,0],['Asus',57,0,0,0,64,67]
  ],'home')
  line(14,31.5,[
    ['D',66,0,69,74,0,73],['G',71,0,69,67,0,62],
    ['D',66,69,0,74,76,78],['A',76,0,0,73,0,69],
    ['Bm',71,0,0,69,66,62],['G',67,0,71,74,0,76],
    ['F',78,0,76,74,69,0],['A',73,0,71,69,0,64],
    ['G',67,0,66,62,0,59],['A',61,0,64,0,0,0]
  ],'drive')
  line(31.5,42.75,[
    ['D',62,0,0,57,0,0],['G',59,0,62,67,0,0],
    ['Bm',66,0,62,59,0,54],['Asus',57],['Em',0,0,59,64],['A',61,0,0,0,64,69]
  ],'quiet')
  line(42.75,50,[
    ['G',71,0,69,67,0,62],['F',66,0,64,62,0,57],
    ['Em',59,62,64,67,0,71],['A',73,0,69,71,73,76]
  ],'lift')
  line(50,60.5,[
    ['D',81,0,78,76,74,69],['G',71,0,74,79,0,78],
    ['D',74,0,69,74,76,78],['A',76,0,0,73,0,69],
    ['Bm',74,0,73,71,66,62],['G',67,0,71,74,0,69]
  ],'road')
  line(60.5,62.25,[['A',73,0,71,69,64,0]],'close')
  for(const [i,n] of tuning.D.entries())add('guitar',62.25+i*.04,n,.078,2.6,-.19)
  for(const [i,n] of [62,66,69,74,81].entries())add('keys',62.25+i*.13,n,.076-i*.009,2.2,.19)

  // A close, gently pulsing trainer whir. The pawls rattle as it coasts.
  for(const [a,b] of [[.07,13.85],[31.53,37.21],[42.86,49.86]]){
    for(let t=a;t<b-.42;t+=1/2.56){
      const zoom=t>4.3&&t<7.3
      const amp=(zoom?.106:.047)*(1+.14*sin(TAU*t*1.28))
      add('whir',t,zoom?710:440,amp,.72,-.22)
      add('tick',t+.083,2300,zoom?.034:.014,.045,-.24)
    }
  }
  for(const start of [12.66,36.49]){
    let t=start
    for(let i=0;i<14;i++){
      add('tick',t,r(2150,3300),r(.029,.051),.028,-.16)
      t+=.022+.003*i
    }
  }
  // Tyres, passing air and distant birds beyond the trees.
  for(let i=0;i<6;i++)add('air',15.4+i*2.02,270,.15,4,Math.sin(i)*.35)
  for(let i=0;i<3;i++)add('air',49.58+i*2.72,960,.073,4.25,.28)
  for(const t of [20.69,23.71,51.36,55.9]){
    for(let i=0;i<3;i++)add('bird',t+i*.135,r(2010,2490),.013,r(.11,.16),sin(t)*.62)
  }
  // Shop door chimes, two pairs of wrench turns and a brass bike bell.
  for(const [i,n] of [88,85,81].entries())add('chime',30.49+i*.128,n,.047,1.7,-.37)
  for(const t of [38,38.56,40.75,41.3]){
    for(let j=0;j<4;j++)add('tick',t+j*.036,3100-j*250,.089-j*.013,.043,.21)
    add('pulse',t+.12,355,.05,.112,.21)
    add('chime',t+.12,88,.024,.18,.21)
  }
  for(const t of [50.08,50.32]){
    add('tick',t,3890,.069,.068,.19)
    add('chime',t,90,.05,1.67,.19)
  }
  for(const [i,n] of [74,78,81,86].entries())add('chime',57.12+.087*i,n,.038,1.56,.17)
  return cues.sort((a,b)=>a.t-b.t)
}

export function score(button){
  const events=compose(),playing=new Set()
  let ctx,bus,noise,strings,enabled=false,index=0,active=false
  const rand=rng(327)
  function instrument(){
    ctx=new AudioContext()
    bus=ctx.createGain();bus.gain.value=1.19;bus.connect(ctx.destination)

    // The impulse is generated locally. Early reflections have a different
    // pattern in each ear, with a short tail to keep the plucks distinct.
    const tail=ctx.createConvolver(),length=Math.round(ctx.sampleRate*1.57)
    const ir=ctx.createBuffer(2,length,ctx.sampleRate)
    for(let j=0;j<2;j++){
      const data=ir.getChannelData(j)
      for(let i=0;i<length;i++)data[i]=rand(-1,1)*(1-i/length)**3
    }
    tail.buffer=ir
    const wet=ctx.createGain();wet.gain.value=.21
    bus.connect(tail);tail.connect(wet);wet.connect(ctx.destination)
    noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
    const data=noise.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=rand(-1,1)
    strings=ctx.createPeriodicWave(new Float32Array(9),
      new Float32Array([0,1,.37,.19,-.06,-.042,.05,.026,.013]))
  }
  function note({type,n,d,v,pan},start){
    const out=ctx.createStereoPanner()
    out.pan.value=pan;out.connect(bus)
    function sound(src,level,attack,duration,filter){
      const gain=ctx.createGain(),a=gain.gain
      if(filter){src.connect(filter);filter.connect(gain)}
      else src.connect(gain)
      gain.connect(out)
      a.setValueAtTime(0,start)
      a.linearRampToValueAtTime(level,start+attack)
      const sustain=start+attack+.42*(duration-attack)
      a.exponentialRampToValueAtTime(level*.18,sustain)
      a.exponentialRampToValueAtTime(.00001,start+duration)
      playing.add(src);src.onended=()=>playing.delete(src)
      if(filter)src.start(start,rand(0,.95))
      else src.start(start)
      src.stop(start+duration+.01)
    }
    function tone(hz,level,attack,decay,to=hz,wave){
      const src=ctx.createOscillator()
      if(wave)src.setPeriodicWave(wave)
      src.frequency.setValueAtTime(hz,start)
      if(to!==hz)src.frequency.exponentialRampToValueAtTime(to,start+decay*.45)
      sound(src,level,attack,decay)
    }
    function rustle(hz,level,attack,duration){
      const fx=ctx.createBiquadFilter()
      fx.type='bandpass';fx.frequency.value=hz;fx.Q.value=.79
      const src=ctx.createBufferSource();src.buffer=noise;src.loop=true
      sound(src,level,attack,duration,fx)
    }
    // Pitched voices take MIDI notes. Foley cues use hertz directly.
    const f=n<96?440*2**((n-69)/12):n
    switch(type){
      case 'guitar':
        tone(f*1.003,v,.005,d,f,strings)
        tone(f*2.006,.32*v,.003,d*.32)
        rustle(1640,.23*v,.002,.049)
        break
      case 'keys':
        tone(f,v,.014,d)
        tone(f*2.002,.19*v,.008,d*.62)
        tone(f*3.008,.085*v,.004,d*.36)
        break
      case 'chime':
        tone(f,v,.004,d)
        tone(f*1.004,.49*v,.003,d*.84)
        tone(f*2.54,.22*v,.003,d*.31)
        break
      case 'pulse':tone(n,v,.005,d,n*.58);break
      case 'tick':
        tone(n,v*.36,.0018,d,n*.72)
        rustle(n,v,.0014,d)
        break
      case 'bird':tone(n,v,.029,d,n*1.41);break
      case 'brush':rustle(n,v,.018,d);break
      case 'whir':rustle(n,v,.14,d);break
      case 'air':rustle(n,v,.98,d);break
    }
  }
  function stop(){
    if(!ctx)return
    for(const src of playing)src.stop()
    playing.clear()
  }
  function position(t,running){
    active=running
    if(!enabled)return
    stop();index=events.findIndex(c=>c.t>=t-.045)
    if(index<0)index=events.length
    if(!active)ctx.suspend()
    else if(ctx.state==='suspended')ctx.resume()
  }
  function tick(t){
    if(!enabled||!active||ctx.state!=='running')return
    while(index<events.length&&events[index].t<t+.21){
      const next=events[index++]
      if(next.t>=t-.13)note(next,ctx.currentTime+Math.max(.006,next.t-t))
    }
  }
  function toggle(t){
    if(!ctx)instrument()
    enabled=!enabled
    button.setAttribute('aria-pressed',String(enabled))
    button.setAttribute('aria-label',enabled?'Turn sound off':'Turn sound on')
    if(!enabled){stop();ctx.suspend()}
    else{ctx.resume();position(t,active)}
  }
  return {toggle,position,tick}
}
