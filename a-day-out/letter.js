import {ease,sin,PI} from './paint.js'

// A small two-colour print of the farm for the stationery.
const fields=`<svg class="print" viewBox="0 0 360 121" aria-hidden="true">
  <defs>
    <clipPath id="field"><path d="M7 79 Q49 4 175 4 Q319 5 353 79 Q199 150 7 79Z"/></clipPath>
    <pattern id="crop" width="7" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
      <path d="M0 0V4" stroke="#f8dfa2" stroke-width="2.4"/>
    </pattern>
    <g id="tree"><path d="M-1 0L-2 -18H2L1 0" fill="#513b2c"/>
      <path d="M0 -7Q-13 -6 -11 -17Q-17 -23 -9 -28Q-11 -34 -5 -35Q6 -50 11 -29Q15 -23 11 -18Q16 -9 0 -7Z" fill="#315945"/>
      <path d="M-10 -16Q-15 -23 -8 -29Q-9 -36 2 -38L-2 -29L-6 -28L-4 -23Z" fill="#688052"/>
    </g>
    <g id="ear" fill="#bc883f">
      <path d="M-2 0 Q-44 -5 -53 -52 M-8 -1Q-51 -6 -63 -34" stroke="#b4853b" fill="none" stroke-width="1.3"/>
      <path d="M-53 -51q-6 -6 -3 -12q7 5 3 12 M-50 -40q-10 -4 -10 -10q8 2 10 10M-48 -35q-5 -9 1 -16q2 8 -1 16M-45 -30q-10 -8 -18 -6q9 7 18 6M-40 -26q-1 -11 4 -14q3 10 -4 14M-37 -21q-12 -7 -17 -5q7 7 17 5M-31 -16q-4 -7 0 -14q5 7 0 14M-49 -17q-7 -2 -12 -14q10 3 12 14M-40 -10q-12 -2 -16 -12q9 0 16 12M-29 -6q-8 3 -18 -6q12 0 18 6M-23 -7q0 -8 6 -12q2 6 -6 12"/>
    </g>
  </defs>
  <g clip-path="url(#field)">
    <circle cx="185" cy="51" r="35" fill="#e69a54"/>
    <path d="M45 77Q97 38 168 63T320 59L330 90H55Z" fill="#c0bc79"/>
    <path d="M28 72Q55 61 85 60T158 72Q242 37 317 69L320 93H22Z" fill="#82935b"/>
    <use href="#tree" transform="translate(103,71) scale(.8)"/>
    <use href="#tree" transform="translate(122,70) scale(.93,1.3)"/>
    <use href="#tree" transform="translate(265,71) scale(.96)"/>
    <path d="M132 70V53L155 36L187 43L201 62L195 79Z" fill="#f3ddb0"/>
    <path d="M152 53H198V78H152Z" fill="#d3a66b"/>
    <path d="M126 54L145 35H182L201 54H162L145 39L130 54Z" fill="#984735"/>
    <path d="M179 74V57L197 43L237 44L251 57V76Z" fill="#fff5d5"/>
    <path d="M207 58H251V76H207Z" fill="#ddb672"/>
    <path d="M175 58L194 41H238L254 58H210L194 45L179 58Z" fill="#415247"/>
    <path d="M139 72V58H149V72M171 62h-6v8h6M190 74V63H199V74M217 62h5v7h-5M231 62h5v7h-5M229 44V33H234V44" fill="#314e3e"/>
    <path d="M30 90Q101 62 165 72T321 65L302 91L182 134Z" fill="#42694e"/>
    <path d="M10 87Q79 55 194 83T348 71L357 115H10Z" fill="#dfad57"/>
    <path d="M10 87Q79 55 194 83T348 71L357 115H10Z" fill="url(#crop)"/>
    <path d="M1 97Q126 111 202 86Q259 66 330 84L274 130H106Z" fill="#527250"/>
    <path d="M201 71Q238 77 179 93T195 121H154Q115 103 178 90T201 71Z" fill="#fff0ca"/>
  </g>
  <path d="M225 21q5 -3 9 2q2 -6 8 -6M245 28q4 -3 8 1q2 -5 7 -5M98 26q6 -2 9 3q3 -6 8 -6" fill="none" stroke="#335440" stroke-linecap="round" stroke-width="2"/>
  <use href="#ear" transform="translate(81 107) rotate(-8)"/>
  <use href="#ear" transform="translate(279 107) scale(-1 1) rotate(-8)"/>
</svg>`
const seal=`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path fill="#862e24" d="M6 38Q-3 15 27 9Q47 -4 61 5Q92 6 94 32Q105 52 96 65Q91 91 69 92Q46 106 26 94Q1 90 5 67Q-3 49 6 38"/>
  <circle cx="50" cy="48" r="44" fill="#c75238"/>
  <circle cx="50" cy="48" r="37" fill="#a02f24" stroke="#f08154" stroke-width="2"/>
  <path fill="#e57c51" d="M49 73C45 66 24 55 24 41C24 24 45 21 50 36C57 20 77 25 77 41C77 54 55 68 49 73Z"/>
  <path fill="#c24b35" d="M49 69C45 62 26 53 26 40C26 27 44 24 50 41C56 25 75 28 75 41C75 53 54 65 49 69Z"/>
</svg>`

export function invitation(el,landscape){
  el.innerHTML=`
  <div class="dusk"></div>
  <div class="stationery">
    <div class="packet base"></div>
    <div class="packet lid"><div class="flap"></div><div class="stamp">${seal}</div></div>
    <div class="packet sleeve"><div class="pocket"></div><div class="bottom"></div></div>
    <article class="card">
      <div class="panel crown">${fields}
        <div class="intro">A tour and meal for two on the</div>
      </div>
      <div class="panel centre">
        <h1>Grass To Grill <span>Estate Tour</span></h1>
        <div class="place">at Balcaskie Farm.</div>
      </div>
      <div class="panel foot">
        <div class="date">Sunday 9th May</div>
        <svg class="rule" viewBox="0 0 180 13" aria-hidden="true">
          <path d="M0 6.5H79M101 6.5H180" stroke="#b09760" />
          <path d="M90 13C86 8 82 7 82 3Q84 -3 90 3Q96 -3 98 3C98 7 94 9 90 13" fill="#ad4e39"/>
        </svg>
        <div class="other">31st July and 20th August<br> are also available</div>
      </div>
    </article>
    <figure class="description">
      <svg class="sprigs" viewBox="0 0 170 44" aria-hidden="true">
        <use href="#ear" transform="translate(78 37) rotate(-17) scale(.8)"/>
        <circle cx="85" cy="37" r="2.8" fill="#ad4e39"/>
        <use href="#ear" transform="translate(92 37) scale(-1 1) rotate(-17) scale(.8)"/>
      </svg>
      <blockquote cite="https://www.bowhousefife.com/grass-to-grill-tours-public/">
        <p>“The safari-trailer will transport you around the beautiful landscape of the East Neuk to visit different points of interest including our livestock, crops, woodland and wildlife habitats.</p>
        <p>When we return to Bowhouse, you will be introduced to the Butchery team, to show the care and expertise that our sustainable, grass-reared meat receives.</p>
        <p>All guests will then gather together for a relaxed, long-table feast which will include local, seasonal produce from the Estate – including meat from our Butchery, veg from East Neuk Market Garden and flatbreads from Baern Bakery.”</p>
      </blockquote>
      <figcaption>Bowhouse</figcaption>
    </figure>
  </div>`
  const parts=name=>el.querySelector('.'+name)
  const dusk=parts('dusk'),body=parts('stationery'),lid=parts('lid'),sealFace=parts('stamp'),card=parts('card')
  const front=parts('sleeve'),base=parts('base'),crown=parts('crown'),foot=parts('foot')
  function fold(panel,u,dir){
    panel.style.transform='rotateX('+((u-1)*179.98*dir)+'deg)'
    panel.classList.toggle('folded',u<.497)
    panel.style.setProperty('--fold',.24*sin(PI*u))
  }
  function update(s){
    const show=s>=0
    // Slide out the second sheet only after the invitation has unfolded.
    if(el.classList.contains('open')!==(s>=6.25)){
      el.classList.toggle('open',s>=6.25)
      el.tabIndex=s>=6.25?0:-1
    }
    if(!show && el.scrollTop)el.scrollTop=0
    el.style.display=show?'block':'none'
    el.setAttribute('aria-hidden',s<5.55?'true':'false')
    if(!show){landscape.style.filter='';landscape.style.transform='';return}
    const enter=ease(0,1.44,s),open=ease(1.62,2.78,s),up=ease(2.84,4.14,s),exit=ease(3.21,4.72,s)
    const letter=ease(3.95,5.84,s)
    landscape.style.filter='blur('+(enter*10)+'px)'
    landscape.style.transform='scale('+(1+.059*enter)+')'
    dusk.style.opacity=enter*.58
    body.style.opacity=ease(0,.63,s)
    body.style.transform='translateY('+((1-enter)*94+open*10-exit*10)+'em) rotate('+((enter-1)*21+2.7*open-2.7*letter)+'deg) scale('+(.82+.07*enter+.11*letter)+')'
    const env='translateY(calc('+(exit*98)+'em + '+(exit*40)+'vh))'
    front.style.opacity=base.style.opacity=lid.style.opacity=1-ease(.89,1,exit)
    front.style.transform=base.style.transform=env
    lid.style.transform=env+' rotateX('+(open*180)+'deg)'
    lid.style.zIndex=open>.5?0:4
    lid.classList.toggle('inside',open>.5)
    sealFace.style.opacity=1-ease(1.92,2.24,s)
    card.style.transform='translateY('+(-23*up*(1-letter))+'em) rotate('+(-6*up*(1-letter))+'deg)'
    card.style.opacity=ease(1.94,2.28,s)
    card.style.setProperty('--depth',.29*exit)
    fold(foot,ease(4.09,5.24,s),-1)
    fold(crown,ease(4.71,5.96,s),1)
  }
  return update
}
