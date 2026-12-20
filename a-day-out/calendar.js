import {vignette} from './months.js'
import * as T from './three.js'
import {RoundedBoxGeometry} from './round.js'
import {canvas,oval,path,rect,stroke,gradient,rng,PI,TAU,sin,cos,ease,mix,clamp} from './paint.js'

function robin(g) {
  // Feet, tail and the warm shadow under the wing.
  for(let x of [-26,13]){
    stroke(g,'#67493e',4,x,47,x-4,82,x-18,86);stroke(g,'#67493e',3,x-5,81,x+11,88)
  }
  path(g,'#503b39','M-65 -3Q-109 1 -190 40 Q-204 64 -132 45 L-75 34Z')
  path(g,'#886446','M-102 8 L-170 37 L-81 17Z')
  path(g,'#684232','M-104 18Q-48 -108 -12 -108 Q80 -144 87 -40 Q92 63 -5 69 Q-65 68 -104 18Z')
  path(g,gradient(g,-94,165,'#96653b','#d68c4b','#fff7db','#d6b990'),'M-101 18 Q-40 -89 -23 -98 Q57 -146 84 -53 Q92 45 16 63 Q-61 80 -101 18Z')
  path(g,gradient(g,-96,131,'#fb9244','#de4f20','#f29c46'),'M41 -98 Q83 -90 85 -38 Q93 15 38 29 Q-6 28 -21 -24 Q-14 -95 41 -98')
  path(g,'#493031','M78 -68 L114 -55 L81 -49Z')
  path(g,'#ffb431','M82 -56L110 -55L83 -51Z')
  oval(g,'#63342b',49,-65,13,14);oval(g,'#241b23',49,-65,10,11)
  oval(g,'#fffef1',53,-69,4);oval(g,'#edc576',47,-59,1.8)
  path(g,'#674737','M-6 -26 Q-18 25 -124 26 Q-49 -96 -6 -26Z')
  path(g,'#a1784e','M-17 -32 Q-39 6 -106 15 Q-44 -66 -17 -32Z')
  for(let i=0;i<4;i++)stroke(g,'#e4b575',3,-69+i*11,-7-i*4,-61+i*11,-10-i*4)
  for(let i=0;i<5;i++)stroke(g,'#fff2c0',2,14+i*10,34-i*2,16+i*10,30-i*2)
}
function sprig(g) {
  path(g,'#694633','M-482 73Q-250 35 -140 71 T270 58 L470 1 L470 15 L260 71 Q86 119 -138 87 Q-283 62 -482 105Z')
  path(g,'#986447','M-482 72Q-288 46 -146 69 T254 63 Q60 111 -154 77 Q-320 65 -482 93Z')
  const r=rng(5)
  for(const x of [-310,-249,-173,165,249,316]){
    const y=76-Math.abs(x)*.065,sign=x<0?-1:1,yy=y-r(26,104),xx=x+sign*r(17,51)
    stroke(g,'#6a453b',5,x,y,xx,yy)
    for(let j=0;j<4;j++){
      const a=j*1.6-.3,X=xx+cos(a)*22,Y=yy+sin(a)*20
      oval(g,'#386957',X,Y,29,11,a)
      stroke(g,'#d7dc88',1.8,xx,yy,X,Y)
    }
    for(let j=0;j<3;j++){
      let X=xx+r(-16,18),Y=yy+r(-20,17)
      oval(g,'#b63c2b',X,Y,10);oval(g,'#ffb557',X-3,Y-3,3)
    }
    oval(g,'#fffaf0',xx-3,yy-28,32,8)
  }
  path(g,'#fffef5','M-452 65 Q-339 29 -283 53 T-148 63 L-149 72 Q-300 54 -460 87Z')
}
const names=['December','January','February','March','April','May']
const days=[31,31,28,31,30,31], first=[1,4,0,0,3,5]
function printSheet(m){
  const g=canvas(840,920),r=rng(630)
  rect(g,gradient(g,0,920,'#e0cba4','#fff4d8','#fff9ec','#fff6db'),0,0,840,920)
  g.save()
  g.beginPath();g.roundRect(24,22,792,367,14);g.clip()
  if(m) vignette(g,m)
  else {
    rect(g,gradient(g,0,390,'#628aa3','#b8d7e3','#fff6d8'),0,0,840,400)
    oval(g,'#fff1c6',615,145,67)
    for(let j=0;j<2;j++){
      for(let i=0;i<65;i++)oval(g,['#e1eef2','#fffdf1'][j],i*15,360+j*26+sin(.13*i+j*4)*36,60,r(48,85))
    }
    for(let i=0;i<75;i++)oval(g,'#fffef3af',r(28,816),r(40,373),r(1,5))
    g.translate(420,211);sprig(g)
    g.scale(1.11,1.1);g.translate(4,-6)
    g.rotate(-.08);robin(g)
  }
  g.restore()
  g.fillStyle='#214d41';g.textAlign='center'
  g.font="italic 74px Baskerville, Georgia, serif"
  g.fillText(names[m],420,463)
  let gap=g.measureText(names[m]).width/2+34
  for(const s of [-1,1]){
    stroke(g,'#b49051',2,420+gap*s,438,420+s*296,438)
    oval(g,'#bd8b4e',420+(gap-5)*s,438,6,6)
  }
  // Monday first. In May 2027 the ninth falls in the final column of week two.
  for(let i=0;i<=6;i++)stroke(g,'#ceb998b0',1.8,43,488+i*65,797,488+i*65)
  for(let i=1;i<7;i++)stroke(g,'#ceb998b0',1.8,42+i*108,488,42+i*108,878)
  for(let i=0;i<days[m];i++){
    let j=first[m]+i,x=96+j%7*108,y=520.5+Math.floor(j/7)*65
    oval(g,j%7===6?'#bc5143':'#4c635b',x,y,9.3,9.3)
    oval(g,'#fff2d652',x-3,y-3,3.8)
  }
  for(let x of [154,686]){
    oval(g,'#f9e3ad',x,48,21);oval(g,'#483f39',x,48,17)
  }
  for(let i=0;i<3600;i++)oval(g,'#84552c12',r(0,840),r(0,920),r(.3,1.6),.66)
  return g.canvas
}
function pageTexture(a){
  const m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m
}
export function calendar(){
  const root=new T.Group(),sheets=[]
  const mount=new T.Mesh(new RoundedBoxGeometry(4.44,4.87,.15,3,.077),new T.MeshStandardMaterial({color:'#22625b'}))
  mount.position.z=-.165;root.add(mount)
  const stack=new T.Mesh(new RoundedBoxGeometry(4.21,4.61,.12,3,.038),new T.MeshStandardMaterial({color:'#e4cbaa'}))
  stack.position.z=-.046;root.add(stack)
  for(const x of [-1.33,1.33]){
    let ring=new T.Mesh(new T.TorusGeometry(.34,.048,12,44),new T.MeshStandardMaterial({color:'#e6ab55',metalness:.27,roughness:.27}))
    ring.rotation.y=PI/2;ring.position.set(x,2.4,-.01);root.add(ring)
    const conn=new T.Mesh(new T.TorusGeometry(.075,.014,9,24),new T.MeshBasicMaterial({color:'#c7873c'}))
    conn.position.set(x,2.06,.07);root.add(conn)
  }
  for(let i=0;i<6;i++){
    const geo=new T.PlaneGeometry(4.2,4.6,8,42)
    const mat=new T.MeshBasicMaterial({map:pageTexture(printSheet(i)),side:T.DoubleSide})
    const mesh=new T.Mesh(geo,mat)
    root.add(mesh);sheets.push(mesh)
  }
  // Wax-pencil cross is drawn in real time on the second Sunday.
  const pen=canvas(190,148)
  const cross=new T.Mesh(new T.PlaneGeometry(.66,.5),new T.MeshBasicMaterial({map:pageTexture(pen.canvas),transparent:true,depthWrite:false}))
  cross.position.set(1.62,-.628,.05);root.add(cross)
  let prev=-1
  function mark(f){
    const n=Math.floor(110*f)
    if(prev===n)return;prev=n;pen.clearRect(0,0,190,148)
    for(let i=0;i<n;i++){
      const a=(i%55)/54,dx=i<55?1:-1
      oval(pen,'#d43725',95+dx*(a-.5)*95+sin(7*a)*2,74+(a-.5)*86+cos(6*a)*2,6.6+sin(a*14)*.64,6.3)
    }
    cross.material.map.needsUpdate=true
  }
  function update(t,aspect){
    const lift=ease(7.46,8.85,t)
    root.position.y=.045*sin(t*2.7)+lift*7.4
    root.rotation.set(-.04+.04*sin(t*1.2)+lift*.49,-.13+.16*sin(.68*t)-lift*.65,.05*cos(.9*t)-.18*lift)
    root.scale.setScalar(Math.min(1,aspect*1.25)*(.93+ease(.2,6.6,t)*.1))
    mark(ease(6.11,6.87,t))
    sheets.forEach(({geometry,material},i)=>{
      const u=i===5?0:clamp((t-1.08-1.035*i)/.764)
      const pos=geometry.attributes.position
      for(let j=0;j<pos.count;j++){
        const d=Math.floor(j/9)/42,x=pos.getX(j),len=4.6*d-.24
        let a=PI*ease(.018,.83,u+d*.17*u)
        a+=sin(PI*u)*(.65*d-.44+sin(d*PI)*.22+x*.055)
        pos.setY(j,2.06-len*cos(a)+ease(.72,1,u)*4.7)
        pos.setZ(j,.02+(5-i)*.007+Math.max(0,len)*sin(a)+.11*sin(PI*d)*sin(PI*u))
      }
      pos.needsUpdate=true;material.color.setScalar(1-.27*sin(u*PI))
    })
  }
  return {root,update}
}
