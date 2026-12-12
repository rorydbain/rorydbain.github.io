const count = new Intl.NumberFormat('en-GB');
const tiers = ['cover', 'checks', 'favourites', 'tesco', 'offline', 'incident', 'satellite', 'end'];
const safeText = (value, max = 48) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const imageOK = value => typeof value === 'string' && value.length < 8000 && /^data:image\/webp;base64,[a-z0-9+/]+={0,2}$/i.test(value);
export function tidyFindMyJoke(value) {
  if (!value || !Array.isArray(value.favourites) || value.favourites.length !== 4) return null;
  const favourites = value.favourites.map(person => ({
    name: safeText(person?.name),
    image: imageOK(person?.image) ? person.image : '',
  }));
  if (favourites.some(person => !person.name) || new Set(favourites.map(person => person.name)).size !== 4) return null;
  return {favourites};
}
export function findMyJokeCards(data) {
  const fav = data.joke.favourites;
  return [
    ['Find My · 2026', data.name + '’s year in People', 'A year of making sure everyone got there.', {type:'find-joke', i:0}],
    ['Total location checks', '1,642', 'Across 268 days. On the other 97, everyone was probably fine.', {type:'find-joke', i:1}],
    ['Most checked', fav[2].name, '517 checks. 81 of those were while he was already nearby.', {type:'find-joke', i:2}],
    ['Most checked location label', 'Tesco’s', fav[0].name + ' appeared to be there 143 times. No Clubcard points were awarded for checking.', {type:'find-joke', i:3}],
    ['Longest time without an update', '12 seconds', '7 refreshes. 1 “you alright?” text. He was fine.', {type:'find-joke', i:4}],
    ['Incident report · 001', 'No Location Found', 'Severity: family emergency. Actual cause: one phone on charge.', {type:'find-joke', i:5}],
    ['Find My · Service update', 'Satellite reassigned', 'The satellite covering all four favourites now reports directly to ' + data.name + '. Mission objective: confirm Angus has left Tesco.', {type:'find-joke', i:6}],
    ['Your 2026 status', 'Still refreshing…', 'Merry Christmas, Mum. We do know you only check because you love us. We also know you checked while opening this.', {type:'find-joke', i:7}],
  ];
}
function node(tag, cls, content) {
  const e = document.createElement(tag);
  if(cls) e.className = cls;
  if(content !== undefined) e.textContent = content;
  return e;
}
function avatar(person) {
  const outer = node('span','fm-avatar');
  const label = node('span','fm-avatar-name',person.name.split(/\s+/).slice(0,2).map(s=>s[0]).join(''));
  outer.append(label);
  if(person.image) {
    const img = node('img'); img.src = person.image; img.alt = '';
    img.addEventListener('error',()=>img.remove(),{once:true});
    outer.append(img);
  }
  outer.append(node('span','fm-fav-star','★'));
  outer.setAttribute('aria-hidden','true');
  return outer;
}
function peopleRows(data, scores) {
  const list = node('ul','fm-people-list');
  const statuses = ['Location label: Tesco’s','Favourite','Nearby · Checked anyway','Favourite'];
  data.joke.favourites.forEach((person,i)=>{
    const row=node('li','fm-person'), text=node('span','fm-person-text');
    text.append(node('strong','',person.name),node('small','',scores?'Checks in 2026':statuses[i]));
    row.append(avatar(person),text);
    if(scores)row.append(node('b','fm-person-score',count.format(scores[i])));
    list.append(row);
  });
  return list;
}
function metrics(items) {
  const list = node('dl','fm-metrics');
  for(const [number,label] of items){
    const box=node('div','fm-metric-cell');box.append(node('dt','',label),node('dd','',number));list.append(box);
  }
  return list;
}
function satDiagram(data, last=false) {
  const wrap=node('div','fm-sat-diagram');
  wrap.append(node('span','fm-sat-icon',last?'📍':'🛰️'), node('span','fm-sat-label',last?'Location request pending':data.name + ' Control'));
  const signal=node('div','fm-satellite-points');
  data.joke.favourites.forEach(person=>signal.append(avatar(person)));
  wrap.append(signal); return wrap;
}
export function drawFindMyJokeArt(story, art, data) {
  const i = art.i;
  const root=story.closest('.map-device');
  document.body.classList.add('fm-joke-theme');
  root?.setAttribute('data-fm-tier',tiers[i]||'cover');
  story.querySelector('.metric')?.classList.add('fm-hero-metric');
  const el=node('div','fm-art fm-art-'+tiers[i]);
  if(i===0) {
    el.append(node('p','fm-list-label','Favourites'),peopleRows(data,null));
  } else if(i===1){
    el.append(metrics([['268','Days with a check'],['4','Favourites'],['4.5','Checks per day']]));
  } else if(i===2){
    el.append(peopleRows(data,[442,358,517,325]));
  } else if(i===3){
    const badge=node('div','fm-placemark');
    badge.append(node('span','fm-place-icon','🛒'),node('span','fm-place-label','Location label'),node('strong','','Tesco’s'));
    el.append(badge);
  } else if(i===4){
    el.append(metrics([['7','Refreshes'],['1','You alright?'],['0','Emergencies']]));
  } else if(i===5){
    const incident=node('div','fm-warning');
    incident.append(node('div','fm-warning-bar','!  Location not available'),metrics([['1','Phone'],['1','Charger'],['0','Missing people']]));
    el.append(incident);
  } else if(i>=6){
    el.append(satDiagram(data,i===7));
  }
  story.append(el);
}
