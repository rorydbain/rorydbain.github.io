import { oval, path, rect, stroke, gradient, rng, PI, TAU, sin, cos } from './paint.js'

// Five little prints for the turn of the year. Positions are in paper pixels,
// with a common trim at (24, 22) to (816, 389).
export function vignette(g, month) {
  const r = rng(731 * month)
  g.save()
  const paint = [null, january, february, march, april, may][month]
  paint(g,r)
  for(let i=0;i<1650;i++){
    oval(g,i%2 ? '#fbeaa617' : '#221e4312',r(24,816),r(22,389),r(.3,2.4),r(.36,1.3),r(-.6,.6))
  }
  g.restore()
}

function at(g,x,y,scale,rotation,draw) {
  g.save()
  g.translate(x,y)
  g.rotate(rotation)
  g.scale(scale,scale)
  draw()
  g.restore()
}
function sky(g,r,top,bottom) {
  rect(g,gradient(g,20,220,top,bottom),20,20,800,380)
  for(let i=0;i<28;i++) oval(g,'#fffada22',r(0,840),r(22,208),r(17,89),r(.75,3),-.04)
}
function cloud(g,x,y,s) {
  at(g,x,y,s,0,()=>{
    path(g,'#fffae5','M-119 0 Q-88 -10 -73 -7 Q-64 -33 -36 -30 Q-26 -62 12 -52 Q34 -52 47 -25 Q82 -38 93 -10 L150 -5 L81 2L-40 4Z')
    path(g,'#f3d9bf','M-88 1 Q-53 -12 -38 -11 Q-12 -30 11 -19 Q36 -33 57 -11 L108 -3 L46 2Z')
    oval(g,'#fff7dd',15,11,101,2)
  })
}
function bird(g,x,y,s,colour) {
  at(g,x,y,s,-.12,()=>path(g,colour,'M-23 -4Q-7 -10 0 -1Q10 -15 25 -10 Q9 -7 1 5Q-10 -4 -23 -4Z'))
}

function january(g,r) {
  sky(g,r,'#305377','#d8c3d2')
  oval(g,'#fff1c029',252,99,66)
  oval(g,'#fff1c8',252,99,48)
  path(g,'#748eaf','M15 188L64 172L152 113L201 128L273 99L366 161L412 143L459 169L531 139L603 157L701 106L829 184V321H15Z')
  path(g,'#f4e3df','M110 143L152 113L201 128L273 99L324 133L275 115L260 132L271 111L196 151L199 132L157 133L146 125Z M635 141L701 106L765 145L707 125L716 141L691 119Z')
  path(g,'#6582a3','M13 163Q183 142 332 196Q523 224 639 160T837 181V280H13Z')
  function fir(x,y,s,c) {
    at(g,x,y,s,0,()=>{
      rect(g,c,-4,-57,8,66)
      for(let j=0;j<4;j++){
        const w=17+10*j, h=-161+j*34
        path(g,c,`M0 ${h} L${w} ${h+50}Q0 ${h+60} ${-w} ${h+48}Z`)
        if(s>.59) {
          path(g,'#bdd6e5',`M0 ${h} Q${w*.5} ${h+34} ${w*.83} ${h+39} L${w*.14} ${h+35} L${-w*.12} ${h+40} L${-w*.85} ${h+39}Z`)
          stroke(g,'#fff7e7',4,-w*.61,h+34,-w*.25,h+20,0,h+3)
        }
      }
    })
  }
  for(let i=0;i<46;i++) fir(16+i*18,234+12*sin(i*.27),r(.24,.56),'#345871')
  path(g,gradient(g,211,182,'#cce2ef','#89afd1'),'M15 225Q129 268 295 247T548 221Q734 210 827 245V394H15Z')
  for(const [x,y,s] of [[169,261,.87],[234,262,.67],[632,245,.74],[698,245,1.01]]) fir(x,y,s,'#223f56')
  // Stone croft and the warm rectangle of light on the snow.
  oval(g,'#708db3',418,280,192,19,-.03)
  const smoke = gradient(g,20,104,'#ece8e000','#faf3eccc')
  path(g,smoke,'M519 116Q504 94 547 85Q592 79 558 70Q510 58 535 31L657 8Q606 29 631 52Q659 81 577 91Q534 95 532 118Z')
  path(g,'#c4b5a4','M275 203L332 146H526L568 196V273H275Z')
  path(g,'#5d7087','M472 199L520 137L568 196V274H472Z')
  path(g,'#32455d','M254 208L324 128H528L471 212Z')
  path(g,'#fff4e3','M248 194L320 125Q389 114 531 124L471 199Q431 210 392 198L379 219L371 196Q316 207 248 194Z')
  path(g,'#d7e9f1','M301 193Q365 168 440 164L502 133L466 191L414 196Z')
  path(g,'#e1eff5','M389 195L395 210L401 192ZM408 194L412 218L417 195ZM326 191L332 212L339 193Z')
  rect(g,'#724d45',510,94,34,60)
  rect(g,'#bc8166',510,94,17,57)
  rect(g,'#493f4a',504,89,46,12)
  oval(g,'#fff8e9',526,88,26,6)
  stroke(g,'#313e51',12,464,205,524,131,582,205)
  stroke(g,'#fffaee',12,462,196,524,123,585,198)
  rect(g,'#884544',360,220,40,58)
  rect(g,'#b4553a',364,225,32,51)
  oval(g,'#ffdf95',389,251,3)
  for(const [x,y] of [[291,220],[419,222],[509,217],[509,171]]){
    const glow=g.createRadialGradient(x+15,y+14,4,x+15,y+14,43)
    glow.addColorStop(0,'#ffbd50ca');glow.addColorStop(1,'#ffbc5300')
    oval(g,glow,x+15,y+14,44)
    rect(g,'#554249',x-4,y-4,38,38)
    rect(g,gradient(g,y,30,'#ff9b45','#fff3ad'),x,y,30,30)
    stroke(g,'#8e5439',3,x+15,y,x+15,y+30)
    stroke(g,'#8e5439',3,x,y+14,x+29,y+14)
    stroke(g,'#f5f1ea',4,x-5,y+35,x+34,y+35)
  }
  path(g,'#fff9eb','M11 266Q207 247 326 276Q370 282 426 274Q580 255 833 265V411H9Z')
  path(g,'#bad0e4','M351 279Q276 295 411 313T337 398L589 400Q625 345 481 320T399 276Z')
  for(const [x,y,s] of [[89,309,1.43],[755,320,1.55],[660,320,.82],[29,367,1.08]]) fir(x,y,s,'#1c3e51')
  path(g,'#dae9ef','M19 300Q165 313 281 372Q198 334 104 354L11 341ZM825 281Q736 358 555 363L607 379L825 360Z')
  for(let i=0;i<109;i++) oval(g,'#fff9efa6',r(28,815),r(20,318),r(1,3.8))
}

function february(g,r) {
  sky(g,r,'#85afba','#f7dda4')
  oval(g,'#fffacd',579,119,57)
  path(g,'#7f9f92','M18 105Q188 77 342 139T589 156Q733 95 832 122V311H18Z')
  for(let i=0;i<68;i++){
    const x=r(16,835),t=x>510 && x<632
    const w=r(3,19)
    stroke(g,t?'#d8c28b':'#6a8c83',t ? w*.5 : w,x,210,x+r(-12,23),0)
  }
  path(g,'#2d6264','M13 132Q228 161 392 180T820 132V393H13Z')
  path(g,gradient(g,169,215,'#ffdc98','#90cbbd','#409597','#2a626f'),'M537 167 Q768 196 540 236Q452 255 696 288L836 299L856 406H239L230 323Q138 229 461 218T537 167Z')
  for(let i=0;i<126;i++){
    const y=r(184,391),x=r(312,816)
    if((y<228 && x>602) || (y<277 && x>500))continue
    oval(g,'#fff6bb8c',x,y,r(6,42),r(.6,2.6),-.024)
  }
  for(const [x,y,k] of [[65,218,49],[182,178,28],[724,211,32],[781,217,58],[826,210,35]]){
    path(g,'#453f42',`M${x-k} ${y}Q${x} 135 ${x-k*1.3} 0H${x-.2*k}L${x+.37*k} 151L${x+k} ${y}Z`)
    stroke(g,'#8f8371',k*.24,x-k*.51,0,x-k*.12,119,x+k*.26,y-11)
  }
  for(const [x,y,w,h] of [[672,212,105,24],[795,229,115,41],[758,269,52,21],[615,273,32,22],[820,339,121,39],[178,272,195,82],[390,367,182,32]]){
    oval(g,'#293f46',x,y,w,h)
    oval(g,'#567849',x-4,y-h*.28,w,h*.75)
    for(let i=0;i<52;i++){
      const a=r(PI,TAU)
      oval(g,i%2?'#92aa51':'#b0c072',x+cos(a)*w,y+sin(a)*h-5,r(2,12),r(2,6))
    }
    oval(g,'#ffefc68b',x+5,y+h+7,w*.69,2)
  }
  path(g,'#233e42','M17 221Q210 185 260 296Q350 328 496 345L702 399H18Z')
  function blade(x,h,lean,c) {
    at(g,x,413,1,lean,()=>path(g,c,`M-8 12Q-28 ${-h*.87} 10 ${-h}Q-1 ${-h*.72} 8 14Z`))
  }
  for(let i=0;i<57;i++) blade(r(47,539),r(74,288),r(-.62,.73),i%3===0?'#37775e':'#21544e')
  function drop(x,y,s,a,dir){
    at(g,x,y,s,0,()=>{
      g.scale(dir,1)
      path(g,'#adc36d','M-93 380Q-123 -206 -6 -32Q-1 -22 1 -10',7)
      path(g,'#8caf62','M-71 -52Q-33 -104 2 -40Q-31 -66 -71 -52')
      g.rotate(a)
      oval(g,'#30584c',0,-9,16,24)
      oval(g,'#86aa58',1,-11,11,19)
      path(g,'#bee9d6','M-4 0Q-48 54 -4 96Q43 69 5 -1Z')
      path(g,'#70a761','M-20 62Q-4 48 21 62L18 76L3 69L-12 79Z')
      path(g,gradient(g,0,96,'#fffbd9','#fffef7','#dfede3'),'M-2 0Q-48 20 -43 95Q-32 109 -12 84Q6 61 -2 0Z')
      path(g,'#fffbea','M1 0Q57 44 43 103Q1 87 1 0Z')
      path(g,'#a8cfd0','M8 16Q18 76 41 98Q20 88 8 16ZM-21 25Q-34 52 -36 84Q-30 47 -21 25Z')
    })
  }
  drop(320,130,1.33,-.29,1)
  drop(483,140,1.18,.24,-1)
  drop(158,171,.95,.18,-1)
  drop(566,245,.83,-.33,1)
  drop(405,251,.9,-.38,-1)
  for(let i=0;i<36;i++) blade(r(44,531),r(59,143),r(-1,1.01),['#3f896c','#244e46','#8fbc66','#619f6c'][i%4])
  for(let i=0;i<43;i++) oval(g,'#fff9bb97',r(25,815),r(86,375),r(1,3))
}

function daffodil(g,x,y,s,a) {
  at(g,x,y,s,a,()=>{
    path(g,'#325637','M-16 200Q-33 42 0 2',6)
    path(g,'#8eaa39','M-18 126Q-59 83 -54 54Q-23 74 -18 126ZM-23 148Q-18 81 20 57Q-4 108 -23 148Z')
    for(let i=0;i<6;i++) {
      at(g,0,0,1,i*PI/3,()=>{
        path(g,i%2 ? '#f5b22f' : '#facc3a','M0 5Q-26 -21 -7 -41L2 -49Q31 -27 0 5Z')
        path(g,i%2 ? '#ffe261' : '#fff493','M0 -3Q-24 -25 2 -49L10 -39Z')
      })
    }
    oval(g,'#fd9b16',4,0,22,18)
    oval(g,'#ffd53d',11,0,16,20)
    oval(g,'#cf571a',13,0,12,15)
    oval(g,'#f77c14',13,4,10,10)
    oval(g,'#fff2a1',9,2,4,3)
  })
}

function march(g,r) {
  sky(g,r,'#e09375','#ffe59f')
  oval(g,'#fffbd9',226,135,80)
  cloud(g,82,111,.8)
  cloud(g,727,139,.82)
  path(g,'#c18371','M15 175Q122 136 302 193Q439 245 637 187Q737 148 824 186V391H15Z')
  path(g,'#6d8b63','M15 208Q206 256 384 218T835 225V396H15Z')
  path(g,gradient(g,208,186,'#c6c755','#5a903f','#285b46'),'M10 250Q196 200 379 261T838 194V397H10Z')
  for(let i=0;i<114;i++){
    const y=r(268,388)
    oval(g,i%4?'#dce36b77':'#f1bc53',r(11,835),y,r(2,27),r(1,3),-.1)
  }
  oval(g,'#453e3844',417,319,173,16)
  // The farther legs are in the shadow of the body.
  path(g,'#7c422e','M321 172Q291 174 258 201L215 210Q177 209 154 234Q169 247 195 243L234 230L278 238L347 208Z')
  path(g,'#784032','M442 212Q447 235 505 246L561 254L598 279Q634 281 618 263Q579 227 536 224L495 199Z')
  path(g,'#8a533d','M329 158Q300 131 252 144Q254 185 310 191Z')
  path(g,'#fffae2','M320 163Q301 135 256 146Q261 182 310 187Z')
  path(g,'#daa578','M265 166Q282 186 305 184L314 177Z')
  path(g,'#653d2d','M302 227C251 115 379 120 465 153Q498 168 512 130Q545 89 608 148Q648 174 584 191Q545 186 526 213Q486 248 414 225Z')
  path(g,gradient(g,126,131,'#c57b43','#ad592e','#ed9c52'),'M300 219C270 118 380 126 470 162Q504 171 521 129Q551 98 611 157Q620 174 584 184Q549 179 516 208Q471 243 414 218Z')
  path(g,'#ffe9b7','M368 208Q385 194 421 205Q475 222 503 194Q521 169 574 169L601 167L614 177L587 190Q548 189 527 216Q501 249 415 225Z')
  // Laid-back ears with ink-black tips.
  path(g,'#443037','M520 144Q455 145 380 89Q434 70 536 123Z')
  path(g,'#a85b33','M517 144Q450 135 407 88Q482 103 534 132Z')
  path(g,'#493338','M529 143Q463 136 419 51Q497 63 548 130Z')
  path(g,'#e49950','M528 139Q475 119 444 61Q506 82 542 132Z')
  path(g,'#af5a42','M527 130Q491 112 462 77Q520 108 527 130Z')
  path(g,'#ffdc8d','M522 115Q467 67 429 57L445 69Z')
  // Hock, wrist and outstretched toes.
  path(g,'#703b2c','M362 156Q305 139 280 196L243 238L135 288Q127 309 179 296L269 263L338 229Q388 201 362 156Z')
  path(g,'#c57941','M373 167Q321 131 288 201L256 240L148 285Q132 302 172 290L278 252L354 219Q388 190 373 167Z')
  path(g,'#ebaa65','M374 181Q358 160 323 166L341 158Q285 167 263 253Q304 237 352 217Q379 196 374 181Z')
  path(g,'#a45730','M463 202Q478 188 525 203L620 226Q651 225 682 249Q686 273 644 263L609 244L521 240Q460 235 463 202Z')
  path(g,'#f4b76f','M461 218Q501 217 529 225L626 236L665 249L676 260L650 260L607 244L520 238Q483 238 461 218Z')
  path(g,'#452e2c','M615 149Q635 153 614 168L604 154Z')
  path(g,'#6b4038','M611 165Q607 178 581 170',3)
  for(let i=0;i<3;i++) stroke(g,'#ffecca',1.8,588,167,644,163+i*7)
  oval(g,'#f8cb7c',560,140,19,17)
  oval(g,'#45241e',560,141,16,14)
  oval(g,'#1a1e2d',560,140,11,12)
  oval(g,'#fffdf3',564,136,4.7)
  oval(g,'#c47a32',556,149,2.4)
  for(let j=0;j<20;j++) {
    const x=r(327,447),y=r(152,178)
    stroke(g,j%2?'#864b39':'#e49c5a',2.4,x,y,x-9,y+3)
  }
  for(const [x,y,s,a] of [[15,202,.92,.6],[112,273,.8,-.25],[776,196,.87,-.6],[706,323,1,.04],[274,364,.8,.25],[184,343,.92,.34],[595,352,.71,.12],[91,360,1.08,-.24],[792,322,1.11,-.21]]) daffodil(g,x,y,s,a)
}

function lamb(g,x,y,s,facing,tilt,r) {
  at(g,x,y,s,0,()=>{
    g.scale(facing,1)
    oval(g,'#24573d70',0,1,118,16)
    for(const [u,shift] of [[-80,-6],[27,8],[-46,-11],[65,8]]) {
      stroke(g,'#453940',14,u,-85,u+shift,-33,u+shift,-6)
      stroke(g,'#d7c6a9',19,u,-85,u+shift,-47)
      stroke(g,'#332f37',12,u+shift,-5,u+shift+7,-4)
    }
    oval(g,'#f8eed5',-105,-109,24,14,.45)
    const fleece=gradient(g,-166,139,'#fffbea','#f9efd6','#bfa88f')
    oval(g,fleece,-11,-97,102,64)
    for(let i=0;i<28;i++){
      const a=i/28*TAU
      oval(g,fleece,-10+cos(a)*89,-96+sin(a)*57,r(14,22))
    }
    for(let i=0;i<28;i++){
      const a=r(0,TAU),xx=-16+cos(a)*r(23,66),yy=-101+sin(a)*r(16,44)
      at(g,xx,yy,r(.53,1),-.25,()=>path(g,i%2?'#fff9e8':'#d4c197','M-7 0Q-2 8 7 -1',3))
    }
    at(g,74,-115,1,tilt,()=>{
      for(const side of [-1,1]){
        oval(g,'#44333a',side*64,-16,44,19,side*.18)
        oval(g,'#ba7c71',side*65,-13,28,8,side*.14)
      }
      path(g,gradient(g,-60,115,'#453742','#342e33','#695149'),'M-49 -7Q-57 -63 0 -62Q62 -60 49 -6L31 36Q20 62 -2 61Q-25 60 -34 30Z')
      for(const side of [-1,1]){
        oval(g,'#1a1622',side*25,-4,12,14)
        oval(g,'#fff9e8',side*25+3,-9,4.6)
        oval(g,'#bb8761',side*25-5,2,2)
      }
      oval(g,'#775b55',0,31,26,22)
      path(g,'#221a20','M-14 21Q-13 12 0 18Q16 13 14 22L0 33Z')
      path(g,'#35222b','M-13 37Q-4 44 0 35Q6 42 13 37M0 30V36',3)
      for(let i=0;i<5;i++) oval(g,'#fff9df',i*19-38,-54+Math.abs(i-2)*7,20,23)
      oval(g,'#fff7dd',0,-32,23,11)
      path(g,'#e6cca7','M-17 -46Q-12 -27 1 -42',3)
    })
  })
}

function april(g,r) {
  sky(g,r,'#619dc6','#fff4c2')
  cloud(g,159,144,1.29)
  cloud(g,564,117,.75)
  path(g,'#72a295','M9 199Q215 91 440 186Q515 220 627 158L820 136V399H9Z')
  path(g,'#afd05f','M4 165Q156 212 397 183T827 183V394H4Z')
  path(g,'#628b46','M4 220Q100 206 272 241T823 188V399H4Z')
  for(let i=0;i<53;i++){
    const x=i*16,y=198+21*sin(.009*x-.04)
    oval(g,i%4?'#4c7646':'#315842',x,y,r(6,23),r(7,19))
  }
  path(g,gradient(g,181,212,'#a8c454','#83aa3e','#356a45'),'M7 221Q154 167 401 225Q589 280 821 201V393H7Z')
  for(let i=0;i<234;i++){
    const x=r(22,821), y=r(245,400)
    oval(g,i%3?'#dce95a72':'#fdee98',x,y,r(1,10),r(1,3),r(-1,1))
  }
  lamb(g,325,338,1.04,1,-.14,r)
  lamb(g,613,346,.79,-1,.18,r)
  // Flowering tree over the pasture.
  path(g,'#604339','M828 289L749 296Q780 231 724 138L612 90L526 100L610 70L736 107Q745 65 689 4L744 5L791 121L833 76Z')
  path(g,'#966044','M748 121L787 188L785 248L776 197L714 126L627 92Z')
  for(let i=0;i<93;i++){
    const x=r(483,842),y=29+32*sin(x*.016)+r(-26,38)+Math.max(0,x-738)*.83
    oval(g,['#bd6f70','#f1a099','#ffd2b5','#ffe6c9'][i%4],x,y,r(11,34),r(9,24))
  }
  for(let i=0;i<49;i++) {
    const x=r(45,802),y=r(61,341)
    if(x>338 && x<610 && y>179) continue
    oval(g,'#ffd9ca',x,y,r(3,9),r(1,4),r(-1,1))
  }
  for(let i=0;i<29;i++){
    const x=r(3,850), y=r(352,413)
    stroke(g,'#719738',4,x-2,406,x,y)
    for(let j=0;j<5;j++) oval(g,'#fff1c8',x+cos(j*1.257)*7,y+sin(j*1.257)*7,6,3,j*1.257)
    oval(g,'#f9b72a',x,y,4.7)
  }
}

function fishingCottage(g,x,y,w,s,wall,roof,door,r) {
  at(g,x,y,s,0,()=>{
    const d=w+58
    path(g,'#47505b',`M-8 -88L30 -141H${w+34}L${d+6} -87V1H-8Z`)
    rect(g,wall,-2,-91,w+3,91)
    path(g,'#c7ab8e',`M${w} 0V-87L${w+31} -135L${d} -87V0Z`)
    rect(g,'#70423b',11,-164,18,42)
    rect(g,wall,14,-161,14,39)
    rect(g,'#654648',8,-166,24,7)
    rect(g,'#864a37',12,-178,7,12)
    rect(g,'#864a37',22,-177,6,12)
    path(g,roof,`M-9 -93L29 -143H${w+34}L${w-2} -93Z`)
    for(let i=0;i<w;i+=7) stroke(g,'#ffd3a257',2,i-4,-95,i+31,-140)
    stroke(g,'#ffd299',3,29,-144,w+32,-144)
    stroke(g,'#593d39',4,-6,-91,w,-91)
    rect(g,'#6d4740',w/2-12,-42,24,42)
    rect(g,door,w/2-9,-38,18,38)
    rect(g,'#f1dea6',w/2-6,-34,11,8)
    for(const xx of [10,w-30]){
      for(const yy of [-78,-36]){
        rect(g,'#435464',xx,yy,18,23)
        rect(g,'#ffe6b9',xx,yy+9,18,3)
        rect(g,'#ffe6b9',xx+8,yy,2,23)
        rect(g,'#81544a',xx-2,yy+23,22,4)
        rect(g,'#9cc8ce',xx+1,yy+1,6,6)
      }
    }
    rect(g,'#655860',w+21,-100,16,19)
    for(let j=0;j<20;j++) rect(g,'#59363816',r(4,w),r(-85,-3),r(2,9),r(2,5))
  })
}
function may(g,r) {
  sky(g,r,'#358fb1','#fce6b8')
  cloud(g,386,87,1.08)
  cloud(g,797,137,.94)
  path(g,'#71a599','M10 158Q225 65 392 155T626 164L750 153L840 122V249H10Z')
  path(g,'#508477','M2 183Q160 92 416 177L518 194Q688 154 840 166V250H2Z')
  rect(g,gradient(g,179,220,'#89d9cf','#3aabb0','#206783'),5,179,832,217)
  // The head of the harbour.
  path(g,'#816c5c','M436 195L701 202L726 210H438Z')
  stroke(g,'#cda074',5,443,193,699,198)
  path(g,'#fff2ce','M669 195L673 166H687L690 196Z')
  rect(g,'#ae4935',672,162,16,7)
  stroke(g,'#4e4340',3,680,160,680,148)
  for(let i=0;i<268;i++) oval(g,i%3?'#d1ebd594':'#eee5abbe',r(28,827),r(214,397),r(2,26),r(.7,2.4),-.021)
  fishingCottage(g,397,205,106,.55,'#eed5a8','#b3553c','#a23f36',r)
  fishingCottage(g,312,209,94,.65,'#efaa87','#4c6176','#325466',r)
  fishingCottage(g,218,216,103,.81,'#fff1c8','#cc5a35','#306468',r)
  fishingCottage(g,82,229,125,.98,'#ffecbd','#b54a32','#d14e32',r)
  fishingCottage(g,-58,245,101,1.07,'#e29670','#4e6378','#942837',r)
  path(g,'#5d5150','M3 236L492 196L511 222L12 284Z')
  path(g,'#9d775c','M8 239L486 196L498 211L5 268Z')
  stroke(g,'#ffd598',6,11,237,489,196)
  for(let i=0;i<98;i++){
    const x=r(8,481),y=247-.094*x+r(-4,14)
    oval(g,i%2?'#654c464d':'#f9d1994d',x,y,r(6,14),r(1,4),-.09)
  }
  for(let i=0;i<139;i++){
    const x=r(7,473),y=294-.12*x+r(-7,58)
    oval(g,['#ffc98d78','#ff88486e','#396372a6'][i%3],x,y,r(4,17),r(1,4),-.04)
  }
  path(g,'#574939','M145 248L269 292L294 289L177 245Z')
  for(let i=0;i<9;i++) stroke(g,'#d7a671',4,151+i*13,249+i*5,180+i*13,246+i*5)
  for(const [x,y,s] of [[673,252,.72],[318,330,.7]]){
    at(g,x,y,s,0,()=>{
      oval(g,'#1d536f92',0,9,65,6)
      path(g,'#425962','M-54 -18L50 -21L30 2H-33Z')
      stroke(g,'#fff1d2',6,-49,-14,48,-18)
      stroke(g,'#865644',4,6,-18,6,-88)
      path(g,'#fff5cf','M-39 -30L0 -87V-32Z')
    })
  }
  // Red fishing boat and the broken reflection of its hull.
  at(g,522,319,1,-.036,()=>{
    for(let i=0;i<26;i++) oval(g,i%2?'#ec603e99':'#21425f9b',r(-88,89),r(7,53),r(5,42),r(1,3))
    oval(g,'#264e63',2,5,109,9)
    stroke(g,'#40505a',3,-104,-37,24,-175,97,-45)
    stroke(g,'#584235',6,25,-35,25,-178)
    stroke(g,'#ffd698',2,23,-59,23,-173)
    path(g,'#d4472e','M26 -177Q60 -187 71 -161L26 -154Z')
    stroke(g,'#704f42',5,-84,-33,-84,-69,-42,-69)
    rect(g,'#3f424b',-35,-115,13,26)
    rect(g,'#e65733',-36,-118,15,7)
    rect(g,'#c88348',-43,-89,67,62)
    rect(g,'#fff4d7',-40,-89,61,47)
    rect(g,'#45545a',-35,-80,23,23)
    rect(g,'#3f7b8e',-5,-80,21,23)
    stroke(g,'#f5f3d9',2,-32,-64,-23,-76)
    stroke(g,'#f5f3d9',2,-1,-64,10,-76)
    rect(g,'#a03827',-52,-94,84,10)
    path(g,'#263f4c','M-119 -47Q-18 -32 123 -57Q106 -10 78 8H-72Z')
    path(g,'#d44127','M-106 -39Q5 -25 114 -50Q98 -14 87 -10H-82Z')
    path(g,'#ff693b','M-108 -40Q-31 -26 99 -51Q46 -37 -55 -27Z')
    stroke(g,'#fff6d5',6,-115,-43,-15,-40,119,-54)
    for(const x of [-73,4,62]){
      oval(g,'#243647',x,-29,12,16)
      oval(g,'#e54f2a',x,-29,5,8)
    }
  })
  for(const [x,y,s] of [[536,62,1.2],[577,97,.75],[736,76,1]]) bird(g,x,y,s,'#fffbe6')
  // A few clumps of sea thrift at the near edge.
  path(g,'#355e4d','M0 271Q138 303 262 394H0ZM669 394Q777 349 850 322V399Z')
  for(let i=0;i<63;i++){
    const x=i<40?r(18,239):r(681,845),y=310+(x<250?x*.4:(863-x)*.58)+r(-43,21)
    stroke(g,i%2?'#9bb647':'#72964c',4,x,y,x+r(-19,19),418)
    oval(g,i%3?'#e98e8e':'#ffe6c8',x,y,r(4,11),r(6,12))
  }
}
