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
