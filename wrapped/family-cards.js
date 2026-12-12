const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const longMonths=['January','February','March','April','May','June','July','August','September','October','November','December'];
const labels={Love:'❤️ Love',Like:'👍 Like',Dislike:'👎 Dislike',Laugh:'😂 Laugh',Emphasise:'‼️ Emphasise',Question:'❓ Question',Emoji:'Other emoji'};
const reactionLabel=k=>labels[k]??k;
const reactionKey=k=>Object.hasOwn(labels,k)||(typeof k==='string'&&k.length<25&&/\p{Extended_Pictographic}/u.test(k));
const fmt=n=>n.toLocaleString('en-GB');
const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const small=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e7;
const dateRE=/^2026-\d\d-\d\d$/;
const byValue=xs=>[...xs].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'en-GB'));
const day=v=>dateRE.test(v??'')&&Number.isFinite(Date.parse(v))?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z')):'';
const pic=v=>typeof v==='string'&&v.length<=10500&&/^data:image\/(?:jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(v)?v:null;
export function tidyFamily(v) {
  if(v==null)return null;
  if(!Array.isArray(v.people)||v.people.length<2||v.people.length>12)throw Error('Missing family members.');
  const people=v.people.map(p=>{
    const name=str(p?.name,32);
    if(!name||name.includes('@')||!small(p.messages)||!small(p.days)||!small(p.links)||!small(p.received))throw Error('Invalid family member stats.');
    return {name,messages:p.messages,days:p.days,links:p.links,received:p.received,photo:pic(p.photo)};
  });
  const names=new Set(people.map(p=>p.name));
  if(names.size!==people.length)throw Error('Duplicate family members.');
  const monthly=Array.from({length:12},(_,i)=>people.map((_,j)=>small(v.monthly?.[i]?.[j])?v.monthly[i][j]:0));
  const reactions=Object.fromEntries(Object.keys(v.reactions??{}).slice(0,64).filter(k=>reactionKey(k)&&small(v.reactions[k])&&v.reactions[k]>0).map(k=>[k,v.reactions[k]]));
  const reactionByType=Object.fromEntries(Object.keys(reactions).map(k=>[k,people.map((_,i)=>small(v.reactionByType?.[k]?.[i])?v.reactionByType[k][i]:0)]));
  const websites=(Array.isArray(v.websites)?v.websites:[]).slice(0,12).filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&/^[a-z0-9.-]{1,65}$/.test(x[0])&&small(x[1])).map(x=>[x[0],x[1]]);
  const event=(x)=>{
    if(!x||!day(x.date)||!small(x.count))return null;
    const time=t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t)?t:'';
    const snippets=(Array.isArray(x.snippets)?x.snippets:[]).slice(0,7).map(q=>({name:str(q?.name,32),text:str(q?.text,255),time:time(q?.time)})).filter(q=>names.has(q.name)&&q.text);
    return {date:x.date,count:x.count,start:time(x.start),end:time(x.end),description:str(x.description,420),snippets};
  };
  return {title:str(v.title,50)||'Family',photo:pic(v.photo),people,monthly,reactions,reactionByType,websites,peak:event(v.peak),burst:event(v.burst)};
}
export function familyCards(s) {
  const x=s.family, people=x.people, total=s.totalMessages;
  const lastMonth=Math.max(0,Math.min(11,Number(s.through.slice(5,7))-1));
  const twelve=x.monthly.map((r,i)=>[months[i],r.reduce((n,k)=>n+k,0)]);
  const sorted=[...twelve].slice(0,lastMonth+1).sort((a,b)=>b[1]-a[1]);
  const top=longMonths[months.indexOf(sorted[0][0])];
  const closed=day(s.through);
  const pd=(key)=>byValue(people.map(p=>[p.name,p[key]]));
  const reactions=byValue(Object.entries(x.reactions));
  const biggest=pd('days')[0][1];
  const linkTotal=people.reduce((n,p)=>n+p.links,0);
  const rates=byValue(people.filter(p=>p.messages>0).map(p=>[p.name,Math.round(1000*p.received/p.messages)/10]));
  return [
    ['iMessage · 2026',x.title+' Wrapped','1 January to '+closed,{type:'viewer'}],
    ['Family · 2026','Overview','1 January to '+closed,{type:'overview',total,activeDays:s.activeDays}],
    ['Busiest months',top+' was the busiest month',fmt(sorted[0][1])+' messages'+(sorted[1]?', followed by '+longMonths[months.indexOf(sorted[1][0])]+' with '+fmt(sorted[1][1])+'.':'.'),{type:'bars',rows:sorted.slice(0,3).map(([m,n])=>[longMonths[months.indexOf(m)],n])}],
    ['Messages per month','January to '+closed,'Counts by calendar month.',{type:'month',rows:twelve.slice(0,lastMonth+1)}],
    ['Monthly messages by person','Messages by person and month','Choose a person to see their monthly counts.',{type:'personMonths',people,values:x.monthly.slice(0,lastMonth+1)}],
    ['Days with a message','Most days posted',fmt(biggest)+' days: '+pd('days').filter(r=>r[1]===biggest).map(r=>r[0]).join(', ')+'.',{type:'bars',rows:pd('days')}],
    reactions.length && ['Most popular reaction',reactionLabel(reactions[0][0]),fmt(reactions[0][1])+' reactions.',{type:'bars',rows:reactions.slice(0,8).map(([k,n])=>[reactionLabel(k),n])}],
    reactions.length && ['Reactions given','Most frequent user of each reaction','Ties are shown together.',{type:'leaders',rows:reactions.map(([k])=>{
      const vals=x.reactionByType[k],n=Math.max(...vals);return [reactionLabel(k),people.filter((_,i)=>vals[i]===n).map(p=>p.name).join(', '),n,Object.hasOwn(labels,k)];
    })}],
    rates.length && ['Reactions received','Most reactions per message','Reactions per 100 messages sent.',{type:'bars',rows:rates}],
    ['Links shared',fmt(linkTotal)+' links','Counts written links, including repeats.',{type:'bars',rows:pd('links')}],
    x.websites.length && ['Websites by links','Most linked websites','Counts written links by domain.',{type:'bars',rows:byValue(x.websites)}],
    x.peak && ['Busiest day',day(x.peak.date),fmt(x.peak.count)+' messages. '+x.peak.description,{type:'snippets',items:x.peak.snippets}],
    x.burst && ['Busiest single conversation',day(x.burst.date),fmt(x.burst.count)+' messages'+(x.burst.start&&x.burst.end?' from '+x.burst.start+' to '+x.burst.end:'')+'. '+x.burst.description,{type:'snippets',items:x.burst.snippets,note:'A conversation burst ends after an hour without messages.'}],
    ['Family · 2026','Summary','Messages and reactions through '+closed+'.'],
  ].filter(Boolean);
}
export function avatar(make,name,photo,cls='') {
  const a=make('span','family-avatar '+cls);
  if(photo){const img=make('img');img.src=photo;img.alt='';a.append(img);}
  else a.textContent=(name||'?').trim().split(/\s+/).slice(0,2).map(p=>Array.from(p)[0]||'').join('').toUpperCase();
  a.setAttribute('aria-hidden','true'); return a;
}
function chart(make,values) {
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'), w=420,h=150,max=Math.max(1,...values.map(x=>x[1]));
  svg.setAttribute('viewBox','0 0 420 150');svg.setAttribute('class','family-month-chart');
  svg.setAttribute('role','img');svg.setAttribute('aria-label',values.map(([k,n])=>k+': '+n).join(', '));
  const dx=w/values.length;
  values.forEach(([k,n],i)=>{
    const rect=document.createElementNS(ns,'rect'),bh=n/max*98,x=i*dx+dx*.17;
    Object.entries({x,y:110-bh,width:dx*.66,height:Math.max(n?1:0,bh),rx:3,class:n===max?'month-max':'month-bar'}).forEach(([a,b])=>rect.setAttribute(a,b));
    svg.append(rect);
    for(const [text,y,cls] of [[k,131,'month-label'],[n,104-bh,'month-value']]){
      const el=document.createElementNS(ns,'text');el.setAttribute('x',i*dx+dx/2);el.setAttribute('y',y);el.setAttribute('class',cls);el.textContent=text;svg.append(el);
    }
  });
  return svg;
}
export function drawFamilyArt(story,art,model,viewer,make) {
  if(!art||art.type==='viewer')return;
  if(art.type==='overview'){
    const mine=model.people.find(p=>p.name===viewer);
    const countPeople=model.people.filter(p=>p.messages>0).length;
    const percent=new Intl.NumberFormat('en-GB',{style:'percent',maximumFractionDigits:1});
    const rows=[
      ['Total messages sent in the chat',fmt(art.total)],
      ['Total messages you sent',mine?fmt(mine.messages):'–'],
      ['Your share of all messages',mine&&art.total?percent.format(mine.messages/art.total):'–'],
      ['Total days with messages',fmt(art.activeDays)],
      ['People who sent a message',fmt(countPeople)],
    ];
    const list=make('dl','family-overview');
    rows.forEach(([label,value],i)=>{
      const row=make('div',i===1||i===2?'family-own-stat':'');
      row.append(make('dt','',label),make('dd','',value));list.append(row);
    });
    story.append(list);
    story.append(make('p','family-note','Days with messages counts each date when anyone in the chat sent at least one message.'));
    return;
  }
  if(art.type==='month'){story.append(chart(make,art.rows));return;}
  if(art.type==='personMonths'){
    const label=make('label','family-chart-choose','Person'),select=make('select'),box=make('div');
    art.people.forEach(p=>{const o=make('option','',p.name);o.value=p.name;select.append(o);});
    if(viewer)select.value=viewer;
    const draw=()=>{const j=art.people.findIndex(p=>p.name===select.value);box.replaceChildren(chart(make,art.values.map((r,i)=>[months[i],r[j]])));};
    select.addEventListener('change',draw);label.append(select);story.append(label,box);draw();return;
  }
  if(art.type==='bars'){
    const list=make('ul','family-bars');const max=Math.max(1,...art.rows.map(r=>r[1]));
    for(const [label,n] of art.rows){
      const li=make('li'),bar=make('progress');bar.max=max;bar.value=n;bar.setAttribute('aria-hidden','true');
      li.append(make('span','',label),bar,make('strong','',fmt(n)));list.append(li);
    }
    story.append(list);return;
  }
  if(art.type==='leaders'){
    const rowsFor=rows=>{const list=make('dl','family-leaders');
      for(const [type,who,n] of rows){list.append(make('dt','',type),make('dd','',who+' · '+fmt(n)));}
      return list;
    };
    story.append(rowsFor(art.rows.filter(r=>r[3])));
    const extra=art.rows.filter(r=>!r[3]);
    if(extra.length){const d=make('details','family-reaction-details');d.append(make('summary','','Custom emoji reactions ('+extra.length+')'),rowsFor(extra));story.append(d);}
    return;
  }
  if(art.type==='snippets'){
    const list=make('div','family-thread');
    for(const msg of art.items){
      const own=Boolean(viewer)&&viewer===msg.name;
      const p=model.people.find(p=>p.name===msg.name);
      const li=make('div','family-message '+(own?'is-own':'is-other'));
      const by=make('small','',[(own?'You':msg.name),msg.time].filter(Boolean).join(' · '));
      const body=make('div');body.append(by,make('p','family-message-body',msg.text));
      if(!own)li.append(avatar(make,msg.name,p?.photo));li.append(body);list.append(li);
    }
    story.append(list);
    if(art.note)story.append(make('p','family-note',art.note));
  }
}
