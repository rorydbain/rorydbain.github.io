/* A little annual typographic stamp, drawn entirely on-device. */
const stage = document.querySelector('.story');
const wa = document.body.dataset.app === 'whatsapp';
const ns = 'http://www.w3.org/2000/svg';
function el(tag, attrs, parent) {
  const item = document.createElementNS(ns, tag);
  for (const [k,v] of Object.entries(attrs)) item.setAttribute(k, v);
  parent.append(item);
  return item;
}

function annualStamp(parent) {
  if (parent.querySelector('.annual-stamp')) return;
  const stamp = el('svg',{viewBox:'0 0 310 204',class:'annual-stamp','aria-hidden':'true',focusable:'false'},parent);
  parent.prepend(stamp);
  const a=el('g',{class:'annual-in',transform:'rotate(-7 113 65)'},stamp);
  const b=el('g',{class:'annual-out',transform:'rotate(6 203 139)'},stamp);
  const inbound = wa?'M17 16H178Q197 16 197 35V91Q197 110 178 110H57Q38 110 38 91V39Z':'M64 13h89a49 49 0 0 1 0 98H66c-9 0-17-1-24-5-7 6-16 8-29 6 8-5 12-10 14-18A49 49 0 0 1 64 13Z';
  const outbound= wa?'M129 91h161l-16 21v53q0 20-20 20H129q-20 0-20-20v-54q0-20 20-20Z':'M148 87h82a49 49 0 0 1 38 80c2 8 6 13 14 19-11 0-22-2-29-7q-10 6-24 6h-81a49 49 0 0 1 0-98Z';
  el('path',{d:inbound,fill:wa?'#fff':'#e5e5ea'},a);
  el('path',{d:outbound,fill:wa?'#bdff99':'#007aff'},b);
  /* Numerals use purpose-drawn shapes so no font needs to load. */
  for(const [g,x,y,c] of [[a,wa?63:55,34,wa?'#073f35':'#18181a'],[b,wa?125:133,108,wa?'#073f35':'white']]){
    const digits=el('g',{transform:'translate('+x+' '+y+')',fill:c},g);
    el('path',{d:'M0 19C0 6 11-2 26-2S51 5 51 17C51 26 45 32 35 39L22 48H51V60H1V49L24 31C32 25 36 22 36 17C36 12 32 10 26 10C19 10 15 13 15 19Z'},digits);
    if(g===a)el('path',{'fill-rule':'evenodd',d:'M81-2C99-2 109 10 109 29S99 62 81 62S53 49 53 29S63-2 81-2ZM81 11C72 11 69 19 69 29S72 49 81 49S93 40 93 29S90 11 81 11Z'},digits);
    else el('path',{'fill-rule':'evenodd',d:'M105 15H90C89 11 86 9 81 9C73 9 69 16 69 27C72 22 78 19 86 19C99 19 107 27 107 39C107 53 96 62 81 62C63 62 53 50 53 31C53 10 64-2 81-2C94-2 104 5 105 15ZM81 30C75 30 70 34 70 40S75 50 81 50S92 46 92 40S88 30 81 30Z'},digits);
  }
  if (wa) el('path',{d:'M241 169l6 6 12-14m-9 10 4 4 12-14',fill:'none',stroke:'#0784a5','stroke-width':2.8,'stroke-linecap':'round','stroke-linejoin':'round'},b);
  const heart=el('g',{transform:'rotate(13 201 29)',class:'annual-heart'},stamp);
  el('circle',{cx:200,cy:32,r:25,fill:wa?'#00865f':'#007aff',stroke:wa?'#f7f5eb':'white','stroke-width':3},heart);
  el('path',{d:'M200 45C196 41 185 35 185 28C185 19 195 17 200 24C205 17 215 19 215 28C215 35 204 42 200 45Z',fill:'white'},heart);
  el('circle',{cx:221,cy:53,r:5,fill:wa?'#00865f':'#007aff'},heart);
  for (const [x,y,r] of [[51,149,13],[71,168,6],[264,55,12],[274,32,5]]) {
    el('path',{d:'M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1Z',transform:'translate('+x+' '+y+') scale('+r+')',fill:wa?'#00865f':'#0779ff'},stamp);
  }
}

function decorate(){
  const cover=stage.querySelector('.family-cover-top, .wa-entry') || (stage.closest('.locked') && stage);
  if(cover) annualStamp(cover);
  else stage.querySelector(':scope > .annual-stamp')?.remove();
  /* Proportional donut echoes the familiar storage and activity rings. */
  const share=stage.querySelector('.family-overview > div:nth-child(3), .wa-tallies > div:nth-child(3)');
  if(share&&!share.querySelector('svg')){
    const value=share.querySelector('dd')?.textContent.trim();
    if(!value?.endsWith('%'))return;
    const percent=Number.parseFloat(value);
    if(!Number.isFinite(percent)||percent<0||percent>100)return;
    const graph=el('svg',{viewBox:'0 0 50 50',class:'share-ring','aria-hidden':'true',focusable:'false'},share);
    const attrs={cx:25,cy:25,r:20,fill:'none',stroke:'currentColor','stroke-width':7};
    el('circle',{...attrs,opacity:0.14},graph);
    if(percent>0)el('circle',{...attrs,pathLength:100,'stroke-dasharray':percent+' 100',transform:'rotate(-90 25 25)'},graph);
  }
}
new MutationObserver(decorate).observe(stage,{childList:true});
decorate();
