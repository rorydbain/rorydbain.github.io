import * as THREE from './three.js'

// Local axes in metres: x toward the nose, y up, z to the driver's right.
// Colours are painted on the individual panels, including ink, reflected sky
// and bounce light from the road. Batch the patches into one mesh per moving part.
const { cos, sin, abs, sqrt, PI, max } = Math
const tau = PI * 2
const mix = (a, b, t) => a + (b - a) * t
const ink = 0x21283b, tyre = 0x2d3447, glint = 0xfffce5
const halfAxle = 1.325, radius = .353
const signs = [-1, 1]
const tint = (a,b,t) => new THREE.Color(a).lerp(new THREE.Color(b),t)

function paint() {
  const pos = [], col = [], indices = []
  const colour = new THREE.Color()
  function quad(a, b, c, d, base, tip = base) {
    const n = pos.length / 3
    pos.push(...a, ...b, ...c, ...d)
    colour.set(base)
    col.push(...colour, ...colour)
    colour.set(tip)
    col.push(...colour, ...colour)
    indices.push(n,n+1,n+2, n,n+2,n+3)
  }
  // Sweep a pair of edges, e.g. a calligraphic stroke or a curved panel.
  function strip(n, a, b, c, d = c) {
    let l = a(0), h = b(0)
    for (let i=1; i<=n; ++i) {
      const t = i/n, nextL = a(t), nextH = b(t)
      quad(l, nextL, nextH, h, c, d)
      l = nextL
      h = nextH
    }
  }
  function mesh(opacity=1) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
    geometry.setIndex(indices)
    return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
      vertexColors:true, side:THREE.DoubleSide, opacity, transparent:opacity<1,
      depthWrite:opacity===1, forceSinglePass:true
    }))
  }
  return { quad, strip, mesh }
}

function wheel() {
  const {quad,strip,mesh} = paint()
  const polar = (a,r,z) => [r*cos(a),r*sin(a),z]
  const ring = (r,z) => t => polar(t*tau,r,z)
  const profile = [
    [0,-.106,ink], [.314,-.106,0x151f2f], [radius,-.078,tyre],
    [radius,.072,0x22293a], [.344,.093,0x414858], [.329,.108,0x30374a],
    [.293,.113,0x293245], [.286,.113,0x414b5b], [.281,.113,0x212737],
    [.255,.108,0x1a2331], [.25,.11,0xc3cae0], [.243,.111,0x909db5],
    [.235,.11,0x3e475b], [0,.10,0x11192a]
  ]
  for (let i=1; i<profile.length; i++) {
    const a=profile[i-1], b=profile[i]
    strip(40, ring(...a), ring(...b), a[2], b[2])
  }
  // Paired silver alloy spokes.
  for(let i=0;i<5;i++)for(const s of signs){
    const p=(r,a,z=.114)=>polar(i*tau/5+s*a,r,z)
    quad(p(.033,.05),p(.24,.2),p(.24,.36),p(.033,.47),0x8397a3,0xe5edea)
    quad(p(.06,.18,.115),p(.234,.24,.115),p(.234,.285,.115),p(.06,.23,.115),0xffefd0)
  }
  strip(24,ring(.059,.121),ring(.048,.125),0x9ba7ba,tyre)
  strip(24,ring(.048,.125),ring(0,.127),ink,0x49556b)
  strip(18,ring(.024,.128),ring(.018,.128),0xc7d2df)
  return mesh()
}

// The sides and both ends share a single belt line and shoulder profile.
const belt = x => .988 - .041*x
const endX = (dir,u) => dir * (2.115 - .20*u**6)
function width(x,y) {
  const swell = max(0, 1-((abs(x)-halfAxle)/.62)**2)
  return .891 + .022*swell - .045*max(0,(belt(x)-y-.43)*3)
    - .058*max(0,1-(belt(x)-y)*9)**2 - .028*max(0,(.25-y)*12)
}
const side = (s,x,y,offset=0) => [x,y,s*(width(x,y)+offset)]
const end = (d,u,y,offset=0) => {
  const x = endX(d,u)
  return [x+d*offset,y,u*(.886+(width(x,y)-.886)*u**6+offset*.46)]
}
const crown = u => .058*(1-u*u)
const top = (x,u,h=0) => [x,belt(x)+crown(u)+h,u*width(x,belt(x))]

function shell(body) {
  const {strip,quad} = body
  const sill = [
    [.165,0x151726],[.207,0x161b26],[.25,0x353746],[.266,0x202132],[.31,0x101420],
    [.34,0x2a3241],[.353,0x566578],[.368,0x232b40],[.44,0x191e2a],[.536,0x151822],
    [.65,0x1a1f2c],[-.134,0x191e2c],[-.098,0x222c41],[-.068,0x3d485e],[-.062,0x929aa4],
    [-.054,0x1c2334],[-.029,0x2f394b],[0,0x46516b]
  ]
  const height = (x,h) => h > 0 ? h : belt(x)+h
  for (const s of signs) {
    // Cutting the wheel openings into the side keeps the tyre silhouette
    // intact at a low camera angle and allows real front-wheel steering.
    const flank = h => t => {
      const x = mix(-1.915,1.915,t), dx = abs(x)-halfAxle
      const arch = abs(dx) < .41 ? radius + sqrt(.41**2-dx**2) : 0
      return side(s,x,max(height(x,h),arch))
    }
    const bumper = h => t => end(s,t*2-1,height(endX(s,t*2-1),h))
    for (let i=1; i<sill.length; ++i) {
      const [a,c] = sill[i-1], [b,d] = sill[i]
      strip(80,flank(a),flank(b),c,d)
      strip(36,bumper(a),bumper(b),c,d)
    }
    for (const x of [-halfAxle,halfAxle]) {
      const arch = (r,z) => t => {
        const a=t*PI
        return [x+r*cos(a),radius+r*sin(a),s*z]
      }
      strip(30,arch(.385,.55),arch(.385,.926),0x162235,ink)
      strip(30,arch(.385,.926),arch(.417,.923),ink,0x313e52)
      strip(30,arch(.417,.923),arch(.441,.92),0x374459,0x394256)
      strip(30,arch(.441,.92),arch(.45,.878),0x182333,0x384456)
      strip(30,arch(0,.54),arch(.417,.54),0x14192a)
      for (const d of signs) {
        const p = (r,h,z) => [x+d*r,h,s*z]
        quad(p(.385,.353,.926),p(.441,.353,.92),p(.455,.211,.877),p(.391,.19,.88),tyre,ink)
        quad(p(.441,.353,.92),p(.441,.353,.84),p(.455,.211,.80),p(.455,.211,.877),tyre)
        quad(p(.385,.353,.926),p(.391,.19,.88),p(.391,.19,.54),p(.385,.353,.54),ink)
      }
    }
    const seam = (x0,y0,x1,y1) => {
      const line = w => t => side(s,mix(x0,x1,t)+w,mix(y0,y1,t),.005)
      strip(14,line(-.004),line(.004),0x0e1422)
    }
    seam(.835,.332,.818,belt(.818))
    seam(-.207,.332,-.255,belt(-.255))
    seam(-.831,.332,-.926,.585)
    seam(-.926,.585,-1.272,belt(-1.272))
    strip(12,t=>side(s,mix(-.83,.82,t),.345,.007),t=>side(s,mix(-.83,.82,t),.356,.007),0x131623)
    for (const [x,x1] of [[-.731,-.247],[-.194,.783],[.881,1.617]]) {
      const crease = h => t => {
        const u=mix(x,x1,t)
        return side(s,u,belt(u)-.06+h*sin(t*PI)**.7,.006)
      }
      strip(14,crease(0),crease(.014),glint)
    }
    for (const x of [-1.012,-.103]) {
      const handle = (v,offset) => t => {
        const u=x+.09*cos(t*tau)
        return side(s,u,belt(u)-.148 + v*sin(t*tau),offset)
      }
      strip(18,handle(.026,.008),handle(0,.009),0x111823)
      strip(18,handle(.016,.01),handle(.006,.013),0x303647,0x405572)
      strip(18,handle(.006,.013),handle(0,.014),0x819cb3)
    }
    // Light catching the crease in the lower door panels.
    strip(32,t=>side(s,t*1.63-.83,.451,.004),
      t=>side(s,t*1.63-.83,.451+.014*sin(t*PI),.004),0x182534)
    const head = u => t => top(mix(.77,endX(1,u)-.028,t),u,.003)
    strip(10,head(s*.75),head(s*.77),0x819db3,glint)
    strip(10,head(s*.77),head(s*.79),0x2a3041,0x465770)
    const rolledEdge = u => top(endX(s,u),u)
    const corner = u => end(s,u,belt(endX(s,u)))
    strip(36,t=>corner(t*2-1),t=>rolledEdge(t*2-1),0x1c2338,0x617a91)
    const join = u=>t=>top(mix(-1.915,1.915,t),s*u,-.001)
    strip(80,join(1),join(.956),0x3b4c59)
    const tunnel = h=>t=>[mix(-1.915,1.915,t),h,.54*s]
    strip(1,tunnel(.165),tunnel(.381),ink)
  }
  // The bonnet and boot stop at the two windscreens. Nothing crosses the
  // passenger compartment at belt height.
  const span = (d,k) => t => {
    const u=t*2-1
    return top(mix(d>0?.838:-1.857,endX(d,u),k),u)
  }
  for(let i=0; i<6; ++i) {
    const colour = j => tint(0x151b28,0x42546a,j/6)
    strip(36,span(1,i/6),span(1,(i+1)/6),colour(i),colour(i+1))
  }
  strip(36,span(-1,0),span(-1,1),0x272c39,0x43556d)
  quad([-1.915,.165,-.54],[-1.915,.165,.54],[1.915,.165,.54],[1.915,.165,-.54],ink)
}

function cabin({strip},windows,glints) {
  const edge = (d,t) => d===1 ? .902-.795*t+.066*sin(t*PI) : -1.974+.393*t
  const w = t => .837-.144*t-.02*t*t
  const base = (x,t) => mix(belt(x)-.006,1.478,t)
  const glass = (s,x,t,z=0) => [x,base(x,t),s*(w(t)+z)]
  const pane = (d,u,t,offset=0) => {
    const x=edge(d,t), arch=1-u*u
    return [x+d*((d>0?.089:.039)*arch+offset),base(x,t)+.064*arch,u*w(t)]
  }
  // Thin, uneven strokes of reflected cloud on the dark tinted glass.
  function cloud(surface,x,y,width,height) {
    const edge = k => t => {
      const arc=sin(t*PI)
      const amount=arc*(.54+.28*cos(t*19+5*x)+.2*sin(31*t-3*x))
      return surface(x+t*width,y+height*(k*amount-.14*arc))
    }
    strip(23,edge(0),edge(1),0x6a879b,0xabbec4)
  }
  for(const s of signs) {
    // Black glazing surround and the rising, body-colour C pillar.
    const post = t => -.255-.095*t
    const front = t => edge(1,t)-.072
    const sidePane = (left,right,start,end,c,d,draw=strip) => {
      const line = x => u => {
        const t=mix(start,end,u)
        return glass(s,x(t),t)
      }
      draw(Math.ceil((end-start)*20),line(left),line(right),c,d)
    }
    // Open out the side shell between the A and B pillars and give each
    // aperture a single sheet of subtly reflective glass.
    const pillar = t => post(t)+.112
    sidePane(t=>edge(-1,t),pillar,0,1,0x212c3c,0x243249)
    sidePane(front,t=>edge(1,t),0,1,0x243249,0x1b2b40)
    sidePane(pillar,front,0,.057,0x263953,ink)
    sidePane(pillar,front,.89,1,ink,tyre)
    sidePane(pillar,front,.057,.89,0x4d718a,0xb1ccdc,windows.strip)
    const wedge = e => u => {
      const t = u*.64
      return glass(s,e ? -1.13-.72*t : edge(-1,t)+.054,t,.008)
    }
    strip(12,wedge(0),wedge(1),0x1f2637,0x344253)
    const flash = w => u => glass(s,-1.13-.72*u*.64+w,u*.64,.01)
    strip(10,flash(-.016),flash(0),0x43516a)
    const rear = t => -1.085-.56*t
    const edgeAt = t => u=>glass(s,mix(rear(t),post(t),u),t,.01)
    strip(1,edgeAt(.064),edgeAt(.46),0x263953,0x345570)
    strip(1,edgeAt(.46),edgeAt(.68),0x3e627d,0x587a95)
    strip(1,edgeAt(.68),edgeAt(.868),0x60819b,0x425f79)
    strip(1,edgeAt(.868),edgeAt(.89),0x283b53,0x172b40)
    strip(1,edgeAt(.055),edgeAt(.075),0x768fa4,0x374963)
    for (const [x,v,span] of [[-.981,.19,.38],[-.73,.045,.30]]) {
      const shine = off => u => {
        const h=mix(.87,.285,u)
        return glass(s,x+span*u + off*(1-.59*u),h,.017)
      }
      strip(8,shine(0),shine(v),0x698aa5,0x597891)
    }
    cloud((x,t)=>glass(s,x,t,.018),-1.397,.661,.459,.093)
    const gleam = f=>t=>{
      const h=mix(.88,.09,t)
      return glass(s,front(h)-.045-.024*t-f*(.074-.049*t),h,.002)
    }
    glints.strip(12,gleam(0),gleam(1),0xb8ddeb,glint)
    // Raised spoiler, black from below with a sky-blue upper rim.
    const spoiler = h=>t=>[-1.563-.303*t,1.47+.024*t+h,s*(.67+.015*t)]
    strip(1,spoiler(-.05),spoiler(.016),ink,0x3b516c)
    strip(1,spoiler(-.05),t=>glass(s,edge(-1,.904-t*.126),.904-t*.126),ink,0x334458)

    // Both windscreens bow outward, catching cooler sky at the top.
    const glazing = (a,b,y,z,c,d,draw=strip) => {
      const row = t=>v=>pane(s,mix(a,b,v),mix(y,z,t))
      const n = Math.ceil((z-y)*10)
      for (let i=0;i<n;i++) {
        draw(Math.ceil((b-a)*10),row(i/n),row((i+1)/n),tint(c,d,i/n),tint(c,d,(i+1)/n))
      }
    }
    glazing(-1,1,0,.081,ink,tyre)
    glazing(-1,-.923,.081,.91,tyre,ink)
    glazing(.923,1,.081,.91,tyre,ink)
    glazing(-1,1,.91,1,0x1f3146,0x3f5069)
    if(s===1) {
      glazing(-.923,.923,.081,.91,0x5782a4,0xb5d2e0,windows.strip)
      // Keep reflected sky at the outer edges, clear of the straight-on shot.
      for (const d of signs) {
        for(const [offset,width] of [[.89,.082],[.757,.017]]) {
          const light = f=>t=>pane(s,d*(offset-.185*t-f*width*(1-.69*t)),.905-.796*t,.003)
          glints.strip(16,light(0),light(1),0xb9ddea,0xf5f2d9)
        }
      }
      continue
    }
    glazing(-.923,.923,.081,.475,0x33455c,0x446582)
    glazing(-.923,.923,.475,.91,0x4c718d,0x8caec5)
    const lining = t=>v=>pane(s,v*2-1,t,-.03)
    strip(20,lining(0),lining(.935),0x29354a,0x4c6176)
    for (const [u,span] of [[-.78,.18],[-.545,.043],[.232,.30]]) {
      const sky = f => t=>pane(s,u+span*f+.286*t,.9-.752*t,.006)
      strip(14,sky(0),sky(1),0x7596b2,0x66869f)
    }
    const sky = (u,t)=>pane(s,u,t,.011)
    cloud(sky,-.328,.645,.53,.129)
    cloud(sky,.56,.7,.297,.072)
    cloud(sky,-.876,.712,.194,.058)
  }
  const roof = v => t => {
    const u=t*2-1
    return [mix(-1.581-.039*(1-u*u),.107+.089*(1-u*u),v),
      1.478+.064*(1-u*u)+.014*sin(v*PI),u*w(1)]
  }
  const roofPaint = [0x2d4159,0x3a5369,0x405b71,0x4b647b,0x51677f,0x374458]
  for(let i=0;i<5;i++) strip(20,roof(i/5),roof((i+1)/5),roofPaint[i],roofPaint[i+1])
  for(const s of signs) {
    const lip = width => t => [mix(-1.581,.107,t),1.477+.016*sin(t*PI),s*(.674-width)]
    strip(12,t=>[mix(-1.581,.107,t),1.474,s*.67],lip(0),0x324058,0x516680)
    strip(12,lip(0),lip(.023),0x7890ab,0x66869c)
  }
  const spoilerEdge = (x,y) => u => [x,y+.063*sin(u*PI),1.37*(u-.5)]
  strip(18,spoilerEdge(-1.557,1.481),spoilerEdge(-1.866,1.494),0x3b516b,0x6c839a)
  strip(18,spoilerEdge(-1.866,1.494),spoilerEdge(-1.866,1.446),0x233349,ink)
  strip(12,t=>[-1.868,1.493+.032*sin(t*PI),t-.5],
    t=>[-1.868,1.512+.032*sin(t*PI),t-.5],0xb54049,0xe45a53)
}

function interior({strip}) {
  // The driver and passenger rigs have the entire volume behind x=.615.
  // The dark dashboard follows the lower curve of the windscreen.
  const dash=(x,y)=>t=>{
    const u=t*2-1
    return [x+.022*u*u,y+.057*(1-u*u),.833*u]
  }
  strip(24,dash(.64,.465),dash(.615,.902),0x212535,0x354152)
  strip(24,dash(.615,.902),dash(.615,.916),0xa28061,0xe3c7a2)
  strip(24,dash(.615,.916),dash(.615,.955),0x343d51,0x435268)
  strip(24,dash(.615,.955),dash(.646,.968),0x637386,0x48576b)
  strip(24,dash(.646,.968),dash(.876,.952),0x404f65,0x242c3f)
  strip(24,dash(.769,.961),dash(.798,.959),0x1f2739,0x334153)
  strip(24,dash(.71,.965),dash(.721,.964),0x4a5a70,0x566981)
  for(const s of signs) {
    // The shoulder belt emerges from a recessed guide on the B pillar.
    const guide=(d,rx,ry)=>t=>[-.265+rx*cos(t*tau),1.215+ry*sin(t*tau),s*(d-.32*ry*sin(t*tau))]
    strip(18,guide(.763,.032,.062),guide(.719,.032,.056),0x20293b,0x354152)
    strip(18,guide(.719,.032,.056),guide(.711,.021,.039),0x506075,0x242c3e)
    strip(18,guide(.711,.021,.039),guide(.71,0,0),0x1b2436)
    const door=(y,z)=>t=>[mix(-1.85,.89,t),y,s*z]
    strip(1,door(.41,.82),door(.91,.808),ink,0x38435a)
    strip(1,door(.91,.808),door(.931,.819),0xa78a69,0xd3b695)
    strip(1,door(.931,.819),door(.951,.837),0x354153,0x4c5d73)
    strip(1,door(.951,.837),t=>{
      const x=mix(-1.85,.89,t)
      return [x,belt(x),s*.831]
    },0x435168,0x273342)
  }
  const rear = (x,h) => t=>[x,h,1.56*(t-.5)]
  strip(1,rear(-1.34,.5),rear(-1.52,1.119),0x252a3b,0x354256)
  strip(1,rear(-1.52,1.119),rear(-1.548,1.14),0x45566c,0x506075)
  strip(1,rear(-1.548,1.14),rear(-1.92,1.14),0x41536c,ink)
}

function mirrors({quad,strip}) {
  for (const s of signs) {
    const p=(x,y,z)=>[x,y,s*z]
    quad(p(.595,.956,.815),p(.699,.95,.81),p(.708,1.015,.989),p(.601,1.052,.989),ink,tyre)
    const oval=(y,k) => t=>p(.646+.067*k*cos(t*tau),y,.949+.114*k*sin(t*tau))
    strip(14,oval(1,.62),oval(1.026,1),ink,0x212e42)
    strip(14,oval(1.026,1),oval(1.095,.96),0x26364d,0x506178)
    strip(14,oval(1.095,.96),oval(1.101,0),0x7d99b2)
    strip(8,t=>p(.697-.087*t,1.072,.043*sin(PI*t)+1.019),
      t=>p(.697-.086*t,1.079,.043*sin(PI*t)+1.019),0xf5ebce)
  }
}

function faces(body, lamps) {
  function panel(d,left,right,base,top,col,finish=col,offset=.005,lit=false) {
    const at = (y,t) => typeof y==='function'?y(t):y
    const row=v=>t=>end(d,mix(left,right,t),mix(at(base,t),at(top,t),v),offset)
    const strokes=lit?lamps:body
    const n=Math.ceil(max(at(top,0)-at(base,0),at(top,1)-at(base,1))/.079)
    for(let i=0;i<n;i++) {
      strokes.strip(Math.ceil(abs(left-right)*26),row(i/n),row((i+1)/n),tint(col,finish,i/n),tint(col,finish,(i+1)/n))
    }
  }
  // A slim grille joins the two headlights. Double chrome bars and the
  // polished VW roundel catch the light as the car turns off the drive.
  panel(1,-.99,.99,.64,.883,0x0d1220,0x263141)
  panel(1,-.99,.99,.285,.496,0x111623,0x101424)
  for(let i=0;i<4;i++)panel(1,-.975,.975,.315+i*.047,.328+i*.047,0x38394a,0x333847,.011)
  for(let y of [.655,.788,.865])panel(1,-.98,.98,y,y+.016,0x828896,0xd9e2dd,.013)
  panel(1,-.95,.95,.272,.293,0x4b4e61,0x979fa2,.012)
  for(const s of signs){
    panel(1,s*.47,s*.99,t=>.707-.051*t,.866,0x637483,0x9cbbcf,.019)
    panel(1,s*.49,s*.97,t=>.724-.047*t,.844,0x293042,0x526672,.021)
    panel(1,s*.47,s*.98,.804,.834,0x829398,glint,.024,true)
    for(const k of [.59,.803]){
      panel(1,s*k,s*(k+.096),.74,.81,0xeee3b5,glint,.024,true)
      panel(1,s*(k+.096),s*(k+.124),.74,.81,0xb8d0dc,0xe9c586,.024,true)
    }
    panel(1,s*.808,s*.967,.353,.385,0xdbe7e7,0xffebbf,.022,true)
    const p=(x,y)=>side(s,x,y,.013)
    body.quad(p(1.925,.882),p(1.703,.87),p(1.82,.768),p(1.934,.705),0x516477,0xa8b7c1)
    panel(-1,s*.55,s*.99,.685,.932,0x881632,0xd13243,.01)
    panel(-1,s*.605,s*.972,.747,.788,0xffb897,0xffe9ae,.012)
    panel(-1,s*.552,s*.983,.846,.879,0xff7353,0xffc683,.014,true)
    body.quad(p(-1.924,.709),p(-1.72,.783),p(-1.58,.934),p(-1.926,.919),0x8e2b39,0xe35345)
    body.quad(p(-1.914,.81),p(-1.766,.825),p(-1.685,.872),p(-1.915,.88),0xff9771,0xff5542)
    const y=s===1?.46:.385
    panel(s,-.28,.28,y-.075,y+.074,ink,tyre,.024)
    panel(s,-.269,.269,y-.062,y+.063,s===1?0xcbd8dc:0xe7af4a,s===1?0xfff5d9:0xffd976,.03)
    const Y=s>0?.762:.797
    const circle = (r,d) => t=>end(s,r*cos(t*tau),Y+.886*r*sin(t*tau),d)
    body.strip(28,circle(.116,.026),circle(.097,.029),0x84a3b5,0xfcf2db)
    body.strip(28,circle(.097,.029),circle(0,.029),0x131929,0x222433)
    const pnt=(u,v)=>end(s,u*.1,Y+.089*v,.031)
    for(let d of signs){
      body.quad(pnt(.51*d,.85),pnt(.095*d,.05),pnt(0,.05),pnt(.317*d,.935),0xf2edda,0xcbd8df)
      body.quad(pnt(.94*d,.307),pnt(.401*d,-.896),pnt(.286*d,-.819),pnt(.84*d,.535),0xe1e6e4,0xf7ebd3)
      body.quad(pnt(.44*d,-.88),pnt(.101*d,-.038),pnt(-.06*d,-.038),pnt(.294*d,-.947),0xfff4de,0xcbd8df)
    }
  }
}
function contactShadow() {
  const pos=[],col=[],idx=[]
  function ellipse(x,z,r,d,alpha) {
    const n=pos.length/3
    for (let j=0;j<=32;j++) {
      const a=j*PI/16, u=cos(a), v=sin(a)
      for (const [k,p] of [[0,alpha],[.7,alpha*.8],[1,0]]) {
        pos.push(x+k*r*u,.008,z+k*d*v)
        col.push(.013,.023,.059,p)
      }
      if (j<32) {
        const i=n+j*3
        idx.push(i,i+1,i+4, i+1,i+2,i+4, i+2,i+5,i+4)
      }
    }
  }
  ellipse(0,0,2.69,1.437,.65)
  for (const s of signs) for (const d of signs) ellipse(halfAxle*s,.797*d,.495,.301,.89)
  const geometry=new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(col,4))
  geometry.setIndex(idx)
  return new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({
    vertexColors:true,transparent:true,side:THREE.DoubleSide,depthWrite:false,forceSinglePass:true
  }))
}

// Share geometry across shots. Each scene still has its own rig and lights.
let parts
function coachwork() {
  const body = paint(), lamps = paint(), windows = paint(), glints = paint()
  shell(body)
  cabin(body,windows,glints)
  interior(body)
  mirrors(body)
  faces(body,lamps)
  return {
    coach:body.mesh(), bulbs:lamps.mesh(), rim:wheel(), shadow:contactShadow(),
    windows:windows.mesh(.083), glints:glints.mesh(.162)
  }
}

import {bike} from './bike.js'
import {angus} from './angus.js'
import {yellow,black} from './kit.js'
import {mesh,group,build} from './garden.js'
import {RoundedBoxGeometry} from './round.js'

function seats(coach) {
  const br=build(coach),head=angus()
  const shape=(x,y,z,w,h,d,c)=>mesh(coach,new RoundedBoxGeometry(w,h,d,2,.046),new THREE.MeshLambertMaterial({color:c}),x,y,z)
  for(const s of signs){
    shape(-.176,.856,s*.404,.208,.579,.51,0x414358)
    shape(-.19,1.188,s*.404,.172,.265,.321,0x444a5b)
    br.box(0x373945,.108,.15,.1,-.187,1.024,s*.404)
  }
  coach.add(head.root)
  head.root.position.set(.085,1.221,.41)
  shape(.033,.876,.41,.292,.394,.476,yellow)
  shape(.056,1.07,.41,.141,.135,.149,0xf1b28c)
  br.beam(0x191c27,.065,[.028,1.134,.668],[.24,.83,.264],.045)
  const wh=mesh(coach,new THREE.TorusGeometry(.172,.018,7,24),new THREE.MeshLambertMaterial({color:0x202131}),.415,.947,.415)
  wh.rotation.y=PI/2
  for(const s of signs){
    br.beam(yellow,.117,[.05,1.003,.406+s*.185],[.168,.91,.407+s*.204])
    br.beam(black,.118,[.161,.916,.407+s*.203],[.191,.894,.407+s*.208])
    br.beam(0xf1b692,.072,[.194,.897,.407+s*.208],[.424,1.011,.414+s*.148])
    shape(.417,1.014,.414+s*.148,.087,.086,.08,0xf1b692)
  }
  br.end()
  return head
}
function roofRack(coach) {
  const rack=group(coach,-.53,1.694,.238)
  const br=build(rack)
  for(const s of signs) {
    const x=s*.506
    br.box(0x313440,.087,.06,1.59,x,-.068,-.238)
    br.box(0x89939b,.088,.011,1.506,x,-.052,-.238)
    for(const z of [-.832,.356])br.box(0x151a24,.129,.161,.09,x,-.128,z)
    br.beam(0x3c4145,.034,[x*.72,-.048,.035],[-.013,.397,.03])
    br.box(0x161c28,.19,.054,.064,x+.07,.015,0)
  }
  br.box(0x474753,1.595,.052,.07,0,-.018,0)
  br.box(0x9bafbc,1.575,.013,.074,0,-.003,0)
  br.end()
  const racer=bike()
  racer.pose(0,0,false)
  rack.add(racer.root)
  rack.scale.setScalar(1.073)
}
export function polo() {
  parts ??= coachwork()
  const root = new THREE.Group()
  const coach = parts.coach.clone(), bulbs = parts.bulbs.clone()
  coach.add(bulbs,parts.windows.clone(),parts.glints.clone())
  root.add(coach,parts.shadow.clone())
  const head=seats(coach)
  roofRack(coach)
  root.scale.set(.952,.933,.956)
  const runningGear=[]
  for(const s of signs) for(const d of signs) {
    const rim=parts.rim.clone()
    rim.scale.z=s
    rim.position.set(halfAxle*d,radius,.797*s)
    root.add(rim)
    runningGear.push(rim)
  }

  function drive(distanceInMetres,seconds,steer=0,lights=true) {
    head.pose(seconds,.7,false)
    head.root.rotation.y=PI/2-.035+.23*steer+.025*sin(seconds*1.6)
    const spin=-distanceInMetres/(.94*radius)
    for(const rim of runningGear) rim.rotation.set(0,rim.position.x>0?steer:0,spin,'YXZ')
    coach.position.y=.003*sin(distanceInMetres*2.7)+.002*sin(distanceInMetres*5)
    coach.rotation.x=steer*.014
    bulbs.visible=lights
  }
  return {root,drive}
}
