import * as T from './three.js';

// Coordinates are in metres, with the garage threshold on z = 0.
export function home() {
  const house = new T.Group();
  house.name = 'Home';
  let seed = 375;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rand() * a.length)];
  const pi = Math.PI;
  const v = (x,y,z) => new T.Vector3(x,y,z);

  function paint(w,h,draw) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const c = canvas.getContext('2d');
    draw(c,w,h);
    const image = new T.CanvasTexture(canvas);
    image.colorSpace = T.SRGBColorSpace;
    image.wrapS = image.wrapT = T.RepeatWrapping;
    image.anisotropy = 4;
    return image;
  }
  function flecks(c,w,h,n) {
    for(let i=0; i<n; i++) {
      c.fillStyle = rand()<.5 ? '#fff1cb19' : '#37324615';
      c.fillRect(rand()*w,rand()*h,rand()*4+1,rand()*2+1);
    }
  }

  // Staggered brick and slate courses.
  function masonry(colours, rows, columns, pattern, mortar) {
    return paint(512,512,(c,w,h)=>{
      c.fillStyle = mortar;
      c.fillRect(0,0,w,h);
      const dx = w/columns, dy = h/rows;
      for(let j=-1; j<=rows; j++) for(let i=-1; i<=columns; i++){
        const tile = pattern==='slate';
        const x = (i + (j%2 ? .5 : 0))*dx;
        const y = j*dy;
        const len = dx, hei = dy;
        c.fillStyle = pick(colours);
        c.fillRect(x+1.3,y+1.2,len-2.6,hei-2.5);
        c.fillStyle = '#fff4d82a';
        c.fillRect(x+1,y+1,len-2,1.8);
        c.fillRect(x+1,y+1,1.4,hei-3);
        c.fillStyle = tile ? '#23183256':'#312c431c';
        c.fillRect(x+1,y+hei-3,len-1,2.4);
        if(tile){
          c.fillStyle = '#27273a44';
          c.fillRect(x+1,y,len-1,6);
          c.fillRect(x+4,y,6,hei);
          c.fillStyle = '#fff8ec33';
          c.fillRect(x+10,y+6,3,hei-8);
        }
      }
      flecks(c,w,h,5200);
    });
  }
  const brick = masonry(['#ba856c','#ad7967','#c48972','#b27662','#ba7e6d','#9e6f5f'],10,4,'brick','#d2ac98');
  const slate = masonry(['#5b5660','#665d62','#625b59','#645a54','#736764','#5f585b'],9,13,'slate','#493f50');
  const render = paint(256,256,(c,w,h)=>{
    c.fillStyle='#ffecca';
    c.fillRect(0,0,w,h);
    flecks(c,w,h,2400);
  });
  const glass = paint(512,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,20,h);
    g.addColorStop(0,'#52778c'); g.addColorStop(.52,'#99bfca'); g.addColorStop(1,'#eed0a6');
    c.fillStyle=g; c.fillRect(0,0,w,h);
    // Reflected clouds, rooftops, and the tops of the trees across the road.
    for(let i=0;i<30;i++) {
      c.fillStyle='#fffae136'; c.beginPath();
      c.ellipse(rand()*w,54+rand()*55,rand()*80,rand()*13,-.1,0,pi*2); c.fill();
    }
    c.fillStyle='#685968';
    c.beginPath(); c.moveTo(0,h); c.lineTo(0,200); c.lineTo(107,128); c.lineTo(310,131); c.lineTo(393,190); c.lineTo(512,h);
    c.fill();
    c.fillStyle='#b69271'; c.beginPath(); c.moveTo(235,194); c.lineTo(309,131); c.lineTo(390,191);
    c.lineTo(390,h); c.lineTo(235,h); c.fill();
    c.fillStyle='#775f5c'; c.fillRect(139,109,20,45);
    for(let i=0;i<170;i++){
      const x=rand()*w;
      c.fillStyle=pick(['#395358','#42565b','#587060','#748468']);
      c.beginPath(); c.arc(x,230+rand()*64-Math.abs(x-240)**2*.0017,10+rand()*23,0,2*pi); c.fill();
    }
    for(let i=0;i<65;i++){
      c.fillStyle=pick(['#f8eaca33','#f8eaca14','#f8eaca20']);
      c.fillRect(i*8,0,rand()*6+2,256);
    }
    c.fillStyle='#d3eced2c';
    for(let x of [71,116,384]){
      c.beginPath(); c.moveTo(x,0); c.lineTo(x+rand()*40+12,0); c.lineTo(x-72,h); c.lineTo(x-110,h); c.fill();
    }
    flecks(c,w,h,900);
  });
  const shadow = paint(128,128,c=>{
    const f=c.createRadialGradient(64,64,5,64,64,64);
    f.addColorStop(0,'#ffffff'); f.addColorStop(.6,'#ffffffb0'); f.addColorStop(1,'#ffffff00');
    c.fillStyle=f; c.fillRect(0,0,128,128);
  });
  const dapple = paint(512,512,c=>{
    for (let i=0;i<42;i++) {
      const x=rand()*256-55,y=rand()*512;
      for (let j=0;j<39;j++) {
        const t=rand()*2*pi,r=rand()*77;
        c.fillStyle=pick(['#ffffff73','#ffffff9d','#ffffffba']);
        c.beginPath(); c.ellipse(x+r*Math.cos(t),y+r*Math.sin(t),8+rand()*22,4+rand()*8,t,0,2*pi);
        c.fill();
      }
    }
    const fade=c.createLinearGradient(0,0,0,512);
    fade.addColorStop(0,'#ffffff00'); fade.addColorStop(.24,'#ffffff');
    fade.addColorStop(.67,'#ffffff'); fade.addColorStop(1,'#ffffff00');
    c.globalCompositeOperation='destination-in';
    c.fillStyle=fade; c.fillRect(0,0,512,512);
    const edge=c.createLinearGradient(0,0,512,0);
    edge.addColorStop(0,'#ffffff00'); edge.addColorStop(.21,'#ffffff');
    edge.addColorStop(.73,'#ffffff'); edge.addColorStop(1,'#ffffff00');
    c.fillStyle=edge; c.fillRect(0,0,512,512);
  });
  const lit = map => new T.MeshLambertMaterial({vertexColors:true, map});
  const flat = map => new T.MeshBasicMaterial({vertexColors:true, map});
  const plain = lit(null), walls = lit(brick), rough = lit(render), roof = lit(slate);
  const panes = flat(glass);
  const shade = new T.MeshBasicMaterial({map:shadow, vertexColors:true, transparent:true, depthWrite:false, opacity:.44});
  const leafShade = new T.MeshBasicMaterial({map:dapple, vertexColors:true, transparent:true, depthWrite:false, opacity:.22});
  const eaves = new T.MeshBasicMaterial({vertexColors:true, transparent:true, depthWrite:false, opacity:.17});

  // Combine the static pieces by finish so a window frame or a rose petal
  // costs a handful of triangles but never an extra draw call.
  const batches = new Map(), p = new T.Vector3(), n = new T.Vector3(), color = new T.Color();
  function add(geo, xyz, tint, material=plain, rot=[0,0,0], scale=[1,1,1], uvSize) {
    let batch = batches.get(material);
    if(!batch) {
      batch = {positions:[], normals:[], colours:[], uvs:[], indices:[]};
      batches.set(material,batch);
    }
    const transform = new T.Matrix4().compose(v(...xyz), new T.Quaternion().setFromEuler(new T.Euler(...rot)), v(...scale));
    const normals = new T.Matrix3().getNormalMatrix(transform);
    const a=geo.attributes, offset=batch.positions.length/3;
    color.set(tint);
    for(let i=0; i<a.position.count; i++){
      p.fromBufferAttribute(a.position,i).applyMatrix4(transform);
      n.fromBufferAttribute(a.normal,i);
      if(uvSize){
        const sx=Math.abs(n.x)>.5 ? scale[2] : scale[0], sy=Math.abs(n.y)>.5 ? scale[2] : scale[1];
        const u=(a.uv.getX(i)-.5)*sx/uvSize[0], w=(a.uv.getY(i)-.5)*sy/uvSize[1];
        batch.uvs.push(u,w);
      } else batch.uvs.push(a.uv?.getX(i) || 0,a.uv?.getY(i) || 0);
      n.applyNormalMatrix(normals);
      batch.positions.push(p.x,p.y,p.z);
      batch.normals.push(n.x,n.y,n.z);
      batch.colours.push(color.r,color.g,color.b);
    }
    if(geo.index) for(const i of geo.index.array) batch.indices.push(offset+i);
    else for(let i=0;i<a.position.count;i++) batch.indices.push(offset+i);
  }
  const cube = new T.BoxGeometry(), plane = new T.PlaneGeometry(), sphere = new T.SphereGeometry(1,12,8), leaf = new T.SphereGeometry(1,6,4);
  const box = (x,y,z,w,h,d,c,m=plain,rot,uvSize) => add(cube,[x,y,z],c,m,rot,[w,h,d],uvSize);
  const ellipse = (x,y,z,w,h,d,c,rot,m=plain,geo=sphere) => add(geo,[x,y,z],c,m,rot,[w,h,d]);
  const cast = (x,z,w,d,y=.023) => add(plane,[x,y,z],'#262033',shade,[-pi/2,0,0],[w,d,1]);
  const pot = (x,y,z,r,R,h,c) => add(new T.CylinderGeometry(r,R,h,14),[x,y,z],c);
  const stick = (a,b,r,c,mat=plain) => {
    const dir=v(...b).sub(v(...a)), len=dir.length();
    const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(v(0,1,0),dir.normalize()));
    add(new T.CylinderGeometry(r,r,len,6),v(...a).lerp(v(...b),.5).toArray(),c,mat,[rot.x,rot.y,rot.z]);
  };
  const cream='#fff7e2', trim='#544653', ink='#3c3540', lintel='#bda287', white='#ffffff';
  const bricks=(x,y,z,w,h,d,tint=white)=> box(x,y,z,w,h,d,tint,walls,undefined,[1.92,1.92]);
  const stucco=(x,y,z,w,h,d,tint=white)=> box(x,y,z,w,h,d,tint,rough,undefined,[1.4,1.4]);
  function casement(x,y,z,w,h,mullions=[],upstairs=true) {
    box(x,y,z+.025,w+.16,h+.16,.056,'#8e7263');
    box(x,y,z+.052,w+.07,h+.07,.111,'#fff5df');
    // Sample one continuous view across the upstairs windows.
    const reflection = plane.clone(), uv = reflection.attributes.uv;
    for(let i=0;i<uv.count;i++){
      const u=upstairs ? .5+(x+(uv.getX(i)-.5)*w*1.93)/16 : uv.getX(i);
      uv.setXY(i,u,upstairs ? .42+uv.getY(i)*.56 : uv.getY(i));
    }
    add(reflection,[x,y,z+.109],upstairs?'#ebf3ff':'#fff9e6',panes,undefined,[w-.077,h-.092,1]);
    for(const s of [-1,1]){
      box(x+s*(w/2-.022),y,z+.111,.067,h+.033,.048,white);
      box(x,y+s*(h/2-.012),z+.113,w,.061,.05,white);
    }
    for(const u of mullions) {
      box(x+w*u,y,z+.115,.104,h,.027,'#c7ab92');
      box(x+w*u,y,z+.14,.074,h,.069,white);
    }
    box(x,y+h/2-.078,z+.117,w-.097,.034,.022,'#706c72');
    box(x,y-h/2-.108,z+.031,w+.25,.13,.081,'#987154');
    box(x,y-h/2-.048,z+.116,w+.31,.08,.28,lintel);
    box(x,y-h/2-.013,z+.175,w+.32,.034,.211,'#e3cfb2');
    add(plane,[x+.084,y-h/2-.164,z+.026],'#422e47',eaves,undefined,[w+.32,.24,1]);
  }
  function planter(x,z,h,col){
    cast(x,z,h*2.9,h*1.44,.025);
    pot(x,h*.5,z,h*.69,h*.451,h,col);
    pot(x,h*.94,z,h*.74,h*.74,h*.16,col);
    pot(x,h*1.02,z,h*.645,h*.62,h*.045,'#574034');
    for(let j=0;j<21;j++){
      const theta = pi*2*rand(), rad = rand()*.59;
      const X=x+h*rad*Math.cos(theta), Y=h*(1.17+rand()*.77-rad*.56), Z=z+h*rad*Math.sin(theta);
      ellipse(X,Y-h*.22,Z,.067,h*.36,.052,pick(['#336047','#74994a','#506d3d','#a0aa4a']),[rad*Math.sin(theta),0,-rad*Math.cos(theta)],plain,leaf);
      if(rand()<.49) ellipse(X,Y+.02,Z,.056,.061,.05,pick(['#f98471','#ffd476','#fff2c2','#faae90']),undefined,plain,leaf);
    }
  }

  // Hip tiles taper in plan, so the individual slate courses run level.
  function hip(x,z,w,d,y,h,shift=0){
    const narrow=Math.min(w/2-.15,d*.46)
    for(const s of [-1,1]){
      const a=[x+s*w/2,y,z+d/2],b=[a[0],y,z-d/2]
      const ridge=[x+s*(w/2-narrow)+shift,y+h,z]
      const edge=[x-s*w/2,y,z+s*d/2]
      const station=[x-s*(w/2-narrow)+shift,y+h,z]
      const panel=(pts,uv)=>{
        const g=new T.BufferGeometry()
        g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3))
        g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
        g.setIndex(pts.length===4?[0,1,2,0,2,3]:[0,1,2])
        g.computeVertexNormals()
        add(g,[0,0,0],white,roof)
      }
      const t=Math.hypot(d/2,h)/2.3
      panel([edge,s>0?a:b,ridge,station],[0,0,w/3,0,(w-narrow+s*shift)/3,t,(narrow+s*shift)/3,t])
      panel(s>0?[a,b,ridge]:[b,a,ridge],[0,0,d/3,0,d/6,t])
      stick(a,ridge,.072,'#63565a');stick(b,ridge,.072,'#63565a')
      box(x,y-.065,z+s*d/2,w+.06,.127,.107,ink)
      box(x+s*w/2,y-.065,z,.1,.125,d,ink)
      box(x,y-.063,z+s*(d/2-.19),w,.118,.29,trim)
    }
    stick([x-w/2+narrow+shift,y+h,z],[x+w/2-narrow+shift,y+h,z],.092,'#745d57')
  }
  stucco(-3,2.63,-4.65,8.9,5.26,7)
  hip(-3,-4.65,9.6,7.7,5.31,1.78)
  bricks(-3,.26,-1.143,8.9,.52,.042)
  box(-3,5.032,-1.127,8.9,.32,.035,'#d1b998')
  for(const x of [-5.68,-2.73,.23]){
    casement(x,4.014,-1.15,1.54,1.359,[.166])
  }
  casement(-5.73,1.58,-1.15,2.65,1.33,[-.27,.27],false)
  for(const x of [-7.34,1.12]){
    stick([x,0,-1.01],[x,5.03,-1.01],.049,ink)
    stick([x,4.953,-1.01],[x,5.199,-.777],.053,ink)
  }
  box(-2.37,1.32,-1.092,1.59,2.396,.219,'#c6ae94')
  box(-2.37,1.326,-.945,1.442,2.271,.121,cream)
  box(-2.37,1.83,-.862,.955,.891,.046,'#47716d')
  box(-2.357,1.138,-.834,.308,.067,.042,'#cba765')
  for(const s of [-1,1]){
    box(-2.37+s*.606,1.49,-.86,.113,1.927,.049,'#749492')
    box(-2.37+s*.235,.696,-.864,.381,.635,.037,'#efddc3')
  }
  ellipse(-2.777,1.179,-.825,.053,.065,.044,'#d4ab60')
  for(let j=0;j<2;j++)box(-2.37,.139-.087*j,-.709+.38*j,1.73,.162,.391,lintel)
  box(-2.75,2.825,-.784,4.713,.126,1.27,trim,plain,[.239,0,0])
  box(-2.75,2.629,-.173,4.773,.105,.124,ink)
  for(const x of [-4.04,-.917])box(x,1.25,-.342,.187,2.54,.189,lintel)
  add(plane,[-2.374,1.412,-.79],'#242036',eaves,undefined,[1.697,2.492,1])
  // Broad brick garage with white horizontally panelled doors.
  bricks(3.54,1.234,-3.58,7.083,2.47,7.16)
  hip(3.54,-3.58,7.76,7.798,2.526,1.87,-.17)
  for(const x of [2.238,5.225]){
    box(x,1.146,.022,2.652,2.297,.07,'#594346')
    box(x,1.116,.069,2.501,2.23,.04,'#cfc3b0')
    for(let i=0;i<5;i++){
      const y=.232+i*.434
      box(x,y,.113,2.458,.41,.046,'#fffdf3')
      if(i<4){
        for(let j=-2;j<=2;j++){
          box(x+j*.463,y,.141,.41,.316,.01,'#e3d7c8')
          box(x+j*.463,y-.01,.151,.381,.28,.01,cream)
        }
      }else for(let j=-1;j<=1;j++){
        box(x+j*.699,y,.146,.53,.238,.05,'#4a5455')
        box(x+j*.699,y,.181,.531,.024,.015,white)
        box(x+j*.699,y,.181,.024,.238,.015,white)
      }
    }
    add(plane,[x,2.13,.19],'#36253b',eaves,undefined,[2.65,.358,1])
  }
  for(let k=0;k<8;k++)box(.385,.071+k*.135,.16,.581,.112,.24,k%2?'#a56541':'#ad734d')
  for(let j=0;j<3;j++)stick([.44,.31,.273],[.28+j*.12,1.44+j*.24,.056],.027,'#b78e6f')
  cast(0,.1,20,2.68);cast(-2.16,-.61,6,2.3)
  for(let x of [-6,-3.721,-.569,.742,6.906])planter(x,.383,.295+rand()*.223,x>0?'#334343':'#325e92')
  add(plane,[-4.13,2.712,-.766],'#182941',leafShade,undefined,[8.54,5.084,1])
  add(plane,[2.95,1.22,.24],'#362446',leafShade,undefined,[6.59,2.543,1])
  add(plane,[-2.434,.035,3.294],'#182434',leafShade,[-pi/2,0,0],[11.28,7,1])
  for(const [material,b] of batches){
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(b.positions,3));
    geometry.setAttribute('normal',new T.Float32BufferAttribute(b.normals,3));
    geometry.setAttribute('color',new T.Float32BufferAttribute(b.colours,3));
    if(material.map) geometry.setAttribute('uv',new T.Float32BufferAttribute(b.uvs,2));
    geometry.setIndex(b.indices);
    house.add(new T.Mesh(geometry,material));
  }
  return house;
}
