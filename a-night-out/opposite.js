import * as T from './three.js'
import {group,build,mesh,tex} from './garden.js'
import {canvas,rect,oval,path,gradient,rng} from './paint.js'
import {glow} from './design.js'

// The far side of the street, only visible looking out from Kobe's window.
// All the sashes, curtains and warm little interiors share one sheet.
function frontage(){
  const g=canvas(1536,768),r=rng(404)
  for(let n=0;n<12;n++){
    const x=(n%6)*256,y=Math.floor(n/6)*384
    g.save();g.translate(x,y)
    g.beginPath();g.rect(0,0,256,384);g.clip()
    rect(g,'#38354b',0,0,256,384)
    const lamp=n>=8
    rect(g,lamp?gradient(g,20,358,'#8e5559','#ed9c65','#ffc175','#a85343'):gradient(g,0,384,'#454469','#383957','#232941'),12,12,232,360)
    if(lamp){
      const u=n%2?70:180
      rect(g,'#8a484a',u-2,0,4,91)
      path(g,'#ffdea4','M'+(u-23)+' 76h46l18 41h-82Z')
      rect(g,'#703f4a',25,318,206,64)
      if(n===10||n===8){
        for(let i=0;i<8;i++)oval(g,'#60434d',171+r(-32,32),273+r(-24,17),11,32,r(-1.3,1.3))
        rect(g,'#56364b',146,290,51,57)
      }
    }
    for(const s of [-1,1]){
      g.save()
      if(s>0){g.translate(256,0);g.scale(-1,1)}
      const w=r(33,82)
      path(g,lamp?'#a95b54':'#36374f','M0 0H'+w+'Q'+(w*.22)+' 224 '+(w*.66)+' 384H0Z')
      g.restore()
    }
    if(n%4===3){
      const h=n===3?330:164
      rect(g,lamp?'#d98962':'#524e69',0,0,256,h)
      for(let j=12;j<h;j+=11)rect(g,lamp?'#f7b76b':'#635d73',0,j,256,3)
    }
    for(const u of [0,244])rect(g,'#9b8b8b',u,0,12,384)
    for(const v of [0,160,372])rect(g,'#a19392',0,v,256,12)
    g.restore()
  }
  return new T.MeshBasicMaterial({map:tex(g.canvas)})
}

export function opposite(scene){
  const root=group(scene),{box,beam,end}=build(root),r=rng(661)
  const ink='#33334b',pale='#9d8888',ash='#70616d'
  const pos=[],uv=[],ids=[]
  function sash(x,y,z,w=1.1,h=1.9){
    const idx=pos.length/3,cell=Math.floor(r(0,12))
    for(const v of [-1,1])for(const u of [-1,1]){
      pos.push(x-u*w/2,y+v*h/2,z)
      uv.push(((cell%6)+.5+.491*u)/6,cell<6?.75+.247*v:.25+.247*v)
    }
    ids.push(idx,idx+1,idx+2,idx+2,idx+1,idx+3)
    box(pale,w+.248,.093,.203,x,y-h/2,z)
    box(ash,w+.272,.184,.128,x,y+h/2+.088,z)
  }

  box('#6e6677',77,.125,5.6,24,-.064,15.28)
  box('#8e8187',77,.146,.119,24,-.063,12.531)
  box('#383d52',44,.11,6.51,48,-.17,9.25)
  box('#8a7f8a',44,.12,3,48,-.062,4.5)
  box('#413849',44,.45,2,43,.214,2.1)
  for(let i=0;i<6;i++){
    const x=-5+i*12.6,h=12+r(-.18,.27)
    const tone=['#75606b','#7a6a73','#826c70'][i%3]
    box(tone,12.6,h,4,x,h*.5,19)
    for(const y of [.23,2.91,h-.12])box(ash,12.6,.142,.37,x,y,17)
    box(ink,12.6,.31,4.55,x,h,19)
    box(ash,1.17,1.883,1.38,x+3.68,h+.68,18.75)
    for(const s of [-1,1]){
      const bay=x+s*4.116
      box(tone,3.38,h,1.16,bay,h*.5,16.456)
      for(let k=0;k<4;k++){
        const y=1.62+k*2.965
        sash(bay,y,15.858,1.34)
        for(const a of [-1,1])sash(bay+a*1.122,y,15.858,.63)
        box(pale,3.59,.099,1.437,bay,y-1.11,16.442)
        sash(x+s*1.47,y,16.993,1.145)
      }
      box(ink,3.585,.22,1.48,bay,h,16.457)
      box('#434258',.093,h,.112,x+s*2.21,h*.5,16.909)
      box(ash,5.52,.48,.41,x+3.522*s,.237,14.701)
      box('#364455',5.455,r(.768,1.111),1.04,x+3.522*s,.724,15.082)
    }
    box('#3b3447',1.415,2.518,.14,x,1.255,16.969)
    box('#2c3947',1.129,2.339,.137,x,1.17,16.895)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(ids)
  mesh(root,geo,frontage())

  // Broad dark canopies carry the quiet silhouettes into the vanishing point.
  const crown=new T.SphereGeometry(1,8,5)
  function tree(x,z,h){
    const y=h*.53
    box('#413947',.215,h*.78,.24,x,h*.39,z)
    for(let i=0;i<7;i++){
      const u=x+r(-1.95,1.95),v=z+r(-1.14,1.14),w=r(.95,1.97)
      const a=y+w+r(-.44,1.27)
      beam('#413947',.119,[x,y-.81,z],[u,a,v])
      box(['#29364b','#303e52','#3b5055','#404c5a'][i%4],w,r(1,1.65),w*.8,u,a,v,0,0,null,crown)
    }
  }
  for(const x of [3.7,22.72,31.1,45.55])tree(x,13.83,r(6,8.5))
  for(let k=0;k<7;k++)tree(22+3.4*k,1.77,r(6.6,8.1))
  box('#3a4058',1,12,28,59,5.89,6)
  const light=new T.MeshBasicMaterial({color:'#ffdc9c'})
  for(const x of [5.84,18.58,33.6]){
    const z=12.934
    box(ink,.104,4.16,.104,x,2.08,z)
    box(ink,.19,.85,.19,x,.427,z)
    box(ink,.485,.104,.485,x,4.071,z)
    box(ink,.64,.097,.64,x,4.728,z)
    mesh(root,new T.CylinderGeometry(.278,.198,.576,6),light,x,4.399,z)
    glow(root,x-.302,4.399,z-.29,3.93,3.93,'#ee9450',.55)
  }
  end()
  return root
}
