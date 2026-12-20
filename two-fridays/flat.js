import * as T from './three.js'
import {build,vec,group,mesh,tex,shadow} from './garden.js'
import {rng,canvas,gradient,rect,oval,path,stroke,PI,TAU,sin,cos,mix,clamp} from './paint.js'

// A staggered warm stock brick, worn down on its edges.
function tile(key) {
  const g=canvas(768),r=rng(507),n=key==='stock'?24:key==='paving'?4:12
  const w=768/n*(key==='stock'?3:key==='paving'?2:1),h=768/n
  const palette={
    stock:['#b8a285','#d2b88a','#b79b7c','#998169','#bfa67f','#cfae80','#af8d6a','#b69776','#c9a883'],
    path:['#a16453','#975948','#915646','#9d6559','#8c5650'],
    paving:['#b2a292','#bdafa2','#b4aaa0','#ac9d95','#a79c95','#b8a99a']
  }[key]
  const gap=key==='stock'?1.5:2
  rect(g,key==='stock'?'#d1bf9c':'#766459',0,0,768,768)
  for(let j=0;j<n;j++){
    const y=h*j
    for(let i=key!=='path'&&j%2?-.5:0;i<768/w;++i){
      const x=w*i
      rect(g,palette[Math.floor(r(0,palette.length))],x+gap,y+gap,w-gap*2,h-gap*2)
      rect(g,'#5d352c70',x+gap,y+gap,w-gap*2,gap)
      rect(g,'#fff5cd59',x+gap,y+h-gap*2,w-gap*2,gap)
      if(key==='stock'){
        for(let l=0;l<11;l++){
          oval(g,l%3?'#74473523':'#fff3b732',x+r(5,w-5),y+r(3,h-3),r(2,15),r(1,5),r(-.6,.6))
        }
      }
    }
  }
  for(let j=0;j<620;j++) oval(g,j%3?'#6150520c':'#fffed016',r(0,768),r(0,768),r(3,62),r(3,27),r(-1,1))
  for(let i=0;i<31000;i++) rect(g,i%2?'#5c45453c':'#fffcea55',r(0,768),r(0,768),r(.75,3),r(.75,2))
  return g.canvas
}

function windowArt(dark){
  const g=canvas(384,512),r=rng(2)
  rect(g,dark?gradient(g,0,512,'#c4824b','#f4bd6f','#fadc9e','#935753'):gradient(g,0,512,'#3f525a','#769299','#425d65','#293539'),0,0,384,512)
  // Curtains, lamp and sill plants.
  for(let s=0;s<=1;s++){
    g.save()
    if(s){g.translate(384,0);g.scale(-1,1)}
    for(let i=5;i>=0;i--){
      const x=18*i
      path(g,dark?i%2?'#c06f48':'#d18a58':i%2?'#9d9685':'#b0a692',
        'M0 0 H'+(x+32)+' Q'+(x*.5)+' 320 '+(x+13)+' 512 H0Z')
    }
    g.restore()
  }
  rect(g,'#3829389a',33,425,318,87)
  if(dark){
    const glow=g.createRadialGradient(241,344,6,241,344,171)
    glow.addColorStop(0,'#fffdea');glow.addColorStop(1,'#ffb83c00')
    rect(g,glow,0,0,384,512)
  }
  rect(g,'#6f453e',236,343,7,82)
  rect(g,'#6f453e',213,417,56,8)
  path(g,dark?'#fff5b9':'#ceb998','M206 294H270L294 355H185Z')
  path(g,'#643e39','M84 372H147L139 430H96Z')
  for(let i=0;i<18;i++){
    const x=r(55,178),y=r(273,363)
    stroke(g,'#293331',3,114,374,x,y)
    oval(g,i%2?'#343e38':'#4e533b',x,y,18,8,r(-1,1))
  }
  if(!dark){
    for(let i=0;i<15;i++) stroke(g,'#a4ced934',r(2,27),-80,r(0,430),460,r(-125,354))
    for(let i=0;i<2;i++){
      stroke(g,'#20374480',9,i*323,512,136+i*150,371,96+i*128,189,33+i*128,0)
      for(let j=0;j<5;j++){
        const x=111+i*128+r(-163,163)
        stroke(g,'#223b4654',r(1,4),111+i*128,251,x,r(48,157),x+r(-67,47),-10)
      }
    }
  }
  rect(g,dark?'#38212717':'#1c344b46',0,0,384,512)
  return g.canvas
}

function holly(seed) {
  const g=canvas(448,384),r=rng(seed*587),clusters=[]
  const colors=['#142f35','#1a3e37','#265449','#38624a','#54743d','#718e4f','#96a64e','#bebd69']
  for(let j=0;j<107;j++){
    const a=r(0,TAU),b=Math.sqrt(r())*158
    const x=224+cos(a)*b,y=192+sin(a)*b*.87
    stroke(g,'#473531',r(1,4),218,377,x,y)
    oval(g,colors[0],x,y,35,29)
    clusters.push({x,y,h:Math.floor(clamp(.74-y/360+(218-x)/630+r(-.15,.62))*3.95)})
  }
  clusters.sort((a,b)=>a.y-b.y)
  for(let {x,y,h} of clusters){
    oval(g,colors[h],x,y,30,26,r(-1,1))
    for(let i=0;i<23;i++){
      const a=r(0,TAU),b=r(8,38)
      const u=x+b*cos(a),v=y+b*sin(a)*.78,angle=a+r(-.67,.67)
      const col=Math.min(7,h+(y>v?1:0)+(x>u?1:0)+Math.floor(r(0,2.4)))
      oval(g,colors[col],u,v,r(5,14),r(2,5.7),angle)
      if(i%4===0) stroke(g,'#ffd99166',1,u,v,u+cos(angle)*6,v+sin(angle)*6)
      if(i===2&&r()<.32)for(let k=0;k<3;k++){
        oval(g,'#bd4937',u+sin(k*2)*4,v+cos(k*2)*4,3.8)
        oval(g,'#ffaf62',u+sin(k*2)*4-1,v+cos(k*2)*4-2,1.3)
      }
    }
  }
  return g.canvas
}

// The lower door sits flush with the left wall of the stair. Face the garden,
// round the plaster pier and then follow the red paving up to street level.
function route(u){
  if(u<0)return vec(.85-u*7.5,-.9,.7)
  if(u<.18){
    const a=u/.18,b=1-a
    return vec(.85*b*b*b+1.2*b*b*a,-.9,.7*b*b*b+2.1*b*b*a+3.045*b*a*a+1.66*a*a*a)
  }
  if(u<.68){
    const slope=(u-.18)*2
    return vec(0,mix(-.9,0,slope),mix(1.66,4.6,slope))
  }
  return vec(0,0,4.6+(u-.68)*6.25)
}

export function flat(){
  const root=new T.Group(),r=rng(5782)
  const {box,beam,end}=build(root)
  const chalk='#eee7d8',stone='#cec9bf',cream='#fff0ce',ink='#242936',blue='#253942',brass='#d5a25e'
  const stock=tile('stock'),flags=tile('paving'),pavers=tile('path')
  const glass=tex(windowArt(false)),lit=tex(windowArt(true))
  const panes=new T.MeshBasicMaterial({map:glass})
  const sideLights=new T.MeshBasicMaterial()
  const light=new T.MeshBasicMaterial({color:'#ffdd97'})
  const leaves=[1,2,3].map(n=>new T.MeshLambertMaterial({map:tex(holly(n)),side:T.DoubleSide,alphaTest:.49}))
  const moving=[]
  function bush(x,y,z,w,h,ang=0){
    const m=mesh(root,new T.PlaneGeometry(w,h).translate(0,h/2,0),leaves[Math.floor(r(0,3))],x,y,z)
    m.rotation.order='YXZ';m.rotation.y=ang;moving.push([m,r(0,TAU)])
  }
  function brick(w,h,x,y,z,tint='#fff7e5',angle=0){
    const map=tex(stock).clone();map.repeat.set(w/2.21,h/2.21)
    const m=mesh(root,new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map,color:tint}),x,y,z)
    m.rotation.y=angle
    return m
  }
  function surface(source,w,d,z,y,repeat,slope=0){
    const map=tex(source).clone();map.repeat.set(w/repeat,d/repeat)
    const m=mesh(root,new T.PlaneGeometry(w,d),new T.MeshLambertMaterial({map}),0,y,z)
    m.rotation.x=-PI/2-slope
    return m
  }
  function pane(x,y,z,w,h,mat=panes){
    mesh(root,new T.PlaneGeometry(w,h),mat,x,y,z)
  }

  brick(34,11,0,4.5,0)
  brick(5.5,2.53,-2.62,.26,.004,'#c5adab')
  for(let i=0;i<2;i++){
    const y=5.56+i*2.85
    box(chalk,33,.12,.19,0,y,.09)
    box('#8b6956',33,.07,.07,0,y-.095,.035)
  }
  for(let i=-2;i<=2;i++){
    const d=i*7
    if(i===0)continue
    for(const x of [d-2.37,d+1.91]){
      box(stone,1.6,2.25,.25,x,3.53,.1)
      box(chalk,1.8,.29,.37,x,4.64,.15)
      pane(x,3.53,.241,1.35,1.98)
      box(blue,1.38,.05,.05,x,3.56,.26)
    }
  }
  for(let i=-2;i<=2;i++){
    const d=i*7
    box(blue,.085,10,.095,d-3.82,4.5,.1)
    for(let j=0;j<8;j++)box(ink,.13,.06,.12,d-3.82,j*1.35,.105)
    for(let j=0;j<2;j++)for(const x of [d-2.89,d-.68,d+1.93]){
      const y=6.75+j*2.84
      box(chalk,1.22,2.15,.18,x,y,.08)
      box(stone,1.24,.19,.25,x,y+1.1,.11)
      box(blue,1.11,2.03,.09,x,y,.15)
      pane(x,y,.2,.988,1.9)
      box(ink,1.09,.06,.05,x,y,.219)
      box(chalk,1.35,.095,.34,x,y-1.08,.14)
    }
  }

  // Projecting bay, sash weights, corbels and iron bars downstairs.
  const bay=-1.85
  box(stone,3.16,2.64,.54,bay,3.76,.27)
  for(const [w,h,y,d,c] of [
    [3.45,.09,2.36,.74,chalk],[3.25,.08,2.27,.64,stone],
    [3.29,.29,5.12,.64,chalk],[3.41,.09,5.28,.72,stone],
    [3.55,.09,5.365,.77,blue],[3.27,.05,4.945,.61,cream]
  ])box(c,w,h,d,bay,y,d*.5)
  for(const [off,w] of [[-1.0,.48],[0,1.21],[1,.48]]){
    const x=bay+off
    box(ink,w+.12,2.39,.14,x,3.685,.51)
    pane(x,3.675,.587,w,2.28,off===0?panes:sideLights)
    box(blue,w+.04,.07,.05,x,3.57,.607)
    box('#9e9c90',w+.04,.022,.035,x,3.608,.61)
    box(chalk,w+.1,.085,.2,x,2.452,.57)
    const s=off===0?1.13:.43
    box(ink,s+.11,1.94,.09,x,.14,.044)
    pane(x,.14,.096,s,1.83)
    for(let k=0;k<Math.round(s/.103);k++)box(ink,.021,1.87,.035,x-s/2+.065+k*.106,.14,.144)
    box(ink,s+.02,.034,.052,x,.18,.142)
  }
  for(const off of [-1.4,-.675,.675,1.4]){
    const x=bay+off,w=Math.abs(off)>1?.28:.12
    box(chalk,w,2.46,.21,x,3.69,.526)
    box(cream,.032,2.39,.04,x-w*.4,3.66,.627)
    for(const [dy,dd] of [[4.83,.07],[4.755,.024],[2.51,.03],[3.55,.025]])
      box(chalk,w+dd,.058,.235,x,dy,.55)
    box(stone,.128,.31,.26,x,2.08,.155)
    box(chalk,.15,.112,.44,x,2.187,.22)
    beam(stone,.105,[x,1.945,.155],[x,2.205,.395])
    box(chalk,.152,.066,.276,x,1.943,.155)
  }
  box(chalk,3.21,.26,.19,bay,1.228,.08)
  box(chalk,.14,1.97,.146,bay+.691,.116,.067)
  box(chalk,.14,1.97,.146,bay-.691,.116,.067)


  // Street door above the stairs. The garden flat has a second, smaller
  // front door hinged inwards under the landing on the garden side.
  const stair=1.98
  box(stone,2.38,3.54,.35,stair,3.495,.173)
  box(ink,1.8,3.19,.15,stair,3.419,.305)
  pane(stair,4.63,.399,1.64,.52,sideLights)
  box(chalk,2.46,.32,.53,stair,5.104,.263)
  box(ink,2.56,.082,.64,stair,5.317,.315)
  for(const s of [-1,1]){
    const x=stair+1.024*s
    box(chalk,.287,2.81,.49,x,3.254,.26)
    box(chalk,.36,.15,.546,x,4.299,.274)
    box(cream,.384,.063,.583,x,4.4,.285)
    for(let i=0;i<9;i++){
      const a=i/9,b=(i+1)/9
      beam(chalk,.235,[stair+s*a*.986,4.913-.24*a*a,.38],[stair+s*b*.986,4.913-.24*b*b,.38],.23)
    }
  }
  function door(p,w,h,c){
    const b=build(p)
    b.box(c,w,h,.08,w*.5,h*.5,0)
    for(let i of [.257,.743]){
      b.box('#141f2a',.388*w,.31*h,w*.058,i*w,.209*h,.024)
      b.box(c,.338*w,.27*h,w*.05,i*w,.209*h,.039)
      b.box('#27323b',.392*w,.48*h,.073,i*w,.713*h,.036)
      b.box('#42565a',.33*w,.442*h,.036,i*w,.713*h,.061)
      b.box('#73867f',.019*w,.442*h,.025,i*w,.713*h,.076)
      for(let a=0;a<8;a++){
        b.beam('#73867f',.012,[i*w,.706*h,.08],[(i+.146*sin(a*PI/4))*w,(.706+cos(a*PI/4)*.123)*h,.08])
      }
    }
    b.box(brass,w*.267,.092,.04,.5*w,.416*h,.078)
    b.box('#472f2d',w*.224,.043,.039,.5*w,.09+h*.375,.085)
    b.box(brass,.04,.19,.076,w*.919,h*.415,.099)
    b.end()
  }
  door(group(root,stair-.719,1.86,.411),1.438,2.467,blue)
  const porch=group(root,.85,-.9,.7)
  porch.rotation.y=-PI/2
  const frame=build(porch)
  frame.box('#321f24',1.45,2.4,.19,0,1.164,-.68)
  const warm=mesh(porch,new T.PlaneGeometry(1.38,2.2),light,0,1.095,-.542)
  // The inside jamb catches the hall light when the garden door swings in.
  const jambWash=canvas(128)
  rect(jambWash,gradient(jambWash,0,128,'#ed9953','#ffdb8c','#f7bc77','#9d5842'),0,0,128,128)
  const jamb=mesh(porch,new T.PlaneGeometry(.48,2.2),new T.MeshBasicMaterial({map:tex(jambWash.canvas)}),-.599,1.1,-.306)
  jamb.rotation.y=PI/2
  for(const s of [-1,1]){
    frame.box('#7e5140',.156,2.389,.745,s*.686,1.145,-.321)
    frame.box(stone,.133,2.254,.211,s*.682,1.121,.015)
    frame.box(chalk,.103,2.26,.092,s*.669,1.111,.115)
  }
  frame.box('#decbb7',1.54,.198,.355,0,2.289,.014)
  frame.box('#453d3c',1.523,.064,.295,0,2.407,.01)
  frame.box('#bdb2a4',1.293,.086,.402,0,-.038,.017)
  frame.end()
  const swing=group(porch,.59,0,0)
  swing.scale.x=-1
  door(swing,1.18,2.19,'#284744')

  // Glow falling across the doorstep.
  const g=canvas(128),rad=g.createRadialGradient(64,64,1,64,64,64)
  rad.addColorStop(0,'#ffecadf9');rad.addColorStop(.33,'#ffbb6381');rad.addColorStop(1,'#ff9b3100')
  rect(g,rad,0,0,128,128)
  const halo=new T.MeshBasicMaterial({map:tex(g.canvas),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const pool=mesh(root,new T.PlaneGeometry(1.86,1.5),halo,.15,-.88,1.03)
  pool.rotation.x=-PI/2
  box(ink,.195,.34,.235,.386,1.074,.146)
  pane(.386,1.082,.275,.13,.225,light)
  box(ink,.256,.052,.293,.386,1.274,.154)
  mesh(root,new T.PlaneGeometry(2.92,2.92),halo,.386,1.08,.305)

  // Flight with white stone coping and a slate bullnose to each tread.
  box('#6e5546',1.532,2.53,1.394,2.234,.313,.7)
  box('#755446',2.168,2.482,.176,1.974,.325,1.354)
  brick(2.162,2.493,1.979,.323,1.446,'#a48074')
  box('#94755a',2.386,.217,1.364,1.982,1.657,.69)
  box('#746568',2.38,.096,1.37,stair,1.811,.687)
  for(let i=0;i<11;i++){
    const z=1.373+i*.263,h=1.86*(10-i)/11
    box('#494147',1.818,h+1,.262,stair,(h-1)/2,z+.131)
    box('#312d36',1.827,.051,.284,stair,h-.027,z+.14)
    box('#817775',1.811,.016,.271,stair,h-.006,z+.162)
    for(let s of [-1,1])box('#86705a',.236,h+1.45,.266,stair+s*1.022,(h-.55)/2,z+.131)
  }
  for(const s of [-1,1]){
    const x=stair+s*1.022
    const width=.295
    beam('#86705a',.237,[x,2.342,1.134],[x,.631,4.207],.238)
    const side=new T.Shape()
    side.moveTo(1.238,-.936)
    side.lineTo(4.212,-.936);side.lineTo(4.212,.73)
    side.lineTo(1.238,2.38)
    const profile=new T.ShapeGeometry(side)
    const map=tex(stock).clone();map.repeat.set(.453,.453)
    const m=mesh(root,profile,new T.MeshLambertMaterial({map,color:'#a48074'}),x-.123,0,0)
    m.rotation.y=-PI/2
    beam(stone,width,[x,2.483,1.181],[x,.774,4.254],.163)
    box('#816950',.303,.828,.309,x,.414,4.255)
    brick(.312,.78,x,.39,4.413,'#b7a391')
    box(chalk,.377,.092,.382,x,.85,4.256)
    box('#847262',.237,.723,.734,x,2.165,.902)
    box(chalk,.291,.082,.865,x,2.517,.94)
    mesh(root,new T.CylinderGeometry(.147,.104,.255,12),new T.MeshLambertMaterial({color:'#b95e3d'}),x,2.68,1.068)
    mesh(root,new T.CylinderGeometry(.163,.158,.044,12),new T.MeshLambertMaterial({color:'#e38e54'}),x,2.791,1.068)
    bush(x,2.795,1.068,.43,.365)
  }

  surface(flags,45,2,5.6,0,2.16)
  box('#948780',45,.15,.147,0,-.077,6.544)
  box('#605959',45,.099,8,0,-.15,10.6)
  surface(pavers,1.745,Math.hypot(2.94,.9),3.13,-.001-.448,1.52,Math.atan(.9/2.94))
  box('#8a5e50',2.49,.112,1.66,0,-.956,.83)
  for(const s of [-1,1]){
    box('#816855',16,1.22,s>0?3.37:4.6,s*8.81,-.609,s>0?2.915:2.3)
    box('#63473e',.112,1.14,s>0?3.36:4.593,s*.846,-.568,s>0?2.91:2.3)
    brick(s>0?3.35:4.55,.934,.779*s,-.461,s>0?2.907:2.302,'#bca18e',-s*PI/2)
  }
  for(const [x,w] of [[-8.422,15.2],[9.89,12.15]]){
    box('#837061',w,.431,.273,x,.211,4.447)
    brick(w,.432,x,.216,4.585,'#e3cfb2')
    box('#ad977c',w,.059,.289,x,.451,4.448)
    box('#534737',w,.267,2.84,x,.133,2.887)
  }
  for(let k=0;k<23;k++){
    const x=k*.55+.33
    const h=r(.94,1.72)
    bush(-1.35-x,.12,3.888,r(1.18,1.82),h,r(-.28,.28))
    bush(4.084+x,.21,3.984,r(1.23,1.87),h,r(-.24,.24))
    bush(-1.403-x,.13,2.61,r(1.48,2.06),h*1.26,r(-.44,.44))
  }
  for(const x of [-4.62,4.47]){
    beam('#594338',.283,[x,0,2.42],[x-.155,6.06,2.34])
    for(let i=0;i<15;i++){
      const xx=x+r(-1.12,1.04),y=r(2.124,7.23)
      beam('#563d34',.096,[x-.1,y-1.6,2.36],[xx,y+.187,2.46])
      bush(xx,y-.3,2.64+r(-.636,.642),r(2.09,3.38),r(2.025,3.32))
    }
    bush(x,.11,2.8,2.18,2.78)
  }

  // Bins and windblown leaves along the garden wall.
  for(const [x,z,size,c] of [[-.988,4.8,.47,'#336fac'],[3.425,4.246,1,ink],[3.194,3.51,.94,'#383939']]){
    const y=size
    box(c,y*.508,.84*y,y*.55,x,y*.504,z)
    box(c,y*.565,.087*y,y*.624,x,y*.939,z)
    box('#221f2b',y*.594,.031*y,y*.637,x,y*.9,z)
    box(c,y*.335,.065*y,y*.095,x,y*.989,z+.22*y)
    for(const s of [-1,1])box('#272332',y*.079,.164*y,y*.182,x+s*.234*y,y*.086,z-.164*y)
    shadow(root,x+.019,z,1.52*y,1.12*y,.9,.008)
  }
  for(let i=0;i<192;i++){
    const x=r(-7,7),z=4.62+r()**3*1.825
    box(['#996449','#b6844e','#d1a353','#a48462'][i%4],r(.036,.103),.006,r(.018,.035),x,.009,z,0,0,new T.Quaternion().setFromAxisAngle(vec(0,1,0),r(0,PI)))
  }
  shadow(root,.1,1.034,1.97,1.21,.68,-.893)
  const pathShade=shadow(root,.005,3.135,2.35,5,.43,-.443)
  pathShade.rotation.x-=Math.atan(.9/2.94)
  shadow(root,-2.61,4.63,5.38,.758,.44,.011)
  shadow(root,2.71,4.654,4.269,1.072,.48,.012)
  end()
  function pose(t,open=0,night=false){
    swing.rotation.y=-open*1.52
    warm.visible=jamb.visible=open>.01
    panes.map=night?lit:glass
    sideLights.color.set(night?'#c98651':'#566568')
    halo.opacity=night?.67:.084
    for(const [m,p] of moving)m.rotation.z=.013*sin(p+t*1.94)+.004*sin(t*4.38)
  }
  return {root,route,pose}
}
