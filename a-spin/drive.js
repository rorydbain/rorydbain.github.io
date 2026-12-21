import * as T from './three.js'
import {PI, sin, cos, mix, ease, clamp, rng, sky, land, oval, path} from './paint.js'
import {build, woodland, ground, shadow} from './garden.js'
import {home} from './house.js'
import {polo} from './polo.js'
import {village, hills} from './scotland.js'

function driveway(scene,plants) {
  const random=rng(808),lines=build(scene)
  scene.add(home())
  ground(scene,100,73,0,-13,'grass','#b6c75d',-.02)
  ground(scene,6.7,8,4.18,4,'drive','#a4998b',0)
  ground(scene,64,6.5,0,11.25,'road','#857f80',.001)
  ground(scene,65,1.15,0,7.425,'path','#c2b7ac',-.01)
  ground(scene,66,1,0,15,'path','#bda896',0)
  for(const s of [-1,1]){
    for(let x=-31;x<31;x+=1.1){
      const walk=x<.65||x>7.6
      lines.box('#cec1ac',1.082,s>0||walk?.098:.02,.148,x,.004,11.25+s*3.27)
      if(walk&&s<0)lines.box('#79716d',.014,.016,1.12,x+.54,-.014,7.422)
    }
    for(let j=0;j<22;j++)lines.box(j%3?'#825c49':'#8a674a',.212,1.66,.101,9.2*s,.83,-5.62+j*.221)
    for(let x=0;x<11;x++){
      plants.tree((8.4+random(0,8))*s,random(-6,2),random(4,12),x%2?'apple':'lime')
      plants.tree((8.14+random(0,6))*s,random(-1,4),random(1.4,2.1),'oak',true)
    }
    plants.meadow(5*s,19*s,15.65,16.31,18,.38)
  }
  lines.end()
  shadow(scene,1.1,.253,16.5,2.7,.37)
  for(let i=0;i<23;i++)plants.tree(random(-23,23),random(-20,-11),random(7,15),i%3?'apple':'lime')
  plants.tree(-5.3,3.92,6.28,'apple')
  plants.tree(-1.07,4.19,5.287,'oak').scale.x=.635
  for(let i=0;i<8;i++)plants.tree(-7.754+.593*i,.173,random(.68,1.42),i%2?'oak':'apple',true)
  plants.tree(8.24,3.89,5.26,'lime')
  plants.meadow(-8,-3.5,.768,1.69,13,.411)
  plants.meadow(-11,.4,1.36,6.7,25,.168)
  return (t,a,cam,car)=>{
    const u=ease(.4,5.72,t),n=1-ease(.53,1.47,a)
    // Follow the rear axle straight out past the kerb, then turn right
    // from Angus's seat into the left-hand lane on the far side.
    const d=.68*Math.max(0,t-.58)**2
    const axle=1.325*.952,radius=4.8,start=12.68-radius-(2.842-axle),end=start+radius*PI/2
    const turn=clamp((d-start)/(end-start))*PI/2
    const x=4.257-radius*(1-cos(turn))-axle*sin(turn)-Math.max(0,d-end)
    const z=2.842-axle+Math.min(d,start)+radius*sin(turn)+axle*cos(turn)
    const track=ease(.24,4.63,t)
    car.root.position.set(x,.012,z)
    car.root.rotation.y=-PI/2-turn
    car.drive(d,t,-Math.atan(2*axle/radius)*(ease(start-.97,start+.78,d)-ease(end-.74,end+.82,d)),t>.517)
    const dx=mix(-1.278,x-3.968-n*3.59*ease(3.9,5.22,t),track)
    cam.position.set(dx,mix(3.444,1.68,track)+n*.88,mix(17.36,z+6.99,track)+n*6.29)
    cam.lookAt(mix(.91+n*2.31,x,track),mix(2.747,1.177,track)+n*.53,mix(1.28,z,track))
    cam.fov=mix(36.6,30.2,u)+n*12
  }
}

const sceneTypes={driveway, doune:hills, shop:village}, sets=new Map()
let backdrop,mountains,car

function set(id) {
  const scene=new T.Scene(),plants=woodland(scene,73)
  const light=new T.DirectionalLight('#ffeccd',1.86)
  light.position.set(-5,8,5)
  scene.add(new T.HemisphereLight('#fffdf8','#e1d6ef',1.858),light)
  scene.fog=new T.Fog('#e8e5d2',id==='doune'?19:24,id==='doune'?139:80)
  const pose=sceneTypes[id](scene,plants)
  scene.traverse(o=>{ const m=o.material?.map; if(m&&o.material.alphaTest>.3)m.wrapT=T.ClampToEdgeWrapping })
  return {scene,plants,pose}
}

export function prepareDrive(shot) {
  car??=polo()
  backdrop??=sky()
  mountains??=land('hills')
  if(!sets.has(shot))sets.set(shot,set(shot))
  return sets.get(shot)
}

export function drive(shot,t,cam,g,fx,W,H){
  const {scene,plants,pose}=prepareDrive(shot)
  if(car.root.parent!==scene)scene.add(car.root)
  pose(t,W/H,cam,car)
  plants.breeze(t,cam)
  const horizon=H*(.5+Math.tan(cam.rotation.x)*.5/Math.tan(cam.fov*PI/360))
  const s=Math.max(H/1000,W/2150),dx=W*.5-1400*s+(cam.rotation.y*194-t*8)*s
  g.fillStyle='#a2b969';g.fillRect(0,0,W,H)
  g.drawImage(backdrop,dx,horizon-995*s,2800*s,1100*s)
  g.drawImage(mountains,dx,horizon-185*s,2800*s,820*s)
  // A little drift of swifts, and pollen in the light.
  fx.save()
  fx.scale(H/1000,H/1000)
  const w=W/H*1000
  if(shot==='doune')for(let i=0;i<4;i++){
    fx.save();fx.translate(w*(.7-.095*t)+i*32,135+sin(t*2+i*9)*15+cos(i)*39)
    const wing=10*sin(t*6.1+i*2.7)
    for(const side of [-1,1]){
      fx.scale(side,1)
      path(fx,'#344d64','M0 0Q6 '+(wing-5)+' 14 '+wing+'Q8 '+(wing-3)+' 0 2Z')
      fx.scale(side,1)
    }
    fx.restore()
  }
  for(let i=1;i<65;i++){
    const x=w*(.5+.55*sin(i*589.4-t*(shot==='doune'?.42:.124)))
    oval(fx,'#ffffe880',x,500+512*cos(i*127.6+t*.153),1.2+.83*sin(i*9+t),.9,t)
  }
  fx.restore()
  return scene
}
