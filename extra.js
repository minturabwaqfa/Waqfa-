document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'.sw{display:flex;gap:10px;align-items:center;margin:10px 0;font-weight:700}.sw input{width:22px;height:22px;margin:0}'}));
async function board(){
 const [a,h]=await Promise.all([sb.from('attempts').select('learner_id,name,score,created_at'),sb.rpc('hidden_ids')]);
 const hid=h.data||[],data=a.data||[],off=hid.includes(me.id);
 const mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));const m={};
 data.forEach(r=>{if(hid.includes(r.learner_id)||r.score*10<30||(per==='week'&&new Date(r.created_at)<mon))return;const o=m[r.learner_id]??={id:r.learner_id,n:r.name,p:0,t:r.created_at};o.p+=r.score*10;if(r.created_at>o.t)o.t=r.created_at});
 const rows=Object.values(m).sort((a,b)=>b.p-a.p||(a.t<b.t?-1:1));rows.forEach((r,k)=>r.r=k+1);
 const mine=rows.find(r=>r.id===me.id),up=mine&&rows[mine.r-2],myp=data.filter(r=>r.learner_id===me.id).reduce((s,r)=>s+r.score*10,0);
 const crown='<svg class=crown viewBox="0 0 40 28"><path d="M3 24L1 6l10 8 9-12 9 12 10-8-2 18z" fill="#ffd23f" stroke="#c98f1e" stroke-width="2" stroke-linejoin="round"/></svg>';
 const pod=[1,0,2].map((k,j)=>{const r=rows[k];return r?`<div class="pd p${k+1}" style="animation-delay:${j*.15}s">${k===0?crown:''}<div class=pn>${esc(r.n)}</div><div class=pp data-v=${r.p}>0</div><div class=bk>${r.r}</div></div>`:'<div class=pd></div>'}).join('');
 const li=(r,k)=>`<li class="${r.id===me.id?'me':''}" style="animation-delay:${k*.06}s"><i>${r.r}</i><span>${esc(r.n)}</span><b>${r.p}</b></li>`;
 const you=off?`You are hidden from the scoreboard. Your points: <b>${myp}</b>. Only you can see this.`:mine?(mine.r===1?`You are leading with <b>${mine.p}</b> points!`:`You are <b>#${mine.r}</b> with <b>${mine.p}</b> points. ${up.p===mine.p?`Level with ${esc(up.n)}, who got there first.`:`${up.p-mine.p} more to pass ${esc(up.n)}.`}`):'Score at least 30 points in a quiz to join the scoreboard.';
 $('#tb').innerHTML=`<div class=tabs><button class="${per==='all'?'on':''}" onclick="per='all';board()">All-time</button><button class="${per==='week'?'on':''}" onclick="per='week';board()">This week</button></div><label class=sw><input type=checkbox ${off?'':'checked'} onchange="toggleBoard(this)">Show me on the scoreboard</label><div class=you>${you}</div>`+(rows.length?`<div class=pod>${pod}</div>${rows.length>3?`<p class=h>Top 5</p><ol class="lb t5">${rows.slice(3,5).map(li).join('')}</ol>`:''}${rows.length>5?`<ol class=lb>${rows.slice(5).map((r,k)=>li(r,k)).join('')}</ol>`:''}`:'<p>No one is on the scoreboard yet.</p>');
 document.querySelectorAll('[data-v]').forEach(e=>{const v=+e.dataset.v,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/900);e.textContent=Math.round(v*k);if(k<1)requestAnimationFrame(f)})(t0)})}
async function toggleBoard(cb){const want=cb.checked,p=prompt('Enter your 4-digit PIN to confirm');if(p===null){cb.checked=!want;return}
 const {data}=await sb.rpc('set_board',{p_name:me.name,p_pin:p.trim(),p_show:want});
 if(!data||!data.ok){alert(data&&data.error==='locked'?'Too many tries. Please wait 15 minutes.':'That PIN is not correct.');cb.checked=!want;return}
 board()}
let dpr=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dpr=e;addTip()});
function addTip(){if(matchMedia('(display-mode: standalone)').matches||navigator.standalone||localStorage.wm_tip||$('#tip')||!$('#sr'))return;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 const d=document.createElement('div');d.id='tip';d.className='card';d.style.cssText='margin:0 0 12px;padding:10px 14px;font-size:.9rem';
 d.innerHTML=(dpr?'<button onclick="instApp()">Add to home screen</button>':ios?'Tip: tap Share, then <b>Add to Home Screen</b> to open this like an app.':'Tip: open your browser menu and choose <b>Add to Home screen</b> to open this like an app.')+' <button class=link onclick="localStorage.wm_tip=1;this.parentNode.remove()">Hide</button>';
 $('#sr').before(d)}
async function instApp(){dpr.prompt();await dpr.userChoice;dpr=null;localStorage.wm_tip=1;$('#tip')?.remove()}
const _home=home;home=function(){_home.apply(this,arguments);addTip()};
/* ===== EXAM: paste this at the very bottom of extra.js ===== */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`#frz{position:fixed;inset:0;z-index:20;display:grid;place-items:center;text-align:center;background:radial-gradient(circle at 50% 40%,rgba(255,250,243,.85),rgba(190,160,130,.95));backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);animation:frost .9s ease-out both}#frz::before{content:'';position:absolute;inset:0;background:repeating-conic-gradient(rgba(255,255,255,.35) 0 2deg,transparent 2deg 20deg);-webkit-mask:radial-gradient(circle,transparent 12%,#000 75%);mask:radial-gradient(circle,transparent 12%,#000 75%)}@keyframes frost{from{clip-path:circle(0% at 50% 50%)}to{clip-path:circle(150% at 50% 50%)}}.fz{position:relative;background:#fffaf3;border:2px solid #fff;border-radius:24px;padding:24px;margin:20px;box-shadow:0 0 40px rgba(255,255,255,.8)}.mw{position:relative;width:200px;height:200px;margin:10px auto;display:grid;place-items:center}.mw::before{content:'';position:absolute;inset:-30px;border-radius:50%;background:repeating-conic-gradient(rgba(243,196,106,.55) 0 8deg,transparent 8deg 24deg);-webkit-mask:radial-gradient(circle,#000 45%,transparent 72%);mask:radial-gradient(circle,#000 45%,transparent 72%);animation:spin 12s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.medal{position:relative;width:150px;height:150px;border-radius:50%;display:grid;place-items:center;font-size:4rem;font-weight:800;color:#fff;background:radial-gradient(circle at 35% 30%,#fff7c2,#f3c46a 55%,#b9822a);box-shadow:0 0 0 8px #fff3c9,0 0 60px 20px rgba(224,168,74,.6);animation:mp 1s both}@keyframes mp{from{transform:scale(0) rotate(-180deg)}}`}));
let xs=null,xTok=localStorage.wm_exam||null,xQ=[],xI=0,xAt=0,xTm=null,xBt=null,inRoom=false,xBusy=false,xChk=false;
const RX=(f,a)=>sb.rpc(f,a).then(r=>r.data);
const mmss=t=>{t=Math.max(0,Math.floor(t));return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
const xLeft=()=>xs.limit-xs.used-((xs.started&&!xs.paused&&!xs.finished)?(performance.now()-xAt)/1000:0);
function xSync(s){if(s.questions)xQ=s.questions;xs={...xs,...s,questions:undefined};xAt=performance.now()}
$('#nav').insertAdjacentHTML('beforeend','<a href="#/e">Exam</a>');
const _route=route;
route=function(){const v=location.hash.split('/')[1];
 if(v==='e'||inRoom||(xTok&&!xChk)){xChk=true;scene('');$('#nav').hidden=inRoom;window.scrollTo(0,0);if(inRoom&&location.hash!=='#/e')history.replaceState(null,'','#/e');return xPage()}
 _route()};
async function xPage(){app.innerHTML='<div class=card>Loading...</div>';
 if(xTok){const s=await RX('exam_state',{p_token:xTok,p_full:true});if(s&&s.ok)return xShow(s);xTok=null;localStorage.removeItem('wm_exam')}
 const {data:c}=await sb.from('exams').select('*').eq('id',1).single();xIntro(c)}
function xShow(s){xs=null;xSync(s);if(s.finished){inRoom=false;$('#nav').hidden=false;return xResult()}
 inRoom=true;$('#nav').hidden=true;xI=s.answered;xRoom()}
function xIntro(c){inRoom=false;$('#nav').hidden=false;const d=c?c.duration_min:90;
 app.innerHTML=`<div class=card><h2>${esc(c?c.title:'Exam')}</h2>${c&&c.is_open?'':'<p class=meta>The exam is not open yet. If you already started it, enter your PIN to continue or to see your result.</p>'}<p><b>Are you ready?</b></p><ul><li>You have ${d} minutes. The clock starts when you answer the first question.</li><li>Each question can be answered once. You cannot go back.</li><li>You can pause up to ${c?c.max_pauses:3} times. Leaving the app also counts as a pause.</li><li>Each question is worth ${c?c.pts:2} points. A certificate is given for 50% and above.</li><li>You have one attempt.</li></ul><input id=xp type=password inputmode=numeric maxlength=4 placeholder="Your 4-digit PIN"><p id=xe class=err></p><button onclick=xGo()>I am ready, start</button></div>`}
async function xGo(){const p=$('#xp').value.trim(),e=$('#xe');if(!/^\d{4}$/.test(p)){e.textContent='Enter your 4-digit PIN.';return}
 e.textContent='One moment...';const s=await RX('exam_start',{p_name:me.name,p_pin:p});
 if(!s||!s.ok){e.textContent=s&&s.error==='closed'?'The exam is not open yet.':'That PIN is not correct.';return}
 xTok=s.token;localStorage.wm_exam=xTok;xShow(s)}
function xRoom(){clearInterval(xTm);clearInterval(xBt);const q=xQ[xI];if(!q)return xBeat();
 app.innerHTML=`<div class=card><div class=row><b id=xt style="font-size:1.4rem">${mmss(xLeft())}</b><span class=meta>Question ${xI+1} of ${xQ.length}</span></div><p class=meta>${xs.started?`Pauses left: ${xs.max-xs.pauses}`:'The clock starts when you answer the first question.'}</p><h3>${esc(q.q)}</h3>${q.options.map((o,k)=>`<button class=opt data-k=${k}>${esc(o)}</button>`).join('')}${xs.started?'<p><button class=link onclick="xPause()">Pause</button></p>':''}</div>`;
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>xPick(+b.dataset.k,q));
 if(xs.paused)return xFreeze();xRun()}
function xRun(){clearInterval(xTm);clearInterval(xBt);
 xTm=setInterval(()=>{const t=$('#xt');if(!t)return;const l=xLeft();t.textContent=mmss(l);if(l<=0){clearInterval(xTm);xBeat()}},1000);
 xBt=setInterval(xBeat,10000)}
async function xBeat(){const s=await RX('exam_state',{p_token:xTok,p_full:false});if(!s||!s.ok)return;xSync(s);if(s.finished)return xResult();if(s.paused)xFreeze()}
async function xPick(k,q){if(xBusy)return;xBusy=true;app.querySelectorAll('.opt').forEach(b=>b.disabled=true);
 const r=await RX('exam_answer',{p_token:xTok,p_qid:q.id,p_choice:k});xBusy=false;
 if(!r||r.ok===false){if(r&&r.error==='paused')xFreeze();else xRoom();return}
 xSync(r);if(r.finished)return xResult();xI++;xRoom()}
async function xPause(){const r=await RX('exam_act',{p_token:xTok,p_act:'pause'});if(r&&r.ok){xSync(r);if(r.paused)xFreeze()}}
function xFreeze(){clearInterval(xTm);clearInterval(xBt);let f=$('#frz');if(!f){f=document.createElement('div');f.id='frz';document.body.appendChild(f)}
 const n=xs.max-xs.pauses;f.innerHTML=`<div class=fz><h2>Exam paused</h2><p>The clock is stopped.<br>${n} pause${n===1?'':'s'} left.</p><button onclick="xResume()">Resume</button></div>`}
async function xResume(){const r=await RX('exam_act',{p_token:xTok,p_act:'resume'});if(r&&r.ok){xSync(r);$('#frz')?.remove();xRoom()}}
document.addEventListener('visibilitychange',async()=>{if(!inRoom||!xTok||!xs)return;
 if(document.hidden){clearInterval(xTm);clearInterval(xBt);if(xs.started&&!xs.paused)fetch(CFG.URL+'/rest/v1/rpc/exam_act',{method:'POST',keepalive:true,headers:{apikey:CFG.KEY,'Content-Type':'application/json'},body:JSON.stringify({p_token:xTok,p_act:'leave'})})}
 else{const s=await RX('exam_state',{p_token:xTok,p_full:false});if(!s||!s.ok)return;xSync(s);if(s.finished)return xResult();if(s.paused)xFreeze();else xRun()}});
function xResult(){inRoom=false;clearInterval(xTm);clearInterval(xBt);$('#frz')?.remove();$('#nav').hidden=false;const s=xs,pct=s.total?Math.round(s.score*100/s.total):0;
 app.innerHTML=`<div class=card style="text-align:center"><h2>Exam finished</h2>${s.grade?`<div class=mw><div class=medal>${s.grade}</div></div><p><b>Masha Allah!</b></p>`:''}<h2>${s.score} / ${s.total} points</h2><p class=meta>${pct}% &middot; Time used ${mmss(s.used)}</p><p>${s.grade?`Grade ${s.grade}`:'No certificate this time. JazakAllahu khairan for taking part.'}</p><div id=cert></div></div>`;
 if(s.grade){xCert();celebrate();setTimeout(celebrate,1500)}}
function xCert(){const s=xs,b=$('#cert');
 if(!s.cert){b.innerHTML=`<p>Type your full name as it should appear on your certificate. You can set it only once.</p><input id=cn maxlength=60 value="${esc(me.name)}"><p id=ce class=err></p><button onclick="xName()">Create my certificate</button>`;return}
 drawCert(s).then(u=>{b.innerHTML=`<img src="${u}" alt="Certificate" style="max-width:100%;border-radius:12px;box-shadow:0 6px 18px rgba(138,90,59,.3)"><a class=go href="${u}" download="certificate.png">Download certificate</a><p class=meta>Only you can see this certificate. On an iPhone, press and hold the picture to save it.</p>`})}
async function xName(){const n=$('#cn').value.trim();if(n.length<2){$('#ce').textContent='Please type your full name.';return}
 const r=await RX('exam_cert',{p_token:xTok,p_name:n});if(r&&r.ok){xSync(r);xCert()}else $('#ce').textContent='Could not save. Please try again.'}
async function drawCert(s){await Promise.all([document.fonts.load('60px Amiri'),document.fonts.load('800 50px Nunito'),document.fonts.load('30px Nunito')]);
 const c=document.createElement('canvas');c.width=1600;c.height=1130;const x=c.getContext('2d');
 x.fillStyle='#fffaf3';x.fillRect(0,0,1600,1130);x.strokeStyle='#b07d4f';x.lineWidth=14;x.strokeRect(40,40,1520,1050);x.strokeStyle='#e0a84a';x.lineWidth=4;x.strokeRect(66,66,1468,998);
 x.textAlign='center';const T=(t,y,f,col)=>{x.font=f;x.fillStyle=col;x.fillText(t,800,y)};
 T('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',170,'64px Amiri','#8a5a3b');
 T('CERTIFICATE OF COMPLETION',265,'800 56px Nunito','#4a3426');
 T('This certificate is proudly presented to',335,'30px Nunito','#8d7360');
 let fs=84;x.font=`800 ${fs}px Nunito, Amiri`;while(x.measureText(s.cert).width>1150&&fs>34){fs-=4;x.font=`800 ${fs}px Nunito, Amiri`}
 x.fillStyle='#b07d4f';x.fillText(s.cert,800,445);x.fillStyle='#e0a84a';x.fillRect(450,470,700,4);
 const W=(t,y)=>{x.font='32px Nunito';x.fillStyle='#4a3426';let l='',yy=y;t.split(' ').forEach(w=>{const n=l?l+' '+w:w;if(x.measureText(n).width>1180){x.fillText(l,800,yy);yy+=46;l=w}else l=n});x.fillText(l,800,yy)};
 W('In recognition of successfully completing the study and assessment of the first 20 Ayahs of Surah Al-Baqarah, through Tafsir Al-Muyassar.',555);
 W("This certificate acknowledges their commitment, dedication, and effort in studying the meanings and explanations of the Noble Qur'an.",690);
 W("May Allah grant them beneficial knowledge, righteous deeds, and steadfastness upon the Qur'an.",820);
 T('بَارَكَ اللَّهُ فِيهِمْ',925,'56px Amiri','#8a5a3b');
 const d=new Date(s.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
 x.font='28px Nunito';x.fillStyle='#4a3426';[['Issued by: وقفة مع آية',330],['Organized by: Min Turab',800],['Date: '+d,1270]].forEach(([t,px])=>x.fillText(t,px,1020));
 const g=x.createRadialGradient(1360,240,10,1360,240,90);g.addColorStop(0,'#fff7c2');g.addColorStop(1,'#d9a13b');x.fillStyle=g;x.beginPath();x.arc(1360,240,85,0,7);x.fill();
 x.fillStyle='#fff';x.font='800 70px Nunito';x.fillText(s.grade,1360,265);x.font='800 18px Nunito';x.fillText('GRADE',1360,296);
 return c.toDataURL('image/png')}
