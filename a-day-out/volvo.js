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
  // The five swept diamond-cut faces and their inset black aero blades.
  for (let i=0; i<5; ++i) {
    const p=(angle,r,z=.114) => polar(i*tau/5 + angle,r,z)
    quad(p(-.52,.038),p(-.34,.234),p(.41,.234),p(.52,.038),0x202c40)
    quad(p(-.28,.070),p(-.23,.222),p(.37,.222),p(.34,.078),0x30374b,0x212a3b)
    quad(p(-.50,.048,.118),p(-.54,.236,.118),p(-.32,.236,.118),p(.15,.048,.118),0x818fa6,0xe9ebea)
    quad(p(-.50,.048,.118),p(-.54,.236,.118),p(-.50,.233,.119),p(-.39,.048,.119),0xfff8dd)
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
    [.165,0x182539], [.205,0x233349], [.273,0x384759],
    [.29,0x475873], [.32,0x192a3d], [.328,0x21384e],
    [.336,0x7495b8], [.425,0x8caed1], [.453,0xbccceb], [.525,0x88abd3],
    [.65,0x9abfe2], [-.126,0xb4d5ef], [-.084,0xcde6ef], [-.065,0xfffcdd],
    [-.055,0xaccfeb], [-.029,0xbdddfb], [0,0xe2f2ff]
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
      strip(30,arch(.417,.923),arch(.441,.92),0x374459,0x637892)
      strip(30,arch(.441,.92),arch(.45,.878),0x7d99b7,0xa5bed7)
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
      strip(14,line(-.004),line(.004),0x5d819e)
    }
    seam(.835,.332,.818,belt(.818))
    seam(-.207,.332,-.255,belt(-.255))
    seam(-.831,.332,-.926,.585)
    seam(-.926,.585,-1.272,belt(-1.272))
    strip(12,t=>side(s,mix(-.83,.82,t),.345,.007),t=>side(s,mix(-.83,.82,t),.356,.007),0x527398)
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
      strip(18,handle(.026,.008),handle(0,.009),0x486684)
      strip(18,handle(.016,.01),handle(.006,.013),0x7197b8,0xcde6fe)
      strip(18,handle(.006,.013),handle(0,.014),0xe2eff9)
    }
    // Light catching the crease in the lower door panels.
    strip(32,t=>side(s,t*1.63-.83,.451,.004),
      t=>side(s,t*1.63-.83,.451+.014*sin(t*PI),.004),0xc6e3fc)
    const head = u => t => top(mix(.77,endX(1,u)-.028,t),u,.003)
    strip(10,head(s*.75),head(s*.77),0xe5f4fe,glint)
    strip(10,head(s*.77),head(s*.79),0x90b4d7,0xbedef9)
    const rolledEdge = u => top(endX(s,u),u)
    const corner = u => end(s,u,belt(endX(s,u)))
    strip(36,t=>corner(t*2-1),t=>rolledEdge(t*2-1),0xaccfe8,0xf5fbfe)
    const join = u=>t=>top(mix(-1.915,1.915,t),s*u,-.001)
    strip(80,join(1),join(.956),0xd7e9f8)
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
    const colour = j => tint(0xd0e7f9,0xe1f2fd,j/6)
    strip(36,span(1,i/6),span(1,(i+1)/6),colour(i),colour(i+1))
  }
  strip(36,span(-1,0),span(-1,1),0xc7dff7,0xb9d8f6)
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
    strip(12,wedge(0),wedge(1),0x8db1d4,0xbfdff9)
    const flash = w => u => glass(s,-1.13-.72*u*.64+w,u*.64,.01)
    strip(10,flash(-.016),flash(0),0xcce4f7)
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
  panel(1,-.72,.72,.206,t=>.432-.14*(2*t-1)**6,0x26374a,0x162237)
  panel(1,-.63,.63,.184,.197,0x8194ab,0x607790,.008)
  panel(-1,-.98,.98,.708,.997,0x182439,0x283952)
  panel(-1,-.82,.82,.77,.94,0x192132,ink,.007)
  panel(-1,-.83,.83,.975,.998,0xac3447,0xf46355,.011)
  panel(-1,-.8,.8,.983,.997,0xff8a66,0xffb672,.014,true)
  panel(-1,-.99,.99,.404,.413,0x738fae)
  panel(-1,-.8,.8,.185,.213,0x576378,0x48576a)
  panel(-1,-.73,.73,.265,.321,0x25354b)
  for(const s of signs) {
    // Split horizontal daytime running lights and the dark vertical air slot.
    panel(1,s*.789,s*.853,t=>.428-.013*t,t=>.831+.03*t,ink,tyre,.008)
    panel(1,s*.07,s*.836,t=>.41+.004*t,t=>.427+.02*t,ink,0x2d3e51,.011)
    panel(1,s*.332,s*1,t=>.751-.026*t+.117*t**6,t=>.79+.092*t,ink,0x1e2b3f,.016)
    panel(1,s*.403,s*.788,t=>.764+.017*t,t=>.784+.029*t,0x8292ae,0xb7d2ef,.022)
    panel(1,s*.389,s*.785,t=>.764+.021*t,t=>.783+.036*t,glint,0xfffcca,.023,true)
    for (let i=0;i<4;i++) {
      const u=.705+.044*i
      panel(1,s*u,s*(u+.036),.811+i*.006,.832+i*.009,0xfffadc,0xccfafa,.024,true)
      panel(1,s*u,s*(u+.036),.748+i*.007,.768+i*.007,0xaac6e2,0xedfeff,.024,true)
    }
    const p=(x,y)=>side(s,x,y,.012)
    body.quad(p(1.941,.882),p(1.695,.899),p(1.846,.866),p(1.941,.842),0x445470,ink)

    // Rear lamps wrap around the shoulders, with a second stack by the back glass.
    panel(-1,s*.738,s*1,.734,.997,0x973747,0xe8524d,.012)
    panel(-1,s*.715,s*.945,.766,.96,0x283044,ink,.013)
    panel(-1,s*.63,s*.975,.729,.77,0xd94a4f,0xfe6551,.015)
    panel(-1,s*.892,s*1,.762,.993,0xe74c48,0xff7959,.018,true)
    panel(-1,s*.56,s*.847,.269,.306,0xac3448,0xed6355,.014)
    body.quad(p(-1.942,.734),p(-1.753,.864),p(-1.629,.974),p(-1.942,.996),0x9d3547,0xee6353)
    const stem = (v,offset) => t=>{
      const y=1.055+t*.36
      return [-1.987+.343*t-offset, y, s*(.812-.118*t-v)]
    }
    body.strip(5,stem(.0,0),stem(.093,0),0x772d3f,ink)
    for(let i=0;i<5;i++){
      const segment = v=>t=>stem(v,.012)((i+t*.8)/5)
      lamps.strip(1,segment(0),segment(.063),0xff9766,0xf8584a)
    }
  }
  // Blank plates and a simple, unlettered circular chrome badge.
  for(const s of signs) {
    const y=s===1?.307:.548
    panel(s,-.321,.321,y-.072,y+.072,ink,tyre,.011)
    panel(s,-.294,.294,y-.051,y+.051,s===1?0xdee2ea:0xf1c36d,s===1?0xfef5de:0xffe6a8,.013)
  }
  panel(1,-.333,.333,t=>.65+.138*t,t=>.67+.138*t,0x7d8ca0,0xe6edf3)
  const circle = (r,d) => t=>end(1,r*cos(t*tau),.732+.888*r*sin(t*tau),d)
  body.strip(28,circle(.099,.011),circle(.085,.012),0x607588,0xfaf5eb)
  body.strip(28,circle(.085,.012),circle(0,.014),0x1c2d41,0x263951)
  body.strip(28,circle(.072,.016),circle(.057,.016),0xdfebec,0x99aabe)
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
  ellipse(0,0,2.52,1.235,.47)
  for (const s of signs) for (const d of signs) ellipse(halfAxle*s,.797*d,.425,.228,.84)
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
function build() {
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

export function volvo() {
  parts ??= build()
  const root = new THREE.Group()
  const coach = parts.coach.clone(), bulbs = parts.bulbs.clone()
  coach.add(bulbs,parts.windows.clone(),parts.glints.clone())
  root.add(coach,parts.shadow.clone())
  const runningGear=[]
  for(const s of signs) for(const d of signs) {
    const rim=parts.rim.clone()
    rim.scale.z=s
    rim.position.set(halfAxle*d,radius,.797*s)
    root.add(rim)
    runningGear.push(rim)
  }

  function drive(distanceInMetres,seconds,steer=0,lights=true) {
    const spin=-distanceInMetres/radius
    for(const rim of runningGear) rim.rotation.set(0,rim.position.x>0?steer:0,spin,'YXZ')
    coach.position.y=.003*sin(distanceInMetres*2.7)+.002*sin(distanceInMetres*5)
    coach.rotation.x=steer*.014
    bulbs.visible=lights
  }
  return {root,drive}
}
