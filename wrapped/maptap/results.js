const raw=JSON.parse(document.getElementById("maptap-data").textContent);
const params=new URLSearchParams(location.hash.slice(1));
const token=params.get("gift2");
const direct=params.get("open");
if(raw)render(raw);
else if(token)startGift();
async function openGift(token,code){
if(!/^[A-Za-z0-9_-]{38,16000}$/.test(token))throw Error();
const decode=v=>Uint8Array.from(atob(v.replaceAll("-","+").replaceAll("_","/")), c=>c.charCodeAt(0));
const bytes=decode(token), iv=bytes.slice(0,12), words=code.toLowerCase().split(/[\s-]+/);
let key;
if(words.length===6 && words.every(w=>/^[a-z]{2,7}$/.test(w))){
  const material=await crypto.subtle.importKey("raw",new TextEncoder().encode(words.join(" ")),"PBKDF2",false,["deriveKey"]);
  key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:iv,iterations:350000,hash:"SHA-256"},material,{name:"AES-GCM",length:256},false,["decrypt"]);
}else{
  const cleaned=code.replace(/\s/g,"");
  if(!/^[A-Za-z0-9_-]{22}$/.test(cleaned))throw Error();
  key=await crypto.subtle.importKey("raw",decode(cleaned),"AES-GCM",false,["decrypt"]);
}
const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv},key,bytes.slice(12));
const json=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
if(!Array.isArray(json.games))throw Error();
return json;
}
async function startGift(){
 if(direct){
  document.getElementById("subtitle").textContent="Opening your gift…";
  try{render(await openGift(token,direct));return;}catch{}
 }
 const form=elemLock();
 if(direct)form.querySelector("[role=status]").textContent="This link could not open automatically. Check you have the complete link.";
 form.addEventListener("submit",async e=>{
  e.preventDefault();
  try{const data=await openGift(token,form.elements.code.value.trim());form.remove();render(data);}
  catch{form.querySelector("[role=status]").textContent="Couldn’t open this gift. Check the link and code.";}
 });
}
function elemLock(){
 const f=document.createElement("form");f.className="card";f.style.marginTop="24px";
 f.innerHTML='<label>Gift code <input name="code" type="password" required autocomplete="off"></label> <button>Unlock</button><p role="status"></p>';
 document.getElementById("subtitle").textContent="Enter your gift code to see the results.";
 document.getElementById("out").append(f);return f;
}
function render(data){
const names=[...new Set(data.games.flatMap(g=>Object.keys(g.scores||{})))].sort(),valid=Number.isFinite, games=data.games.filter(g=>names.some(n=>valid(g.scores?.[n]))).sort((a,b)=>a.day.localeCompare(b.day)), full=games.filter(g=>names.every(n=>valid(g.scores?.[n]))), fmt=(v)=>valid(v)?new Intl.NumberFormat("en-GB",{maximumFractionDigits:1}).format(v):"—";
const out=document.getElementById("out");
function elem(tag,value="",cls=""){const x=document.createElement(tag);x.textContent=value;x.className=cls;return x;}
function section(title,description,cls=""){let s=elem("section");s.append(elem("h2",title),elem("p",description));let box=elem("div","",cls);box.style.marginTop="16px";s.append(box);out.append(s);return box;}
function row(box,name,value,sub="",bar=null){let r=elem("div","","row");r.append(elem("strong",name),elem("b",value));if(sub)r.append(elem("small",sub));if(bar!==null){let lane=elem("div","","bar"),fill=elem("i");fill.style.width=Math.max(0,Math.min(100,bar))+"%";lane.append(fill);r.append(lane);}box.append(r);}
const rank=(stats,k)=>[...stats].sort((a,b)=>(b[k]??-Infinity)-(a[k]??-Infinity));
function leaders(values,mode="max"){const scores=names.map(n=>values[n]);if(!scores.every(valid))return [];const target=Math[mode](...scores);return names.filter(n=>values[n]===target);}
const avg=(s)=>s.length?s.reduce((a,b)=>a+b,0)/s.length:null;
const stats=names.map(n=>{const all=games.filter(g=>valid(g.scores[n])); const best=rank(all.map(g=>({day:g.day,score:g.scores[n]})),"score")[0];return {n,played:all.length,best,total:all.reduce((v,g)=>v+g.scores[n],0),mean:avg(all.map(g=>g.scores[n])),matched:avg(full.map(g=>g.scores[n])),wins:full.filter(g=>leaders(g.scores).length<3&&leaders(g.scores).includes(n)).length};});
document.getElementById("year").textContent=data.year+" • RESULTS";
document.getElementById("subtitle").textContent=games.length+" games shared · "+full.length+" with all three scores";
let box=section("Leaderboard","Average final score on games all three shared.","card");
rank(stats,"matched").forEach((st,i)=>row(box,st.n,fmt(st.matched),full.length?st.wins+" first-place finishes in "+full.length+" games":"No three-player games"));
box=section("Best single games","Highest final scores across everything shared, including games not on the leaderboard.","pair");rank(stats.map(s=>({...s,record:s.best?.score})),"record").forEach(st=>{let c=elem("div","","card");c.append(elem("div",st.n,"eyebrow"),elem("div",fmt(st.record),"big"),elem("p",st.best?.day??"No games"));box.append(c)});
const complete=full.filter(g=>names.every(n=>Array.isArray(g.rounds?.[n])&&g.rounds[n].length===5&&g.rounds[n].every(valid)));
const awards=section("Standout rounds","Two ways to stand out on the days all three played.","pair");
function award(title,winners,score,description){
 let c=elem("div","","card");
 c.append(elem("h3",title),elem("div",winners.join(" & "),"eyebrow"),elem("div",score,"big"),elem("p",description));
 awards.append(c);
}
if(complete.length){
 const floors=names.flatMap(n=>complete.map(g=>({n,day:g.day,score:Math.min(...g.rounds[n]),rounds:g.rounds[n]})));
 const peak=Math.max(...floors.map(x=>x.score)), strongest=floors.filter(x=>x.score===peak);
 const floorNames=[...new Set(strongest.map(x=>x.n))];
 const finest=strongest.length===1?" · "+new Date(strongest[0].day+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",timeZone:"UTC"})+": "+strongest[0].rounds.join(", "):"";
 award("Strongest all-round game",floorNames,fmt(peak)+" / 100","Highest lowest-round score in a single game"+finest+".");
 const perfectFours=names.map(n=>({n,score:complete.filter(g=>g.rounds[n][3]===100).length}));
 const mostFours=Math.max(...perfectFours.map(x=>x.score));
 if(mostFours>0) award("Most perfect Round 4s",perfectFours.filter(x=>x.score===mostFours).map(x=>x.n),fmt(mostFours),perfectFours.map(x=>x.n+" "+fmt(x.score)).join(" · "));
} else awards.closest("section").remove();
const roundLeaders=(g,i)=>leaders(Object.fromEntries(names.map(p=>[p,g.rounds[p][i]])));
const allRoundWins=names.map(n=>({n,wins:complete.reduce((count,g)=>count+Array.from({length:5},(_,i)=>roundLeaders(g,i)).filter(w=>w.length<3&&w.includes(n)).length,0)}));
box=section("Round leaderboard","Most first-place rounds across all five rounds of matched games.","card");
rank(allRoundWins,"wins").forEach(st=>row(box,st.n,fmt(st.wins),complete.length?fmt(100*st.wins/(5*complete.length))+"% of "+5*complete.length+" rounds":"No matched games with round scores"));
box=section("Round winners","First-place finishes by round on "+complete.length+" games with all three round breakdowns. Shared firsts count; three-way ties don’t.","grid");
for(let i=0;i<5;i++){let c=elem("div","","card");c.append(elem("div","Round "+(i+1),"eyebrow"));const counts=names.map(n=>({n,wins:complete.filter(g=>{const w=leaders(Object.fromEntries(names.map(p=>[p,g.rounds[p][i]])));return w.length<3&&w.includes(n);}).length}));rank(counts,"wins").forEach(s=>row(c,s.n,fmt(s.wins)));box.append(c);}
const combined=names.map(n=>{const peaks=Array.from({length:5},(_,i)=>games.map(g=>g.rounds?.[n]?.[i]).filter(valid));return {n,score:peaks.every(a=>a.length)?peaks.reduce((sum,a)=>sum+Math.max(...a),0):null};});
box=section("Personal bests combined","Each player’s best score in each of the five round slots, added together. Any shared day counts.","card");
rank(combined,"score").forEach(s=>row(box,s.n,valid(s.score)?fmt(s.score)+" / 500":"—"));
box=section("Best of every round","Each player’s highest shared score for that round and the number of perfect 100s.","grid");
for(let i=0;i<5;i++){let c=elem("div","","card");c.append(elem("div","Round "+(i+1),"eyebrow"));const records=names.map(n=>{const a=games.map(g=>g.rounds?.[n]?.[i]).filter(valid);return {n,best:a.length?Math.max(...a):null,perfect:a.filter(v=>v===100).length};});rank(records,"best").forEach(s=>row(c,s.n,fmt(s.best),s.best===null?"No scores":s.perfect+" perfect"));box.append(c);}
box=section("All shared scores","Totals and averages include games where someone didn’t share a result.","card");
rank(stats,"total").forEach(s=>row(box,s.n,fmt(s.total),s.played+" games · "+fmt(s.mean)+" average"));
const details=elem("details");details.append(elem("summary","Show shared game scores"));const history=elem("div","","card history");[...games].reverse().forEach(g=>row(history,g.day,"",names.map(n=>n+" "+fmt(g.scores[n])).join(" · ")));details.append(history);out.append(details);
}
