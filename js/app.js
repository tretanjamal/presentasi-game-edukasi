/* Logika presentasi: status, navigasi, dan setiap level. */
(function(){
const {$,$$,esc,ic,RM}=GE.u;
const {SL,BD,POLL,Q,TEAMS,CH,LP,G,MODES,ING,ROAD,AIS,CR,FX,TEMA,UMPAN,TIPS,DS,F0,GEN,GAYA,LEVELS,FIT,CV,YM,MITOS,BLOOM,JUICE,TN,MISI,NEED,MOTIV,FB,REFL,KASUS,PAKAI,MINTA,KIRIM}=GE.data;
const A=GE.audio,FXL=GE.fx;

/* ---------- state ---------- */
const shufIdx=()=>{const a=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const TQ0=()=>({go:false,dr:0,i:0,pick:[-1,-1],at:[0,0],sc:[0,0],fast:-1,rev:false,done:false,t0:0,ord:[shufIdx(),shufIdx()]});
const D0=()=>({i:0,max:0,coins:0,badges:{},poll:[0,0,0,0],tq:TQ0(),chest:[0,0,0,0],chestSeen:[],loop:0,g:0,gseen:[],mitos:[null,null,null,null,null,null],bl:0,blSeen:[0],flow:{t:82,k:24},juice:false,cvT:0,cvY:0,mv:[],fbl:0,fbSeen:[0],rf:0,rfSeen:[0],music:true,ing:[1,1,0,1,0,1,0],step:0,stepMax:0,score:[4,3,5,2,4],fx:0,form:{...F0},manual:null,bossKO:false,mute:false,tdur:600});
const KEY='ge-ai-pres-v4',KS='ge-ai-pres-set-v2';
let S=D0(),SET={...DS};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
try{Object.assign(SET,JSON.parse(localStorage.getItem(KS)||'{}'))}catch(e){}
if(SET.nm==='Jamaluddin, S.Pd.I, M.Pd.')SET.nm='Jamaluddin';if(!SET.codeHash)SET.codeHash=DS.codeHash;
/* contoh materi bawaan versi lama: dikosongkan bila belum diubah pengunjung */
const MATERI_LAMA='kulit pisang: organik\nbotol plastik: anorganik\ndaun kering: organik\nkaleng minuman: anorganik\nsisa nasi: organik\nkantong kresek: anorganik\nranting pohon: organik\nbotol kaca: anorganik\nkulit telur: organik\ngelas plastik: anorganik\ntulang ikan: organik\nban bekas: anorganik';
function fixState(){S.form={...F0,...S.form};if(S.form.materi&&MATERI_LAMA.startsWith(S.form.materi.trim()))S.form.materi='';if(!GEN.some(g=>g.id===S.form.jenis))S.form.jenis=F0.jenis;if(!Array.isArray(S.form.fit))S.form.fit=[...F0.fit];S.tq={...TQ0(),...S.tq};if(!Array.isArray(S.tq.pick))S.tq=TQ0();if(S.fx<0)S.fx=0;if(!Array.isArray(S.chestSeen))S.chestSeen=[];if(S.chest.filter(Boolean).length>1)S.chest=[0,0,0,0]}
fixState();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const saveSet=()=>{try{localStorage.setItem(KS,JSON.stringify(SET))}catch(e){}};

/* ---------- pengaturan bersama lewat Spreadsheet (backend/Pengaturan.gs) ----------
   DS.api kosong: pengaturan hanya di browser ini. DS.api terisi: dibaca semua perangkat,
   diubah dengan kata sandi Atur acara. Kode Boss hanya beredar sebagai sidik SHA-256. */
const API=String(DS.api||'').trim(),KO='ge-set-online-v1';
let PW='',KODE='',lastPull=0;
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async v=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(v))));
async function apiPost(p){if(!API)return null;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),15000);try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(p),signal:ac.signal});return await r.json()}catch(e){return null}finally{clearTimeout(tm)}}
/* Apps Script hanya menyimpan kunci yang dikenalnya, jadi tautan presensi menumpang di baris situs:
   "yukmain.id | presensi: https://…". Tanpa penanda itu, dipakai tautan bawaan DS.presensi. */
const kemasSitus=(site,pr)=>`${site.split('|')[0].trim()} | presensi: ${pr}`;
const bukaSitus=v=>{const m=String(v).match(/^([^|]*)\|\s*presensi:\s*(\S*)\s*$/);return m?{site:m[1].trim()||DS.site,presensi:m[2]}:{site:v}};
/* tautan baku http(s), '' bila kosong, null bila tidak sah */
function tautan(v){v=String(v||'').trim();if(!v)return '';if(!/^[a-z][a-z0-9+.-]*:/i.test(v))v='https://'+v;try{const u=new URL(v);return /^https?:$/.test(u.protocol)&&u.hostname.includes('.')&&!/\s/.test(v)?u.href:null}catch(e){return null}}
function setOnline(p,keep){if(!p||!p.ok)return;const o={};['ev','nm','nick','roles','stats','site'].forEach(k=>{if(typeof p[k]==='string'&&p[k].trim())o[k]=p[k]});
 const prev=SET.codeHash;SET={...DS,...o,...(o.site?bukaSitus(o.site):{}),codeHash:p.codeHash||DS.codeHash};if(!keep)try{localStorage.setItem(KO,JSON.stringify({...o,codeHash:p.codeHash||'',ok:true}))}catch(e){}
 try{applySet();if(prev!==SET.codeHash||SL[S.i].id==='boss')bossGate()}catch(e){}}
async function pullSet(force){if(!API||navigator.onLine===false)return;if(!force&&Date.now()-lastPull<15000)return;lastPull=Date.now();
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);try{const r=await fetch(API,{cache:'no-store',signal:ac.signal});setOnline(await r.json())}catch(e){}finally{clearTimeout(tm)}}
if(API){try{const c=JSON.parse(localStorage.getItem(KO)||'null');if(c)setOnline(c,true);else SET={...DS}}catch(e){SET={...DS}}}
else if(SET.code){(async()=>{try{SET.codeHash=await sha(String(SET.code).trim().toLowerCase());delete SET.code;saveSet();bossGate()}catch(e){}})()}
const sfx=n=>A.play(n);

/* ---------- hud and rewards ---------- */
function addCoins(n){S.coins+=n;FXL.coinFly(n);renderHud()}
function unlock(k){if(S.badges[k])return;S.badges[k]=1;const b=BD.find(x=>x.k===k);addCoins(10);sfx('win');FXL.toast('star','Lencana terbuka: '+esc(b.n)+' +10');FXL.confetti(60);save();renderHud()}
function renderHud(){const n=SL.length-1,s=SL[S.i];$('#xpFill').style.width=(S.i/n*100)+'%';$('#xpTxt').textContent=S.i+'/'+n;$('#hudLvl').textContent=(s.n?s.card+': ':'')+s.lv;$('#coinN').textContent=S.coins;$('#badgeN').textContent=Object.keys(S.badges).length;$('#badgeT').textContent='/'+BD.length}
function renderTabs(){$('#tabs').innerHTML=SL.map((s,j)=>`<button class="tab${j<=S.max?' seen':''}" data-go="${j}" aria-current="${j===S.i}">${s.n?`<span class="n">${s.n}</span>`:''}${s.tab}</button>`).join('');const a=$('.tab[aria-current=true]');if(a)a.scrollIntoView({block:'nearest',inline:'nearest'})}

/* ---------- navigation ---------- */
let busy=false;
function show(n){if(SL[n].id!=='kirim')tutorStop();S.i=n;S.max=Math.max(S.max,n);$$('.slide').forEach((s,j)=>s.classList.toggle('on',j===n));
 const id=SL[n].id,boss=id==='boss';$('#stage').classList.toggle('sunset',boss);$('#app').classList.toggle('sunset',boss);$('#stage').style.setProperty('--p',n);
 const sl=$$('.slide')[n];if(sl)sl.scrollTop=0;
 if(location.hash.slice(1)!==id){try{history.replaceState(null,'','#'+id)}catch(e){}}
 renderHud();renderTabs();
 if(id==='selesai'){renderEnd();setTimeout(()=>FXL.confetti(160),300)}
 if(n===0)drawMap();if(id==='alur')requestAnimationFrame(placeBuki);if(id==='misi')renderMisi();if(id==='boss'){bossGate();pullSet()}if(id==='cv')renderCV();if(id==='pakai')renderPakai();if(id==='main'){if(S.tq.go&&!S.tq.rev&&!S.tq.done)S.tq.t0=Date.now();renderQuiz();armTimer()}else{clearTimeout(qT);stopCount()}refit();setTimeout(refit,700);save()}
function go(n){n=Math.max(0,Math.min(SL.length-1,n));if(n===S.i||busy)return;if(RM){sfx('select');show(n);return}
 busy=true;sfx('whoosh');$('#wNum').textContent=SL[n].card;$('#wTitle').textContent=SL[n].lv;const w=$('#wipe');w.className='in';
 setTimeout(()=>show(n),420);setTimeout(()=>{w.className=''},980);setTimeout(()=>{busy=false},1320)}

/* ---------- overworld map ---------- */
function drawMap(){const s=$('#map');if(!s)return;const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const nar=W<620,R=nar?11:Math.min(19,W/SL.length*.3);
 const N=SL.length,P=SL.map((s,i)=>[(.05+.9*i/(N-1))*W,(i===N-1?.3:i%2?.47+.04*Math.sin(i*1.7):.76+.04*Math.cos(i*1.3))*H]),lab0=!nar&&W/N>=58;
 let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6} ${p2[0]} ${p2[1]}`}
 const far=`M0 ${H*.42} C${W*.15} ${H*.24} ${W*.3} ${H*.3} ${W*.42} ${H*.38} S${W*.7} ${H*.2} ${W*.82} ${H*.3} S${W*.95} ${H*.28} ${W} ${H*.22} V${H} H0Z`;
 const near=`M0 ${H*.6} C${W*.22} ${H*.46} ${W*.42} ${H*.72} ${W*.66} ${H*.56} S${W*.92} ${H*.46} ${W} ${H*.52} V${H} H0Z`;
 const lg=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 let o=`<defs>${lg('mFar','#c6f5d8','#8fdcb0')}${lg('mNear','#78e590','#2fa957')}${lg('mTree','#5fd67a','#1f9147')}${lg('nG','#ffe680','#ffa91a')}${lg('nW','#ffffff','#dde6ff')}${lg('nR','#ff8a94','#ec3b4b')}</defs>`;
 o+=`<path d="${far}" fill="url(#mFar)"/><path d="${near}" fill="url(#mNear)"/>`;
 const cloud=(x,y,k)=>`<g fill="#fff" opacity=".95"><ellipse cx="${x}" cy="${y}" rx="${34*k}" ry="${14*k}"/><circle cx="${x-12*k}" cy="${y-8*k}" r="${13*k}"/><circle cx="${x+10*k}" cy="${y-12*k}" r="${17*k}"/></g>`;
 const ck=Math.min(1.4,W/700);o+=cloud(W*.24,H*.16,ck)+cloud(W*.64,H*.12,ck*.8);
 const tr=Math.max(9,W*.012);[[.11,.33],[.33,.25],[.53,.24],[.74,.2],[.44,.92],[.62,.95],[.21,.95],[.83,.9]].forEach(([x,y])=>{x*=W;y*=H;o+=`<rect x="${x-tr*.18}" y="${y-tr*.4}" width="${tr*.36}" height="${tr*1.1}" rx="${tr*.18}" fill="#7a4a2a"/><circle cx="${x}" cy="${y-tr}" r="${tr}" fill="url(#mTree)"/><circle cx="${x-tr*.35}" cy="${y-tr*1.35}" r="${tr*.3}" fill="#fff" opacity=".3"/>`});
 o+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="${R*1.3+8}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffe7a8" stroke-width="${R*1.3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f3b840" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>`;
 P.forEach(([x,y],i)=>{const sl=SL[i],vis=i<=S.max,boss=sl.id==='boss',last=i===SL.length-1,cur=i===S.i;
  const lab=lab0?`<text x="${x}" y="${y+R+19}" text-anchor="middle" font-size="12" fill="#1b2559">${esc(sl.tab)}</text>`:'';
  const aria=`aria-label="${esc((sl.n?sl.card+': ':'')+sl.lv)}"`;
  if(last){const t=R*3.2;o+=`<g class="node" data-i="${i}" tabindex="0" role="button" ${aria}><use href="#i-trophy" x="${x-t/2}" y="${y-t*.75}" width="${t}" height="${t}"/>${lab}</g>`;return}
  const fill=boss?'url(#nR)':vis?'url(#nG)':'url(#nW)',edge=boss?'#b51f35':vis?'#c97a00':'#aebbe0';
  let inner;if(i===0)inner=`<path d="M${x-R*.28} ${y-R*.42} L${x+R*.48} ${y} L${x-R*.28} ${y+R*.42}Z" fill="#1b2559"/>`;
  else inner=`<text class="in" x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-size="${R*.95}" fill="${boss?'#fff':'#1b2559'}">${sl.n||sl.tab[0]}</text>`;
  o+=`<g class="node" data-i="${i}" tabindex="0" role="button" ${aria}>${cur?`<circle class="cur" cx="${x}" cy="${y}" r="${R+4}" fill="none" stroke="#fff" stroke-width="4"/>`:''}<circle cx="${x}" cy="${y+5}" r="${R}" fill="${edge}"/><circle class="face ring" cx="${x}" cy="${y}" r="${R}" fill="${fill}" stroke="#fff" stroke-width="3"/><ellipse cx="${x}" cy="${y-R*.45}" rx="${R*.55}" ry="${R*.24}" fill="#fff" opacity=".45"/>${inner}${lab}</g>`});
 const b=P[Math.min(S.i,P.length-2)],bw=R*2.6;o+=`<image class="${RM?'':'bob'}" href="assets/img/buki.svg" x="${b[0]-bw/2}" y="${b[1]-R-bw*1.15-4}" width="${bw}" height="${bw*1.15}"/>`;
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=o}
$('#map').addEventListener('click',e=>{const g=e.target.closest('.node');if(g){if(+g.dataset.i>0)unlock('start');go(+g.dataset.i)}});
$('#map').addEventListener('keydown',e=>{const g=e.target.closest('.node');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();go(+g.dataset.i)}});
new ResizeObserver(()=>drawMap()).observe($('#map'));

/* ---------- settings ---------- */
function greet(){const h=new Date().getHours();const w=h>=4&&h<11?'pagi':h>=11&&h<15?'siang':h>=15&&h<18?'sore':'malam';const t=`Selamat ${w}, Bapak/Ibu guru!`;const g=$('#greet');if(g.textContent!==t)g.textContent=t}
setInterval(greet,60000);
const KIC={
 ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.3" cy="6.7" r="1.4" fill="currentColor"/></svg>',
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6a9.3 9.3 0 0 0-8 14l-1.3 4.8 4.9-1.3A9.3 9.3 0 1 0 12 2.6Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.6 7.4c.3-.3.8-.3 1 .1l1 2c.1.3 0 .6-.2.8l-.6.6c.6 1.3 1.6 2.3 2.9 2.9l.6-.6c.2-.2.5-.3.8-.2l2 1c.4.2.4.7.1 1l-.8.9c-.5.5-1.3.6-2 .3a10 10 0 0 1-5.6-5.6c-.3-.7-.2-1.5.3-2Z" fill="currentColor"/></svg>',
 yt:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4.5" fill="currentColor"/><path d="m10 9 5.2 3-5.2 3Z" fill="#fff"/></svg>',
 ln:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>'};
function applySet(){greet();
 $('#evName').textContent=SET.ev;$('#gateEv').textContent=SET.ev;$('#cvName').textContent=SET.nm;$('#cvNick').textContent=SET.nick+' · '+(SET.roles.split('\n')[0]||'');$('#hudName').textContent=SET.nick;$('#plateName').textContent=SET.nm;$('#p1name').textContent=SET.nm;$('#p1nick').textContent=SET.nick;$('#endName').textContent=SET.nm+' ('+SET.nick+')';
 $('#p1roles').innerHTML=SET.roles.split('\n').filter(x=>x.trim()).map(r=>`<li>${esc(r)}</li>`).join('');
 $('#p1kontak').innerHTML=(DS.kontak||[]).map(k=>`<a class="kt kt-${k.id}" href="${esc(k.url)}" target="_blank" rel="noopener"><span class="ki">${KIC[k.id]||''}</span><span class="kx"><small>${esc(k.nm)}</small><b>${esc(k.h)}</b></span></a>`).join('');
 const site=SET.site.trim().replace(/^https?:\/\//,'');$$('.siteTxt').forEach(e=>e.textContent=site);const a=$('#endSite');a.textContent=site;a.href='https://'+site;renderPresensi()}
function renderPresensi(){const u=tautan(SET.presensi)||'',q=u&&GE.qr(u),k=$('#presensi');k.hidden=!q;$('#endGrid').classList.toggle('adaqr',!!q);if(!q)return;const g=$('#presQr');if(g.dataset.u!==u){g.dataset.u=u;g.src=q;$('#presLink').href=u}if(SL[S.i].id==='selesai')refit()}
const dlgSet=$('#dlgSet');
function openSet(){$('#s-ev').value=SET.ev;$('#s-nm').value=SET.nm;$('#s-nick').value=SET.nick;$('#s-roles').value=SET.roles;$('#s-site').value=SET.site;$('#s-pres').value=SET.presensi||'';$('#presErr').textContent='';$('#s-code').value=KODE||'';$('#s-code').placeholder=KODE?'':'Kosongkan bila kode tidak diganti';$('#setMode').textContent=API?'Tersimpan di Spreadsheet: berlaku untuk semua perangkat yang membuka presentasi.':'Tersimpan di browser ini saja.';$('#setMode').classList.toggle('on',!!API);dlgSet.showModal()}
$('#bSet').onclick=()=>{if(API?PW:sessionStorage.getItem('ge-set-ok')){openSet();return}$('#pwIn').value='';$('#pwErr').textContent='';$('#dlgPw').showModal();setTimeout(()=>$('#pwIn').focus(),50)};
$('#sCancel').onclick=()=>dlgSet.close();
$('#sSave').onclick=async()=>{const bt=$('#sSave');if(bt.disabled)return;
 const pres=tautan($('#s-pres').value),galat=pres===null?'Tautan presensi belum benar. Contoh: https://forms.gle/abc123':pres&&!GE.qr(pres)?'Tautan presensi terlalu panjang. Pakai tautan pendek.':'';$('#presErr').textContent=galat;if(galat){$('#s-pres').focus();return}
 const d={ev:$('#s-ev').value,nm:$('#s-nm').value,nick:$('#s-nick').value,roles:$('#s-roles').value,stats:SET.stats||'',site:$('#s-site').value.split('|')[0].trim()||'yukmain.id',presensi:pres};
 const code=$('#s-code').value.trim();
 if(API){bt.disabled=true;bt.textContent='Menyimpan…';const r=await apiPost({aksi:'simpan',sandi:PW,data:{...d,site:kemasSitus(d.site,pres),code}});bt.disabled=false;bt.textContent='Simpan';
  if(!r||!r.ok){FXL.toast('heart',(r&&r.pesan)||'Gagal menyimpan. Periksa internet lalu coba lagi.');if(r&&/sandi/i.test(r.pesan||''))PW='';return}
  KODE=r.code||code;setOnline(r);dlgSet.close();FXL.toast('coin','Disimpan. Berlaku untuk semua perangkat');return}
 SET={...d,codeHash:code?await sha(norm(code)):SET.codeHash};if(code)KODE=code;bossGate();saveSet();applySet();dlgSet.close();FXL.toast('coin','Pengaturan disimpan di browser ini')};
function twoStep(btn,label,fn){let armed=false;btn.addEventListener('click',()=>{if(!armed){armed=true;const t=btn.textContent;btn.textContent=label;setTimeout(()=>{armed=false;btn.textContent=t},3000);return}armed=false;fn()})}
function resetAll(){const keep={mute:S.mute};S=Object.assign(D0(),keep);save();renderAll();show(0);FXL.toast('heart','Progres diulang dari awal')}
twoStep($('#sReset'),'Yakin? Klik lagi',()=>{resetAll();dlgSet.close()});
twoStep($('#replay'),'Yakin? Klik lagi',resetAll);

/* ---------- player poll ---------- */
function renderPoll(){const tot=S.poll.reduce((a,b)=>a+b,0),mx=Math.max(1,...S.poll);$('#poll').innerHTML=POLL.map((p,i)=>`<div class="prow">${ic(p.ic)}<div><b>${p.n}</b><div class="small">${p.d}</div><div class="bar"><i style="width:${S.poll[i]/mx*100}%"></i></div></div><div class="cnt"><button class="btn mini" data-p="${i}" data-d="-1" aria-label="Kurangi ${p.n}">−</button><output>${S.poll[i]}</output><button class="btn mini gold" data-p="${i}" data-d="1" aria-label="Tambah ${p.n}">+</button></div></div>`).join('');$('#pollTot').textContent=tot?`${tot} peserta terhitung.`:'Tekan + untuk setiap tangan yang terangkat.'}
$('#poll').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const i=+b.dataset.p;S.poll[i]=Math.max(0,S.poll[i]+ +b.dataset.d);sfx('select');renderPoll();if(S.poll.reduce((a,c)=>a+c,0)>=3)unlock('poll');save()});

/* ---------- level 1: split-screen duel (two teams answer at once) ---------- */
let bump=-1,qT=0;const QD=20,KEYS=['asdf','hjkl'];
function renderBoard(){const t=S.tq,both=t.pick[0]>=0&&t.pick[1]>=0;const el=t.t0?Math.min(QD,(Date.now()-t.t0)/1000):0;
 const mid=!t.go?`<span class="qnum">Menunggu 2 pemain</span><span class="small" style="color:#fff">5 soal · 20 detik per soal</span>`:t.done?`<b class="qnum">Selesai</b>`:`<span class="qnum">Soal ${t.i+1} dari ${Q.length}</span>${t.rev?`<button class="btn gold" data-qnext>${t.i<Q.length-1?'Soal berikutnya':'Lihat pemenang'}</button>`:`<div class="tbar run" style="--dur:${QD}s"><i style="animation-delay:-${el}s"></i></div>`}`;
 $('#board').innerHTML=`<div class="team t0${bump===0?' up':''}"><b>${TEAMS[0]}</b><output>${t.sc[0]}</output></div><div class="dmid">${mid}</div><div class="team t1${bump===1?' up':''}"><b>${TEAMS[1]}</b><output>${t.sc[1]}</output></div>`;bump=-1}
function sideHTML(k){const t=S.tq,q=Q[t.i],p=t.pick[k],ok=p===q.a;let st;
 if(t.rev)st=p<0?`Waktu habis. Jawaban: ${esc(q.o[q.a])}`:ok?`Benar! +10${t.fast===k?'<span class="fast">Tercepat +5</span>':''}`:`Belum tepat. Jawaban: ${esc(q.o[q.a])}`;
 else st=p<0?`${TEAMS[k]}, pilih jawaban!`:'Terkunci. Menunggu tim lawan...';
 return `<div class="side t${k}${!t.rev&&p>=0?' wait':''}"><p class="qtext">${esc(q.t)}</p><div class="opts">${t.ord[k].map((o,j)=>{const cls=t.rev?(o===q.a?'ok':o===p?'no':''):(o===p?'sel':'');return `<button class="opt ${cls}" data-side="${k}" data-o="${o}" ${p>=0||t.rev?'disabled':''}><i>${KEYS[k][j].toUpperCase()}</i>${esc(q.o[o])}</button>`}).join('')}</div><p class="sstat">${st}</p></div>`}
function renderQuiz(){renderBoard();const t=S.tq,st=$('#qStage');st.classList.toggle('full',!t.go||t.done);
 if(!t.go){st.innerHTML=`<div class="dintro"><div class="dcall">${ic('m-pasangan','bob')}<div><span class="tag gold">Sebelum mulai</span><h3>Panggil 2 pemain ke depan!</h3><p>Bagi peserta jadi dua tim. Tiap tim mengirim satu wakil untuk menjawab; teman setim boleh membantu dengan berbisik.</p></div></div>
  <div class="dteams"><div class="dteam t0"><b>${TEAMS[0]}</b><span>Layar kiri</span><p class="keys">${[...KEYS[0]].map(x=>`<kbd>${x.toUpperCase()}</kbd>`).join('')}</p><small>atau ketuk pilihan di sisi kiri</small></div><div class="dvs">VS</div><div class="dteam t1"><b>${TEAMS[1]}</b><span>Layar kanan</span><p class="keys">${[...KEYS[1]].map(x=>`<kbd>${x.toUpperCase()}</kbd>`).join('')}</p><small>atau ketuk pilihan di sisi kanan</small></div></div>
  <div class="drules"><span>${ic('star')}Benar +10</span><span>${ic('coin')}Tercepat +5</span><span>${ic('heart')}20 detik per soal</span></div>
  <button class="btn gold big" data-qstart>Pemain siap, mulai duel!</button><p class="small" style="text-align:center">Tekan Enter untuk mulai</p></div>`;return}
 if(t.done){const[a,b]=t.sc,w=a===b?-1:a>b?0:1,left=2400-(Date.now()-(t.dr||0));
  if(left>0){st.innerHTML=`<div class="drum"><div class="dtr">${ic('trophy')}</div><p>Dan pemenangnya adalah<span class="dots"><i>.</i><i>.</i><i>.</i></span></p><div class="dmy"><span class="t0">${TEAMS[0]}</span><span class="t1">${TEAMS[1]}</span></div></div>`;
   clearInterval(drT);let n=0;drT=setInterval(()=>{sfx('select');if(++n>6)clearInterval(drT)},300);clearTimeout(rvT);rvT=setTimeout(()=>{clearInterval(drT);renderQuiz();unlock('quiz');sfx('win');const r=st.getBoundingClientRect();FXL.confetti(120,r.left+r.width*.25,r.top+r.height*.4);setTimeout(()=>FXL.confetti(120,r.left+r.width*.75,r.top+r.height*.4),250)},left);return}
  const mx=Math.max(a,b,1),pod=k=>`<div class="pod t${k}${w===k?' win':''}" style="--h:${Math.max(18,t.sc[k]/mx*100)}%"><div class="pcol"><b>${t.sc[k]}</b>${w===k?ic('trophy','pcup'):''}</div><span>${TEAMS[k]}</span></div>`;
  st.innerHTML=`<div class="win3 w${w<0?'x':w}"><div class="rays"></div><div class="wtxt"><p class="wkick">${w<0?'Skor sama kuat':'Pemenangnya adalah'}</p><h3 class="wname">${w<0?'Seri!':TEAMS[w]+'!'}</h3><p class="wsc">${a} : ${b}</p><p class="wmsg">Ini contoh game mode proyektor: kelas dibagi tim dan semua menjawab bersamaan. Game seperti ini bisa Bapak/Ibu buat sendiri dengan bantuan AI hari ini.</p><div class="row"><button class="btn gold" data-go="${SL.findIndex(x=>x.id==='misi')}">Lanjut: misi hari ini</button><button class="btn" data-qreset>Main lagi</button></div></div><div class="podium">${pod(0)}${pod(1)}</div></div>`;return}
 st.innerHTML=sideHTML(0)+sideHTML(1)}
let drT=0,rvT=0,cdT=0;
function stopCount(){clearInterval(cdT);cdT=0;const c=$('#qCount');if(c)c.remove()}
function startDuel(){if(cdT)return;const st=$('#qStage');let n=3;const c=document.createElement('div');c.id='qCount';c.className='qcount';st.append(c);
 const tick=()=>{c.innerHTML=`<b>${n>0?n:'Mulai!'}</b>`;c.firstChild.style.animation='none';void c.firstChild.offsetWidth;c.firstChild.style.animation='';sfx(n>0?'select':'win');
  if(n<=0){clearInterval(cdT);cdT=0;setTimeout(()=>{c.remove();const t=S.tq;t.go=true;t.t0=Date.now();renderQuiz();armTimer();save();refit()},550)}n--};
 tick();cdT=setInterval(tick,750)}
function armTimer(){clearTimeout(qT);const t=S.tq;if(!t.go||t.rev||t.done||!t.t0)return;qT=setTimeout(reveal,Math.max(0,QD*1000-(Date.now()-t.t0)))}
function reveal(){const t=S.tq;if(t.rev||t.done)return;clearTimeout(qT);t.rev=true;const q=Q[t.i];let best=-1;
 [0,1].forEach(k=>{if(t.pick[k]===q.a){t.sc[k]+=10;if(best<0||t.at[k]<t.at[best])best=k}});
 if(best>=0){t.sc[best]+=5;t.fast=best;bump=best;addCoins(3);sfx('ok')}else sfx('no');renderQuiz();save()}
function pickSide(k,o){const t=S.tq;if(!t.go||t.rev||t.done||t.pick[k]>=0)return;t.pick[k]=o;t.at[k]=Date.now();sfx('select');if(t.pick[0]>=0&&t.pick[1]>=0)setTimeout(reveal,350);renderQuiz();save()}
function nextQ(){const t=S.tq;if(t.i>=Q.length-1){t.done=true;t.dr=Date.now();renderQuiz();save();refit();return}
 Object.assign(t,{i:t.i+1,pick:[-1,-1],at:[0,0],fast:-1,rev:false,t0:Date.now(),ord:[shufIdx(),shufIdx()]});renderQuiz();armTimer();save()}
function duelClick(e){if(e.target.closest('[data-qstart]')){startDuel();return}const o=e.target.closest('[data-side]');if(o){pickSide(+o.dataset.side,+o.dataset.o);return}
 if(e.target.closest('[data-qnext]')){nextQ();return}
 if(e.target.closest('[data-qreset]')){S.tq=TQ0();renderQuiz();save();startDuel()}}
$('#qStage').addEventListener('click',duelClick);$('#board').addEventListener('click',duelClick);
function duelKey(e){const k=e.key.toLowerCase(),t=S.tq;if(t.done)return false;if(!t.go){if((k==='enter'||k===' ')&&!cdT){startDuel();return true}return false}
 for(const s of [0,1]){const j=KEYS[s].indexOf(k);if(j>=0&&k.length===1){pickSide(s,t.ord[s][j]);return true}}
 if((k==='enter'||k===' ')&&t.rev){nextQ();return true}return false}

/* ---------- level 2: chests and loop ---------- */
function renderChests(){$('#chests').innerHTML=CH.map((c,i)=>`<button class="flip fc-${c.c}" data-c="${i}" aria-expanded="${!!S.chest[i]}" aria-label="Ciri ${i+1}: ${c.n}"><span class="fi"><span class="fr">${ic(c.ic)}<span><h3>${c.n}</h3><span>Ketuk untuk membalik</span></span><b class="num">${i+1}</b></span><span class="bk"><h3>${ic(c.ic)}${c.n}</h3><p>${c.t}</p><span class="ex">Di game: ${c.e}</span></span></span></button>`).join('')}
$('#chests').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c;setChest(S.chest[i]?-1:i)});
/* hanya satu kartu yang terbuka; i = -1 menutup semuanya */
function setChest(i){S.chest=CH.map((c,k)=>k===i?1:0);if(i<0)sfx('select');else{sfx('coin');if(!S.chestSeen.includes(i)){S.chestSeen.push(i);addCoins(2)}}
 $$('#chests [data-c]').forEach((b,k)=>b.setAttribute('aria-expanded',String(k===i)));if(S.chestSeen.length>=CH.length)unlock('chest');save()}
function drawLoop(){const pos=[[210,70],[350,210],[210,350],[70,210]];
 let o=`<defs><linearGradient id="lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e8efff"/></linearGradient><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#ffa91a"/></linearGradient></defs>`;
 o+=`<circle cx="210" cy="210" r="140" fill="none" stroke="#c9d4f3" stroke-width="8" stroke-dasharray="16 12" stroke-linecap="round"/>`;
 [45,135,225,315].forEach(a=>{const r=a*Math.PI/180,x=210+140*Math.cos(r),y=210+140*Math.sin(r);o+=`<path d="M-10 -10L7 0L-10 10Z" fill="#2a6dff" transform="translate(${x} ${y}) rotate(${a+90})"/>`});
 o+=`<text x="210" y="200" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="32" fill="#1b2559">Loop inti</text><text x="210" y="232" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="700" font-size="16" fill="#4f5a8a">berulang terus</text>`;
 if(!RM)o+=`<g><use href="#i-coin" x="-15" y="-15" width="30" height="30"/><animateMotion dur="6s" repeatCount="indefinite" path="M210 70 A140 140 0 1 1 209.9 70"/></g>`;
 pos.forEach(([x,y],i)=>{o+=`<g class="st${S.loop===i?' on':''}" data-l="${i}" tabindex="0" role="button" aria-label="${LP[i].n}"><rect x="${x-70}" y="${y-25}" width="140" height="50" rx="25"/><text x="${x}" y="${y}">${LP[i].n}</text></g>`});
 $('#loopSvg').innerHTML=o;$('#loopTxt').innerHTML=`<b>${S.loop+1}. ${LP[S.loop].n}</b><br>${LP[S.loop].t}`}
$('#loopSvg').addEventListener('click',e=>{const g=e.target.closest('[data-l]');if(g){S.loop=+g.dataset.l;sfx('select');drawLoop();save()}});
$('#loopSvg').addEventListener('keydown',e=>{const g=e.target.closest('[data-l]');if(g&&e.key==='Enter'){S.loop=+g.dataset.l;drawLoop();const n=$(`#loopSvg [data-l="${S.loop}"]`);if(n)n.focus()}});

/* ---------- level 3: menu of games ---------- */
let DM={};
function renderGList(){$('#glist').innerHTML=G.map((g,i)=>`<button class="gbtn" data-g="${i}" aria-pressed="${S.g===i}">${ic('g-'+g.id)}<span>${g.n}${S.gseen.includes(i)?'<span class="seen">sudah dicoba</span>':''}</span></button>`).join('')}
function renderGInfo(){const g=G[S.g];$('#ginfo').innerHTML=`<span class="tag">Mekanik ${S.g+1}</span><h3 style="font-size:1.6rem;margin:.4rem 0 .6rem">${g.n}</h3><dl class="dl"><div><dt>Cara main</dt><dd>${g.cara}</dd></div><div><dt>Cocok untuk</dt><dd>${g.cocok}</dd></div><div><dt>Di kelas</dt><dd>${g.kelas}</dd></div><div><dt>Kata kunci untuk prompt</dt><dd class="kw">${g.kunci}</dd></div></dl>`}
function renderDemo(){$('#demo').innerHTML=GE.demos[G[S.g].id].view(DM)+`<button class="btn" data-dreset style="justify-self:center;padding:.3em .9em;font-size:.85rem;min-height:40px">Ulang contoh</button>`}
function pickGame(i){S.g=i;DM=GE.demos[G[i].id].init();renderGList();renderGInfo();renderDemo();save()}
$('#glist').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){sfx('select');pickGame(+b.dataset.g)}});
function demoAct(x){const r=GE.demos[G[S.g].id].act(DM,x,renderDemo);if(r===true){sfx('ok');addCoins(1)}else if(r===false)sfx('no');if(!S.gseen.includes(S.g)){S.gseen.push(S.g);renderGList();if(S.gseen.length>=5)unlock('menu');save()}renderDemo()}
$('#demo').addEventListener('click',e=>{if(drag.moved){drag.moved=false;return}if(e.target.closest('[data-dreset]')){DM=GE.demos[G[S.g].id].init();renderDemo();return}const b=e.target.closest('[data-x]');if(!b||b.disabled)return;demoAct(b.dataset.x)});
/* drag and drop for demos that have a [data-drag] item and [data-drop] targets */
const drag={el:null,x:0,y:0,moved:false,over:null};
const dropAt=(x,y)=>{const t=document.elementFromPoint(x,y);return t&&t.closest('#demo [data-drop]')};
$('#demo').addEventListener('pointerdown',e=>{const el=e.target.closest('[data-drag]');if(!el)return;e.preventDefault();drag.el=el;drag.x=e.clientX;drag.y=e.clientY;drag.moved=false;el.setPointerCapture(e.pointerId);el.classList.add('dragging');sfx('select')});
$('#demo').addEventListener('pointermove',e=>{const el=drag.el;if(!el)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;const z=parseFloat(getComputedStyle(el.closest('.wrap')).zoom)||1;el.style.transform=`translate(${dx/z}px,${dy/z}px) rotate(${Math.max(-12,Math.min(12,dx/12))}deg)`;el.style.pointerEvents='none';const t=dropAt(e.clientX,e.clientY);if(t!==drag.over){if(drag.over)drag.over.classList.remove('hot');drag.over=t;if(t)t.classList.add('hot')}el.style.pointerEvents=''});
const endDrag=e=>{const el=drag.el;if(!el)return;drag.el=null;el.style.pointerEvents='none';const t=dropAt(e.clientX,e.clientY);el.style.pointerEvents='';if(drag.over)drag.over.classList.remove('hot');drag.over=null;el.classList.remove('dragging');
 if(t&&drag.moved){el.style.transition='transform .18s';const r=t.getBoundingClientRect(),q=el.getBoundingClientRect(),z=parseFloat(getComputedStyle(el.closest('.wrap')).zoom)||1;el.style.transform=`translate(${(r.left+r.width/2-q.left-q.width/2+(e.clientX-drag.x))/z}px,${(r.top+r.height/3-q.top-q.height/2+(e.clientY-drag.y))/z}px) scale(.35)`;setTimeout(()=>demoAct(t.dataset.drop),170)}
 else{el.style.transition='transform .25s cubic-bezier(.3,1.5,.5,1)';el.style.transform='';setTimeout(()=>{el.style.transition=''},260)}};
$('#demo').addEventListener('pointerup',endDrag);$('#demo').addEventListener('pointercancel',endDrag);
$('#modes').innerHTML=MODES.map(m=>`<div class="mode"><img class="mimg" src="assets/img/mode-${m.id}.svg" alt=""><b>${m.n}</b><span>${m.d}</span></div>`).join('');

/* ---------- lobby+1: CV ---------- */
const CVT=['Perjalanan','Keahlian','Penghargaan','Sertifikasi','Tulisan'],SKIC=['m-proyektor','p-tanya','g-jodoh','p-materi','m-hp','p-tunas'],BK=[['#ff8a94','#d42a4a'],['#6cc4ff','#1f5fe0'],['#ffd84a','#e08a00'],['#6ee36f','#178f3f'],['#b294ff','#6234d6'],['#ffb37a','#e2601a'],['#5fe0d4','#13958e']];
function renderCV(){$('#cvDampak').innerHTML=CV.dampak.map(d=>`<div><b>${d[0]}</b><span>${d[1]}</span></div>`).join('');
 $('#cvTabs').innerHTML=CVT.map((t,i)=>`<button role="tab" data-cvt="${i}" aria-selected="${S.cvT===i}">${t}</button>`).join('');
 let h='';const T=S.cvT;
 if(T===0){const y=CV.jalan[S.cvY]||CV.jalan.at(-1);h=`<div class="tl">${CV.jalan.map((j,i)=>`<button class="tly" data-cvy="${i}" aria-pressed="${S.cvY===i}"><i>${j[0]}</i>${esc(j[1])}</button>`).join('')}</div><div class="tldet"><span class="yr">${y[0]}</span><div><h3>${esc(y[1])}</h3><ul class="roles">${y[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`}
 else if(T===1)h=`<div class="cvgrid">${CV.ahli.map((a,i)=>`<div class="cvcard">${ic(SKIC[i])}<div><b>${esc(a[0])}</b><small>${esc(a[1])}</small></div></div>`).join('')}</div>`;
 else if(T===2)h=`<div class="cvgrid">${CV.juara.map(a=>`<div class="cvcard">${ic('trophy')}<div><b>${esc(a[1])}</b><small>${a[0]} · ${esc(a[2])}</small></div></div>`).join('')}</div>`;
 else if(T===3)h=`<div class="cvgrid">${CV.sert.map(a=>`<div class="cvcard">${ic('star')}<div><b>${esc(a[1])}</b><small>${a[0]} · ${esc(a[2])}</small></div></div>`).join('')}</div>`;
 else h=`<div class="books">${CV.tulis.map((b,i)=>`<div class="book" style="--a:${BK[i%7][0]};--b:${BK[i%7][1]}">${esc(b[0])}<small>${b[1]}</small></div>`).join('')}</div><p class="bookn">${esc(CV.tulis2)}</p>`;
 const nx=cvNextLabel();$('#cvHint').innerHTML=nx?`Tekan <kbd>→</kbd> berikutnya: <b>${esc(nx)}</b>`:'';const body=$('#cvBody');body.innerHTML=h;body.style.animation='none';void body.offsetWidth;body.style.animation='';refit()}
$('#cvTabs').addEventListener('click',e=>{const b=e.target.closest('[data-cvt]');if(b){S.cvT=+b.dataset.cvt;sfx('select');renderCV();save()}});
$('#cvBody').addEventListener('click',e=>{const b=e.target.closest('[data-cvy]');if(b){S.cvY=+b.dataset.cvy;sfx('jump');renderCV();save()}});

/* ---------- YukMain.id ---------- */
const imgFallback=(img)=>{img.addEventListener('error',()=>img.remove(),{once:true})};
function renderYM(){const lg=$('#ymLogo');lg.innerHTML='<img alt="" src="assets/img/ym/logo.webp">';imgFallback($('img',lg));
 $('#ymStats').innerHTML=YM.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
 $('#ymGames').innerHTML=YM.games.map((g,i)=>`<div class="ymg"><div class="th" style="--a:${BK[i%7][0]};--b:${BK[i%7][1]}"><span>${esc(g.n)}</span><img alt="" loading="lazy" src="${g.img}"></div><div class="meta"><b>${esc(g.n)}</b><small>${esc(g.k)} · ${esc(g.f)} · ${g.x}× dimainkan</small></div></div>`).join('');
 $$('#ymGames img').forEach(imgFallback);
 $('#ymFit').innerHTML=YM.fit.map(f=>`<div>${ic(f[0])}<p><b>${esc(f[1])}</b><span>${esc(f[2])}</span></p></div>`).join('')}

/* ---------- level 4: myth or fact ---------- */
/* S.mitos: 'f'/'m' = tebakan peserta, 'x' = jawaban dibuka tanpa tebakan, null = tertutup */
function renderMyths(){const tebak=S.mitos.map((g,i)=>[g,MITOS[i].f]).filter(([g])=>g==='f'||g==='m'),right=tebak.filter(([g,f])=>(g==='f')===f).length;
 $('#mscore').textContent=tebak.length?`Tebakan tepat: ${right} dari ${tebak.length}`:'Belum ada tebakan';
 $('#myths').innerHTML=MITOS.map((m,i)=>{const g=S.mitos[i];if(g==null)return `<div class="myth" data-mk="${i}"><span class="n">${i+1}</span><p class="t">${esc(m.t)}</p><div class="mb"><button class="btn green" data-my="${i}" data-g="f">Fakta</button><button class="btn red" data-my="${i}" data-g="m">Mitos</button></div></div>`;
  const ok=(g==='f')===m.f;return `<div class="myth ${m.f?'fakta':'mitos'}" data-mk="${i}"><span class="n">${i+1}</span><p class="t">${esc(m.t)}</p><div class="verd"><span class="stamp">${m.f?'FAKTA':'MITOS'}</span><p>${g==='x'?'':ok?'Tebakan tepat! ':'Belum tepat. '}${esc(m.w)}</p></div></div>`}).join('')}
function setMyth(i,g){S.mitos[i]=g;if(g==='f'||g==='m'){if((g==='f')===MITOS[i].f){sfx('ok');addCoins(2)}else sfx('no')}else sfx(g?'jump':'select');renderMyths();if(S.mitos.every(x=>x!=null))unlock('mitos');save();refit()}
$('#myths').addEventListener('click',e=>{const b=e.target.closest('[data-my]'),k=e.target.closest('[data-mk]');if(b)setMyth(+b.dataset.my,b.dataset.g);else if(k){const i=+k.dataset.mk;setMyth(i,S.mitos[i]==null?'x':null)}});

/* ---------- level 5: Bloom to mechanic ---------- */
function renderBloom(){$('#bsteps').innerHTML=BLOOM.map((b,i)=>`<button class="stair${S.blSeen.includes(i)?' seen':''}" style="--c:${b.c};--i:${i}" data-bl="${i}" aria-pressed="${S.bl===i}"><b>${b.k}</b>${b.n}</button>`).join('');
 const b=BLOOM[S.bl],d=$('#bdet');d.style.setProperty('--c',b.c);
 d.innerHTML=`<h3><span class="k">${b.k}</span>${b.n}</h3><p class="v">Kata kerja: ${esc(b.v)}</p><div><p class="small" style="margin-bottom:.3rem">Mekanik yang cocok</p><div class="mchips">${b.m.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div><div class="ex2"><b>Tujuan:</b> ${esc(b.tp)}</div><div class="ex2"><b>Game:</b> ${esc(b.g)}</div>`}
$('#bsteps').addEventListener('click',e=>{const b=e.target.closest('[data-bl]');if(!b)return;setBloom(+b.dataset.bl)});
function setBloom(i){S.bl=i;if(!S.blSeen.includes(i))S.blSeen.push(i);sfx('jump');renderBloom();if(S.blSeen.length>=3)unlock('bloom');save();refit()}

/* ---------- level 6: flow and juice ---------- */
const FZ=18;
function flowZone(){const d=S.flow.t-S.flow.k;return d>FZ?'cemas':d<-FZ?'bosan':'flow'}
function renderFlow(){const X=k=>40+k*3.4,Y=t=>225-t*2,{t,k}=S.flow,z=flowZone(),zc=z==='flow'?'#22b14c':z==='cemas'?'#ec3b4b':'#2a6dff';
 const poly=pts=>pts.map(([a,b])=>X(a)+','+Y(b)).join(' ');
 $('#flowSvg').innerHTML=`<rect x="40" y="25" width="340" height="200" rx="10" fill="#f2f6ff"/><polygon points="${poly([[0,FZ],[0,100],[100-FZ,100]])}" fill="#ffd9de"/><polygon points="${poly([[FZ,0],[100,0],[100,100-FZ]])}" fill="#d9e8ff"/><polygon points="${poly([[0,0],[0,FZ],[100-FZ,100],[100,100],[100,100-FZ],[FZ,0]])}" fill="#c9f3d2"/>
 <text x="${X(14)}" y="${Y(80)}" font-family="Fredoka" font-weight="700" font-size="20" fill="#e5304f">Cemas</text><text x="${X(66)}" y="${Y(14)}" font-family="Fredoka" font-weight="700" font-size="20" fill="#2a6dff">Bosan</text><text x="${X(50)}" y="${Y(50)}" font-family="Fredoka" font-weight="700" font-size="22" fill="#178238" text-anchor="middle" transform="rotate(-30 ${X(50)} ${Y(50)})">Zona flow</text>
 <path d="M40 25V225H380" fill="none" stroke="#1b2559" stroke-width="3" stroke-linecap="round"/><text x="210" y="252" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="14" fill="#1b2559">Kemampuan murid →</text><text x="22" y="125" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="14" fill="#1b2559" transform="rotate(-90 22 125)">Tantangan →</text>
 <circle cx="${X(k)}" cy="${Y(t)}" r="16" fill="${zc}" opacity=".25">${RM?'':'<animate attributeName="r" values="12;20;12" dur="1.4s" repeatCount="indefinite"/>'}</circle><circle cx="${X(k)}" cy="${Y(t)}" r="9" fill="${zc}" stroke="#fff" stroke-width="3"/>`;
 $('#fTan').value=t;$('#fKem').value=k;const tx=$('#flowTxt');
 tx.style.setProperty('--zc',z==='flow'?'#22b14c':z==='cemas'?'#ec3b4b':'#2a6dff');
 tx.innerHTML=z==='flow'?'<b>Zona flow!</b> Tantangan pas dengan kemampuan. Naikkan kesulitan sedikit demi sedikit agar murid tetap di sini.':z==='cemas'?'<b>Terlalu sulit: murid cemas lalu menyerah.</b> Turunkan tantangan, mulai dengan level latihan, atau beri petunjuk.':'<b>Terlalu mudah: murid bosan.</b> Naikkan kecepatan, tambah pengecoh, atau beri batas waktu.'}
let wasFlow=false;
['fTan','fKem'].forEach(id=>$('#'+id).addEventListener('input',e=>{S.flow[id==='fTan'?'t':'k']=+e.target.value;const z=flowZone();renderFlow();if(z==='flow'&&!wasFlow){sfx('coin');unlock('flow')}wasFlow=z==='flow';save()}));
function renderJuice(){const b=$('#jToggle');b.setAttribute('aria-pressed',String(S.juice));b.textContent='Juice: '+(S.juice?'nyala':'mati');$('#jList').innerHTML=JUICE.map(x=>`<span>${esc(x)}</span>`).join('');$('#jList').classList.toggle('on',S.juice)}
let jSc=0,jTm=0;
$('#jToggle').onclick=()=>{S.juice=!S.juice;if(S.juice)sfx('coin');renderJuice();save()};
$('#jTry').onclick=()=>{const box=$('#jBox'),btn=$('#jBtn'),sc=$('#jScore');jSc+=10;clearTimeout(jTm);btn.classList.remove('ok');box.classList.remove('juicy');void btn.offsetWidth;btn.classList.add('ok');btn.textContent='Benar!';sc.textContent=jSc;
 if(S.juice){box.classList.add('juicy');sfx('ok');sc.classList.remove('bump');void sc.offsetWidth;sc.classList.add('bump');const f=document.createElement('span');f.className='jfloat';f.textContent='+10';box.append(f);setTimeout(()=>f.remove(),900);
  if(!RM)for(let i=0;i<16;i++){const p=document.createElement('i');p.className='jspark';const a=Math.random()*6.28,r=50+Math.random()*70;p.style.cssText=`left:50%;top:50%;background:${['#ffcd1f','#3ccf6e','#2f6bff','#ff5a6e'][i%4]};--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px`;box.append(p);setTimeout(()=>p.remove(),700)}
  const r=box.getBoundingClientRect();FXL.confetti(30,r.left+r.width/2,r.top+r.height/2)}
 jTm=setTimeout(()=>{btn.classList.remove('ok');box.classList.remove('juicy');btn.textContent='Jawaban: herbivora'},1100)};

/* ---------- level 7: prompt recipe ---------- */
const recipeText=()=>ING.filter((x,i)=>S.ing[i]).map(x=>x.t).join('\n');
function renderIng(){$('#ings').innerHTML=ING.map((x,i)=>`<button class="ing" style="--c:${x.c}" data-ing="${i}" aria-pressed="${!!S.ing[i]}"><i></i>${i+1}. ${x.n}</button>`).join('');
 const on=S.ing.filter(x=>x).length,N=ING.length;$('#recipe').innerHTML=on?ING.map((x,i)=>S.ing[i]?`<span style="--c:${x.c}">${x.t}</span>`:'').join(''):'<p class="empty">Belum ada bahan. Nyalakan minimal satu bahan di atas.</p>';
 $('#meter').innerHTML=ING.map((x,i)=>`<i class="${i<on?'f':''}"></i>`).join('');
 $('#meterTxt').textContent=on===N?'Lengkap: AI tahu persis yang Anda mau.':on>=5?`${on} dari ${N}: hampir lengkap.`:`${on} dari ${N}: AI akan banyak menebak.`;
 const ms=ING.filter((x,i)=>!S.ing[i]);$('#miss').innerHTML=ms.length?ms.slice(0,3).map(x=>`<li><b>Tanpa ${x.n.toLowerCase()}:</b> ${x.m}</li>`).join('')+(ms.length>3?`<li class="lain">Dan ${ms.length-3} bahan lain belum ada: ${ms.slice(3).map(x=>x.n.toLowerCase()).join(', ')}.</li>`:''):'<li><b>Tidak ada bahan yang hilang.</b> Untuk prompt yang jauh lebih detail, pakai formulir di babak Boss.</li>'}
$('#ings').addEventListener('click',e=>{const b=e.target.closest('[data-ing]');if(!b)return;const i=+b.dataset.ing;setIng(i,!S.ing[i])});
function setIng(i,on){S.ing[i]=on?1:0;sfx(on?'coin':'select');renderIng();if(S.ing.every(x=>x))unlock('prompt');save();refit()}
async function copyText(t,el,nama='Prompt'){COPY_OK=Date.now()+3000;try{await navigator.clipboard.writeText(t);FXL.toast('coin',nama+' disalin');return true}catch(e){
 const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}ta.remove();if(ok){FXL.toast('coin',nama+' disalin');return true}
 COPY_OK=Date.now()+60000;if(el){el.classList.add('selok');if(el.select){el.focus();el.select()}else{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r)}}FXL.toast('heart','Teks sudah dipilih. Tekan Ctrl+C untuk menyalin');return false}}
$('#copyRecipe').onclick=()=>copyText(recipeText(),$('#recipe'));

/* ---------- level 5: road ---------- */
function renderRoad(){$('#rst').innerHTML=ROAD.map((r,i)=>`<button class="stn ${i===S.step?'on':i<=S.stepMax?'done':''}" data-s="${i}" aria-label="Pos ${i+1}: ${r.n}"><span class="c">${i+1}</span><span class="l">${r.n}</span></button>`).join('');
 $('#rfill').style.width=(S.step/(ROAD.length-1)*100)+'%';
 const r=ROAD[S.step];$('#rdet').innerHTML=`<div><span class="tag">Pos ${S.step+1} dari ${ROAD.length}, sekitar ${r.t}</span><h3>${r.n}</h3><p class="lead">${r.d}</p>${r.ai?`<ul class="ai3">${AIS.map(a=>`<li><b>${a[0]}:</b> ${a[1]}</li>`).join('')}</ul><p class="small" style="margin-top:.3rem">Nama fitur bisa berubah; versi gratis punya batas pemakaian.</p>`:''}<div class="rnav"><button class="btn" id="rPrev" ${S.step===0?'disabled':''}>Pos sebelumnya</button><button class="btn gold" id="rNext" ${S.step===ROAD.length-1?'disabled':''}>Pos berikutnya</button></div></div><dl class="dl"><div><dt>Hasil di pos ini</dt><dd>${r.h}</dd></div><div><dt>Tips</dt><dd>${r.tip}</dd></div></dl>`;
 placeBuki()}
function placeBuki(){const st=$$('#rst .stn')[S.step],b=$('#roadBuki');if(!st||!b)return;const x=st.offsetLeft+st.offsetWidth/2-b.offsetWidth/2;b.style.transform=`translateX(${x}px)`}
function setStep(i){S.step=Math.max(0,Math.min(ROAD.length-1,i));S.stepMax=Math.max(S.stepMax,S.step);sfx('jump');const b=$('#roadBuki');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');renderRoad();if(S.step===ROAD.length-1)unlock('road');save()}
$('#road').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)setStep(+b.dataset.s)});
$('#rdet').addEventListener('click',e=>{if(e.target.closest('#rPrev'))setStep(S.step-1);if(e.target.closest('#rNext'))setStep(S.step+1)});
new ResizeObserver(()=>placeBuki()).observe($('#road'));

/* ---------- level 6: check and fix ---------- */
function renderScore(){$('#score').innerHTML=CR.map((c,i)=>`<div class="crit"><span>${c.n}</span><span class="stars" role="group" aria-label="${c.n}">${[1,2,3,4,5].map(v=>`<button class="${v<=S.score[i]?'':'off'}" data-c="${i}" data-v="${v}" aria-label="${v} bintang">${ic('star')}</button>`).join('')}</span></div>`).join('');
 const avg=S.score.reduce((a,b)=>a+b,0)/CR.length,gr=avg>=4.5?'S':avg>=3.8?'A':avg>=3?'B':'C';let lo=0;S.score.forEach((v,i)=>{if(v<S.score[lo])lo=i});
 $('#grade').innerHTML=`<b>${gr}</b><div><p style="font-weight:800">${gr==='S'?'Siap dibawa ke kelas!':gr==='A'?'Hampir siap. Satu perbaikan kecil lagi.':gr==='B'?'Bisa dimainkan, tapi perlu dirapikan.':'Perbaiki dulu sebelum dipakai.'} Rata-rata ${avg.toFixed(1)}.</p><p class="small">Perbaiki dulu: ${CR[lo].f}</p></div>`}
$('#score').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;S.score[+b.dataset.c]=+b.dataset.v;sfx('select');renderScore();save()});
function renderFix(){$('#fixes').innerHTML=FX.map((f,i)=>`<button class="fx" data-f="${i}" aria-pressed="${S.fx===i}"><span>${f.n}</span></button>`).join('');
 $('#fxout').innerHTML=S.fx<0?'':`<pre class="code" id="fxPre">${esc(FX[S.fx].t)}</pre><div class="row" style="margin-top:.6rem"><button class="btn gold" id="fxCopy">Salin kalimat ini</button></div>`}
$('#fixes').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;S.fx=+b.dataset.f;sfx('select');renderFix();save()});
$('#fxout').addEventListener('click',async e=>{if(e.target.closest('#fxCopy')){await copyText(FX[S.fx].t,$('#fxPre'));unlock('fix')}});

/* ---------- boss: studio game prompt ---------- */
const FIDS=['mapel','kelas','tp','jenis','tema','gaya','level','materi','umpan','custom'],NUM=['gaya','level','umpan'],HPF=['mapel','kelas','tp','tema','materi'];
const gen=()=>GEN.find(g=>g.id===S.form.jenis)||GEN[0];
(function(){const grp=[];GEN.forEach(g=>{if(!grp.includes(g.g))grp.push(g.g)});$('#f-jenis').innerHTML=grp.map(n=>`<optgroup label="${esc(n)}">${GEN.filter(g=>g.g===n).map(g=>`<option value="${g.id}">${esc(g.n)}</option>`).join('')}</optgroup>`).join('')})();
$('#f-gaya').innerHTML=GAYA.map((t,i)=>`<option value="${i}">${esc(t.n)}</option>`).join('');
$('#f-level').innerHTML=LEVELS.map((t,i)=>`<option value="${i}">${esc(t.n)}</option>`).join('');
$('#f-umpan').innerHTML=UMPAN.map((u,i)=>`<option value="${i}">${esc(u)}</option>`).join('');
function fillForm(){FIDS.forEach(k=>{$('#f-'+k).value=S.form[k]??''});renderModePick();renderFit()}
function renderModePick(){$('#f-mode').innerHTML=MODES.map((m,i)=>`<button type="button" data-m="${i}" aria-pressed="${+S.form.mode===i}">${ic('m-'+m.id)}${m.n}</button>`).join('')}
function renderFit(){$('#f-fit').innerHTML=FIT.map((x,i)=>`<button type="button" data-fit="${i}" aria-pressed="${S.form.fit.includes(i)}" title="${esc(x.p)}">${esc(x.n)}</button>`).join('')}
const filled=()=>HPF.filter(k=>String(S.form[k]).trim()).length;
let lastFilled=-1;
const bossPrompt=()=>GE.prompt.build(S.form);
const curPrompt=()=>S.manual??bossPrompt();
function hitBoss(txt){const b=$('#boss');b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');const d=document.createElement('span');d.className='dmg';d.textContent=txt;b.append(d);setTimeout(()=>d.remove(),900)}
function renderBoss(){const f=S.form,g=gen(),md=MODES[+f.mode]||MODES[0],n=filled();
 const hp=S.bossKO?0:100-n*16;$('#hp').style.width=hp+'%';$('#hpPct').textContent=S.bossKO?'Tumbang!':hp+'%';
 $('#boss').classList.toggle('ko',S.bossKO);$('#bossImg').src='assets/img/'+(S.bossKO?'boss-ko':'boss')+'.svg';
 if(lastFilled>=0&&n>lastFilled&&!S.bossKO){hitBoss('-16');sfx('hit')}lastFilled=n;
 $('#gDesc').innerHTML=`<b>${esc(g.n)}.</b> ${esc(g.p)}`;
 const mt=String(f.materi).trim(),fit=f.fit.map(i=>FIT[i]).filter(Boolean).map(x=>x.n),cu=String(f.custom||'').trim();
 $('#cartLbl').innerHTML=`<h3>${esc(g.n)}: ${esc(f.tema||'tema bebas')}</h3><div class="lbl"><p><b>Layar:</b> 16:9, 1920×1080</p><p><b>Main:</b> ${esc(md.n)}</p><p><b>Gaya:</b> ${esc((GAYA[+f.gaya]||GAYA[0]).n)}</p><p><b>Panjang:</b> ${esc((LEVELS[+f.level]||LEVELS[0]).n)}</p><p class="w"><b>Materi:</b> ${mt?mt.split('\n').filter(x=>x.trim()).length+' butir dari guru':'dibuat AI, diperiksa guru'} · <b>Fitur:</b> ${fit.length?esc(fit.join(', ')):'standar'}${cu?' + instruksi khusus':''}</p></div>`;
 const ct=GE.prompt.catatan(f);$('#bossNote').hidden=!ct.length;$('#bossNote').textContent=ct.join(' ');
 $('#f-tambah').checked=!!f.tambah;$('.bossg .cek').hidden=!mt;
 renderPromptBox()}
function renderPromptBox(){const man=S.manual!=null,t=curPrompt();$('#bossOut').hidden=man;$('#bossEdit').hidden=!man;$('#manNote').hidden=!man;$('#autoBoss').hidden=!man;$('#editBoss').hidden=man;
 $('#pTag').textContent=man?'Prompt manual':'Prompt studio, siap tempel';if(man){if($('#bossEdit').value!==t)$('#bossEdit').value=t}else $('#bossOut').textContent=t;
 $('#pLen').textContent=t.trim().split(/\s+/).length+' kata'}
FIDS.forEach(k=>{$('#f-'+k).addEventListener('input',e=>{S.form[k]=NUM.includes(k)?+e.target.value:e.target.value;renderBoss();save()})});
$('#f-mode').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;S.form.mode=+b.dataset.m;sfx('select');renderModePick();renderBoss();save()});
$('#f-fit').addEventListener('click',e=>{const b=e.target.closest('[data-fit]');if(!b)return;const i=+b.dataset.fit,a=S.form.fit;const j=a.indexOf(i);if(j>=0)a.splice(j,1);else{a.push(i);a.sort((x,y)=>x-y)}sfx(j>=0?'select':'coin');renderFit();renderBoss();save()});
$('#f-tambah').addEventListener('change',e=>{S.form.tambah=e.target.checked;sfx('select');renderBoss();save()});
$('#polesRow').addEventListener('click',async e=>{const b=e.target.closest('[data-pl]');if(!b)return;const p=GE.prompt.poles(S.form)[+b.dataset.pl];await copyText(p.t)});
$('#gacha').onclick=()=>{const r=n=>Math.floor(Math.random()*n);const f=S.form;f.jenis=GEN[r(GEN.length)].id;f.tema=TEMA[r(TEMA.length)];f.gaya=r(GAYA.length);f.umpan=r(UMPAN.length);f.level=r(LEVELS.length);
 const pool=FIT.map((x,i)=>i).sort(()=>Math.random()-.5);f.fit=pool.slice(0,2+r(3)).sort((x,y)=>x-y);fillForm();renderBoss();sfx('coin');save()};
$('#editBoss').onclick=()=>{S.manual=bossPrompt();sfx('select');renderPromptBox();const t=$('#bossEdit');t.focus();t.setSelectionRange(0,0);t.scrollTop=0;save()};
$('#bossEdit').addEventListener('input',e=>{S.manual=e.target.value;$('#pLen').textContent=e.target.value.trim().split(/\s+/).length+' kata';save()});
$('#autoBoss').onclick=()=>{S.manual=null;sfx('select');renderPromptBox();FXL.toast('coin','Prompt kembali mengikuti formulir');save()};
$('#dlBoss').onclick=()=>{const u=URL.createObjectURL(new Blob([curPrompt()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='prompt-game-'+(gen().id)+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)};
$('#copyBoss').onclick=async()=>{await copyText(curPrompt(),S.manual!=null?$('#bossEdit'):$('#bossOut'));if(!S.bossKO){S.bossKO=true;hitBoss('KO!');sfx('hit');setTimeout(()=>{renderBoss();FXL.confetti(140)},350);unlock('boss');save()}};
/* timer */
const T={dur:S.tdur,left:S.tdur,end:0,run:false,h:0};
function tRender(){const l=Math.max(0,Math.ceil(T.left));$('#tTime').textContent=String(Math.floor(l/60)).padStart(2,'0')+':'+String(l%60).padStart(2,'0');$('#tBar').style.width=(T.dur?T.left/T.dur*100:0)+'%';$('#tGo').textContent=T.run?'Jeda':'Mulai';$$('[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.t===T.dur)))}
function tTick(){T.left=(T.end-Date.now())/1000;if(T.left<=0){T.left=0;T.run=false;clearInterval(T.h);sfx('win');FXL.toast('trophy','Waktu praktik habis!');FXL.confetti(80)}tRender()}
$('#tGo').onclick=()=>{if(T.run){T.run=false;clearInterval(T.h);T.left=Math.max(0,(T.end-Date.now())/1000)}else{if(T.left<=0)T.left=T.dur;T.run=true;T.end=Date.now()+T.left*1000;T.h=setInterval(tTick,250)}tRender()};
$('#tReset').onclick=()=>{T.run=false;clearInterval(T.h);T.left=T.dur;S.bossKO=false;lastFilled=-1;renderBoss();tRender();save()};
$$('[data-t]').forEach(b=>b.onclick=()=>{T.run=false;clearInterval(T.h);T.dur=T.left=+b.dataset.t;S.tdur=T.dur;tRender();save()});

/* ---------- end ---------- */
function renderEnd(){$('#endCoin').textContent=S.coins;$('#badges').innerHTML=BD.map(b=>`<div class="badge ${S.badges[b.k]?'':'lock'}">${ic(S.badges[b.k]?'star':'lock')}<div><b>${b.n}</b><small>${b.d}</small></div></div>`).join('')}

/* ---------- controls ---------- */
function sndIcon(){$('#bSnd').innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/>${S.mute?'<path d="M16 9l5 6M21 9l-5 6"/>':'<path d="M16 9c1.5 1.5 1.5 4.5 0 6M19 6c3 3 3 9 0 12"/>'}</svg>`;$('#bSnd').setAttribute('aria-label',S.mute?'Nyalakan efek suara':'Matikan efek suara');A.setMute(S.mute)}
$('#bSnd').onclick=()=>{S.mute=!S.mute;sndIcon();save();sfx('select')};
$('#bMus').onclick=()=>{const on=A.music(!A.musicOn);S.music=on;save();$('#bMus').setAttribute('aria-pressed',String(on))};
function fs(){try{if(document.fullscreenElement)document.exitFullscreen();else{const p=document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>FXL.toast('heart','Layar penuh tidak diizinkan di sini'))}}catch(e){FXL.toast('heart','Layar penuh tidak diizinkan di sini')}}
$('#bFs').onclick=fs;
$('#bPrev').onclick=()=>stepPrev();
$('#bNext').onclick=()=>{if(S.i===0)unlock('start');stepNext()};
const dlgMap=$('#dlgMap');
function openMap(){$('#mapList').innerHTML=SL.map((s,j)=>`<button class="btn${j===S.i?' gold':''}" data-mgo="${j}"><b>${j}</b> ${s.n?'Level '+s.n+': ':''}${s.lv}</button>`).join('');dlgMap.showModal()}
$('#bMap').onclick=openMap;
$('#mClose').onclick=()=>dlgMap.close();
$('#mapList').addEventListener('click',e=>{const b=e.target.closest('[data-mgo]');if(b){dlgMap.close();go(+b.dataset.mgo)}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;if(b.hasAttribute('data-start'))unlock('start');go(+b.dataset.go)});
let tipI=0,tipT=0;
$('#buki').onclick=()=>{const bu=$('#bubble'),k=$('#buki');bu.textContent=TIPS[tipI++%TIPS.length];bu.classList.remove('on');void bu.offsetWidth;bu.classList.add('on');k.classList.remove('jump');void k.offsetWidth;k.classList.add('jump');sfx('jump');clearTimeout(tipT);tipT=setTimeout(()=>bu.classList.remove('on'),5000)};
document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select'))return;if($('dialog[open]')||!$('#gate').classList.contains('off'))return;const k=e.key;if(SL[S.i].id==='main'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&duelKey(e)){e.preventDefault();return}
 if(k==='ArrowRight'||k==='PageDown'){e.preventDefault();stepNext()}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();stepPrev()}else if(k==='Home')go(0);else if(k==='End')go(SL.length-1);else if(k==='f'||k==='F')fs();else if(k==='m'||k==='M')openMap();else if(k==='0')go(0);else if(/^[1-9]$/.test(k)){const j=SL.findIndex(s=>s.n===k);if(j>=0)go(j)}});
addEventListener('hashchange',()=>{const j=SL.findIndex(s=>s.id===location.hash.slice(1));if(j>=0&&j!==S.i)go(j)});

/* ---------- step-by-step next/prev (CV walks through its timeline and tabs first) ---------- */
const cvLast=()=>CV.jalan.length-1;
function cvNextLabel(){if(S.cvT===0&&S.cvY<cvLast())return String(CV.jalan[S.cvY+1][0]);if(S.cvT<CVT.length-1)return CVT[S.cvT+1];return SL[S.i+1]?SL[S.i+1].tab:''}
/* Panah kanan dan kiri menelusuri isi tab dulu, baru pindah tab.
   maju/mundur: true bila masih ada langkah di tab ini. awal/akhir: keadaan saat tab dimasuki dari kiri/kanan. */
const LANGKAH={
 cv:{maju(){if(S.cvT===0&&S.cvY<cvLast()){S.cvY++;sfx('jump')}else if(S.cvT<CVT.length-1){S.cvT++;sfx('select')}else return false;renderCV();save();return true},
  mundur(){if(S.cvT>0){S.cvT--;if(S.cvT===0)S.cvY=cvLast();sfx('select')}else if(S.cvY>0){S.cvY--;sfx('jump')}else return false;renderCV();save();return true},
  awal(){S.cvT=0;S.cvY=0;renderCV()},akhir(){S.cvT=CVT.length-1;renderCV()}},
 unsur:{maju(){const c=S.chest.indexOf(1);if(c>=CH.length-1)return false;setChest(c+1);return true},
  mundur(){const c=S.chest.indexOf(1);if(c<0)return false;setChest(c-1);return true},
  awal(){S.chest=[0,0,0,0];renderChests()},akhir(){S.chest=[0,0,0,1];renderChests()}},
 menu:{maju(){if(S.g>=G.length-1)return false;sfx('select');pickGame(S.g+1);return true},
  mundur(){if(S.g<=0)return false;sfx('select');pickGame(S.g-1);return true},
  awal(){pickGame(0)},akhir(){pickGame(G.length-1)}},
 manfaat:{maju(){const c=S.mitos.findIndex(x=>x==null);if(c<0)return false;setMyth(c,'x');return true},
  mundur(){const c=S.mitos.findLastIndex(x=>x!=null);if(c<0)return false;setMyth(c,null);return true},
  awal(){S.mitos=MITOS.map(()=>null);renderMyths()},akhir(){S.mitos=S.mitos.map(x=>x??'x');renderMyths()}},
 bloom:{maju(){if(S.bl>=BLOOM.length-1)return false;setBloom(S.bl+1);return true},
  mundur(){if(S.bl<=0)return false;setBloom(S.bl-1);return true},
  awal(){S.bl=0;renderBloom()},akhir(){S.bl=BLOOM.length-1;renderBloom()}},
 umpan:{maju(){if(S.fbl>=FB.lv.length-1)return false;setFb(S.fbl+1);return true},
  mundur(){if(S.fbl<=0)return false;setFb(S.fbl-1);return true},
  awal(){S.fbl=0;renderFB()},akhir(){S.fbl=FB.lv.length-1;renderFB()}},
 refleksi:{maju(){if(S.rf>=REFL.length-1)return false;setRf(S.rf+1);return true},
  mundur(){if(S.rf<=0)return false;setRf(S.rf-1);return true},
  awal(){S.rf=0;renderRefl()},akhir(){S.rf=REFL.length-1;renderRefl()}},
 prompt:{maju(){const c=S.ing.findIndex(x=>!x);if(c<0)return false;setIng(c,true);return true},
  mundur(){const c=S.ing.lastIndexOf(1);if(c<0)return false;setIng(c,false);return true},
  awal(){S.ing=ING.map(()=>0);renderIng()},akhir(){S.ing=ING.map(()=>1);renderIng()}},
 alur:{maju(){if(S.step>=ROAD.length-1)return false;setStep(S.step+1);return true},
  mundur(){if(S.step<=0)return false;setStep(S.step-1);return true},
  awal(){S.step=0;renderRoad()},akhir(){S.step=ROAD.length-1;S.stepMax=Math.max(S.stepMax,S.step);renderRoad()}}
};
function langkah(arah){if(busy)return;const L=LANGKAH[SL[S.i].id];if(L&&(arah>0?L.maju():L.mundur()))return;
 const n=S.i+arah,M=SL[n]&&LANGKAH[SL[n].id];if(M)arah>0?M.awal():M.akhir();go(n)}
const stepNext=()=>langkah(1),stepPrev=()=>langkah(-1);

/* ---------- Pakai prompt di Gemini, ChatGPT, Claude ---------- */
$('#aiCards').innerHTML=PAKAI.map(p=>`<div class="panel aic ${p.k}"><div class="aih"><div><h3>${p.n}</h3><small>${esc(p.a)}</small></div><a class="btn" href="https://${p.u}" target="_blank" rel="noopener">Buka</a></div><ol>${p.l.map((x,i)=>`<li><span class="kn">${i+1}</span><span>${x}</span></li>`).join('')}</ol><p class="ainote">${esc(p.c)}</p></div>`).join('');
function renderPakai(){const b=bossOpen();$('#pakaiCopy').textContent=b?'Salin prompt saya':'Buka babak Boss'}
$('#mintaTeks').textContent=MINTA;$('#mintaCopy').onclick=()=>copyText(MINTA,$('#mintaTeks'),'Pesan');
$('#pakaiCopy').onclick=()=>{if(bossOpen())copyText(curPrompt());else go(SL.findIndex(s=>s.id==='boss'))};

/* ---------- Kirim karya: langkah dan video tutor ---------- */
const tv=$('#tutorVid');let musikJeda=false;
$('#kirimSteps').innerHTML=KIRIM.map((k,i)=>{const isi=`<span class="kn">${i+1}</span><span class="klt"><b>${esc(k.n)}</b><span>${esc(k.d)}</span></span>`,m=k.t&&Math.floor(k.t/60)+':'+String(Math.floor(k.t%60)).padStart(2,'0');
 return `<li>${k.t?`<button type="button" data-t="${k.t}" aria-label="${esc(k.n)}. ${esc(k.d)} Putar video dari ${m}">${isi}<span class="kp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${m}</span></button>`:`<div>${isi}</div>`}</li>`}).join('');
function tutorStop(){if(!tv.paused)tv.pause()}
$('#kirimSteps').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const main=()=>{tv.currentTime=+b.dataset.t;tv.play().catch(()=>{})};
 if(tv.readyState)main();else{tv.addEventListener('loadedmetadata',main,{once:true});tv.preload='auto';tv.load()}});
tv.addEventListener('timeupdate',()=>{const t=tv.currentTime+.05,usai=t>=148.4&&t<157;let k=-1;KIRIM.forEach((x,i)=>{if(x.t&&t>=x.t)k=i});if(t>=148.4)k=-1;$$('#kirimSteps li').forEach((l,i)=>l.classList.toggle('on',i===k));$('#kirimUsai').classList.toggle('on',usai)});
/* musik latar berhenti selama video berbunyi, lalu lanjut lagi */
tv.addEventListener('play',()=>{if(A.musicOn){musikJeda=true;A.music(false)}});
tv.addEventListener('pause',()=>{if(tv.seeking||!musikJeda)return;musikJeda=false;if(S.music)A.music(true)});

/* ---------- Taneyan ---------- */
function renderTN(){$('#tnStats').innerHTML=TN.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
 $('#tnJenis').innerHTML=TN.jenis.map(j=>`<div class="tnj"><img alt="" src="assets/img/tn/${j[0]}.webp"><div><b>${esc(j[1])}</b><small>${esc(j[2])}</small></div></div>`).join('');
 const mx=Math.max(...TN.mapel.map(m=>m[1]));$('#tnMapel').innerHTML=TN.mapel.map((m,i)=>`<div class="tnm"><span>${esc(m[0])}</span><div class="tb"><i style="width:${Math.max(3,m[1]/mx*100)}%;animation-delay:${i*60}ms"></i></div><b>${m[1]}</b></div>`).join('');
 $('#tnAlur').innerHTML=TN.alur.map((a,i)=>`<div><span class="tnn">${i+1}</span><p><b>${esc(a[1])}</b><span>${esc(a[2])}</span></p></div>`).join('');
 $('#tnNew').innerHTML=TN.baru.map(b=>`<div class="tnw" style="--c:${b[4]}"><span class="cv">${ic(b[3])}<em>${({rpm:'RPM',video:'Video'})[b[5]]||'MPI'}</em></span><div><b>${esc(b[0])}</b><small>${esc(b[1])} · ${esc(b[2])}</small></div></div>`).join('');
 $$('#s-taneyan img').forEach(imgFallback)}

/* ---------- misi hari ini ---------- */
function renderMisi(){$('#misiMain').textContent=MISI.utama;$('#misiHadiah').innerHTML=MISI.hadiah.map((h,i)=>`<span><i class="hn">${i+1}</i>${ic('chest-open')}${esc(h)}</span>`).join('');
 $('#misiBekal').innerHTML=MISI.bekal.map((b,i)=>`<span><i class="hn">${i+1}</i>${ic(b[0])}${esc(b[1])}</span>`).join('');
 const idx=id=>SL.findIndex(s=>s.id===id);
 $('#misiSub').innerHTML=MISI.sub.map((m,i)=>{const a=idx(m.a),b=idx(m.b),done=S.max>b,now=!done&&S.max>=a;const lv=SL.slice(a,b+1).map(s=>s.n?'Level '+s.n:s.tab);
  return `<div class="msub ${done?'done':now?'now':''}" style="--i:${i}"><span class="mno">${done?'✓':i+1}</span>${ic(m.ic)}<div><b>${esc(m.n)}</b><p>${esc(m.t)}</p><small>${lv[0]}${lv.length>1?' sampai '+lv.at(-1):''}</small></div><span class="mst">${done?'Tuntas':now?'Sedang':'Belum'}</span></div>`}).join('')}

/* ---------- level 7: motivation tanks ---------- */
const MVO=(()=>{let a,t=0;do{a=[...MOTIV.keys()].sort(()=>Math.random()-.5);t++}while(t<200&&a.filter((v,j)=>MOTIV[v].k===j%3).length>2);return a})();
function renderMotiv(){const cnt=NEED.map((n,k)=>S.mv.filter(i=>MOTIV[i].k===k).length);
 $('#mvTanks').innerHTML=NEED.map((n,k)=>`<div class="tank" style="--c:${n.c}">${ic(n.ic)}<div class="tk"><i style="height:${cnt[k]/3*100}%"></i><b>${cnt[k]}/3</b></div><h3>${n.n}</h3><p>${n.d}</p></div>`).join('');
 $('#mvCards').innerHTML=MVO.map(i=>{const m=MOTIV[i];const on=S.mv.includes(i),n=NEED[m.k];return `<button class="mvc${on?' on':''}" data-mv="${i}" aria-pressed="${on}" style="--c:${n.c}"><span>${esc(m.n)}</span><small>${on?'Mengisi: '+n.n:'Pasang fitur'}</small></button>`}).join('');
 $('#mvScore').textContent=`Fitur terpasang: ${S.mv.length} dari ${MOTIV.length}`}
$('#mvCards').addEventListener('click',e=>{const b=e.target.closest('[data-mv]');if(!b)return;const i=+b.dataset.mv;if(S.mv.includes(i)){S.mv=S.mv.filter(x=>x!==i);sfx('select')}else{S.mv.push(i);sfx('coin');addCoins(1)}renderMotiv();if(S.mv.length===MOTIV.length)unlock('motiv');save()});

/* ---------- level 8: feedback levels ---------- */
function renderFB(){const L=FB.lv[S.fbl];
 $('#fbLv').innerHTML=FB.lv.map((l,i)=>`<button data-fb="${i}" aria-pressed="${S.fbl===i}"><i>${i+1}</i>${esc(l.n)}</button>`).join('');
 $('#fbScreen').innerHTML=`<p class="fq">${esc(FB.q)}</p><div class="fans"><span class="no">${esc(FB.a)} ✗</span><span>Anorganik</span></div><div class="fbub l${S.fbl}">${ic(S.fbl===2?'c-umpan':'heart')}<p>${esc(L.t)}</p></div>`;
 $('#fbBar').style.width=L.m+'%';$('#fbWhy').innerHTML=`<b>${esc(L.n)}:</b> ${esc(L.w)}`;
 $('#fbCiri').innerHTML=FB.ciri.map((c,i)=>`<div><span>${i+1}</span><p><b>${esc(c[0])}</b>${esc(c[1])}</p></div>`).join('');
 $('#fbPrompt').textContent=FB.prompt}
$('#fbLv').addEventListener('click',e=>{const b=e.target.closest('[data-fb]');if(!b)return;setFb(+b.dataset.fb)});
function setFb(i){S.fbl=i;if(!S.fbSeen.includes(i))S.fbSeen.push(i);sfx(i===2?'ok':'select');renderFB();if(S.fbSeen.length>=3)unlock('umpan');save();refit()}
$('#fbCopy').onclick=()=>copyText(FB.prompt,$('#fbPrompt'));

/* ---------- level 9: reflection cycle ---------- */
function renderRefl(){const P=[[200,70],[330,200],[200,330],[70,200]];
 let o=`<circle cx="200" cy="200" r="130" fill="none" stroke="#dbe4fb" stroke-width="14"/>`;
 [45,135,225,315].forEach(a=>{const r=a*Math.PI/180;o+=`<path d="M-11 -11L8 0L-11 11Z" fill="#9aaee6" transform="translate(${200+130*Math.cos(r)} ${200+130*Math.sin(r)}) rotate(${a+90})"/>`});
 o+=`<text x="200" y="192" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#1b2559">5 menit</text><text x="200" y="222" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="15" fill="#4f5a8a">sesudah bermain</text>`;
 REFL.forEach((r,i)=>{const [x,y]=P[i],on=S.rf===i,seen=S.rfSeen.includes(i);o+=`<g class="rfn${on?' on':''}" data-rf="${i}" tabindex="0" role="button" aria-label="${r.n}"><circle cx="${x}" cy="${y}" r="${on?52:46}" fill="${seen?r.c:'#fff'}" stroke="${r.c}" stroke-width="6"/><use href="#i-${r.ic}" x="${x-17}" y="${y-30}" width="34" height="34"/><text x="${x}" y="${y+24}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="${seen?'#fff':'#1b2559'}">${r.n}</text></g>`});
 $('#rfSvg').innerHTML=o;const r=REFL[S.rf];const d=$('#rfDet');d.style.setProperty('--c',r.c);
 d.innerHTML=`<span class="tag" style="background:${r.c}">Langkah ${S.rf+1} dari 4</span><h3>${esc(r.n)}: ${esc(r.s)}</h3><p class="lead" style="color:var(--ink)">${esc(r.d)}</p><p class="small" style="margin-top:.5rem">${S.rf===0?'Yang dilakukan':'Pertanyaan pemantik untuk guru'}</p><ul class="rfq">${r.q.map(q=>`<li>${esc(q)}</li>`).join('')}</ul><div class="row" style="margin-top:.6rem"><button class="btn gold" data-rfn>${S.rf<3?'Langkah berikutnya':'Ulang dari Main'}</button></div>`
 const K=KASUS;$('#rfCase').style.setProperty('--c',r.c);$('#rfCase').innerHTML=`<span class="tag gold">Studi kasus</span><div class="kgame">${ic(K.ic)}<div><b>${esc(K.g)}</b><small>${esc(K.m)}</small></div></div><p class="kctx">${esc(K.k)}</p><p class="small">Langkah ${S.rf+1}: ${esc(r.n)}</p><div class="kchat">${K.s[S.rf].map((x,i)=>`<div class="kb ${x[0]==='Murid'?'m':x[0]==='Guru'?'g':'n'}" style="--d:${i*120}ms"><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join('')}</div>`}
function setRf(i){S.rf=i;if(!S.rfSeen.includes(i))S.rfSeen.push(i);sfx('jump');renderRefl();if(S.rfSeen.length>=4)unlock('refleksi');save();refit()}
$('#rfSvg').addEventListener('click',e=>{const g=e.target.closest('[data-rf]');if(g)setRf(+g.dataset.rf)});
$('#rfSvg').addEventListener('keydown',e=>{const g=e.target.closest('[data-rf]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();setRf(+g.dataset.rf)}});
$('#rfDet').addEventListener('click',e=>{if(e.target.closest('[data-rfn]'))setRf((S.rf+1)%4)});

/* ---------- settings password ---------- */
const PWH='fb661b2987b2b7d7817d90b61cfb3d4b5e236d150385eaafb162df943f98d571';
async function pwOk(v){try{return await sha(v)===PWH}catch(e){return false}}
$('#pwForm').addEventListener('submit',async e=>{e.preventDefault();const v=$('#pwIn').value;if(await pwOk(v)){try{sessionStorage.setItem('ge-set-ok','1')}catch(x){}PW=v;if(API){$('#pwOk').disabled=true;const r=await apiPost({aksi:'masuk',sandi:v});$('#pwOk').disabled=false;if(r&&r.ok)KODE=r.code||'';else FXL.toast('heart','Spreadsheet belum tersambung. Isian tetap bisa diubah, simpan saat ada internet.')}$('#dlgPw').close();sfx('coin');openSet()}else{sfx('no');$('#pwErr').textContent='Kata sandi salah.';const f=$('#pwIn');f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');f.select()}});
$('#pwCancel').onclick=()=>$('#dlgPw').close();

/* ---------- boss access code ---------- */
const norm=v=>String(v||'').trim().toLowerCase();
const bossOpen=()=>{try{return localStorage.getItem('ge-boss-ok')===(SET.codeHash||DS.codeHash)}catch(e){return false}};
function bossGate(){const lock=$('#bossLock'),open=bossOpen();lock.hidden=open;$('#s-boss').classList.toggle('locked',!open);if(!open&&SL[S.i].id==='boss'){T.run=false;clearInterval(T.h);tRender();$('#bossCodeErr').textContent='';setTimeout(()=>$('#bossCodeIn').focus(),500)}}
$('#bossLockForm').addEventListener('submit',async e=>{e.preventDefault();const f=$('#bossCodeIn'),v=norm(f.value);if(!v)return;
 let h=await sha(v);if(h!==SET.codeHash&&API){await pullSet(true)}
 if(h===SET.codeHash){try{localStorage.setItem('ge-boss-ok',h)}catch(x){}f.value='';sfx('win');FXL.confetti(90);bossGate()}else{sfx('no');$('#bossCodeErr').textContent='Kode belum tepat. Tanyakan ke narasumber.';f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');f.select()}});

/* ---------- boot ---------- */
function renderAll(){applySet();renderPoll();renderCV();renderYM();renderTN();renderMisi();renderMotiv();renderFB();renderRefl();renderQuiz();renderChests();drawLoop();pickGame(S.g);renderMyths();renderBloom();wasFlow=flowZone()==='flow';renderFlow();renderJuice();renderIng();renderRoad();renderScore();renderFix();fillForm();lastFilled=-1;renderBoss();T.dur=T.left=S.tdur;tRender();bossGate();sndIcon();renderHud();renderTabs();renderEnd()}
function boot(d){if(d&&typeof d==='object'&&Object.keys(d).length){Object.assign(S,d);fixState()}
 /* setiap kali halaman dibuka atau dimuat ulang, presentasi mulai lagi dari tab Mulai (lencana dan skor tetap) */
 const hot=d&&typeof d==='object'&&Object.keys(d).length;if(!hot){S.i=0;S.cvT=0;S.cvY=0;S.step=0}
 renderAll();show(S.i)}
/* ---------- fit every slide to the screen (no scrolling on laptop/projector) ---------- */
let fitting=false,fitRaf=0;
function fit(){const sl=$('.slide.on');if(!sl)return;const w=$('.wrap',sl);if(!w||w.classList.contains('s0'))return;fitting=true;
 w.style.zoom='';w.style.minHeight='';w.style.maxWidth='';
 if(innerWidth<760||innerHeight<420){fitting=false;return}
 w.style.minHeight='0';w.style.maxWidth='none';const H=sl.clientHeight;const ok=z=>{w.style.zoom=z;return w.getBoundingClientRect().height<=H-6};
 let lo,hi,best;if(ok(1)){lo=1;hi=1.3;best=1}else{lo=.5;hi=1;best=.5}
 for(let k=0;k<8;k++){const m=(lo+hi)/2;if(ok(m)){best=m;lo=m}else hi=m}
 w.style.zoom=best;fitting=false}
function refit(){cancelAnimationFrame(fitRaf);fitRaf=requestAnimationFrame(fit)}
addEventListener('resize',refit);
const roFit=new ResizeObserver(()=>{if(!fitting)refit()});$$('.slide .wrap').forEach(w=>roFit.observe(w));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(refit);

/* ---------- entry gate: offer fullscreen ---------- */
function closeGate(){$('#gate').classList.add('off');if(S.music&&!A.musicOn){const on=A.music(true);$('#bMus').setAttribute('aria-pressed',String(on))}refit()}
$('#gateFs').onclick=()=>{sfx('coin');try{const p=document.documentElement.requestFullscreen();if(p&&p.then)p.then(()=>setTimeout(refit,300)).catch(()=>FXL.toast('heart','Layar penuh tidak diizinkan di sini. Tekan F11.'))}catch(e){FXL.toast('heart','Layar penuh tidak diizinkan di sini. Tekan F11.')}closeGate()};
$('#gateGo').onclick=()=>{sfx('select');closeGate()};
document.addEventListener('fullscreenchange',()=>setTimeout(refit,200));

window.claude?.hot?.snapshot?.(()=>S);
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data??{});
if(API){pullSet(true);setInterval(()=>pullSet(true),120000);addEventListener('online',()=>pullSet(true))}

/* ---------- angka langsung dari yukmain.id dan Taneyan ----------
   Saat ada internet, angka di tab YukMain.id dan Taneyan diambil dari backend kedua situs
   (Google Apps Script, hanya dibaca). Tanpa internet, dipakai angka terakhir yang tersimpan,
   atau angka di js/data.js. */
const LIVE_YM='https://script.google.com/macros/s/AKfycbx7Kd_Eat9YE2BjxBLUdI6uhHNTqsJYU04agQCUD9JUFDJR8bdWnpRkAF2zIwO6nM5EBg/exec';
const LIVE_TN='https://script.google.com/macros/s/AKfycbwOKGgqA0y3Galj6_1OWnY_ilLy6Xp_0FHI-LxJPwgfF8g3vM3HiHaTcqxnR2iNhESp/exec';
const KL='ge-live-v1';
const nf=n=>Number(n||0).toLocaleString('id-ID');
const MAPI={'Matematika':['g-hitung','#2f9bff'],'IPAS':['g-sortir','#22b14c'],'Pendidikan Pancasila':['c-sukarela','#ec3b4b'],'Bahasa Indonesia':['g-jodoh','#f6a400'],'Bahasa Inggris':['g-tebak','#7a5cff'],'PJOK':['g-balap','#ff7a1a'],'Pendidikan Agama':['g-kunci','#12a39a'],'Koding dan KA':['g-urutan','#3a4ed8'],'Seni':['g-roda','#e0479e']};
function liveYM(j){const a=(j&&j.data||[]).filter(g=>g&&g.id&&!g.sembunyi);if(!a.length)return null;
 const u=f=>new Set(a.map(f).filter(Boolean)).size,st=j.settings||{};
 return [[nf(a.length),'karya tayang'],[nf(u(g=>String(g.creator||'').trim().toLowerCase())),'kreator'],[nf(u(g=>{const m=String(g.mapel||'').trim().toLowerCase();return m!=='umum'?m:''})),'mapel'],[nf(st.pengunjung_unik),'pengunjung unik']]}
function liveTN(j){const d=j&&j.data||{},t=(d.karya||[]).filter(k=>k&&k.status==='terbit');if(!t.length)return null;
 const g=k=>k.guru||{},st=d.statistik||{};
 const stats=[[nf(t.length),'karya terbit'],[nf(new Set(t.map(k=>k.kreator||(g(k).nama+'|'+g(k).sekolah).toLowerCase())).size),'guru kontributor'],[nf(t.reduce((s,k)=>s+Math.max(0,(+k.dilihat||0)-(+k.dipakai||0)),0)),'kali karya dipakai'],[nf(st.pengunjung),'pengunjung']];
 const jenis=TN.jenis.map(x=>{const n=t.filter(k=>k.jenis===x[0].replace('jenis-','')).length;return [x[0],x[1],n?nf(n)+' karya terbit':'menunggu karya pertama']});
 const m={};t.forEach(k=>{if(k.mapel)m[k.mapel]=(m[k.mapel]||0)+1});
 const mapel=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8);
 const baru=t.slice().sort((a,b)=>(+b.tglTerbit||0)-(+a.tglTerbit||0)).slice(0,4).map(k=>{const c=MAPI[k.mapel]||['g-kuis','#2a6dff'];return [String(k.judul||''),k.mapel||'',k.kelas||'',c[0],c[1],k.jenis]});
 return {stats,jenis,mapel,baru}}
function applyLive(L){if(!L)return;if(L.ym)YM.stats=L.ym;if(L.tn)Object.assign(TN,L.tn);try{renderYM();renderTN();refit()}catch(e){}}
async function getJSON(u){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);try{const r=await fetch(u,{signal:ac.signal,cache:'no-store'});return r.ok?await r.json():null}catch(e){return null}finally{clearTimeout(tm)}}
async function pullLive(){if(navigator.onLine===false)return;
 const [a,b]=await Promise.all([getJSON(LIVE_YM),getJSON(LIVE_TN)]);
 let old={};try{old=JSON.parse(localStorage.getItem(KL)||'{}')}catch(e){}
 const ya=liveYM(a),tb=liveTN(b);if(!ya&&!tb)return;
 const L={t:Date.now(),ym:ya||old.ym,tn:tb||old.tn};
 try{localStorage.setItem(KL,JSON.stringify(L))}catch(e){}
 applyLive(L)}
try{applyLive(JSON.parse(localStorage.getItem(KL)||'null'))}catch(e){}
pullLive();setInterval(pullLive,10*60000);addEventListener('online',pullLive);

/* ---------- perlindungan ringan: tanpa klik kanan, salin, atau pintasan lihat sumber ----------
   Menyalin tetap bisa lewat tombol Salin (prompt) dan di kolom isian. */
let COPY_OK=0;
const editable=t=>t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]');
document.addEventListener('contextmenu',e=>{if(!editable(e.target))e.preventDefault()});
['copy','cut'].forEach(n=>document.addEventListener(n,e=>{if(editable(e.target)||Date.now()<COPY_OK)return;e.preventDefault()},true));
document.addEventListener('dragstart',e=>{const t=e.target;if(t&&(t.tagName==='IMG'||t.tagName==='A'||t.nodeType===3))e.preventDefault()},true);
document.addEventListener('selectstart',e=>{if(!editable(e.target)&&!(e.target.closest&&e.target.closest('.selok'))&&Date.now()>=COPY_OK)e.preventDefault()},true);
document.addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
 const dev=k==='f12'||(c&&e.shiftKey&&['i','j','c','k','m'].includes(k))||(e.metaKey&&e.altKey&&['i','j','c','u'].includes(k))||(c&&!e.shiftKey&&['u','s','p'].includes(k));
 const cp=c&&!e.shiftKey&&['c','x','a'].includes(k)&&!editable(e.target)&&Date.now()>=COPY_OK;
 if(dev||cp){e.preventDefault();e.stopPropagation()}},true);
/* kode QR: klik untuk memperbesar */
(()=>{const d=$('#dlgQr');if(!d)return;
 const qs='img[src*="assets/img/qr-"],#presQr';
 const mark=()=>$$(qs).forEach(i=>{if(i.closest('#dlgQr'))return;i.classList.add('qrzoom');i.tabIndex=0;i.setAttribute('role','button');i.title='Klik untuk memperbesar'});
 mark();
 const open=i=>{const u=i.dataset.cap||(i.alt.match(/menuju\s+(\S+)/)||[])[1]||'';$('img',d).src=i.src;$('img',d).alt=i.alt;$('.qrzurl',d).textContent=u;d.showModal()};
 document.addEventListener('click',e=>{const i=e.target.closest(qs);if(i&&!i.closest('#dlgQr')){e.preventDefault();e.stopPropagation();open(i)}},true);
 document.addEventListener('keydown',e=>{const i=e.target.closest&&e.target.closest(qs);if(i&&!i.closest('#dlgQr')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();open(i)}},true);
 d.addEventListener('click',()=>d.close());
})();
})();
