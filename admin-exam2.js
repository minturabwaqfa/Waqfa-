async function exTab(){
 const [C,Q,A]=await Promise.all([sb.from('exams').select('*').eq('id',1).single(),sb.from('exam_questions').select('lang'),sb.from('exam_attempts').select('*')]);
 const c=C.data||{},qs=Q.data||[],nm=qs.filter(x=>x.lang==='ml').length,n=qs.length-nm,rows=A.data||[],fin=rows.filter(r=>r.finished_at).sort((a,b)=>(b.score||0)-(a.score||0)),run=rows.filter(r=>!r.finished_at);
 const card=r=>`<div class=cm><b>${esc(r.cert_name||r.name)}</b>${r.cert_name&&r.cert_name!==r.name?` <small>(${esc(r.name)})</small>`:''}${r.lang==='ml'?' <small>Malayalam</small>':''}<p class=meta>${r.finished_at?`${r.score} / ${r.total} points (${r.total?Math.round(r.score*100/r.total):0}%), grade ${r.grade||'none'}`:'In progress'}<br>Time used: ${mm(r.used_sec)}, pauses used: ${r.pauses}, ${r.finished_at?'finished '+D(r.finished_at):'started '+D(r.started_at)}</p><button class=link onclick="exDel('${r.id}')">Reset (allow a new attempt)</button></div>`;
 T().innerHTML=`<div class=card><h2>Exam settings</h2><p class=meta>The exam is <b>${c.is_open?'OPEN':'CLOSED'}</b>. English: ${n} questions (${n*(c.pts||2)} points). Malayalam: ${nm} questions.</p>
 <label>Title</label><input id=xt value="${esc(c.title||'')}"><label>Minutes</label><input id=xm type=number min=1 value=${c.duration_min||90}><label>Points per question</label><input id=xp type=number min=1 value=${c.pts||2}><label>Pauses allowed</label><input id=xq type=number min=0 value=${c.max_pauses??3}>
 <label>Test account name (can take the exam while it is closed)</label><input id=xn value="${esc(c.test_name||'')}" placeholder="your learner name, or leave empty">
 <button onclick="exSave(${!c.is_open})">${c.is_open?'Save and close the exam':'Save and open the exam'}</button><button onclick="exSave(${!!c.is_open})">Save only</button><p id=xs class=meta></p></div>
 <div class=card><h2>Exam questions</h2><p class=meta>Pasting questions replaces the ones saved for that language. Leave a box empty to keep what is saved.</p><label>English</label><textarea id=xz rows=8 placeholder="1. Question text&#10;A) option&#10;B) option&#10;C) option&#10;D) option&#10;Answer: B"></textarea><label>Malayalam (same questions, same order)</label><textarea id=xy rows=8></textarea><p id=xv class=meta></p><button onclick=exCheck()>Check</button><button onclick=exQs()>Save questions</button></div>
 <div class=card><h2>${fin.length} finished, ${run.length} in progress</h2></div>`+fin.map(card).join('')+(run.length?'<h3>In progress</h3>'+run.map(card).join(''):'')}
function exCheck(){$('#xv').textContent=`English: ${parse($('#xz').value).length} questions. Malayalam: ${parse($('#xy').value).length} questions.`}
async function exSave(open){const q=$('#xq').value,o={title:$('#xt').value.trim()||'Exam',duration_min:+$('#xm').value||90,pts:+$('#xp').value||2,max_pauses:q===''?3:Math.max(0,+q),test_name:$('#xn').value.trim()||null,is_open:open};
 const {error}=await sb.from('exams').update(o).eq('id',1);$('#xs').textContent=error?'Failed: '+error.message:'Saved.';if(!error)setTimeout(exTab,700)}
async function exQs(){const en=parse($('#xz').value),ml=parse($('#xy').value),m=$('#xv');if(!en.length&&!ml.length){m.textContent='No questions found.';return}
 if(en.length&&ml.length&&en.length!==ml.length&&!confirm(`English has ${en.length} and Malayalam has ${ml.length}. They should match so marks are fair. Save anyway?`))return;
 const {count}=await sb.from('exam_attempts').select('id',{count:'exact',head:true});
 if(count&&!confirm('Some people have already started. Changing the questions will change their marks. Continue?'))return;
 for(const [L,arr] of [['en',en],['ml',ml]]){if(!arr.length)continue;await sb.from('exam_questions').delete().eq('lang',L);
  const {error}=await sb.from('exam_questions').insert(arr.map((x,k)=>({lang:L,position:k,q:x.q,options:Array.from(x.options,v=>v||''),answer:x.answer})));
  if(error){m.textContent='Failed: '+error.message;return}}
 if(ml.length)await sb.from('exams').update({has_ml:true}).eq('id',1);
 m.textContent=`Saved. English ${en.length}, Malayalam ${ml.length}.`;setTimeout(exTab,900)}
