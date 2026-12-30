document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'.tabs{flex-wrap:wrap}.tabs button{min-width:30%}'}));
const _hm=home;
home=function(){_hm();const b=document.createElement('button');b.textContent='Exam';b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));exTab()};document.querySelector('.tabs').insertBefore(b,$('#lo'))};
const mm=t=>{t=Math.floor(t||0);return Math.floor(t/60)+'m '+String(t%60).padStart(2,'0')+'s'};
async function exTab(){
 const [C,Q,A]=await Promise.all([sb.from('exams').select('*').eq('id',1).single(),sb.from('exam_questions').select('id',{count:'exact',head:true}),sb.from('exam_attempts').select('*')]);
 const c=C.data||{},n=Q.count||0,rows=A.data||[],fin=rows.filter(r=>r.finished_at).sort((a,b)=>(b.score||0)-(a.score||0)),run=rows.filter(r=>!r.finished_at);
 const card=r=>`<div class=cm><b>${esc(r.cert_name||r.name)}</b>${r.cert_name&&r.cert_name!==r.name?` <small>(${esc(r.name)})</small>`:''}<p class=meta>${r.finished_at?`${r.score} / ${r.total} points (${r.total?Math.round(r.score*100/r.total):0}%), grade ${r.grade||'none'}`:'In progress'}<br>Time used: ${mm(r.used_sec)}, pauses used: ${r.pauses}, ${r.finished_at?'finished '+D(r.finished_at):'started '+D(r.started_at)}</p><button class=link onclick="exDel('${r.id}')">Reset (allow a new attempt)</button></div>`;
 T().innerHTML=`<div class=card><h2>Exam settings</h2><p class=meta>The exam is <b>${c.is_open?'OPEN':'CLOSED'}</b>. ${n} questions, ${n*(c.pts||2)} points in total.</p>
 <label>Title</label><input id=xt value="${esc(c.title||'')}"><label>Minutes</label><input id=xm type=number min=1 value=${c.duration_min||90}><label>Points per question</label><input id=xp type=number min=1 value=${c.pts||2}><label>Pauses allowed</label><input id=xq type=number min=0 value=${c.max_pauses??3}>
 <button onclick="exSave(${!c.is_open})">${c.is_open?'Save and close the exam':'Save and open the exam'}</button><button onclick="exSave(${!!c.is_open})">Save only</button><p id=xs class=meta></p></div>
 <div class=card><h2>Exam questions</h2><p class=meta>${n} saved. Pasting new questions replaces all of them.</p><textarea id=xz rows=10 placeholder="1. Question text&#10;A) option&#10;B) option&#10;C) option&#10;D) option&#10;Answer: B"></textarea><p id=xv class=meta></p><button onclick=exCheck()>Check</button><button onclick=exQs()>Save questions</button></div>
 <div class=card><h2>${fin.length} finished, ${run.length} in progress</h2></div>`+fin.map(card).join('')+(run.length?'<h3>In progress</h3>'+run.map(card).join(''):'')}
function exCheck(){$('#xv').textContent=parse($('#xz').value).length+' questions found.'}
async function exSave(open){const q=$('#xq').value,o={title:$('#xt').value.trim()||'Exam',duration_min:+$('#xm').value||90,pts:+$('#xp').value||2,max_pauses:q===''?3:Math.max(0,+q),is_open:open};
 const {error}=await sb.from('exams').update(o).eq('id',1);$('#xs').textContent=error?'Failed: '+error.message:'Saved.';if(!error)setTimeout(exTab,700)}
async function exQs(){const qs=parse($('#xz').value),m=$('#xv');if(!qs.length){m.textContent='No questions found.';return}
 const {count}=await sb.from('exam_attempts').select('id',{count:'exact',head:true});
 if(count&&!confirm('Some people have already started. Changing the questions will change their marks. Continue?'))return;
 if(!confirm(`Replace all exam questions with these ${qs.length}?`))return;
 await sb.from('exam_questions').delete().gt('id',0);
 const {error}=await sb.from('exam_questions').insert(qs.map((x,k)=>({position:k,q:x.q,options:Array.from(x.options,v=>v||''),answer:x.answer})));
 m.textContent=error?'Failed: '+error.message:`Saved ${qs.length} questions.`;if(!error)setTimeout(exTab,900)}
async function exDel(id){if(confirm('Reset this attempt? They can take the exam again from the start.')){await sb.from('exam_attempts').delete().eq('id',id);exTab()}}
