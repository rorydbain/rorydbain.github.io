import * as T from './three.js'
import {group,build,mesh,tex,shadow,vec} from './garden.js'
import {canvas,rect,path,oval,stroke,gradient,rng,PI,TAU,sin,cos} from './paint.js'

// A little row of interiors, painted on one sheet so the lit panes can be
// drawn together. The open bay has a deeper recess for the dog.
function glass(){
  const g=canvas(1280,1024),r=rng(182)
  for(let i=0;i<8;i++){
    const lit=i>2
    g.save()
    g.translate(i%4*320,i>=4?512:0)
    g.beginPath();g.rect(0,0,320,512);g.clip()
    rect(g,lit?gradient(g,0,512,'#9b5260','#ffb156','#ffd486','#ce6851'):gradient(g,0,512,'#42547c','#635f83','#2d354c','#171f37'),0,0,320,512)
    if(i===3){
      rect(g,gradient(g,0,512,'#81435b','#bf5b5c','#eb824d','#784352'),0,0,320,512)
    }
    if(!lit){
      for(let j=0;j<12;j++){
        const x=j*35-27,y=r(220,320)
        rect(g,'#26344885',x,y,36,320)
        rect(g,'#2634489a',x+6,y-24,8,24)
      }
      stroke(g,'#a4d5fa29',23,0,202,320,28)
      stroke(g,'#a4d5fa29',9,0,230,320,56)
    }
    const x=i===7?178:r(84,232),y=i===7?123:r(72,218)
    if(lit){
      const grad=g.createRadialGradient(x,y,0,x,y,211)
      grad.addColorStop(0,'#fff6b8');grad.addColorStop(1,'#ffb04e00')
      rect(g,grad,0,0,320,512)
      stroke(g,'#774236',3,x,0,x,y)
      path(g,'#fff6ba','M'+(x-28)+' '+(y-14)+'h56l20 48h-96Z')
      oval(g,'#fffbdc',x,y+34,48,8)
    }
    if(i===7){
      // Lamplight and picture frames inside the bay.
      rect(g,'#834638',6,166,32,115)
      rect(g,'#d57f5d',17,175,15,97)
      rect(g,'#984637',252,202,68,85)
      rect(g,'#f9b561',259,209,61,71)
      path(g,'#965c47','M260 274l26-32 34 31Z')
      oval(g,'#f27a52',305,233,10)
    }else{
      rect(g,lit?'#a953404a':'#20294099',0,438,320,74)
      if(i%3===0){
        rect(g,'#653640',30,303,116,209)
        for(let l=0;l<3;l++) for(let b=0;b<8;b++){
          let h=r(31,60)
          rect(g,['#dd8452','#842f38','#bd7155','#464557'][Math.floor(r(0,4))],36+b*13,366+l*68-h,11,h)
        }
      }
      for(const s of [-1,1]){
        g.save()
        if(s<0){g.translate(320,0);g.scale(-1,1)}
        const w=i===5?125:r(40,100)
        for(let u=0;u<5;u++){
          const a=w-u*w/5
          path(g,lit?u%2?'#b24a3e':'#d26343':u%2?'#30334e':'#41435f','M0 0 H'+a+' Q'+(a*.28)+' 280 '+(a*.7)+' 512H0Z')
        }
        g.restore()
      }
      if(i===1||i===4){
        for(let k=0;k<15;k++){
          let x=r(105,265),y=r(337,448)
          stroke(g,'#413138',4,180,472,x,y)
          oval(g,'#333839',x,y,13,28,r(-1.3,1.3))
        }
        path(g,'#593136','M141 452h78l-8 60h-63Z')
      }
      if(i%3===2){
        const y=i===5?452:232
        rect(g,lit?'#d87b52':'#45455c',0,0,320,y)
        for(let a=0;a<y;a+=15)rect(g,lit?'#ffc579':'#56576a',0,a,320,10)
      }
    }
    g.restore()
  }
  return tex(g.canvas)
}

function panes(root){
  const pos=[],uv=[],ids=[]
  return {
    add(idx,x,y,z,w,h,ang=0){
      const a=pos.length/3
      for(const s of [-1,1]) for(const u of [-1,1]){
        pos.push(x+u*cos(ang)*w/2,y+s*h/2,z-u*sin(ang)*w/2)
        uv.push((idx%4+.5+.49*u)/4,(idx<4?.75:.25)+s*.242)
      }
      ids.push(a,a+1,a+2,a+2,a+1,a+3)
    },
    finish(){
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      geo.setIndex(ids)
      mesh(root,geo,new T.MeshBasicMaterial({map:glass()}))
    }
  }
}

function lamplight(){
  const g=canvas(128),rad=g.createRadialGradient(64,64,0,64,64,64)
  for(const [x,c] of [[0,'#fffec7'],[.11,'#ffbd77cc'],[.45,'#ff945447'],[1,'#f8654300']])rad.addColorStop(x,c)
  rect(g,rad,0,0,128,128)
  return tex(g.canvas)
}

export function tenement(scene){
  const root=group(scene),r=rng(2872),{box,beam,end}=build(root),glassware=panes(root)
  const sunny='#ffdeae',clay='#d5a073',ochre='#a87457',amber='#be865d',burnt='#895e4b',ash='#67525b',slate='#343543',ink='#292839',trim='#fff0d6'
  const radiance=lamplight()
  const lit=new T.MeshBasicMaterial({color:'#fff7c0'})
  const metal=new T.CylinderGeometry(.5,.5,1,10)
  const sphere=new T.SphereGeometry(1,7,5)
  const up=vec(0,1,0)
  function round(c,x,y,z,w,h,d){
    box(c,w,h,d,x,y,z,0,0,null,sphere)
  }
  function glow(x,y,z,w,h,strength,horiz=false){
    const material=new T.MeshBasicMaterial({map:radiance,depthWrite:false,transparent:true,opacity:strength,blending:T.AdditiveBlending})
    const s=mesh(root,new T.PlaneGeometry(w,h),material,x,y,z)
    if(horiz)s.rotation.x=-PI/2
    return material
  }
  function pillar(c,x,y,z,w,h){box(c,w,h,w,x,y,z,0,0,null,metal)}
  // Stone trim follows the angled sides of the canted bays.
  function plane(x,z,a){
    const q=new T.Quaternion().setFromAxisAngle(up,a)
    const X=(u,d)=>x+u*cos(a)+d*sin(a),Z=(u,d)=>z-u*sin(a)+d*cos(a)
    const block=(c,u,y,v,w,h,d)=>box(c,w,h,d,X(u,v),y,Z(u,v),0,0,q)
    const pane=(i,u,y,v,w,h)=>glassware.add(i,X(u,v),y,Z(u,v),w,h,a)
    return {block,pane}
  }
  function sash(face,u,y,w,idx,bay=false,dog=false){
    const {block,pane}=face
    if(!dog)block(burnt,u,y,.018,w+.18,2.38,.094)
    if(!dog){
      block(ink,u,y,.072,w+.025,2.11,.075)
      pane(idx,u,y,.115,w,2.08)
    }
    for(const s of [-1,1]){
      block(ochre,u+s*(w*.5+.108),y,.076,.184,2.29,.203)
      block(clay,u+s*(w*.5+.081),y,.16,.14,2.28,.074)
      block(trim,u+s*(w*.5-.013),y,.136,.054,2.14,.074)
      block(trim,u,y+s*1.04,.136,w,.068,.074)
    }
    block('#e8d2ba',u,y+.146,.132,w,.06,.085)
    block(trim,u,y+.174,.167,w,.042,.034)
    block(sunny,u,y-1.11,.139,w+.28,.088,.26)
    if(!bay){
      block(burnt,u,y-1.216,.1,w+.44,.11,.21)
      block(clay,u,y+1.18,.093,w+.44,.14,.245)
      block(ochre,u,y+1.09,.088,w+.46,.055,.228)
      block(sunny,u,y+1.275,.12,w+.54,.066,.32)
    }
  }
  const sandstone=['#e4bc94','#ce9c73','#d9a77c','#d4946e','#e4ac83','#e2b38b','#eec495','#c89271']
  function stone(x1,x2,start,stop){
    for(let i=start;i<stop;i++){
      let x=x1
      while(x<x2-.002){
        let w=Math.min(r(.81,1.55),x2-x)
        if(x2-x-w<.42)w=x2-x
        box(sandstone[Math.floor(r(0,8))],w-.008,.393,.116,x+w/2,i*.4+.2,-.057+r(-.004,.003))
        x+=w
      }
    }
  }
  // The adjoining closes share a roofline and stone string courses.
  for(const centre of [-14,0,14]){
    box('#aa7960',14,12.8,4,centre,6.4,-4.28)
    stone(centre-7,centre+7,7,32)
    stone(centre-7,centre-.82,0,7);stone(centre+.82,centre+7,0,7)
    for(const [y,h,d,c] of [[.25,.5,.08,burnt],[3.14,.066,.185,ochre],[3.22,.11,.21,clay],[3.29,.028,.24,sunny],[12.41,.2,.26,ochre],[12.56,.16,.38,clay],[12.7,.1,.44,sunny],[12.81,.12,.48,slate]]){
      if(y<3)for(const s of [-1,1])box(c,6.16,h,d,centre+s*3.92,y,d*.25)
      else box(c,14,h,d,centre,y,d*.25)
    }
    box(slate,14,1.67,4.9,centre,12.77,-2.49,.0,.32)
    for(const s of [-1,1]){
      let cx=centre+5*s
      box(clay,1.5,2.1,1.12,cx,13.58,-2.15)
      box(burnt,1.69,.13,1.25,cx,14.61,-2.15)
      for(let j=-1;j<2;j++){
        pillar('#a65542',cx+j*.47,14.93,-2.15,.28,.61)
        pillar('#783939',cx+j*.47,15.2,-2.15,.32,.11)
      }
      // High sash windows in pairs alongside the projecting bays.
      for(let i=0;i<4;i++){
        const pair=plane(centre+s*1.97,0,0)
        if(!i)sash(pair,0,1.78,1.11,s<0?2:4)
        else {
          for(const j of [-1,1]){
            const n=Math.floor(r(0,7))
            const dim=j===s && i%2===1
            sash(pair,j*.661,i*3.2+1.78,1.012,dim?n%3:n)
          }
          pair.block(clay,0,i*3.2+3.00,.113,2.89,.137,.233)
          pair.block(sunny,0,i*3.2+3.08,.133,2.97,.048,.29)
        }
      }
      const pipeX=centre+s*3.19
      pillar(slate,pipeX,6.33,.16,.092,12.65)
      for(let j=0;j<9;j++)pillar(ink,pipeX,.45+j*1.42,.16,.13,.087)
      const focus=centre===0&&s===-1
      // Centre and two leaves, each with a worn moulding wrapping the corner.
      for(const j of [-1,0,1]){
        const face=plane(cx+j*1.29,j?.698:1.395,j*Math.atan2(1.395,.66))
        const f=j?1.544:1.92
        for(let i=0;i<4;i++){
          const b=i*3.2,dog=focus&&i===0&&!j
          const idx=focus&&i===0?3:Math.floor(r(0,7))
          const {block}=face
          if(dog){
            face.pane(7,0,b+1.78,-1.23,2.59,2.63)
            block('#edb278',0,b+.727,-.49,f+.12,.146,1.52)
            for(const sign of [-1,1]){
              block('#cb7453',.825*sign,b+1.81,-.48,.19,2.22,1.4)
              for(let k=0;k<4;k++)block(k%2?'#ac4b35':'#d05d3f',sign*(.641+k*.044),b+1.81,-.459+k*.04,.072,2.22,.103)
            }
          }else block(clay,0,b+1.79,-.077,f+.047,2.65,.21)
          sash(face,0,b+1.78,j?.865:1.372,idx,true,dog)
          for(const [dy,h,d,c] of [[.245,.49,.11,clay],[.465,.064,.24,amber],[.526,.09,.289,sunny],[.621,.128,.21,ochre],[2.962,.197,.143,ochre],[3.089,.066,.245,sunny],[3.16,.08,.23,burnt]])
            block(c,0,b+dy,.012,f+d*.55,h,.11+d)
          for(const sign of [-1,1])block(clay,sign*(f/2-.078),b+1.756,.019,.182,2.27,.298)
        }
        face.block(slate,0,12.826,-.37,f+.15,.128,1.35)
      }
      if(centre===0&&s===-1)glow(cx,1.88,1.57,3.8,3.66,.102)
    }
    if(centre){
      box('#353f43',1.72,2.96,.28,centre,1.45,-.08)
      box('#885c46',1.89,.165,.29,centre,2.858,.1)
      glassware.add(2,centre,1.68,.083,.7,1.118)
    }
  }

  // Deep emerald close door with a frosted central light and a brass buzzer.
  const mint='#33725f',green='#1d5046',dark='#0e3431'
  const pivot=group(root,-.777,.006,0),door=build(pivot)
  door.box(green,1.56,2.463,.102,.78,1.231,0)
  for(const s of [-1,1]){
    const x=.78+s*.342
    for(const [y,h] of [[.477,.652],[1.623,1.354]]){
      door.box(dark,.604,h,.056,x,y,.067)
      door.box(mint,.567,h-.045,.034,x,y,.089)
      door.box(y>1?'#90bdb1':green,.506,h-.124,.038,x,y,.101)
      if(y>1){
        door.box('#bbd2bc',.023,h-.16,.012,x,y,.119)
        for(let i=0;i<5;i++)door.box('#aec9ad',.48,.027,.02,x,1.197+i*.216,.121)
      }
    }
    const p=s*.87
    box(ochre,.23,2.63,.32,p,1.315,.017)
    box(dark,.105,2.48,.138,.805*s,1.24,.05)
    box('#a76548',.14,2.63,2.41,.84*s,1.27,-1.23)
  }
  door.box('#edb160',.075,.317,.082,1.416,.943,.146)
  door.box('#ffcf7e',.38,.056,.076,1.261,1.024,.209)
  door.box('#e2a35d',.413,.098,.066,.78,.853,.123)
  door.box('#634730',.334,.041,.067,.78,.849,.126)
  door.end()
  box(green,1.69,.13,.159,0,2.538,.057)
  box(clay,2.015,.28,.189,0,2.727,.084)
  box(sunny,2.078,.081,.267,0,2.891,.105)
  box('#392f32',.155,.348,.115,1.015,1.383,.15)
  for(let k=0;k<4;k++){
    box('#bea182',.105,.054,.03,1.009,1.286+k*.068,.197)
    box('#fff7ab',.045,.014,.025,.996,1.29+k*.068,.211)
  }
  glassware.add(7,0,1.22,-2.205,1.97,2.96)
  box('#aa694a',1.62,.092,2.3,0,-.045,-1.167)
  box('#945b41',1.62,.12,2.32,0,2.53,-1.167)
  const spill=glow(-.021,.014,.292,3.55,3.69,.37,true)
  const wall=-1.108
  box(ink,.132,.52,.245,wall,2.11,.117)
  box(ink,.278,.063,.298,wall,2.32,.206)
  box(ink,.224,.054,.234,wall,1.932,.206)
  mesh(root,new T.CylinderGeometry(.126,.089,.34,6),lit,wall,2.13,.205)
  glow(wall,2.1,.38,2.3,2.3,.57)
  // Smooth slabs of the garden path and the broad, bluish pavement.
  box('#586076',54,.13,6.27,0,-.077,2.97)
  box('#383d52',54,.112,15.77,0,-.167,13.775)
  for(let j=0;j<4;j++)for(let k=-15;k<=15;k++){
    const x=k*1.48+(j%2)*.74
    box(['#98929a','#9b979c','#8f8b96','#9b969c','#a49da0'][Math.floor(r(0,5))],1.463,.07,.718,x,-.035,3.37+j*.73)
    if(!j)box('#beabad',1.463,.148,.156,k*1.48,-.074,5.984)
    if(!j&&k%2)box('#cab9a8',1.324,.005,.089,k*1.48,-.106,9.3)
  }
  for(const s of [-1,1]){
    for(let j=0;j<5;j++)box(j%2?'#978084':'#ac9894',.978,.082,.586,s*.497,-.041,.304+j*.6)
    box('#423a3e',18,.171,2.96,s*10,.015,1.45)
    box('#967868',18,.318,.24,s*10,.152,2.89)
    box('#b9a497',18,.082,.272,s*10,.337,2.89)
    box('#826e6c',.145,.213,2.97,s*1.056,.09,1.47)
    shadow(root,s*4.37,3.064,8.9,1.15,.66,.017)
  }
  box('#736365',1.984,.06,.076,0,-.03,2.984)
  // Grey, horizontal timber fence and the clipped hedge to the right.
  for(let j=0;j<6;j++){
    box('#665958',.107,.712,.122,-1.073-j*1.213,.691,2.81)
    for(let k=0;k<5;k++)box('#61534f',.055,.019,.016,-1.073-j*1.213,.46+k*.131,2.984)
  }
  for(let j=0;j<5;j++){
    box(['#918583','#9e9190','#958781','#867b7c'][Math.floor(r(0,4))],6.213,.102,.092,-4.119,.46+j*.131,2.917)
    box('#bea99b',6.213,.012,.09,-4.119,.505+j*.131,2.922)
  }
  shadow(root,-1.92,1.73,2.185,3.98,.5,.122)
  shadow(root,1.92,1.73,2.185,3.98,.5,.122)
  const leaf=['#2d4d40','#376446','#416647','#687c4e','#68774b','#778e4d']
  function hedge(x0,x1,z,y,h){
    const w=x1-x0
    box('#264037',w,h,.719,x0+w/2,y+h*.5,z)
    for(let k=0;k<46;k++){
      const x=x0+w*(k+.5)/46
      round(leaf[Math.floor(r(1,4))],x,y+h-.035,z+.141,.143,r(.081,.166),.256)
    }
    for(let k=0;k<180;k++){
      const x=r(x0+.021,x1-.021),a=r(.07,.94)
      box(leaf[Math.floor(r(0,3)+a*2)],.124,.068,.071,x,y+a*h,z+.352,r(-1,1),r(-.6,.6))
    }
    for(let i=0;i<w*8;i++){
      const x=r(x0+.092,x1-.092),k=r(.06,1)
      round(leaf[Math.floor(k*3)],x,y+k*h,z+.24,r(.14,.28),.152,r(.135,.22))
      for(let j=0;j<8;j++){
        const a=r(-.14,.14),b=r(-.094,.12),n=Math.min(5,Math.floor(k*2+r(0,3.7)))
        box(leaf[n],r(.037,.081),.031,.066,x+a,y+k*h+b,z+r(.398,.44),r(-1,1),r(-.6,.6))
      }
      round(leaf[Math.floor(r(1,5))],x,y+h,z+.067,.22,r(.058,.132),.381)
    }
  }
  hedge(1.09,7.23,2.558,.34,.894)
  hedge(-7.223,-1.36,2.37,.17,.668)
  for(const s of [-1,1]){
    box('#3a5044',5.453,1.06,1.244,s*10.045,.814,2.219)
    for(let k=0;k<23;k++) round(leaf[k%5],s*(7.5+k*.231),1.29,2.51,.245,r(.115,.212),.385)
    box('#3a5a46',4.24,1.07,1.244,s*16.938,.802,2.219)
    const x=8.6*s,z=5.64
    pillar(ink,x,2.27,z,.096,4.54)
    pillar('#37444c',x,.414,z,.217,.85)
    for(const y of [.15,.837,.95,4.35,4.51])pillar('#4d515b',x,y,z,y<1?.246:.167,.072)
    pillar(ink,x,4.628,z,.356,.077)
    mesh(root,new T.CylinderGeometry(.289,.169,.551,8),lit,x,4.916,z)
    pillar(ink,x,5.206,z,.684,.081)
    round(ink,x,5.262,z,.317,.16,.317)
    pillar(slate,x,5.441,z,.064,.186)
    glow(x,4.938,z+.316,4.7,4.7,.62)
    glow(x,.011,z-.72,4.4,2.718,.27,true)
    for(let k=0;k<4;k++){
      const a=k*PI/2+PI/4
      beam(ink,.028,[x+sin(a)*.177,4.63,z+cos(a)*.177],[x+sin(a)*.304,5.21,z+cos(a)*.304])
    }
  }
  for(let j=0;j<140;j++){
    const z=j%2?r(5.6,6.01):r(3.043,3.345)
    box(['#9b6151','#dfac5f','#c09a65'][j%3],.063,.01,.031,r(-12,12),.007,z,0,0,new T.Quaternion().setFromAxisAngle(up,r(0,PI)))
  }
  glassware.finish()
  end()
  function pose(open=0,t=0){
    pivot.rotation.y=1.555*open
    spill.opacity=open*(.445+.01*sin(t*3))
  }
  pose()
  return {root,pose,window:[-5,.8,1.1],walkZ:4.5}
}
