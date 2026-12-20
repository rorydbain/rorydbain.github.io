import * as T from './three.js';
import { RoundedBoxGeometry } from './round.js';

// Coordinates are in metres, with the garage threshold on z = 0.
export function home() {
  const house = new T.Group();
  house.name = 'Linlithgow';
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

  // Staggered bricks, slate tiles, and a herringbone apron.
  function masonry(colours, rows, columns, pattern, mortar) {
    return paint(512,512,(c,w,h)=>{
      c.fillStyle = mortar;
      c.fillRect(0,0,w,h);
      const dx = w/columns, dy = h/rows;
      for(let j=-1; j<=rows; j++) for(let i=-1; i<=columns; i++){
        const paving = pattern==='pavers', tile = pattern==='slate';
        const k = (i+j+4)%4;
        if(paving && k%2) continue;
        const x = (i + (!paving && j%2 ? .5 : 0))*dx;
        const y = j*dy;
        const len = dx*(paving && k===0 ? 2 : 1);
        const hei = dy*(paving && k===2 ? 2 : 1);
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
  const brick = masonry(['#bd7458','#b96c57','#c2775b','#b86a55','#c67a60','#ad6956'],24,8,'brick','#d39a78');
  const slate = masonry(['#665965','#675868','#6a606f','#6c5a62','#72616b','#635362'],9,13,'slate','#493f50');
  const paving = masonry(['#b37967','#ae7967','#ae7865','#bd8876','#9d7469','#aa7b70','#b38478','#a57060'],24,24,'pavers','#8b675f');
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
  const plain = lit(null), lights = flat(null), walls = lit(brick), rough = lit(render), roof = lit(slate);
  const blocks = lit(paving), panes = flat(glass);
  const shade = new T.MeshBasicMaterial({map:shadow, vertexColors:true, transparent:true, depthWrite:false, opacity:.44});
  const leafShade = new T.MeshBasicMaterial({map:dapple, vertexColors:true, transparent:true, depthWrite:false, opacity:.22});
  const eaves = new T.MeshBasicMaterial({vertexColors:true, transparent:true, depthWrite:false, opacity:.17});

  // Combine the static pieces by finish so a window frame or a rose petal
  // costs a handful of triangles but never an extra draw call.
  let frame = new T.Matrix4();
  const batches = new Map(), p = new T.Vector3(), n = new T.Vector3(), color = new T.Color();
  function add(geo, xyz, tint, material=plain, rot=[0,0,0], scale=[1,1,1], uvSize) {
    let batch = batches.get(material);
    if(!batch) {
      batch = {positions:[], normals:[], colours:[], uvs:[], indices:[]};
      batches.set(material,batch);
    }
    const transform = new T.Matrix4().compose(v(...xyz), new T.Quaternion().setFromEuler(new T.Euler(...rot)), v(...scale)).premultiply(frame);
    const normals = new T.Matrix3().getNormalMatrix(transform);
    const a=geo.attributes, offset=batch.positions.length/3;
    color.set(tint);
    for(let i=0; i<a.position.count; i++){
      p.fromBufferAttribute(a.position,i).applyMatrix4(transform);
      n.fromBufferAttribute(a.normal,i);
      if(uvSize){
        const sx=Math.abs(n.x)>.5 ? scale[2] : scale[0], sy=Math.abs(n.y)>.5 ? scale[2] : scale[1];
        const u=(a.uv.getX(i)-.5)*sx/uvSize[0], w=(a.uv.getY(i)-.5)*sy/uvSize[1];
        if(material===blocks) batch.uvs.push((u+w)*.7071,(w-u)*.7071);
        else batch.uvs.push(u,w);
      } else batch.uvs.push(a.uv?.getX(i) || 0,a.uv?.getY(i) || 0);
      n.applyNormalMatrix(normals);
      batch.positions.push(p.x,p.y,p.z);
      batch.normals.push(n.x,n.y,n.z);
      batch.colours.push(color.r,color.g,color.b);
    }
    if(geo.index) for(const i of geo.index.array) batch.indices.push(offset+i);
    else for(let i=0;i<a.position.count;i++) batch.indices.push(offset+i);
  }
  function local(x,y,z,angle,draw) {
    const prior=frame;
    frame=frame.clone().multiply(new T.Matrix4().makeRotationY(angle).setPosition(x,y,z));
    draw();
    frame=prior;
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
  function face(points, colour, mat=plain) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
    const indices = [];
    for(let i=1;i<points.length-1;i++) indices.push(0,i,i+1);
    geo.setIndex(indices); geo.computeVertexNormals();
    add(geo,[0,0,0],colour,mat);
  }

  const cream='#fff7e2', trim='#544653', ink='#3c3540', lintel='#bda287', white='#ffffff';
  const bricks=(x,y,z,w,h,d,tint=white)=> box(x,y,z,w,h,d,tint,walls,undefined,[1.92,1.92]);
  const stucco=(x,y,z,w,h,d,tint=white)=> box(x,y,z,w,h,d,tint,rough,undefined,[1.4,1.4]);
  const tiles=(x,y,z,w,h,d,angle)=>box(x,y,z,w,h,d,white,roof,[angle,0,0],[2.65,2.5]);
  // The main hipped intersection, the projecting right gable and double garage.
  bricks(0,1.385,-5.75,14,2.77,7.8);
  stucco(0,3.985,-5.75,14,2.43,7.8);
  bricks(4.7,1.37,-2.16,4.6,2.74,3.0);
  stucco(4.7,3.955,-2.16,4.6,2.43,3.0);
  bricks(-3.34,1.235,-1.23,7.32,2.47,2.46);
  box(-3.34,.1,.003,7.32,.2,.04,'#8e5147');
  box(4.7,.1,-.65,4.6,.2,.05,'#8e5147');
  box(1.34,.1,-1.83,2.1,.2,.07,'#814741');
  box(0,2.77,-1.824,14,.08,.08,'#9b6152');
  box(4.7,2.74,-.64,4.6,.08,.08,'#9b6152');
  // Broad main roof.
  const pitch = Math.atan2(2.42,4.2);
  for(const s of [-1,1]){
    tiles(0,6.41,-5.75+s*2.1,14.46,.16,Math.hypot(2.42,4.2),pitch*s);
    box(0,5.17,-5.75+s*4.2,14.46,.2,.14,trim);
    box(0,5.09,-5.75+s*4.2,14.46,.07,.22,ink);
    box(0,5.02,-5.75+s*3.905,14,.25,.02,'#dfc9b0');
    local(7*s,0,-5.75,s*pi/2,()=>{
      face([[-4.08,5.19,0],[4.08,5.19,0],[0,7.62,0]],'#ffebcc');
      for(const d of [-1,1]) box(2.1*d,6.4,.225,4.85,.19,.12,trim,plain,[0,0,-pitch*d]);
    });
  }
  stick([-7.25,7.69,-5.75],[7.25,7.69,-5.75],.114,'#8f706e');
  function gable(x,y,z,width,rise,depth,small=false){
    const len=Math.hypot(width/2,rise), angle=Math.atan2(rise,width/2);
    const thick=small ? .105 : .18, ext=small ? .17 : .28;
    face([[x-width/2,y-.045,z],[x+width/2,y-.045,z],[x,y+rise,z]],'#ffebcc');
    for(const s of [-1,1]){
      const cx=x+s*width*.25;
      // Quarter turn the roof texture along the slope of each gable.
      local(cx,y+rise/2,z+ext-depth*.5,s*pi/2,()=>{
        tiles(0,0,0,depth,thick,len,angle);
      });
      box(cx,y+rise/2,z+ext,len,thick,.12,trim,plain,[0,0,-angle*s]);
      box(cx,y+rise/2+.065,z+ext+.06,len,.044,.035,'#b49788',plain,[0,0,-angle*s]);
      box(cx,y+rise/2-thick*.68,z+.01,len*.92,.082,.08,'#dfc4a4',plain,[0,0,-angle*s]);
      box(x+s*width/2,y-.02,z+ext-depth*.5,.14,.15,depth,ink);
    }
    stick([x,y+rise+.08,z+ext+.07],[x,y+rise+.08,z+ext-depth],small?.073:.105,'#836269');
    if(small) {
      box(x,y-.05,z-.203,width-.23,.16,.4,'#ecdabe');
      box(x,y+rise*.49-.09,z+.105,.083,rise+.18,.115,trim);
      box(x,y+.045,z+.095,width*.93,.075,.11,trim);
    }
  }
  gable(4.7,5.15,-.655,5.02,1.79,4.64);
  for(const x of [-5,-1.6]) gable(x,5.12,-1.428,1.94,.63,1.85,true);
  // Sunlight breaks around the verges.
  face([[2.405,4.92,-.61],[4.81,6.45,-.61],[4.81,6.89,-.61],[2.405,5.2,-.61]],'#402d52',eaves);
  face([[4.81,6.45,-.61],[6.99,4.961,-.61],[6.99,5.27,-.61],[4.81,6.89,-.61]],'#402d52',eaves);

  // The low tiled canopy of the garage.
  tiles(-3.34,2.87,-.84,7.76,.126,2.54,.389);
  box(-3.34,2.385,.31,7.78,.18,.16,trim);
  box(-3.34,2.32,.35,7.82,.094,.19,ink);
  for(const x of [-7.17,.49]) {
    box(x,2.83,-.84,.13,.16,2.55,trim,plain,[.389,0,0]);
    local(x,0,-.84,Math.sign(x)*pi/2,()=>{
      const s=Math.sign(x);
      face([[-1.12,2.4,0],[1.12,2.4,0],[s*1.12,3.31,0]],'#945645');
    });
  }
  box(-3.34,2.23,.02,7.3,.28,.05,'#8d574e');
  for(const x of [-5,-1.6]){
    box(x,1.13,.025,2.97,2.28,.085,'#623f42');
    for(const s of [-1,1]) box(x+s*1.42,1.1,.08,.104,2.2,.15,'#bc9778');
    box(x,1.095,.071,2.75,2.16,.06,'#e1d8ce');
    for(let j=0; j<4; j++){
      const y=.302+j*.523;
      box(x,y,.111,2.714,.511,.022,'#f8f2e8');
      for(let i=-1.5;i<2;i++){
        box(x+i*.65,y,.125,.578,.348,.016,'#dfd4c9');
        box(x+i*.65,y-.01,.138,.542,.309,.024,'#f9f2e7');
        box(x+i*.65,y+.134,.155,.54,.028,.012,white);
      }
    }
    add(plane,[x,2.018,.176],'#402d52',eaves,undefined,[2.76,.39,1]);
    box(x,2.181,.19,2.83,.07,.014,'#977969');
    box(x,1.17,.174,.075,.134,.072,ink);
    box(x,1.212,.205,.157,.047,.058,trim);
  }
  add(plane,[-4.82,1.16,.19],'#3a3047',leafShade,undefined,[4.12,2.24,1]);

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
  for(const x of [-5,-1.6]) casement(x,4.16,-1.845,1.31,1.136,[0]);
  casement(1.38,4.16,-1.845,.7,1.13);
  casement(4.7,4.045,-.66,2.52,1.38,[-.27,.26]);
  for(const s of [-1,1]) {
    local(7*s,0,-5.75,s*pi/2,()=>{
      casement(.75,4.03,0,1,1.32,[0]);
      casement(-1.68,1.52,0,1.5,1.4,[0],false);
    });
  }
  // Square bay, projecting sill and the front hip of the little roof.
  bricks(4.7,.417,-.393,3.26,.834,.56);
  box(4.7,1.537,-.381,3.16,1.456,.58,cream);
  casement(4.7,1.539,-.096,3.05,1.398,[-.278,0,.278],false);
  for(const s of [-1,1]){
    local(4.7+s*1.58,1.53,-.37,s*pi/2,()=>{
      add(plane,[0,0,.003],'#d2dee1',panes,undefined,[.425,1.322,1]);
    });
  }
  box(4.7,2.323,-.316,3.62,.175,.94,ink);
  box(4.7,2.264,.138,3.68,.083,.086,'#d0ad8e');
  const bayHip = new T.BufferGeometry();
  bayHip.setAttribute('position',new T.Float32BufferAttribute([2.9,2.39,.18,6.5,2.39,.18,5.23,3.05,-.65,4.17,3.05,-.65],3));
  bayHip.setAttribute('uv',new T.Float32BufferAttribute([0,0,1.36,0,.88,.445,.48,.445],2));
  bayHip.setIndex([0,1,2,0,2,3]); bayHip.computeVertexNormals();
  add(bayHip,[0,0,0],white,roof);
  for(const s of [-1,1]) {
    const a=[4.7+s*1.8,2.39,.18], b=[4.7+s*1.8,2.39,-.66], c=[4.7+s*.53,3.05,-.65];
    face(s===1?[a,b,c]:[a,c,b],'#65505b');
    stick(a,c,.052,'#80636a');
  }

  // Set-back front door with divided amber glazing and a brick arch.
  local(1.364,0,-1.85,0,()=>{
    box(0,1.28,.024,1.93,2.55,.09,'#744844');
    box(0,1.235,.079,1.432,2.17,.112,'#bd9979');
    box(0,1.235,.142,1.31,2.086,.1,'#789488');
    box(-.484,1.253,.201,.232,1.946,.042,'#425962');
    box(-.294,1.22,.195,.055,2.044,.042,'#c1d0b6');
    box(.168,.59,.19,.81,.62,.107,'#567369');
    box(.168,.59,.233,.74,.526,.055,'#94a795');
    box(.168,.962,.247,.394,.071,.061,'#ebc07f');
    for(let k=0;k<8;k++){
      box(-.484,.46+k*.232,.224,.18,.194,.034,k%2?'#e6bf89':'#d7c6a9',lights);
    }
    for(const x of [.03,.305]) {
      box(x,1.623,.201,.25,1.024,.031,'#445760');
      box(x,1.623,.222,.187,.957,.027,'#f8cb88',lights);
      for(const s of [-1,1]) for(const u of [-1,1]) {
        stick([x,1.63+s*.311,.242],[x+u*.098,1.63,.242],.012,trim);
      }
    }
    ellipse(-.167,1.129,.274,.048,.048,.039,'#eabc75');
    for(let i=0; i<=12; i++){
      const u=(i-6)/6;
      box(.867*u,2.678-.24*u*u,.104,.128,.237,.152,pick(['#985545','#b3654a','#a45a3d']),plain,[0,0,-u*.48]);
    }
    // A brass coach lamp.
    stick([-.845,1.895,.11],[-.845,1.895,.294],.028,ink);
    box(-.845,1.8,.283,.119,.205,.135,'#ffe092',lights);
    pot(-.845,1.938,.283,.032,.114,.093,ink);
    pot(-.845,1.67,.283,.09,.028,.06,ink);
    for(const s of [-1,1]) stick([-.845+s*.065,1.68,.341],[-.845+s*.065,1.919,.341],.011,ink);

    bricks(.03,.126,.42,1.74,.246,.61,'#cab6b5');
    box(.03,.255,.42,1.786,.041,.65,lintel);
    box(0,.27,.54,.87,.024,.31,'#604c45');
    box(.03,.071,.851,1.92,.133,.3,'#b28265');
  });
  // Rain pipes, roofline shadows, decorative end caps and alarm.
  for(const [x,z,bottom] of [[-6.89,-1.764,3.23],[-3.267,-1.76,3.23],[2.256,-1.765,0],[6.92,-.573,0],[-6.926,.074,0]]) {
    const top=z>0?2.36:5.09;
    stick([x,bottom,z],[x,top,z],.05,trim);
    stick([x,top-.24,z],[x,top,z+.157],.058,trim);
    for(let y=bottom+.32;y<top;y+=1.46) stick([x,y,z],[x,y+.055,z],.067,ink);
  }
  box(.265,4.62,-1.781,.212,.211,.119,white);
  ellipse(.265,4.542,-1.707,.088,.054,.03,'#a85e45');

  box(-3.45,.002,4,7.6,.02,8,white,blocks,undefined,[2.65,2.65]);
  box(1.2,.001,-.034,1.8,.019,2.65,'#efdfd6',blocks,undefined,[2.65,2.65]);
  add(plane,[-5.335,.029,4],'#293348',leafShade,[-pi/2,0,0],[7.38,8,1]);
  for(const x of [-7.187,.284]) box(x,.008,4,.13,.022,8,'#955f50');
  for(const [x,z,w,d] of [[-3.63,.034,9.23,1.77],[4.67,-.12,5.91,1.9],[1.46,-.57,3.48,3.12],[-6.93,-3.3,1.6,10],[6.92,-4.56,2,10]]) cast(x,z,w,d);

  // Pots of primulas and spring foliage.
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
  planter(2.137,-.588,.31,'#68879c');
  planter(2.298,-.358,.216,'#dd8056');
  planter(.64,-.342,.282,'#c77d57');
  planter(6.638,-.026,.374,'#84564b');
  function shrub(x,z,h,r,flowering){
    cast(x,z,r*3.1,r*2.78);
    ellipse(x,h*.49,z,r*.84,h*.57,r*.83,'#37614a');
    for(let i=0;i<94;i++){
      const t=rand()*2*pi, y=rand(), amount=Math.sqrt(1-(2*y-1)**2)*(.72+rand()*.18);
      const u=Math.sin(t)*r*amount, w=Math.cos(t)*r*amount;
      const k=(y-u/r*.34+rand()*.23)*2.1;
      const c=k<.68?'#365d46':k<1.38?'#487451':k<2?'#669058':k<2.6?'#88a954':'#b2c65f';
      const size=r*(.13+rand()*.18);
      ellipse(x+u,y*h,z+w,size,size*1.08,size,c,undefined,plain,leaf);
      if(flowering && rand()<.26) ellipse(x+u*1.21,y*h+.064,z+w*1.21,.096,.078,.096,pick(['#e78781','#ffb591','#ffd7ac']),undefined,plain,leaf);
    }
  }
  shrub(7.43,-.192,2.234,.82,true);
  shrub(6.96,.29,.744,.642,false);
  shrub(-7.614,-.17,1.73,.758,false);
  shrub(-7.883,1.035,1.182,.71,true);
  for(let i=0; i<10; i++) {
    const x=2.86+i*.36, z=.074+rand()*.129;
    cast(x,z,.62,.59);
    for(let j=0;j<9;j++) {
      const t=j/9*pi*2;
      ellipse(x+.094*Math.cos(t),.133,z+.094*Math.sin(t),.064,.135+rand()*.085,.054,pick(['#54773e','#74924e','#92a147']),[Math.sin(t),0,-Math.cos(t)],plain,leaf);
    }
    for(let j=0;j<2;j++) {
      const xx = x+rand()*.21-.1, y=.27+rand()*.17;
      stick([x,.11,z],[xx,y,z],.011,'#5e8a44');
      ellipse(xx,y+.03,z,.049,.067,.053,pick(['#e7776b','#ffc680','#fff4bd','#f09974']),undefined,plain,leaf);
      ellipse(xx-.022,y+.032,z+.015,.03,.067,.039,'#ffdeac',[-.07,0,.32],plain,leaf);
    }
  }

  // The little red hatchback stays behind. The body is lofted through
  // cross-sections, with a second smaller shell for the wraparound glass.
  function hatchback() {
    const red='#c93630', dark='#812136', ruby='#ae2230', gleam='#ee5745', charcoal='#302d39';
    const rounded = (x,y,z,w,h,d,r,c,m) => add(new RoundedBoxGeometry(w,h,d,1,r),[x,y,z],c,m);
    const loft = (rings,colours,end,material=plain)=>{
      for(let j=1;j<rings.length;j++){
        const a=rings[j-1], b=rings[j];
        for(let i=1;i<a.length;i++) face([a[i-1],b[i-1],b[i],a[i]],colours[i-1],material);
      }
      face(rings[0],end,material);
      face([...rings.at(-1)].reverse(),end,material);
    };
    cast(.072,.086,2.4,4.87,.031);
    cast(0,.01,2.22,4.411,.033);
    rounded(0,.247,0,1.534,.206,3.669,.102,charcoal);
    const body=[[-1.88,.665,.756],[-1.65,.833,.949],[-1.213,.882,.966],[-.61,.841,.864],[.64,.844,.808],[1.241,.89,.781],[1.59,.809,.728],[1.81,.695,.67],[1.904,.51,.61]];
    loft(body.map(([z,w,h])=>[
      [-w*.899,.218,z],[-w,.372,z],[-w,h-.146,z],[-w*.942,h-.055,z],[-w*.715,h,z],
      [0,h+.029,z],[w*.715,h,z],[w*.942,h-.055,z],[w,h-.146,z],[w,.372,z],[w*.899,.218,z]
    ]),[dark,ruby,red,gleam,'#de4435','#d54135',red,red,ruby,dark],ruby);
    const cabin=[[-1.662,.741,.94,.658,1.052],[-1.259,.811,.934,.605,1.345],[-.857,.803,.886,.613,1.433],[-.332,.794,.837,.636,1.459],[.179,.798,.816,.633,1.392],[.485,.788,.811,.682,1.146],[.878,.757,.796,.722,.817]];
    loft(cabin.map(([z,b,y,w,h])=>[
      [-b,y-.019,z],[-w,h-.047,z],[-w*.839,h-.009,z],[0,h+.016,z],[w*.839,h-.009,z],[w,h-.047,z],[b,y-.019,z]
    ]),['#3c4956','#31424d','#43596b','#425a69','#384c57','#303848'],'#29303b',lights);
    loft(cabin.slice(1,5).map(([z,b,y,w,h])=>[
      [-w-.042,h-.083,z],[-w-.013,h-.009,z],[-w*.781,h+.02,z],[0,h+.043,z],[w*.781,h+.02,z],[w+.013,h-.009,z],[w+.042,h-.083,z]
    ]),[red,gleam,'#f85e48','#eb463a',red,ruby],red);
    rounded(0,1.341,-1.294,1.184,.066,.291,.033,ruby);
    // Windshield reflection, grille and lights.
    face([[-.574,1.403,.202],[-.281,1.416,.202],[.151,.828,.892],[-.31,.815,.888]].reverse(),'#617d8a',lights);
    face([[-.208,1.416,.202],[-.161,1.42,.202],[.298,.828,.892],[.247,.828,.892]].reverse(),'#627986',lights);
    stick([-.59,.837,.868],[.085,.84,.86],.014,charcoal);
    stick([.073,.829,.875],[.601,.83,.862],.012,charcoal);
    face([[-.518,.221,1.938],[.518,.221,1.938],[.446,.425,1.938],[.289,.537,1.938],[-.289,.537,1.938],[-.446,.425,1.938]],charcoal);
    for(let i=0;i<5;i++) box(0,.251+i*.046,1.942,.923-i*.051,.015,.013,'#46404a');
    rounded(0,.394,1.966,.463,.119,.047,.021,'#f2ebd8');
    ellipse(0,.597,1.921,.071,.047,.018,'#d7c8b7');
    ellipse(0,.603,1.937,.053,.032,.006,'#627480');
    for(const s of [-1,1]){
      stick([.75*s,.806,.88],[.653*s,1.356,.177],.044,ruby);
      stick([.653*s,1.36,.174],[.616*s,1.391,-.881],.028,red);
      stick([.793*s,.867,-.436],[.635*s,1.397,-.458],.046,charcoal);
      stick([.79*s,.911,-.979],[.628*s,1.345,-1.163],.064,ruby);
      stick([.82*s,.832,-.413],[.814*s,.794,.872],.018,charcoal);
      stick([.82*s,.832,-.413],[.818*s,.929,-1.257],.017,charcoal);
      stick([.827*s,.784,.641],[.942*s,.906,.563],.039,charcoal);
      ellipse(.944*s,.941,.55,.124,.075,.089,red);
      ellipse(.944*s,.907,.56,.112,.049,.093,ink);
      for(const z of [-.897,-.271]) rounded(.861*s,z<-.4 ? .802 : .719,z,.045,.04,.18,.018,gleam);
      stick([s*.847,.711,-.402],[s*.841,.283,-.382],.006,dark);
      stick([s*.832,.3,-1.17],[s*.844,.301,1.14],.032,dark);
      const lens=[[s*.353,.555,1.923],[s*.477,.522,1.924],[s*.687,.556,1.829],[s*.777,.68,1.621],[s*.634,.643,1.816]];
      const bright=[[s*.406,.561,1.931],[s*.491,.541,1.929],[s*.682,.578,1.843],[s*.751,.649,1.698],[s*.622,.621,1.849]];
      for(let j=1;j<lens.length;j++){
        const [x,y,z]=lens[j], [u,v,w]=lens[j-1];
        const edge=[[u,v,w],[x,y,z],[x*.86,y,z-.11],[u*.86,v,w-.11]];
        face(s===1? edge : edge.reverse(),red);
      }
      face(s===1?lens:lens.reverse(),charcoal);
      face(s===1?bright:bright.reverse(),'#cbe0e6',lights);
      stick([s*.466,.573,1.94],[s*.65,.609,1.88],.013,'#fffada',lights);
      ellipse(s*.612,.317,1.872,.068,.071,.044,charcoal);
      ellipse(s*.61,.32,1.908,.037,.039,.014,'#dfd2b7');
      ellipse(s*.79,.797,-1.66,.073,.118,.24,'#ae2132');
      for(const z of [-1.23,1.236]){
        cast(.762*s,z,.451,.721,.033);
        local(.767*s,.319,z,s*pi/2,()=>{
          ellipse(0,.022,.107,.373,.354,.031,'#591e26');
          ellipse(0,0,.089,.323,.32,.103,'#262531');
          add(new T.TorusGeometry(.261,.055,7,22),[0,0,.145],'#292b35');
          ellipse(0,0,.171,.218,.221,.023,'#4e4c57');
          for(let k=0;k<8;k++){
            const angle=pi*k*.25;
            box(.12*Math.sin(angle),.12*Math.cos(angle),.197,.038,.169,.018,k%2?'#a29e9a':'#d0c8bd',plain,[0,0,-angle-.095]);
          }
          ellipse(0,0,.208,.073,.073,.012,charcoal);
          ellipse(0,0,.215,.045,.045,.012,'#c4bcb0');
        });
      }
    }
  }
  local(-1.6,.019,3,.019,hatchback);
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
