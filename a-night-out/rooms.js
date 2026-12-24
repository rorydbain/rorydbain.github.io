import * as T from './three.js'
import {PI,TAU,sin,cos,ease,mix,canvas,gradient,oval,rect,path,stroke,rng} from './paint.js'
import {shadow,vec,tex,mesh,group,build} from './garden.js'
import {shot,set,glow,plank,ball,rod,paint,cord,decal,lettering} from './design.js'

const sets=new Map()
export function inside(id){
  if(!sets.has(id)) sets.set(id,({audience,sofa,stage})[id]())
  return sets.get(id)
}
function sofa(){
  const scene=set('#ffe5c0','#bc7377',1.64,'#ffd092',[2,3,1],1.28,'#ffc471',1.55)
  scene.background=new T.Color('#213445')
  const blue=new T.DirectionalLight('#a5dfff',1.23)
  blue.position.set(-1,1.9,3.8);scene.add(blue)
  const {box,end}=build(scene)
  box('#2c5653',12,6,.1,0,1.7,-1.62)
  box('#bc8464',11,.1,7,0,-.05,0)
  box('#dec28e',11,.15,.07,0,.074,-1.555)
  // Two little framed prints and a pool of lamplight.
  function print(x,y,z,w,h,d){
    const g=canvas(480,600)
    rect(g,'#f6dfbc',0,0,480,600)
    g.save();g.beginPath();g.rect(35,35,410,530);g.clip()
    rect(g,d?'#233757':'#d96541',0,0,480,600)
    oval(g,d?'#ff8b48':'#ffc15f',d?210:302,182,98)
    for(let i=0;i<4;i++){
      const c=['#efaa67','#627675','#2e5651','#102735'][i]
      const a=i%2?1:-1
      path(g,c,'M0 '+(252+i*85)+' Q115 '+(263+i*81-a*210)+' 308 '+(245+i*88)+' T510 '+(188+i*60)+' V600 H0Z')
    }
    g.restore()
    box('#55302c',w+.055,h+.055,.055,x,y,z)
    decal(scene,g.canvas,x,y,z+.03,w,h)
  }
  print(-2.154,1.845,-1.51,.59,.78,0)
  print(-1.4,1.916,-1.51,.52,.62,1)
  const emerald='#176361',fabric='#298482',trim='#113f42'
  plank(scene,emerald,0,.35,-.06,2.77,.35,1.04,.086)
  plank(scene,trim,0,.73,-.525,2.77,1.01,.23,.09)
  for(const s of [-1,1]){
    for(const z of [-.43,.34])rod(scene,'#6f3c28',s*1.14,.11,z,.067,.048,.22)
    plank(scene,fabric,.599*s,.535,.01,1.225,.222,.967,.079)
    plank(scene,emerald,.597*s,.896,-.358,1.216,.79,.246,.12).rotation.x=-.117
    plank(scene,emerald,1.32*s,.618,.02,.26,.668,1.01,.119)
    for(let i=0;i<3;i++)ball(scene,trim,(.25+i*.34)*s,1.023,-.243,.02,.02,.02)
    const pillow=group(scene,s*.911,.931,-.043)
    pillow.rotation.z=-s*.251;pillow.rotation.x=-.24
    plank(pillow,s<0?'#d96442':'#ef9b30',0,0,0,.558,.548,.283,.139)
    for(let k=-2;k<=2;k++)plank(pillow,'#ffdea4',k*.079,0,.14,.026,.356,.01,.004)
    shadow(scene,.801*s,0,.87,.69,.8,.652)
  }
  const lamp=1.55
  rod(scene,'#9b5736',lamp,.846,-.643,.033,.033,1.69)
  rod(scene,'#603e30',lamp,.043,-.643,.299,.332,.077)
  rod(scene,new T.MeshBasicMaterial({color:'#ffca69'}),lamp,1.702,-.643,.22,.393,.434,38)
  for(let n=0;n<36;n++){
    const a=TAU*n/36
    cord(scene,'#ebaf70',[lamp+.221*cos(a),1.92,-.643+.221*sin(a)],[lamp+.393*cos(a),1.485,-.643+.393*sin(a)],.005)
  }
  glow(scene,lamp,1.63,-.26,2.52,2.33,'#ffaf58',.72)
  const amber=new T.PointLight('#ff9d49',2.45,3)
  amber.position.set(lamp,1.47,-.668);scene.add(amber)
  // TV remote and dropped knitted blanket.
  const remote=group(scene,-.415,.677,.214)
  remote.rotation.y=-.66
  plank(remote,'#151826',0,0,0,.11,.041,.301,.017)
  for(let i=-1;i<=1;i++)for(let j=0;j<6;j++){
    rod(remote,j==0&&i===-1?'#fe3335':j===1?'#ddd7c1':'#757886',i*.029,.021,-.11+j*.038,.009,.009,.009)
  }
  const quilt=['#c55432','#e0743d','#ffc24b','#f4e3bf','#147671','#f4e3bf','#dc5432']
  for(let i=0;i<17;i++){
    const x=-1.118+i*.039
    box(quilt[i%7],.04,.024,.38,x,.651,.318)
    box(quilt[i%7],.04,.38+sin(i)*.027,.023,x,.46,.5)
    box('#f6d79d',.026,.082,.026,x,.247+sin(i)*.011,.5)
  }
  end()
  return {scene,blue}
}
function audience(){
  const scene=set('#ffe4d8','#ce7e88',1.35,'#ffd3a0',[2,2,4],2,'#ee3857',2.44)
  scene.background=new T.Color('#24132d')
  scene.fog=new T.FogExp2('#24132d',.151)
  const kit=build(scene),r=rng(90)
  const sphere=new T.SphereGeometry(1,12,8),detail=new T.SphereGeometry(1,8,5)
  const chair='#762336'
  kit.box('#30152d',20,8,.35,0,2,-5.7)
  const skins=['#db936a','#aa5843','#804632','#fcba88','#db9277'],hair=['#362235','#5a2c2d','#ba6538','#1f182b','#dfba83']
  for(let j=0;j<5;j++)for(let i=-5;i<=5;i++){
    const x=.72*(i+(j%2?0:.5)), y=.21*j,z=-1.21*j
    kit.box('#321827',.731,.14,1.23,x,y-.066,z)
    kit.box(chair,.68,.122,.48,x,y+.392,z)
    kit.box(chair,.644,.714,.13,x,y+.693,z-.226)
    kit.box('#8f3034',.662,.288,.211,x,y+.957,z-.225,0,0,null,sphere)
    for(const s of [-1,1])kit.box('#48222c',.054,.103,.51,x+s*.334,y+.641,z)
    if(!j&&Math.abs(x)<.75) continue
    const a=y+1.235+r(-.06,.1),c=skins[Math.floor(r(0,5))],wig=hair[Math.floor(r(0,5))]
    const top=['#20334c','#602537','#225361','#342342'][Math.floor(r(0,4))]
    kit.box(top,.247,.355,.175,x,a-.438,z,0,0,null,sphere)
    if(!j)for(const s of [-1,1]){
      kit.box(top,.092,.225,.096,x+s*.232,a-.438,z+.055,s*.093,-.206,null,sphere)
      kit.box(top,.076,.085,.173,x+s*.21,a-.584,z+.177,-s*.283,.304,null,sphere)
      kit.box(c,.064,.071,.084,x+s*.18,a-.62,z+.316,0,0,null,sphere)
      kit.box('#191b2d',.114,.114,.267,x+s*.113,a-.729,z+.244,0,0,null,sphere)
    }
    kit.box(c,.188,.225,.191,x,a,z,0,0,null,sphere)
    // The rest of the room is in shadow. Silhouettes, haircuts and smiles
    // vary from seat to seat, with the brightest light on the front two.
    const style=Math.floor(r(0,5))
    const dab=(colour,u,v,w,a1,a2,a3,angle=0)=>kit.box(colour,a1,a2,a3,x+u,a+v,z+w,angle,0,null,a1<.1?detail:sphere)
    if(style!==4)dab(wig,0,.137,-.047,.204,.143,.208)
    if(style===0||style===2)dab(wig,0,style===0?-.029:.111,-.105,.236,style===0?.285:.212,.174)
    if(style===3)for(let k=-2;k<=2;k++)dab(wig,k*.073,.215-.021*k*k,.012,.082,.084,.144)
    if(style===1||style===2)dab(wig,.054,.158,.095,.154,.068,.084,-.39)
    for(const s of [-1,1]){
      dab(c,s*.176,-.024,.005,.033,.049,.027)
      dab('#2b192b',s*.074,.006,.177,.024,.01,.009,-s*.13)
      dab('#53212f',s*.023,-.082,.175,.032,.009,.009,s*.355)
    }
  }
  for(let i=-3;i<=3;i++){
    const x=1.826*i,y=2.534+.252*cos(3*i)
    kit.box('#492034',.041,2.13,.027,x,y+1.076,-4)
    rod(scene,new T.MeshBasicMaterial({color:'#ffa955'}),x,y,-4,.102,.205,.226)
    glow(scene,x,y-.124,-3.9,1.74,1.51,'#ff7b32',.88)
  }
  const crowd=kit.end()
  crowd.material=crowd.material.clone()
  crowd.material.color.set('#aa889e')
  return {scene}
}
function stage(){
  const scene=set('#fcdfac','#882332',1.46,'#ffdea9',[-2,5,4],2.42,'#ff5556',1.25)
  scene.background=new T.Color('#250f27')
  const kit=build(scene),r=rng(120)
  // Plush velvet pleats over a small tongue-and-groove stage.
  const geo=new T.PlaneGeometry(22,9,420,1)
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)
    p.setZ(i,.125*sin(13*x)+.06*cos(22*x)+.25*sin(2.7*x))
  }
  geo.computeVertexNormals()
  mesh(scene,geo,paint('#791529'),0,4.35,-1.9)
  for(let j=0;j<28;j++){
    kit.box(['#713428','#803d29','#8a442e','#9e5436'][j%4],18,.079,.218,0,-.041,-2+j*.221)
  }
  for(let i=-19;i<=19;i++){
    const x=i*.39
    ball(scene,new T.MeshBasicMaterial({color:'#ffe5a0'}),x,.106,-1.287,.033)
    glow(scene,x,.11,-1.238,.44,.44)
  }
  kit.end()
  const key=new T.SpotLight('#ffdb9a',42,12,.32,.78)
  scene.add(key,key.target)
  // Taped cable, polished metal shaft and a wire mesh grille.
  const mic=group(scene,0,0,.07)
  rod(mic,'#1b1120',0,.028,0,.186,.216,.054)
  rod(mic,'#cb9553',0,.057,0,.135,.14,.017)
  rod(mic,'#26202c',0,.752,0,.016,.018,1.391)
  rod(mic,'#d7c6a9',0,1.141,0,.012,.013,.789)
  for(const y of [.102,.799,1.412])rod(mic,'#211926',0,y,0,.032,.031,.072)
  const head=group(mic,0,1.485,0)
  head.rotation.z=-1.102
  rod(head,'#221b20',0,0,0,.047,.03,.236)
  rod(head,'#d7ac77',0,.105,0,.045,.045,.014)
  const g=canvas(256,128)
  rect(g,'#3c3841',0,0,256,128)
  for(let i=-160;i<406;i+=9) for(const d of [-1,1])stroke(g,d===1?'#fff5cd':'#bfa482',3.3,i,0,i+128*d,128)
  ball(head,new T.MeshLambertMaterial({map:tex(g.canvas)}),0,.169,0,.075,.087,.075)
  rod(head,'#ceb186',0,.17,0,.078,.078,.011)
  const wire=new T.CatmullRomCurve3([[-.109,1.43,0],[-.2,1.28,.018],[-.032,.78,.02],[.052,.29,.02],[.23,.019,.082],[1.28,.012,.27],[1.82,.012,-.39],[1,.012,-.46],[2.5,.012,.42],[4,.01,.22]].map(a=>vec(...a)))
  mesh(mic,new T.TubeGeometry(wire,89,.009,6,false),paint('#1a1424'))
  shadow(mic,0,0,.88,.571,.9,.008)
  const stool=group(scene,-.921,0,-.28)
  rod(stool,'#48232b',0,.707,0,.227,.221,.073)
  rod(stool,'#b76737',0,.652,0,.206,.206,.045)
  for(let i=0;i<4;i++){
    const a=PI/2*i+.73
    cord(stool,'#bd6b40',[cos(a)*.223,0,sin(a)*.223],[cos(a)*.128,.655,sin(a)*.128],.025)
    cord(stool,'#d89357',[cos(a)*.19,.221,sin(a)*.19],[cos(a+PI/2)*.19,.221,sin(a+PI/2)*.19],.015)
  }
  shadow(stool,0,0,.77,.48,.8,.011)
  return {scene,key}
}

export function indoors(t,cam,people){
  const narrow=cam.aspect<.94
  if(t<36.7){
    const {scene,key}=inside('stage'),u=t-31,f=ease(.14,3.43,u)
    key.position.set(-1.26,4.88,2.1)
    key.target.position.set(-1.446+1.67*ease(.24,1.211,u),.822,-.66)
    key.intensity=42+12*ease(1.05,1.62,u)
    shot(cam,[mix(1.36,-.25,f),mix(1.59,1.19,f),mix(2.21,4.82,f)],
      [mix(.066,0,f),mix(1.52,narrow?1.65:1.381,f),0],mix(.479,3.049,f),mix(.461,2.11,f))
    return scene
  }
  if(t<41){
    const {scene}=inside('audience'),u=t-36.7,e=ease(0,4.25,u)
    shot(cam,[-.39+e*.72,1.197,2.73],[0,1.148+.07*e,0],1.565-.561*e,1.793-.358*e)
    people.couple.forEach(({root,pose},i)=>{
      const start=i?.9:.5
      const glance=ease(start-.15,start+.54,u)*ease(3.17-.26*i,2.44-.26*i,u)
      const laugh=.05+.95*ease(start,start+.65,u)*(.16+.84*ease(3.9,2.97+.16*i,u))
      scene.add(root);root.position.set(i?.342:-.342,0,0)
      root.rotation.y=(i?-1:1)*.119
      pose(u,0,glance*(i?-.64:.64),true,.071-.116*glance,0,laugh)
    })
    return scene
  }
  const {scene,blue}=inside('sofa')
  const u=t-41,e=ease(.04,3.96,u)
  blue.intensity=1.21+.227*sin(u*6.9)+.392*sin(14*u)
  scene.add(people.dog.root)
  people.dog.root.position.set(.007,.65,.063)
  people.dog.root.rotation.y=-.17
  people.dog.pose(u,{look:-.22+.593*ease(.36,.88,u),tilt:.278*ease(.64,1.22,u)-.4*ease(1.69,2.15,u),pitch:.165,wag:1.2,pant:ease(.6,1.6,u),sleep:ease(2.99,4.48,u)})
  shot(cam,[.527-.3*e,1.478-.31*e,3.21-e*1.42],[0,1.20-.06*e,0],2.128-e*.835,1.951-e*.81)
  return scene
}
