/* Alat bantu: ikon SVG, suara, konfeti, koin terbang, toast. */
(function(){
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ic=(name,cls='')=>`<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

/* ---- icon sprite: injected once so <use href="#i-..."> and its gradients work ---- */
fetch('assets/icons.svg').then(r=>r.ok?r.text():'').then(t=>{if(!t)return;const d=document.createElement('div');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.setAttribute('aria-hidden','true');d.innerHTML=t;document.body.prepend(d)}).catch(()=>{});

/* ---- sound ---- */
const NAMES=['coin','select','ok','no','win','jump','hit','whoosh'];
const pool={};
let muted=false,bgm=null,bgmOn=false;
NAMES.forEach(n=>{const a=new Audio('assets/sfx/'+n+'.wav');a.preload='auto';pool[n]=a});
function play(n){if(muted||!pool[n])return;try{const a=pool[n].cloneNode();a.volume=n==='whoosh'?.35:.55;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function music(on){bgmOn=on;try{if(!bgm){bgm=new Audio('assets/sfx/bgm.wav');bgm.loop=true;bgm.volume=.28}if(on){const p=bgm.play();if(p&&p.catch)p.catch(()=>{bgmOn=false;GE.fx.toast('heart','Musik belum bisa diputar di sini')})}else bgm.pause()}catch(e){bgmOn=false}return bgmOn}
const audio={play,music,setMute:m=>{muted=m},get musicOn(){return bgmOn}};

/* ---- toast ---- */
function toast(icon,html){const d=document.createElement('div');d.className='tst';d.innerHTML=(icon?ic(icon):'')+'<span>'+html+'</span>';$('#toast').append(d);setTimeout(()=>d.remove(),2800)}

/* ---- pointer tracking for coin flights ---- */
const ptr={x:innerWidth/2,y:innerHeight/2};
addEventListener('pointerdown',e=>{ptr.x=e.clientX;ptr.y=e.clientY},{capture:true});
function coinFly(n){if(RM)return;const t=$('#hudCoin');if(!t)return;const r=t.getBoundingClientRect();const k=Math.min(6,Math.max(1,Math.round(n/3)));
 for(let i=0;i<k;i++){const w=document.createElement('div');w.innerHTML=ic('coin','flycoin');const c=w.firstChild;document.body.append(c);
  const sx=ptr.x+(Math.random()-.5)*30,sy=ptr.y+(Math.random()-.5)*20,ex=r.left+r.width*.2,ey=r.top+r.height/2;
  const a=c.animate([{transform:`translate(${sx}px,${sy}px) scale(.6)`,opacity:1},{transform:`translate(${(sx+ex)/2}px,${Math.min(sy,ey)-80}px) scale(1.15)`,opacity:1,offset:.45},{transform:`translate(${ex}px,${ey}px) scale(.5)`,opacity:.6}],{duration:650+i*90,easing:'cubic-bezier(.3,.6,.4,1)'});
  a.onfinish=()=>{c.remove();t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump')}}}

/* ---- confetti ---- */
const cv=$('#fx'),cx=cv.getContext('2d');let parts=[],raf=0;
const COLS=['#ffcd1f','#ff5a6e','#2f6bff','#3ccf6e','#ffffff','#8b5cf6','#20c8e0'];
function size(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio}
size();addEventListener('resize',size);
function confetti(n=90,x,y){if(RM)return;const ox=x??innerWidth/2,oy=y??innerHeight*.35;
 for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=4+Math.random()*9;parts.push({x:ox,y:oy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-6,g:.28+Math.random()*.1,w:6+Math.random()*7,c:COLS[i%COLS.length],life:90+Math.random()*50,r:Math.random()*6,round:Math.random()<.3})}
 if(!raf)raf=requestAnimationFrame(tick)}
function tick(){const d=devicePixelRatio;cx.clearRect(0,0,cv.width,cv.height);parts=parts.filter(p=>p.life>0);
 for(const p of parts){p.vy+=p.g;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.life--;p.r+=.15;cx.fillStyle=p.c;cx.save();cx.translate(p.x*d,p.y*d);cx.rotate(p.r);if(p.round){cx.beginPath();cx.arc(0,0,p.w*d/2.6,0,6.3);cx.fill()}else cx.fillRect(-p.w*d/2,-p.w*d/4,p.w*d,p.w*d/2);cx.restore()}
 raf=parts.length?requestAnimationFrame(tick):0;if(!raf)cx.clearRect(0,0,cv.width,cv.height)}

GE.u={$,$$,esc,ic,RM};
GE.audio=audio;
GE.fx={toast,coinFly,confetti};
})();
