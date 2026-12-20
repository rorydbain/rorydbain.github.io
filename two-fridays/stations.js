import * as T from './three.js'
import {build,mesh,tex} from './garden.js'
import {canvas,rect,path,oval,stroke,gradient,rng,PI,TAU,sin,cos} from './paint.js'

// Enamel name board, double arrow and brass rivets.
function enamel(day) {
  const g=canvas(2048,288)
  rect(g,gradient(g,0,288,'#345456','#0d2f3c','#173238'),0,0,2048,288)
  g.strokeStyle='#edbd7b';g.lineWidth=5
  g.beginPath();g.roundRect(15,15,2018,258,23);g.stroke()
  for(let x of [42,2006])for(let y of [42,246])oval(g,'#ffe7be',x,y,6)
  g.save();g.translate(79,45)
  rect(g,'#dd3a34',0,0,213,198)
  stroke(g,'#fff8e6',18,24,71,189,71);stroke(g,'#fff8e6',18,24,126,189,126)
  stroke(g,'#fff8e6',18,79,31,154,71,60,126,142,171)
  g.restore()
  const name=day?'ST PANCRAS':'LIVERPOOL STREET'
  g.font=(day?'bold 198px Georgia, serif':'bold 158px Arial, sans-serif')
  g.letterSpacing=day?'8px':'5px'
  g.textAlign='center';g.textBaseline='middle'
  g.translate(1156,156)
  g.scale(1600/g.measureText(name).width,1)
  g.fillStyle='#fffae7';g.fillText(name,0,0)
  return g.canvas
}
function clockFace(day){
  const g=canvas(384)
  oval(g,'#252434',192,192,192)
  oval(g,'#cd9868',192,192,183)
  oval(g,day?'#fff5d8':'#ffdc96',192,192,171)
  g.save();g.translate(192,192)
  for(let i=0;i<60;i++){
    rect(g,'#312c38',-1.6,-168,3.2,9)
    if(i%5===0)rect(g,'#312c38',-5,-162,10,26)
    g.rotate(TAU/60)
  }
  for(const [a,w,h] of (day?[[10.75/12,13,91],[.75,9,131]]:[[6.5/12,13,91],[.5,9,131]])){
    g.save();g.rotate(TAU*a)
    stroke(g,'#282434',w,0,13,0,-h);g.restore()
  }
  oval(g,'#6b2b24',0,0,13)
  g.restore()
  return g.canvas
}
function brickwork(day){
  const g=canvas(512),r=rng(182)
  rect(g,day?'#c88058':'#985e53',0,0,512,512)
  const palette=day?['#c05139','#b64732','#ba5936','#994132','#c36245','#a24e35']:
    ['#956268','#a16e64','#9d5949','#865251','#a86b5b','#9c6256']
  for(let j=0;j<32;j++)for(let i=-(j%2)*.5;i<10;i++){
    const x=i*51.2
    rect(g,palette[Math.floor(r(0,palette.length))],x+1,j*16+1,49,14)
    rect(g,'#ffc39742',x+2,j*16+13,47,2)
  }
  for(let i=0;i<160;i++)oval(g,i%2?'#59232c13':'#ffc17b16',r(0,512),r(0,512),r(4,79),r(3,27),r(-1,1))
  for(let i=0;i<6700;i++)rect(g,i%2?'#4c1e214d':'#fffad456',r(0,512),r(0,512),r(1,3),r(1,3))
  return g.canvas
}
function lancet(day,on){
  const g=canvas(256,448)
  const arch=day?'M8 446V173Q8 71 128 3Q248 71 248 173V446Z':'M8 446V134A120 120 0 0 1 248 134V446Z'
  const frame=day?'#493532':'#373341'
  g.clip(new Path2D(arch))
  rect(g,gradient(g,0,440,...(on?['#a86049','#f5a952','#ffda86','#ffb361']:day?['#405866','#9ab0b9','#4f5961','#506373']:['#40314a','#5c627c','#574964','#4a3548'])),0,0,256,448)
  path(g,'#fffab231','M16 150L250 216V279L16 218ZM12 234L251 293V306L12 245Z')
  path(g,frame,arch,43);path(g,'#e6bb90',arch,24)
  for(let x of [88,168])rect(g,frame,x-4,173,8,276)
  for(let y of [173,277,366])rect(g,frame,0,y,256,9)
  for(let i=-1;i<=1;i++)stroke(g,frame,8,128,172,128+i*69,32+Math.abs(i)*30)
  oval(g,frame,128,171,44,41);oval(g,on?'#ffc169':'#708599',128,171,31,29)
  rect(g,frame,0,431,256,17)
  return g.canvas
}

// Ornate station silhouettes compressed into a pair of street sets.
export function station(day=false){
  const p=new T.Group(),r=rng(day?701:121),{box,beam,end}=build(p)
  const palette=day?['#983f31','#743c31','#c55d3b','#f2ca97','#b76c4b','#484956']:
    ['#824b41','#603f3f','#98544c','#e7c39b','#a07f6b','#28384a']
  const [brick,dark,orange,trim,stone,slate]=palette
  const ink='#242938',metal=day?'#364348':'#425764'
  const baked=brickwork(day)
  function material(can){return new T.MeshBasicMaterial({map:tex(can),alphaTest:.5})}
  const unlit=material(lancet(day,false)),lit=material(lancet(day,true)),clock=material(clockFace(day))
  const glow=new T.MeshBasicMaterial({color:'#fff1ab'})
  const facets=new Map()
  function panel(mat,x,y,z,w,h){
    const key=w+'-'+h
    if(!facets.has(key))facets.set(key,new T.PlaneGeometry(w,h))
    return mesh(p,facets.get(key),mat,x,y,z)
  }
  function wall(x,y,z,w,h,d){
    const map=tex(baked).clone()
    map.repeat.set(w/5,h/5)
    box(brick,w,h,d,x,y,z-d*.5)
    panel(new T.MeshLambertMaterial({map}),x,y,z+.008,w,h)
  }
  function band(x,y,z,w){
    box(stone,w+.19,.19,.28,x,y,z)
    box(trim,w+.34,.105,.36,x,y+.151,z)
    box(dark,w+.13,.116,.21,x,y-.154,z)
  }
  function windowAt(x,y,z,w,h,on){
    panel(on?lit:unlit,x,y,z+.032,w,h)
    box(trim,w+.151,.123,.22,x,y-h/2,z+.048)
    box(stone,w+.069,.103,.155,x,y-h/2-.078,z+.026)
    if(h>2.2){
      box(trim,.196,.232,.21,x,y+h/2-.075,z+.071)
      for(let s of [-1,1])box(trim,.116,h*.57,.135,x+s*(w*.5-.056),y-h*.207,z+.08)
    }
  }
  function spire(x,y,z,w,h,top=slate,segments=8){
    const m=mesh(p,new T.ConeGeometry(w,h,segments),new T.MeshLambertMaterial({color:top,flatShading:true}),x,y+h/2,z)
    m.rotation.y=PI/segments
    box('#99734f',.067,.57,.067,x,y+h+.088,z)
    box(trim,.124,.12,.124,x,y+h+.322,z)
  }

  const width=38,base=day?12.17:11.62
  wall(0,base/2,-3.3,width,base,5)
  // Flanking piers connect the recessed façade to the line of shopfronts.
  for(const x of [-18.648,18.648]){
    wall(x,base/2,-.91,.704,base,2.52)
    for(const y of [1,5.08,8.52,base]){
      box(stone,.767,.168,2.62,x,y,-2.135)
      box(trim,.815,.093,2.67,x,y+.13,-2.13)
    }
    spire(x,base+.054,-1.341,.483,1.271)
  }
  box(slate,width,1.52,4.78,0,base+.542,-5.671)
  for(let i of [1,5.08,8.52,base])band(0,i,-3.3,width)
  for(let i=-8;i<=8;i++){
    const x=i*2.176
    for(const [y,h] of [[3,3.8],[6.79,2.822],[10.136,2.453]]){
      if(Math.abs(x)<6.31&&y<8)continue
      windowAt(x,y,-3.3,1.645,h,!day&&r()<.72)
    }
    const edge=x+1.085
    box(orange,.241,base, .292,edge,base/2,-3.253)
    for(let y of [1,5.08,8.52,base])box(trim,.418,.2,.4,edge,y,-3.185)
    if(day && i%2===0){
      box(dark,1.316,1.401,1.127,x,base+.554,-3.652)
      windowAt(x,base+.694,-3.068,.875,1.07,false)
      spire(x,base+1.28,-3.72,1.04,1.16,slate,4)
    }
  }

  function tower(x,w,h,clocked){
    const z=-2.042
    wall(x,h/2,z,w,h,w*.904)
    for(let y of [1,5.08,8.52,11.948,h])band(x,y,z,w)
    for(let s of [-1,1]){
      const xx=x+s*(w*.5-.12)
      box(dark,.441,h,.482,xx,h/2,z)
      for(let i=0;i<h-.24;i+=.65)box(i%1.3<.5?stone:orange,.426,.323,.5,xx,i+.21,z+.085)
      box(trim,.64,.368,.714,xx,h,z)
      spire(xx,h+.13,z,.392,1.187)
    }
    windowAt(x,2.698,z,2.16,4.07,!day)
    for(let y of [6.821,10.213])for(let s of [-1,0,1])windowAt(x+s*w*.236,y,z,1.026,2.612,!day&&s!==-1)
    if(clocked){
      const size=Math.min(w*.688,h-12.18)
      panel(clock,x,(h+12.016)/2,z+.132,size,size)
    }
    for(let i=0;i<9;i++)box(trim,.205,.41,.257,x+w*(i/9-.45),h-.207,z+.018)
    box(slate,w+.44,.207,w+.513,x,h+.268,z-w*.5)
    if(day){
      spire(x,h+.311,z-w*.5,w*.776,4.73,slate,4)
      for(const side of [-1,1]){
        beam('#947769',.064,[x+side*w*.55,h+.314,z+.25],[x,h+5.058,z-w*.5])
        beam('#766462',.055,[x+side*w*.209,h+.314,z+.25],[x,h+5.058,z-w*.5])
      }
      for(let i of [-1,1])spire(x+i*w*.425,h+.303,z-w*.874,.43,1.768)
    }else{
      mesh(p,new T.SphereGeometry(w*.532,12,10,0,TAU,0,PI/2),new T.MeshLambertMaterial({color:'#42565d',flatShading:true}),x,h+.364,z-w*.5)
      spire(x,h+w*.536,z-w*.5,.34,1.228)
    }
  }
  if(day){
    tower(8.933,4.87,16.91,true)
    tower(-8.933,4.562,12.414,false)
    for(let x of [-15.871,15.871]){
      wall(x,7.112,-2.659,.98,14.224,1.03)
      for(const y of [1,5.08,8.52,12.17,14.18])band(x,y,-2.64,.99)
      for(const y of [2.897,6.724,10.16,13.131])windowAt(x,y,-2.65,.58,y>12?1.26:1.76,false)
      spire(x,14.225,-3.171,.74,2.74)
    }
  }else{
    for(let x of [-9.473,9.473])tower(x,5.152,16.059,true)
  }

  const g=canvas(896,448)
  rect(g,gradient(g,0,448,...(day?['#284965','#698996','#f9d59c','#9e816f']:['#41324c','#d78751','#ffce74','#965354'])),0,0,896,448)
  for(let i=0;i<39;i++)rect(g,'#fffde022',r(0,896),0,r(4,19),448)
  for(let i=0;i<8;i++){
    rect(g,'#2a2a3a',i*112,0,9,448)
    rect(g,'#fff7c0',i*112+27,123,62,7)
    rect(g,'#fff1c8',i*112+22,184,68,6)
  }
  for(let i=0;i<47;i++){
    const x=r(0,899),y=r(363,417),c=r()>.5?'#302637':'#574051'
    oval(g,c,x,y,10,12);oval(g,c,x,y+44,17,36)
  }
  panel(material(g.canvas),0,3.443,-2.681,13.3,6.886)
  for(let i=-4;i<=4;i++){
    const x=1.61*i
    box(metal,.145,6.825,.187,x,3.412,-2.571)
    box(metal,.157,.266,2.495,x,6.412,-1.285)
    if(i%2===0){
      box(metal,.25,6.456,.274,x,3.222,-.271)
      box(stone,.451,.67,.492,x,.334,-.271)
      box(stone,.362,.137,.375,x,.733,-.271)
      for(let s of [-1,1])beam(metal,.114,[x,5.048,-.271],[x+.925*s,6.379,-.271])
    }
  }
  box(metal,13.981,.25,2.562,0,6.653,-1.381)
  for(const y of [2.77,4.299])box(metal,13.5,.128,.18,0,y,-2.569)
  box(metal,14.135,.671,.329,0,6.844,-.223)
  for(let i=-25;i<=25;i++)panel(glow,i*.27,6.904,-.048,.118,.123)
  box(trim,14.284,.126,.396,0,7.23,-.241)
  box(metal,13.9,2.18,.427,0,8.413,-.407)
  panel(material(enamel(day)),0,8.41,-.172,13.742,1.92)
  if(!day){
    const b=canvas(128)
    const halo=b.createRadialGradient(64,64,0,64,64,64)
    halo.addColorStop(0,'#ffeac2ee');halo.addColorStop(.34,'#ffb75070');halo.addColorStop(1,'#ffbf5600')
    rect(b,halo,0,0,128,128)
    const mat=new T.MeshBasicMaterial({map:tex(b.canvas),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.67})
    const clockLight=mat.clone()
    clockLight.opacity=.23
    for(const x of [-9.473,9.473]) panel(clockLight,x,14.05,-1.854,6.3,6.3)
    for(let i=-4;i<=4;i++)panel(mat,i*1.5,6.924,-.036,3.6,1.88)
  }
  // Repeated ribs under a half-round station roof.
  const fan=canvas(1024,396)
  rect(fan,gradient(fan,0,396,...(day?['#7896aa','#73939c','#2e4559']:['#443651','#975954','#fec46a'])),0,0,1024,396)
  for(let x=0;x<1024;x+=31)rect(fan,'#20304481',x,0,5,396)
  const arch=mesh(p,new T.CircleGeometry(1,32,0,PI),material(fan.canvas),0,9.518,-1.029)
  arch.scale.set(6.676,3.518,1)
  for(let rad of [1,.77,.191])for(let i=0;i<24;i++){
    const a=PI*i/24,b=a+PI/24
    const tip=t=>[6.676*cos(t)*rad,9.518+3.518*sin(t)*rad,-.876]
    beam(rad===1?trim:metal,rad===1?.266:.113,tip(a),tip(b))
    if(i%2===0&&rad===1)beam(metal,.124,[0,9.518,-.849],tip(a))
  }
  end()
  return p
}
