const nf=new Intl.NumberFormat('en-GB');
const df=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',timeZone:'UTC'});
const months=new Intl.DateTimeFormat('en-GB',{month:'short',timeZone:'UTC'});
const symbols={Love:'❤️',Like:'👍',Dislike:'👎',Laugh:'😂',Emphasise:'‼️',Question:'❓',Emoji:'🙂'};
const palette=['#2674d9','#ad3385','#148669','#ae520a','#6555c5','#a43d51','#187c8b','#586b31'];
const n=x=>Number.isSafeInteger(x)&&x>=0&&x<1e6;
const emoji=x=>typeof x==='string'&&x.length<=36&&(Object.hasOwn(symbols,x)||/[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(x));
export function tidyVisuals(data,people){
  if(!data||typeof data!=='object')return null;
  const names=new Set(people.map(p=>p.name));
  const map=(v,f)=>Object.fromEntries(Object.entries(v??{}).filter(([k,a])=>names.has(k)&&Array.isArray(a)).slice(0,120).map(([k,a])=>[k,a.slice(0,10).filter(f)]).filter(([,a])=>a.length));
  return {
    days:Array.isArray(data.d)&&data.d.length<=365&&data.d.every(n)?data.d:[],
    words:map(data.w,a=>Array.isArray(a)&&typeof a[0]==='string'&&/^[a-z]{3,18}$/.test(a[0])&&n(a[1])&&n(a[2])&&a[2]<=100),
    reactions:map(data.r,a=>Array.isArray(a)&&emoji(a[0])&&n(a[1])&&a[1]>0),
    chords:Array.isArray(data.c)?data.c.slice(0,66).filter(a=>Array.isArray(a)&&names.has(a[0])&&names.has(a[1])&&a[0]!==a[1]&&n(a[2])&&a[2]>0):[],
    limited:data.limited===true,
  };
}
export function attachVisual(story,id,data,people,viewer,make,avatar,family=false){
  if(!data)return;
  const wrap=make('section',(family?'family-feed-section':'wa-feed-section')+' chat-visual chat-visual-'+id);
  wrap.id=(family?'family-':'wa-')+id;
  const title=(t,subtitle)=>{const h=make('h2','metric',t);h.id=wrap.id+'-title';wrap.setAttribute('aria-labelledby',h.id);wrap.append(h);if(subtitle)wrap.append(make('p','visual-detail',subtitle));};
  function choose(list,paint){
    if(!list.length)return;
    const label=make('label','visual-picker'), caption=make('span','','Person'),select=make('select'),surface=make('div','visual-surface');
    for(const name of list){const opt=make('option','',name);opt.value=name;select.append(opt);}
    select.value=list.includes(viewer)?viewer:list[0];
    const render=()=>{surface.replaceChildren();paint(surface,select.value);};
    select.addEventListener('change',render);label.append(caption,select);wrap.append(label,surface);render();
  }
  if(id==='distinctive-words'){
    if(!Object.keys(data.words).length)return;
    title('Distinctive words','Words each person used more often than others in the chat.');
    choose(people.map(p=>p.name).filter(k=>data.words[k]||k===viewer),(surface,name)=>{
      const words=data.words[name]; if(!words?.length){surface.append(make('p','visual-detail','Not enough repeated words to show.'));return;}
      const p=people.find(p=>p.name===name), cloud=make('div','visual-cloud'), read=make('p','visual-readout');
      read.setAttribute('aria-live','polite');
      if(family)surface.append(avatar(make,name,p?.photo,'visual-avatar'));
      const opts=[];
      const show=(a,btn)=>{opts.forEach(o=>o.setAttribute('aria-pressed',String(o===btn)));read.textContent='“'+a[0]+'” appeared in '+nf.format(a[1])+' messages.';};
      for(const row of words){const k=make('button','visual-word',row[0]);k.type='button';k.style.setProperty('--word',row[2]/100);k.addEventListener('click',()=>show(row,k));opts.push(k);cloud.append(k);}
      surface.append(cloud,read);show(words[0],opts[0]);
    });
  }else if(id==='chat-calendar'){
    if(!data.days.length)return;
    title('Chat calendar','One square per day. Darker squares mean more messages.');
    const grid=make('div','visual-calendar'),read=make('p','visual-readout');
    read.setAttribute('aria-live','polite');
    const high=Math.max(...data.days,1), dayButtons=[];let active=null,peak=Math.max(0,data.days.indexOf(high));
    const show=(b,k,date)=>{if(active){active.setAttribute('aria-pressed','false');active.tabIndex=-1;}active=b;b.tabIndex=0;b.setAttribute('aria-pressed','true');read.textContent=df.format(date)+' · '+nf.format(data.days[k])+' messages';};
    for(let i=0;i<12;i++){
      const box=make('div','visual-month'),days=make('div','visual-days');
      const first=new Date(Date.UTC(2026,i,1));
      box.append(make('span','visual-month-label',months.format(first)),days);
      for(let j=0;j<(first.getUTCDay()+6)%7;j++)days.append(make('span','visual-day-blank'));
      for(let j=1;j<=new Date(Date.UTC(2026,i+1,0)).getUTCDate();j++){
        const date=new Date(Date.UTC(2026,i,j)), k=Math.round((date-Date.UTC(2026,0,1))/864e5);
        if(k>=data.days.length){days.append(make('span','visual-day-future'));continue;}
        const val=data.days[k],b=make('button','visual-day'+(val?' has-count':''));
        b.type='button'; b.tabIndex=-1; dayButtons[k]=b; b.style.setProperty('--level',val?(.18+.82*Math.sqrt(val/high)).toFixed(3):0);
        b.setAttribute('aria-label',df.format(date)+': '+val+' messages');
        b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>show(b,k,date));
        b.addEventListener('keydown',e=>{const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(step===undefined)return;e.preventDefault();const next=dayButtons[Math.min(dayButtons.length-1,Math.max(0,k+step))];next?.click();next?.focus();});
        days.append(b);
        if(k===peak)show(b,k,date);
      }
      grid.append(box);
    }
    wrap.append(grid,read);
  }else if(id==='reaction-fingerprints'){
    if(!Object.keys(data.reactions).length)return;
    title('Reaction fingerprints',family?'Reactions each person gave.':'Reactions each person gave to messages.');
    choose(people.map(p=>p.name).filter(k=>data.reactions[k]||k===viewer),(surface,name)=>{
      const rows=data.reactions[name];if(!rows?.length){surface.append(make('p','visual-detail',data.limited?'No reaction breakdown available for this person.':'No reactions recorded for this person.'));return;}
      const list=make('ul','visual-fingerprint');
      for(const [key,value] of rows){
        const li=make('li',''),glyph=make('span','visual-reaction',symbols[key]??key);
        li.append(glyph,make('strong','',nf.format(value)));
        if(symbols[key])li.append(make('small','',key));list.append(li);
      }
      surface.append(list);
    });
  }else if(id==='reply-diagram'){
    if(!data.chords.length)return;
    title('Who replies to whom',data.limited?'Direct quoted replies among the eight people who sent the most messages.':'Direct quoted replies. Colour shows who sent the reply.');
    drawChords(wrap,data.chords,people,viewer,make);
  }
  story.append(wrap);
}
function drawChords(wrap,rows,people,viewer,make){
  const incoming=new Map(), outgoing=new Map(), used=new Set();
  for(const [a,b,n] of rows){used.add(a);used.add(b);incoming.set(b,(incoming.get(b)||0)+n);outgoing.set(a,(outgoing.get(a)||0)+n);}
  const names=people.map(p=>p.name).filter(v=>used.has(v));
  const total=rows.reduce((s,r)=>s+r[2],0);
  const buttons=make('div','visual-chord-controls'),note=make('p','visual-readout'),list=make('ul','visual-pairs');
  note.setAttribute('aria-live','polite');
  const svg=(t,a={})=>{const el=document.createElementNS('http://www.w3.org/2000/svg',t);Object.entries(a).forEach(([k,v])=>el.setAttribute(k,v));return el;};
  const chart=svg('svg',{viewBox:'0 0 300 300',class:'visual-chord',role:'img','aria-label':'Chord diagram of quoted reply counts. Use the person buttons for exact counts.'});
  const p=(a,r)=>[150+Math.cos(a)*r,150+Math.sin(a)*r].map(v=>v.toFixed(2)).join(' ');
  const arc=(a,b,r)=>'A '+r+' '+r+' 0 '+(b-a>Math.PI?1:0)+' 1 '+p(b,r);
  const colors=new Map(),segments=new Map(),slots=new Map();let angle=-Math.PI/2;
  const gap=.045,unit=(2*Math.PI-names.length*gap)/(2*total);
  for(const [i,name] of names.entries()){
    const start=angle; let t=start;
    for(const row of rows.filter(r=>r[0]===name)){ const span=row[2]*unit; slots.set(name+'\0'+row[1]+'\0send',[t,t+span]);t+=span;}
    for(const row of rows.filter(r=>r[1]===name)){ const span=row[2]*unit; slots.set(name+'\0'+row[0]+'\0recv',[t,t+span]);t+=span;}
    colors.set(name,palette[i%palette.length]);segments.set(name,[start,t]);angle=t+gap;
  }
  const paths=rows.map(([a,b,count])=>{
    const [s0,s1]=slots.get(a+'\0'+b+'\0send'),[t0,t1]=slots.get(b+'\0'+a+'\0recv'),r=119;
    const path=svg('path',{d:'M '+p(s0,r)+' '+arc(s0,s1,r)+' Q 150 150 '+p(t0,r)+' '+arc(t0,t1,r)+' Q 150 150 '+p(s0,r)+' Z',fill:colors.get(a),class:'visual-ribbon'});
    const title=svg('title');title.textContent=a+' to '+b+': '+count;path.append(title);chart.append(path);return path;
  });
  const arcs=new Map();
  for(const name of names){
    const [s,t]=segments.get(name),color=colors.get(name);
    const path=svg('path',{d:'M '+p(s,132)+' '+arc(s,t,132),stroke:color,'stroke-width':12,'stroke-linecap':'butt',fill:'none'});
    const title=svg('title');title.textContent=name;path.append(title);chart.append(path);arcs.set(name,path);
  }
  function show(v){
    const ranks=v?rows.filter(r=>r[0]===v||r[1]===v):rows;
    paths.forEach((path,i)=>path.style.opacity=v&&!ranks.includes(rows[i])?'.05':'.66');
    arcs.forEach((path,name)=>path.style.opacity=v&&v!==name?'.36':'1');
    for(const btn of buttons.children)btn.setAttribute('aria-pressed',String(btn.dataset.name===v));
    note.textContent=v?v+' · '+nf.format(outgoing.get(v)||0)+' sent · '+nf.format(incoming.get(v)||0)+' received':nf.format(total)+' direct replies';
    list.replaceChildren(...ranks.slice(0,5).map(([a,b,n])=>{const li=make('li','');li.append(make('span','',a+' → '+b),make('strong','',nf.format(n)));return li;}));
  }
  for(const name of ['',...names]){
    const b=make('button','visual-chip',name||'Everyone');b.type='button';b.dataset.name=name;
    if(name)b.style.setProperty('--chip',colors.get(name));
    b.addEventListener('click',()=>show(name));buttons.append(b);
  }
  wrap.append(chart,buttons,note,list);show(used.has(viewer)?viewer:'');
}
