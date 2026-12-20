import * as THREE from './three.js'

const { sin, cos, PI } = Math
const TAU = 2 * PI
const clay = new THREE.MeshLambertMaterial({vertexColors:true})
const glint = new THREE.MeshBasicMaterial({vertexColors:true})
const umbra = new THREE.MeshBasicMaterial({
  transparent: true, depthWrite: false, vertexColors: true, color: 0x3e3134
})
const vanilla = new THREE.Color(0xfff4db)
const biscuit = new THREE.Color(0xe5bd94)

// Interpolate the distance to the edge of each marking, so even a small
// number of rings gives crisp, softly brushed markings. A hint of dark ink
// around the silhouette helps the ears and eyelids read against the sky.
clay.onBeforeCompile = shader => {
  shader.vertexShader = 'attribute vec4 marking; varying vec4 vMark;\n' + shader.vertexShader
    .replace('#include <color_vertex>', '#include <color_vertex>\n vMark = marking;')
  shader.fragmentShader = 'varying vec4 vMark;\n' + shader.fragmentShader
    .replace('#include <color_fragment>', `
      #include <color_fragment>
      float soft = max(0.004, fwidth(vMark.a)*0.63);
      diffuseColor.rgb = mix(diffuseColor.rgb, vMark.rgb, smoothstep(-soft,soft,vMark.a));
    `)
    .replace('#include <opaque_fragment>', `
      float profile = dot(normal, isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition));
      outgoingLight *= mix(vec3(.39,.32,.39), vec3(1.), smoothstep(.02,.23,profile));
      #include <opaque_fragment>
    `)
}
const piebald = (dark, edge, shade=1, pale=vanilla)=>({
  base: dark.clone().multiplyScalar(shade),
  patch: pale.clone().multiplyScalar(shade),
  edge
})

function joint(parent, x=0, y=0, z=0) {
  const part = new THREE.Group()
  part.position.set(x,y,z)
  parent.add(part)
  return part
}

// A loft along the given axis, interpolated from hand-drawn cross sections.
// For an x loft each rib gives x, centre y, centre z and the y and z radii.
function loft(axis, ribs, sides=20, steps=3) {
  const points = [], indices = []
  const last = ribs.length - 1
  const toXYZ = axis === 'x' ? (a,b,c)=>[a,b,c] :
                axis === 'y' ? (a,b,c)=>[c,a,b] : (a,b,c)=>[b,c,a]
  for (let i=0; i<=steps*last; i++) {
    const k = Math.floor(i/steps), t=i/steps-k
    const [u,v,w,r,s] = ribs[k].map((b,j)=>{
      const a = ribs[Math.max(0,k-1)][j]
      const c = ribs[Math.min(last,k+1)][j]
      const d = ribs[Math.min(last,k+2)][j]
      return b + .5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a)))
    })
    for (let j=0; j<sides; j++) {
      const angle = TAU*j/sides
      points.push(...toXYZ(u,v+Math.max(0,r)*cos(angle),w+Math.max(0,s)*sin(angle)))
      if (i===0) continue
      const a = (i-1)*sides+j, b = (i-1)*sides+(j+1)%sides
      indices.push(a,b,a+sides,b,b+sides,a+sides)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

function paint(parent, geometry, colour, material=clay) {
  const mesh = new THREE.Mesh(geometry,material)
  const p = geometry.attributes.position
  const colors = new Float32Array(p.count*3)
  const marks = material===clay ? new Float32Array(p.count*4) : null
  const solid = typeof colour === 'function' ? null : new THREE.Color(colour)
  for (let i=0; i<p.count; i++) {
    const c = solid || colour(p.getX(i),p.getY(i),p.getZ(i))
    const base = c.base || c
    base.toArray(colors,3*i)
    if (marks) {
      if (c.patch) c.patch.toArray(marks,4*i)
      marks[4*i+3]=c.edge ?? -1
    }
  }
  if(marks) geometry.setAttribute('marking',new THREE.BufferAttribute(marks,4))
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3))
  parent.add(mesh)
  return mesh
}

function oval(part, colour, x,y,z, rx,ry,rz, material=clay) {
  const geo = Math.max(rx,ry,rz) < .024 ? new THREE.SphereGeometry(1,9,6) : new THREE.SphereGeometry(1,16,10)
  geo.scale(rx,ry,rz)
  const mesh = paint(part,geo,colour,material)
  mesh.position.set(x,y,z)
  return mesh
}

function stroke(parent, colour, radius, points) {
  const curve = new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)))
  return paint(parent,new THREE.TubeGeometry(curve,10,radius,6),colour)
}

// Bake fixed details (including freckles and hoof clefts) into their joint.
// This keeps each moving part down to a single draw per material.
function bind(part) {
  const packs = new Map()
  for (const child of part.children) {
    if (child.isGroup) bind(child)
    else if (child.isMesh) {
      if (!packs.has(child.material)) packs.set(child.material,[])
      packs.get(child.material).push(child)
    }
  }
  for (const [material,meshes] of packs) {
    if (meshes.length<2) continue
    const geo = new THREE.BufferGeometry(), indices=[]
    const arrays = {position:[],normal:[],color:[]}
    if (material===clay) arrays.marking=[]
    for (const mesh of meshes) {
      mesh.updateMatrix()
      mesh.geometry.applyMatrix4(mesh.matrix)
      const offset = arrays.position.length/3
      for (const i of mesh.geometry.index.array) indices.push(offset+i)
      for (const name in arrays) arrays[name].push(...mesh.geometry.attributes[name].array)
      part.remove(mesh)
    }
    geo.setIndex(indices)
    for (const name in arrays) {
      const size=meshes[0].geometry.attributes[name].itemSize
      geo.setAttribute(name,new THREE.Float32BufferAttribute(arrays[name],size))
    }
    part.add(new THREE.Mesh(geo,material))
  }
}

function shadow(parent,x,z,rx,rz,alpha) {
  const geo = new THREE.CircleGeometry(1,28,0,TAU)
  const rgba = [1,1,1,alpha]
  for (let i=1;i<geo.attributes.position.count;i++) rgba.push(1,1,1,0)
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgba,4))
  geo.rotateX(-PI/2).scale(rx,1,rz).translate(x,.006,z)
  parent.add(new THREE.Mesh(geo,umbra))
}

function limb(root, side, front, chestnut, phase) {
  const x = (front ? .32 : -.87) + side*(front ? -.074 : .048)
  const z = .205*side
  const knee = front ? -.004 : -.107
  const ankle = front ? -.022 : -.048
  const rings = [
    [.045,0,ankle,.048,.045], [.11,0,ankle,.052,.054],
    [.155,0,ankle-.01,.066,.059], [.22,0,ankle,.051,.05],
    [.33,.009*side,knee,.061,.061], [.395,0,knee-.011,.072,.077],
    [.50,0,knee*.57,.078,.084], [.65,-.014*side,.011,.11,front ? .114 : .15],
    [.79,-.025*side,.019,.138,front ? .132 : .201],
    [1,-.047*side,.015,.153,front ? .19 : .241], [1.22,-.064*side,.006,.102,.136],
    [1.31,-.092*side,.006,0,0]
  ]
  const cut = (front ? .30 : .40)+.072*sin(phase+2*side)
  paint(root,loft('y',rings,16), (u,h,w)=>{
    const edge = cut+.031*sin(33*u+phase)+.019*sin(52*w+side)-h
    return piebald(chestnut,edge,(side>0 ? .98 : .72) * (.63+.36*Math.min(h/.85,1)))
  }).position.set(x,0,z)
  for (const toe of [-1,1]) {
    const hoof = loft('y',[
      [.001,.035*toe,ankle+.016,.035,.092], [.013,.035*toe,ankle+.016,.035,.092],
      [.057,.029*toe,ankle+.005,.03,.075], [.089,.023*toe,ankle,.024,.062],
      [.097,.02*toe,ankle,0,0]
    ],12,2)
    paint(root,hoof,(u,h)=>new THREE.Color(h<.02 ? 0x37252c : 0x62403b)).position.set(x,0,z)
  }
  shadow(root,x+ankle,z,.18,.11,.61)
}

function buttercup(jaw) {
  const stem=joint(jaw,.19,-.044,-.069)
  stroke(stem,0x76852f,.0047,[[0,0,0],[.041,.007,-.064],[.052,.008,-.144],[.086,.034,-.256]])
  const leaf = (y,z,r,colour)=>{
    const blade=paint(stem,loft('z',[
      [-.113,.008,.015,0,0],[-.08,.009,.006,.006,.011],
      [-.045,.007,.003,.008,.014],[0,0,0,0,0]
    ],9),colour)
    blade.position.set(.051,y,z)
    blade.rotation.x=r
  }
  leaf(.008,-.117,.62,0xa9bb41)
  leaf(.012,-.139,-.62,0x8c9a32)
  for(let i=0;i<5;i++){
    const a=TAU*i/5
    const petal=oval(stem,0xffdb4d,.087-.007*cos(a),.034+.022*cos(a),-.256+.022*sin(a),.008,.022,.015)
    petal.rotation.set(a,.09,.43,'ZXY')
  }
  oval(stem,0xff9f21,.098,.039,-.256,.011,.016,.016)
  return stem
}

function face(head, chestnut, seed) {
  // The head points along +x before posing. A scalloped white blaze crosses the brow.
  const cream = 0xfff4db
  const dark = 0x452833
  const fur = (x,y,z)=>{
    const patch = ((x-.11)/.137)**2+((y-.026)/.122)**2
    const pale=vanilla.clone().lerp(biscuit,Math.min(.85,Math.max(0,-y*2)))
    if (seed%3!==2 || z<0) return pale
    return piebald(chestnut,(patch-1-.17*sin(y*76+x*23))*.09,1,pale)
  }
  paint(head,loft('x',[
    [-.16,-.02,0,0,0],[-.10,-.012,0,.137,.145],
    [.011,-.008,0,.168,.192],[.115,-.019,0,.17,.193],
    [.203,-.048,0,.145,.16],[.317,-.08,0,.101,.121],
    [.42,-.098,0,.092,.127],[.485,-.095,0,.06,.098],
    [.5,-.096,0,0,0]
  ],36,5),fur)

  // A soft forelock turned to one side.
  for (let i=-1;i<=1;i++) {
    const fringe = paint(head,loft('x',[
      [-.11,-.023,0,0,0],[-.045,.007,0,.027,.039],
      [.017,.015,-.004,.032,.049],[.073,.003,-.017,.026,.037],
      [.114,-.024,-.052,.014,.017],[.127,-.048,-.072,0,0]
    ],13),i===1 ? 0xf6dfb8 : cream)
    fringe.position.set(.085-.015*Math.abs(i),.139-.013*Math.abs(i),.057*i)
    fringe.rotation.z=.14*i
  }

  const jaw=joint(head,.31,-.147)
  oval(jaw,0xf3d7b6,.097,-.045,0,.119,.06,.133)
  oval(jaw,0xc07b65,.163,-.056,0,.059,.03,.103)
  stroke(jaw,dark,.007,[[.127,-.02,-.123],[.175,-.043,-.104],[.222,-.051,0],[.175,-.043,.104],[.127,-.02,.123]])
  const flower = seed === 1 ? buttercup(jaw) : null

  const nose = joint(head,.449,-.107,0)
  paint(nose,loft('x',[
    [-.123,-.01,0,0,0],[-.057,-.014,0,.089,.129],
    [.012,-.005,0,.097,.153],[.075,-.002,0,.086,.14],
    [.105,-.002,0,.066,.105],[.115,-.003,0,0,0]
  ],28), (x,y,z)=> new THREE.Color(0xffb49a).lerp(new THREE.Color(0xc97366), Math.max(0,-7*y+Math.abs(z)*.9)))

  const eyes=[], ears=[]
  for (const s of [-1,1]) {
    const nostril = oval(nose,0x743c3c,.098,.027,s*.078,.017,.024,.037)
    nostril.rotation.set(s*.33,-s*.44,.2)
    oval(nose,0xffd4ba,.079,.075,s*.054,.022,.005,.021).rotation.z=-.49
    for (let i=0;i<3;i++) {
      const z=s*(.11+i*.013)
      oval(nose,0xb85f58,.1-i*.012,-.015+.01*(i%2),z,.006,.005,.005)
    }

    // Large, deep irises with two pinprick reflections. The eyelid closes on the local Y axis.
    const eye = joint(head,.162,.006,s*.159)
    eye.rotation.y=-s*.51
    oval(eye,0x663431,.002,.001,0,.023,.058,.063)
    oval(eye,0x2b1d29,.009,.002,0,.025,.051,.054)
    oval(eye,0x85492f,.017,-.008,0,.019,.041,.046)
    oval(eye,0x211c29,.021,.005,0,.021,.041,.043)
    oval(eye,0xfffdee,.039,.024,.013,.008,.014,.013,glint)
    oval(eye,0xffdfb5,.039,-.012,-.017,.005,.006,.006,glint)
    eyes.push(eye)
    stroke(head,0x866043,.005,[[.105,.075,.16*s],[.141,.089,.142*s],[.175,.082,.124*s]])
    const ear = joint(head,.004,.046,s*.151)
    ear.scale.z=s
    paint(ear,loft('z',[
      [-.03,0,0,0,0],[.034,-.012,0,.044,.061],[.117,-.038,.014,.047,.083],
      [.19,-.045,.032,.037,.069],[.25,-.061,.039,.02,.032],[.264,-.079,.066,0,0]
    ]),chestnut)
    const inner = oval(ear,0xdf9076,.006,.013,.135,.014,.052,.09)
    inner.rotation.set(-.23,-.27,.14)
    stroke(ear,0xb56150,.005,[[.028,-.02,.05],[.021,-.017,.115],[.008,.016,.183]])
    ears.push(ear)
  }
  return {jaw,nose,eyes,ears,flower}
}

export function cow(seed=1) {
  const root = new THREE.Group()
  const phase = seed*2.39
  const chestnut = new THREE.Color([0x9b442e,0xb75732,0x883b30,0xbc6c3e][Math.abs(seed)%4])
  const flank = joint(root,-.31,.96)
  const spine = [
    [-.85,.039,0,0,0],[-.784,.021,0,.255,.197],[-.633,.019,0,.387,.302],
    [-.475,.004,0,.398,.333],[-.249,-.023,0,.395,.348],[.025,-.04,0,.423,.361],
    [.23,-.032,0,.429,.353],[.445,-.005,0,.408,.321],[.619,.008,0,.393,.306],
    [.763,.01,0,.319,.267],[.861,.035,0,.235,.201],[.922,.054,0,.134,.131],
    [.949,.052,0,0,0]
  ]
  const markings = (x,y,z)=>{
    const ripple=.023*sin(32*x+10*z+phase)+.018*cos(47*z+33*y-phase)+.012*sin(56*x-33*y)
    const patch=((x-.21*sin(phase))/.25)**2+((y+.157)/(.26+.08*cos(phase)))**2
    const side=seed%3===0 ? -1 : .13*(.91-patch)+ripple
    const ridge=Math.min(y-.27,.064+.04*cos(9*x+phase)-Math.abs(z)+ripple,.42-x)
    const belly=Math.min(-.307+.06*sin(10*x+phase)+ripple-y,.47-Math.abs(x))
    return piebald(chestnut, Math.max(ridge,belly,side), .94+.31*y+.032*sin(9*x-7*y)+ripple)
  }
  paint(flank,loft('x',spine,48,7),markings)
  shadow(root,-.24,0,1.66,.68,.39)
  shadow(root,-.08,-.107,1.28,.39,.2)
  for (const s of [-1,1]) {
    limb(root,s,false,chestnut,phase)
    limb(root,s,true,chestnut,phase)
  }
  const neck=joint(root,.255,1.071)
  const nape=loft('x',[
    [-.24,0,0,0,0],[-.10,0,0,.31,.248],[.08,-.024,0,.327,.265],
    [.27,-.032,0,.266,.215],[.479,-.015,0,.189,.169],
    [.65,-.009,0,.163,.143],[.72,-.009,0,.083,.101],[.76,0,0,0,0]
  ],28,4)
  paint(neck,nape,(x,y,z)=>{
    const edge=.465+.106*sin(14*y+phase+z)+.037*cos(46*y+36*z)
    const brisket=Math.min(x-.177,-.19+.097*x-y+.022*cos(28*x)+.011*sin(49*x))
    return piebald(chestnut,Math.max(x-edge,brisket),.92+.41*y)
  })
  const head=joint(root)
  const {eyes,ears,nose,jaw,flower}=face(head,chestnut,seed)

  // The last joint trails the first, like a small pendulum with a heavy brush at its end.
  const tail=joint(root,-1.088,1.27)
  const switchEnd=joint(tail,-.104,-.392)
  paint(tail,loft('y',[
    [-.423,0,-.106,0,0],[-.38,0,-.105,.023,.026],
    [-.14,0,-.088,.028,.029],[-.065,0,-.057,.04,.04],[.03,0,.029,.035,.045],
    [.053,0,.073,0,0]
  ],12),chestnut)
  paint(switchEnd,loft('y',[
    [-.51,0,.045,0,0],[-.46,0,.019,.038,.033],[-.384,0,.015,.046,.048],
    [-.285,0,.008,.027,.025],[-.064,0,.003,.021,.022],[.03,0,0,.02,.02],[.046,0,0,0,0]
  ],12), (x,y)=>y<-.282?vanilla:chestnut)
  bind(root)

  function animate(t,attention=0) {
    const a=THREE.MathUtils.clamp(attention,0,1)
    const u=t+phase
    const breath=sin(t*2.21+phase)
    const chew=sin(t*5.7+phase)
    flank.scale.set(1,1+.009*breath,1+.013*breath)
    // Keep the grazing muzzle level with the turf while the neck extends and turns.
    const x=.857-.10*a+.036*sin(u*1.36)
    const y=.573+.737*a+.006*breath+.005*chew*(1-a)
    const z=.046+.219*a+.047*sin(u*1.7)
    head.position.set(x,y,z)
    const dx=x-neck.position.x, dy=y-neck.position.y
    neck.rotation.set(0,-Math.atan2(z,dx),Math.atan2(dy,Math.hypot(dx,z)),'YZX')
    neck.scale.x=Math.hypot(dx,dy,z)/.65
    head.rotation.set(.053*sin(1.33*u)+.08*a,
      -.13-1.11*a+.09*sin(u*1.4),-.938+.67*a+.031*a*sin(u*1.9),'YZX')
    nose.scale.set(1,1+.028*breath,1+.019*breath)
    jaw.position.y=-.147+.011*chew
    jaw.position.z=.016*cos(t*5.7+phase)
    if(flower) {
      const bob=.14*sin(t*5.7+phase-.6)+.06*sin(u*2.7)
      flower.rotation.x=.42*(1-a)+(.2+.8*a)*bob
    }
    const blink = Math.max(0,cos(u*1.78))**285
    for (let i=0;i<2;i++) {
      eyes[i].scale.y=1-.93*blink
      const flick = Math.max(0,cos(1.92*u+2.4*i))**28
      ears[i].rotation.x=(i===0?-1:1)*(.18-.24*a+.085*sin(3*u+i)-.59*flick)
      ears[i].rotation.y=(i===0?-1:1)*(-.22+.33*a+.39*flick)
    }
    const swish = (q)=>sin(q*3.1)*(.29+.78*Math.max(0,sin(q*1.23))**4)
    tail.rotation.x=swish(u)*.72
    switchEnd.rotation.x=swish(u-.23)*.81
    switchEnd.rotation.z=-.115-.11*sin(u*2.1)
  }
  animate(0)
  return {root,animate}
}
