const marks=/[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069]/g;
const bracket = /^\[(\d{1,2}[./-]\d{1,2}[./-]\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([ap]\.?m\.?)?\]\s*(.*)$/i;
const dash = /^(\d{1,2}[./-]\d{1,2}[./-]\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([ap]\.?m\.?)?\s+[-–]\s+(.*)$/i;
const emojiClusters=/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u;
const graphemes=new Intl.Segmenter('en',{granularity:'grapheme'});
const pad=n=>String(n).padStart(2,'0');
const aliases=new Set(['you','me']);
function chron(raw, order) {
  const m=raw.replaceAll(marks,'').replaceAll('\u00a0',' ').replaceAll('\u202f',' ').match(bracket) ??
          raw.replaceAll(marks,'').replaceAll('\u00a0',' ').replaceAll('\u202f',' ').match(dash);
  if(!m)return null;
  const [a,b,yr]=m[1].split(/[./-]/).map(Number);
  const year=yr<100?2000+yr:yr,month=order==='mdy'?a:b,day=order==='mdy'?b:a;
  let hour=Number(m[2]);const minute=Number(m[3]),second=Number(m[4]||0);
  if(m[5]) {
    if(hour<1||hour>12)return null;
    hour=hour%12+ (m[5][0].toLowerCase()==='p'?12:0);
  }
  const dt=new Date(Date.UTC(year,month-1,day));
  if(month<1||month>12||day<1||dt.getUTCDate()!==day||hour>23||minute>59||second>59)return null;
  return {day:`${year}-${pad(month)}-${pad(day)}`,hour,raw:m[6]};
}
const bump=(map,key,by=1)=>map.set(key,(map.get(key)||0)+by);
function top(map) {
  if(!map.size)return null;
  const max=Math.max(...map.values());
  return {values:[...map.entries()].filter(([,v])=>v===max).map(([k])=>k).sort(),count:max};
}
function addEmoji(map,line) {
  for(const {segment} of graphemes.segment(line)) {
    if(emojiClusters.test(segment)) bump(map,segment.replaceAll('\uFE0F',''));
  }
}
export function analyseWhatsApp(raw, title, order='dmy') {
  if(!title.trim())throw Error('Enter a group name.');
  if(order!=='dmy'&&order!=='mdy')throw Error('Choose the date order used in your export.');
  const people=new Map(),days=new Map(),emojis=new Map();
  let n=0,first=null,last=null,current=null,dated=0,inYear=0,otherDates=0;
  for(const line of raw.replace(/^\uFEFF/,'').split(/\r?\n/)) {
    const t=chron(line,order);
    if(!t){
      if(/^\[?\d{1,2}[./-]\d{1,2}[./-]\d{2,4}[,\s]/.test(line.replaceAll(marks,''))) {current=null;otherDates++;continue;}
      if(current){addEmoji(current.emoji,line);addEmoji(emojis,line);}
      continue;
    }
    current=null;dated++;
    if(!t.day.startsWith('2026-'))continue;
    inYear++;
    const cut=t.raw.indexOf(': ');
    if(cut<1||cut>100)continue;
    const sender=t.raw.slice(0,cut).trim(),body=t.raw.slice(cut+2);
    if(!sender||/^(Messages and calls are|Your security code|This group|You created|You added)/i.test(sender))continue;
    if(!people.has(sender))people.set(sender,{total:0,hours:new Map(),emoji:new Map()});
    const person=people.get(sender);person.total++;current=person;n++;
    bump(person.hours,t.hour);bump(days,t.day);addEmoji(person.emoji,body);addEmoji(emojis,body);
    if(!first||t.day<first)first=t.day;
    if(!last||t.day>last)last=t.day;
  }
  if(!dated)throw Error('No WhatsApp timestamps found. Use the .txt chat export.');
  if(!inYear||!n)throw Error('No 2026 messages found. Check the export and date order.');
  if(otherDates>0)throw Error('Some timestamp-like lines couldn’t be read. Check the date order and export format.');
  if(people.size>120)throw Error('This preview supports up to 120 speakers per group.');
  const reserved=new Set([...people.keys()].map(x=>x.toLowerCase()));
  const taken=new Set();let anon=0;
  const displayName=(name)=>{
    let label=name.slice(0,52);
    if(/^(?:[+\d ()-]{7,})$|@/u.test(name)) {
      do{label='Person '+(++anon);}while(reserved.has(label.toLowerCase()));
    }
    if(aliases.has(label.toLowerCase()))label=name.slice(0,52);
    const stem=label;let suffix=1;
    while(taken.has(label.toLowerCase()))label=stem.slice(0,46)+' ('+(++suffix)+')';
    taken.add(label.toLowerCase());return label;
  };
  return {title:title.trim().slice(0,70),totalMessages:n,from:first,through:last,activeDays:days.size,
    busiest:top(days),emoji:top(emojis),people:[...people.entries()].map(([name,v])=>({
      name:displayName(name),messages:v.total,times:top(v.hours),emoji:top(v.emoji)
    })).sort((a,b)=>b.messages-a.messages||a.name.localeCompare(b.name))};
}
