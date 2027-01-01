/* exam2.js: ice freeze, still medal, language choice, new certificate fonts */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`#frz{display:grid;place-items:center;overflow:hidden;background:linear-gradient(155deg,#aee4ff 0%,#62b9ea 40%,#8fd0f5 65%,#d8f3ff 100%);box-shadow:inset 0 0 90px 36px rgba(255,255,255,.92);backdrop-filter:none;-webkit-backdrop-filter:none;animation:iceIn .9s cubic-bezier(.2,.7,.2,1) both}#frz::before{display:none}@keyframes iceIn{from{clip-path:circle(0% at 50% 100%)}to{clip-path:circle(160% at 50% 100%)}}#frz>svg{position:absolute;inset:0;width:100%;height:100%}#frz .cr path{fill:none;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;animation:crk .5s ease-out forwards}@keyframes crk{to{stroke-dashoffset:0}}#frz.brk{animation:shat .45s ease-in forwards}@keyframes shat{to{transform:scale(1.25);opacity:0;filter:blur(6px)}}.fz{background:rgba(255,255,255,.86);box-shadow:0 10px 30px rgba(40,110,170,.35)}.mw::before{display:none}`}));
const CR=['M50 45L38 33L41 22L30 10L32 0','M50 45L63 35L60 22L72 12L70 0','M50 45L35 55L22 52L10 62L0 60','M50 45L58 60L52 72L64 85L60 100','M50 45L72 52L85 48L100 56','M38 33L26 30L16 38','M63 35L78 30L90 36','M52 72L40 80L30 94','M35 55L30 70L18 78'];
const ICE='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="0,0 35,0 18,45" fill="rgba(255,255,255,.22)"/><polygon points="100,0 100,40 70,18" fill="rgba(255,255,255,.18)"/><polygon points="0,100 0,60 30,80" fill="rgba(40,120,190,.14)"/><polygon points="100,100 65,100 88,70" fill="rgba(255,255,255,.22)"/><g class="cr">'+CR.map((d,i)=>`<path pathLength="1" d="${d}" transform="translate(.5 .7)" style="stroke:#3a80b8;stroke-width:6;animation-delay:${.35+i*.07}s"/>`).join('')+CR.map((d,i)=>`<path pathLength="1" d="${d}" style="stroke:#fff;stroke-width:2.6;animation-delay:${.35+i*.07}s"/>`).join('')+'</g></svg>';
function xFreeze(){clearInterval(xTm);clearInterval(xBt);let f=$('#frz');if(f&&f.dataset.i)return;if(f)f.remove();
 f=document.createElement('div');f.id='frz';f.dataset.i=1;document.body.appendChild(f);const n=xs.max-xs.pauses;
 f.innerHTML=ICE+`<div class=fz><h2>Exam paused</h2><p>The clock is frozen at <b>${mmss(xLeft())}</b>.<br>${n} pause${n===1?'':'s'} left.</p><button onclick="xResume()">Break the ice and resume</button></div>`}
async function xResume(){const r=await RX('exam_act',{p_token:xTok,p_act:'resume'});if(r&&r.ok){xSync(r);const f=$('#frz');if(f){f.classList.add('brk');setTimeout(()=>{f.remove();xRoom()},450)}else xRoom()}}
let xLang='en';
function xL(l){xLang=l;$('#xl-en').classList.toggle('on',l==='en');$('#xl-ml').classList.toggle('on',l==='ml')}
function xIntro(c){inRoom=false;$('#nav').hidden=false;const d=c?c.duration_min:90;
 app.innerHTML=`<div class=card><h2>${esc(c?c.title:'Exam')}</h2>${c&&c.is_open?'':'<p class=meta>The exam is not open yet. If you already started it, enter your PIN to continue or to see your result.</p>'}<p><b>Are you ready?</b></p><ul><li>You have ${d} minutes. The clock starts when you answer the first question.</li><li>Each question can be answered once. You cannot go back.</li><li>You can pause up to ${c?c.max_pauses:3} times. Leaving the app also counts as a pause.</li><li>Each question is worth ${c?c.pts:2} points. A certificate is given for 50% and above.</li><li>You have one attempt.</li></ul>${c&&c.has_ml?'<p><b>Choose your exam language.</b> You cannot change it once the exam starts.</p><div class=lg><button id=xl-en class=on onclick="xL(\'en\')">English</button><button id=xl-ml onclick="xL(\'ml\')">മലയാളം</button></div>':''}<input id=xp type=password inputmode=numeric maxlength=4 placeholder="Your 4-digit PIN"><p id=xe class=err></p><button onclick=xGo()>I am ready, start</button></div>`;xLang='en'}
async function xGo(){const p=$('#xp').value.trim(),e=$('#xe');if(!/^\d{4}$/.test(p)){e.textContent='Enter your 4-digit PIN.';return}
 e.textContent='One moment...';const s=await RX('exam_start',{p_name:me.name,p_pin:p,p_lang:xLang});
 if(!s||!s.ok){e.textContent=s&&s.error==='closed'?'The exam is not open yet.':'That PIN is not correct.';return}
 xTok=s.token;localStorage.wm_exam=xTok;xShow(s)}
const _xr=xRoom;xRoom=function(){_xr();app.classList.toggle('ml',xs.lang==='ml')};
const _xres=xResult;xResult=function(){app.classList.remove('ml');_xres()};
const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Great+Vibes&display=swap';
const fReady=new Promise(r=>{fl.onload=r;fl.onerror=r});document.head.appendChild(fl);
async function drawCert(s){await fReady;await Promise.all([document.fonts.load('700 50px Cinzel'),document.fonts.load('italic 30px "Playfair Display"'),document.fonts.load('30px "Playfair Display"'),document.fonts.load('90px "Great Vibes"'),document.fonts.load('60px Amiri')]);
 const c=document.createElement('canvas');c.width=1600;c.height=1130;const x=c.getContext('2d');
 x.fillStyle='#fffaf3';x.fillRect(0,0,1600,1130);x.strokeStyle='#b07d4f';x.lineWidth=14;x.strokeRect(40,40,1520,1050);x.strokeStyle='#e0a84a';x.lineWidth=4;x.strokeRect(66,66,1468,998);
 x.textAlign='center';const T=(t,y,f,col)=>{x.font=f;x.fillStyle=col;x.fillText(t,800,y)};
 T('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',170,'64px Amiri','#8a5a3b');
 T('CERTIFICATE OF COMPLETION',268,'700 54px Cinzel','#4a3426');
 T('This certificate is proudly presented to',338,'italic 32px "Playfair Display"','#8d7360');
 let fs=120;x.font=`${fs}px "Great Vibes", Amiri`;while(x.measureText(s.cert).width>1150&&fs>40){fs-=4;x.font=`${fs}px "Great Vibes", Amiri`}
 x.fillStyle='#b07d4f';x.fillText(s.cert,800,455);x.fillStyle='#e0a84a';x.fillRect(450,482,700,4);
 const W=(t,y)=>{x.font='32px "Playfair Display"';x.fillStyle='#4a3426';let l='',yy=y;t.split(' ').forEach(w=>{const n=l?l+' '+w:w;if(x.measureText(n).width>1180){x.fillText(l,800,yy);yy+=46;l=w}else l=n});x.fillText(l,800,yy)};
 W('In recognition of successfully completing the study and assessment of the first 20 Ayahs of Surah Al-Baqarah, through Tafsir Al-Muyassar.',565);
 W("This certificate acknowledges their commitment, dedication, and effort in studying the meanings and explanations of the Noble Qur'an.",700);
 W("May Allah grant them beneficial knowledge, righteous deeds, and steadfastness upon the Qur'an.",830);
 T('بَارَكَ اللَّهُ فِيهِمْ',930,'56px Amiri','#8a5a3b');
 const d=new Date(s.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
 x.font='28px "Playfair Display"';x.fillStyle='#4a3426';[['Issued by: وقفة مع آية',330],['Organized by: Min Turab',800],['Date: '+d,1270]].forEach(([t,px])=>x.fillText(t,px,1020));
 const g=x.createRadialGradient(1360,240,10,1360,240,90);g.addColorStop(0,'#fff7c2');g.addColorStop(1,'#d9a13b');x.fillStyle=g;x.beginPath();x.arc(1360,240,85,0,7);x.fill();
 x.fillStyle='#fff';x.font='700 70px Cinzel';x.fillText(s.grade,1360,265);x.font='700 18px Cinzel';x.fillText('GRADE',1360,296);
 return c.toDataURL('image/png')}
