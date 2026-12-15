/* All scenarios use fictional data. No network, storage or system writes. */
(() => {
'use strict';
const $=id=>document.getElementById(id), m=JSON.parse($('copy').textContent);
const words=k=>m[k].split('/'), fill=(k,...a)=>m[k].replace(/\{(\d+)\}/g,(_,i)=>a[i]);
const num=x=>`<bdi dir="ltr">${x}</bdi>`, sum=xs=>xs.reduce((a,b)=>a+b,0);
const hours=h=>fill('hours',num(h)), pct=h=>num((h*12.5)+'%');
const screen=$('screen'), lang=document.documentElement.lang;
const caseKeys=['tasks','output','audit','sample','weight'];
const preventKeys=['improve','erp'];
const tags=[...caseKeys,...preventKeys,'brief'];
const a=(key,label)=>`<a href="#${key}" class="next">${label} <span aria-hidden="true">↗</span></a>`;
const buttons=(key,items,current)=>`<div class="choices">${items.map((x,i)=>`<button type="button" data-${key}="${i}" aria-pressed="${i===current}">${x}</button>`).join('')}</div>`;
const note=(title,detail,cls='')=>`<div class="note ${cls}"><b>${title}</b>${detail}</div>`;
const stat=(label,number)=>`<div class="measure"><span>${label}</span><strong>${number}</strong></div>`;
const heading=(s,t)=>`<h2 class="area-title">${s}</h2><p class="intro">${t}</p>`;
const linkTabs=(keys,labels,active)=>`<nav class="casenav">${keys.map((key,i)=>`<a aria-current="${i===active?'page':'false'}" href="#${key}">${labels[i]}</a>`).join('')}</nav>`;
const palette=['#1264d8','#00a8d2','#168370','#7954b1','#b76c0b','#35465a'];
const cases=[
 {work:[[4,6,3],[2,4,4]],shares:[[0,45],[0,35],[1,20]]},
 {work:[[3,6,4],[1,5,3]],shares:[[0,20],[0,60],[1,20]]},
 {work:[[3,4,3],[2,7,4]],shares:[[0,40],[0,20],[1,40]]},
 {work:[[1,4,0,[1,2,5,6]],[2,4,0,[0,3,4,7]],[1,5,0,[0,1,2,3,6]],[2,5,0,[0,1,2,3,4]],[1,4,0,[1,2,4,5]]],shares:[[0,15],[1,15],[2,15],[3,25],[4,20],[5,10]]},
 {work:[[2,7,5],[1,4,3]],shares:[[0,30],[0,30],[1,25],[2,15]]}
];
const initial=c=>({day:0,accepted:false,times:[0,1,3,5,7],checked:c.shares.map(()=>true),person:0});
const states=cases.map(initial);
const route=()=>tags.includes(location.hash.slice(1))?location.hash.slice(1):'tasks';
const who=k=>[...words('roles'+k),words('senders')[k]+' R'];
const credit=k=>who(k).map((_,id)=>sum(cases[k].shares.map(([owner,w],j)=>owner===id&&states[k].checked[j]?w:0)));
const legend=(entries)=>`<div class="legend">${entries.map(([label,c])=>`<span style="--c:${c}">${label}</span>`).join('')}</div>`;
const slots=[9,10,11,13,14,15,16,17], hour=x=>String(x).padStart(2,'0')+':00';
function collisions(s){
 return cases[3].work.map(([len,,,busy],i)=>{
   const start=s.times[i];
   if(busy.some(t=>t>=start&&t<start+len))return m.overlap;
   if(i>0&&start<s.times[i-1]+cases[3].work[i-1][0])return m.order;
   return '';
 });
}
function workload(k){
 const s=states[k], c=cases[k], names=who(k), schedule=k===3;
 let blocked=false,body='',caption='';
 if(schedule){
  const issues=collisions(s);
  blocked=issues.some(Boolean);
  body=legend([[m.busy,'#b6cad9'],[m.ask,'#1264d8'],[m.clash,'#b63721']]);
  body+=c.work.map(([len,prev,,busy],i)=>{
    const x=s.times[i], task=words('outputs3')[i];
    const options=slots.map((h,j)=>j+len<=8&&h+len===slots[j+len-1]+1?`<option value="${j}" ${x===j?'selected':''}>${hour(h)}–${hour(h+len)}</option>`:'').join('');
    const timeline=slots.map((h,j)=>{
      const active=j>=x&&j<x+len;
      return `<span class="slot ${active?(issues[i]?'over':'mine'):(busy.includes(j)?'busy':'')}">${h}</span>`;
    }).join('');
    return `<div class="process"><div class="procname">${i+1}. ${task}<small>${names[i]} · ${num(prev*12.5+'% → '+(prev+len)*12.5+'%')}</small></div>
     <select data-time="${i}" dir="ltr" aria-label="${task}" ${s.accepted?'disabled':''}>${options}</select>
     <div class="slots" aria-hidden="true" dir="ltr">${timeline}</div>${issues[i]?`<span class="conflict">${issues[i]}</span>`:''}</div>`;
  }).join('');
  caption=blocked?(s.times[2]===3?m.hint:m.fix):m.free;
 }else{
  const idx=s.day+1;
  body=`<div class="days">${words('days').map((d,i)=>`<button data-day="${i}" aria-pressed="${s.day===i}" ${s.accepted?'disabled':''}>${d}</button>`).join('')}</div>`;
  body+=c.work.map((w,i)=>{
   const old=w[idx],after=old+w[0],extra=Math.max(0,after-8);
   if(extra>0){blocked=true;caption=fill('tooMuch',names[i],extra)}
   return `<div class="work"><div class="apart"><h3>${names[i]}</h3><div class="rate" dir="ltr">${pct(old)} → <strong class="${extra?'risk':''}">${pct(after)}</strong></div></div>
    <div class="bar" aria-hidden="true"><i class="old" style="width:${old/12*100}%"></i><i class="plus" style="width:${(w[0]-extra)/12*100}%"></i><i class="extra" style="width:${extra/12*100}%"></i><i class="cut"></i></div>
    <div class="soft">${m.busy} ${hours(old)} + ${m.ask} ${hours(w[0])}</div></div>`;
  }).join('');
  body+=legend([[m.busy,'#97a9ba'],[m.ask,'#1264d8'],[m.excess,'#df5235'],[m.cap,'#132c42']]);
  if(!blocked)caption=m.okLoad;
 }
 return `<section class="box" id="workload"><span class="kicker">01 · ${m.pre}</span><h2>${schedule?m.pickTime:m.loadHead}</h2>
  <p class="sub">${schedule?m.sequence:m.loadIntro}</p>${body}<div class="note ${blocked?'warn':s.accepted?'ok':''}" role="status">${s.accepted?(schedule?m.scheduled:m.accepted):caption}</div>
  <div class="act">${blocked&&!schedule?`<button class="btn" id="move">${words('days')[1]}</button>`:''}<button class="btn" id="accept" ${blocked?'disabled':''}>${s.accepted?m.change:schedule?m.confirm:m.accept}</button></div></section>`;
}
function results(k){
 const s=states[k],persons=who(k),scores=credit(k),verified=sum(scores);
 const split=scores.map((v,i)=>v?`<i style="--c:${palette[i]};width:${v}%"></i>`:'').join('');
 const members=persons.map((p,i)=>`<div class="member"><div class="who"><i style="--c:${palette[i]}"></i><span>${p}${i===persons.length-1?' · '+m.requester:''}</span></div><strong>${num(scores[i]+'%')}</strong></div>`).join('');
 return `<section class="box" id="credit"><span class="kicker">02 · ${m.post}</span><h2>${m.creditHead}</h2><p class="sub">${m.creditNote}</p>
 <div class="bigbar draft" aria-hidden="true">${split}</div>${members}<p class="rule">${m['why'+k]}</p>
 <div class="evidence"><div class="mini"><h3>${m.review}</h3><button id="verify" class="textbtn">${verified===100?m.none:m.all}</button></div>
 ${cases[k].shares.map(([owner,w],j)=>`<label class="proof"><input type="checkbox" data-proof="${j}" ${s.checked[j]?'checked':''}><span><span class="line1">${words('outputs'+k)[j]}</span><span class="line2">${persons[owner]}</span></span><span class="percent ${s.checked[j]?'':'un'}">${s.checked[j]?'':m.pending+' '}${num(w+'%')}</span></label>`).join('')}
 <div class="credit" aria-live="polite"><span>${m.verified} <strong>${num(verified+'%')}</strong></span><span>${m.pending} <strong>${num((100-verified)+'%')}</strong></span></div><p class="sub">${m.keep}</p></div></section>`;
}
function personal(k,download=false){
 const s=states[k],p=s.person,people=who(k),scores=credit(k),id=people[p],task=words('titles')[k];
 const owned=cases[k].shares.flatMap(([owner,w],j)=>owner===p?[[words('outputs'+k)[j],s.checked[j]?w:0,s.checked[j]?m.verified:m.pending]]:[]);
 if(download){
   const prefix=[m.sim,'TT-0'+(k+1),task,words('senders')[k],id];
   const rows=[...owned.map(([o,v,f])=>[...prefix,o,v+'%',f]),[...prefix,m.share,scores[p]+'%',m.record]];
   const csv=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
   const el=document.createElement('a');
   const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}));
   el.href=url;el.download=`Team_Tasks_0${k+1}_${p}_${lang}_example.csv`;document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);return;
 }
 const items=owned.filter(t=>t[1]).map(t=>t[0]+' '+num(t[1]+'%')).join(' · ');
 return `<section class="box sheet"><div class="apart"><h2>${m.record}</h2><div class="flex"><select id="person" aria-label="${m.record}">${people.map((n,i)=>`<option value="${i}" ${p===i?'selected':''}>${n}</option>`).join('')}</select><button class="btn white" id="save">${m.save}</button></div></div>
 <div class="slip" aria-live="polite"><div><span class="label">TT-0${k+1} · ${task}</span><b>${id}</b></div><div><span class="label">${m.verified}</span><b>${items||(owned.length?m.noProof:m.history)}</b></div><div class="merit"><span class="label">${m.share}</span><b>${num(scores[p]+'%')}</b></div></div></section>`;
}
function taskPanel(k){
 const amounts=credit(k),work=cases[k].work;
 return heading(m.teamTitle,m.teamIntro)+linkTabs(caseKeys,words('cases'),k)+
 `<div class="banner"><div><div class="ind"><span>${words('senders')[k]}</span> <span>${lang==='ar'?'←':'→'} ${words('recipients')[k]}</span></div><h2>${words('titles')[k]}</h2></div><div class="measures">
 ${stat(m.requested,hours(sum(work.map(w=>w[0]))))}${stat(m.requester,num(amounts.at(-1)+'%'))}${stat(m.others,num(sum(amounts.slice(0,-1))+'%'))}</div></div>`+
 (k===1||k===4?`<div class="bridge">${a(k===1?'improve':'erp',k===1?m.feedLink:m.patternHead)}</div>`:'')+
 `<div class="cards">${workload(k)}${results(k)}</div>`+personal(k)+`<div class="bridge">${a(k===4?'erp':'improve',m.improve)}</div>`;
}


// Shift state is independent of the task and gap examples.
let brief={mode:1,condition:1,recount:null,done:127}, timer=0;
const time=mins=>num(`${Math.floor((840+mins)/60)}:${String((840+mins)%60).padStart(2,'0')}`);
function snapshot(){
 const d=brief, stopping=d.condition===2, old=d.condition===3, stale=old&&d.recount===null;
 const uph=[60,48,40,48][d.condition], stock=stale?null:(d.recount??180)-28;
 const change=stopping?null:(60/uph*60), first=stopping?null:change+15;
 const left=stale||stopping?null:stock-first*24/60, short=left!==null&&left<120;
 const defs=['stock','run','uph','next','safety','workers','load'];
 const data=[stale?m.stockMissing:num('A 310 · B '+stock),stopping?m.stopped:m.running,num(uph+' UPH'),stopping?m.paused:time(change),num('A 200 · B 120'),3,num('90%')];
 const rows=defs.map((field,i)=>{
  const filled=(d.done & (1<<i))>0, manual=!d.mode||(i===0&&old);
  return `<button class="field ${manual?'hand':''}" data-source="${i}" ${filled||timer?'disabled':''}>
  <span>${m[field]}<small>${old&&i===0&&!stale?m.recSource:words(d.mode?'feeds':'manualSource')[i]}</small></span>
  <i aria-hidden="true">${lang==='ar'?'←':'→'}</i><strong>${filled?data[i]:d.mode?'…':m.gather}</strong></button>`;
 }).join('');
 const ready=d.done===127,n=defs.filter((_,i)=>d.done&(1<<i)).length;
 const head=!ready?m.collecting:stale?m.missingTitle:stopping?m.lineStop:short?fill('deficit',120-left):m.clear;
 const body=!ready?(!d.mode&&!timer?m.clickRows:num(n+' / 7')):stale?m.missingInfo:stopping?m.stopInfo:fill('forecast',left);
 const qty=d.mode?num(old?'7 → 1':'7 → 0'):'7';
 return heading(m.briefTitle,m.briefIntro)+
 `<div class="tools">${buttons('mode',[m.manual,m.auto],d.mode)}${buttons('situation',[m.normal,m.slow,m.halt,m.late],d.condition)}</div>
 <div class="banner"><div><h2>${head}</h2><p>${body}</p></div>${stat(m.handCount,qty)}</div>
 <div class="cards"><section class="box"><div class="apart"><h2>${m.fields}</h2><button id="collect" class="btn white" ${timer?'disabled':''}>${m.replay}</button></div>
 <div class="fields">${rows}</div><p class="sub">${m.countNote}</p></section>
 <section class="box"><h2>${m.stockTitle}</h2>
 ${!ready?`<p class="sub">${num(n+' / 7')}</p>`:
  `<div class="figs">${stat(m.safetyAt,stale?m.paused:time((stock-120)*60/24))}${stat(m.firstAt,stopping?m.paused:time(first))}</div>
   ${old?`<div class="count"><label for="count">${m.recountLabel}</label><div class="flex"><select id="count">${[180,188].map(x=>`<option ${x===(d.recount??188)?'selected':''}>${x}</option>`).join('')}</select><button class="btn" id="apply">${m.recount}</button></div></div>`:''}
   ${note(head,short?m.supply:body,stopping||stale||short?'warn':'ok')}`}
 <div class="method"><h3>${m.method}</h3><p>${m.stockMethod}</p><p>${m.lineMath}</p><p>${m.laborMath}</p></div></section></div>
 <div class="bridge">${a('tasks',m.nextStep+' · '+m.tasks)}</div>`;
}
// Illustrative inputs are independent of map headcount, savings and OEE.
let kind=0;
const measures=m.examples.map(values=>values.slice());
const fixes=m.examples.map(()=>true);
function inputs(index) {
 const [u,v,x,y]=measures[index];
 return fixes[index] ? [u,v,x,y] : [u,v,u,v];
}
function totals(index){
 const [u,v,x,y]=inputs(index),t1=u*v,t2=x*y,delta=t2-t1;
 const show=h=>hours(Number((h/60).toFixed(2)));
 const work=(label,n,mins)=>`<div class="measure"><span>${label}</span><strong>${show(n*mins)}</strong>
 <small><bdi dir="ltr">${n} × ${mins} = </bdi>${fill('minutes',num(n*mins))}</small></div>`;
 const signed=(delta>0?'+':'')+Number((delta/60).toFixed(2));
 return `<div class="figs">${work(m.prior,u,v)}${work(m.after,x,y)}</div>
 <div class="note"><b>${m.delta}　${fill('hours',num(signed))}</b>${fixes[index]?m.fixNote:m.transferNote}</div>`;
}
const decision=m.examples.map(()=>({minutes:60,review:0}));
function credits(index){
 const [u,v,x,y]=inputs(index);
 const {minutes,review}=decision[index];
 const cost=fixes[index]?minutes:0;
 const saved=u*v-x*y-cost;
 const credit=saved>0&&review===0?saved:0;
 const first=Math.round(credit*0.6);
 const amounts=[saved,first,credit-first];
 const info=!fixes[index]?m.sameWork:saved<=0?m.noGain:review===1?m.withheld:review===2?m.revoked:
  fill('approved',num(Number((saved/60).toFixed(2))));
 return `<div class="credit-math">${m.gainMath}</div><div class="credit-math" dir="ltr">${u*v} − ${x*y} − ${cost} = ${saved}</div>
 <div class="credit-figs">${words('gainLabels').map((label,i)=>`<div>
 <span>${label}</span><strong>${fill('minutes',num(amounts[i]))}</strong></div>`).join('')}</div>
 <p class="verdict ${credit?'earned':''}">${info}</p>`;
}
function creditPanel(index){
 const {minutes,review}=decision[index],active=fixes[index];
 return `<section class="box gain" aria-labelledby="credit-title">
 <div><h2 id="credit-title">${m.gainHeading}</h2><p class="sub">${m.gainIntro}</p>
 <label class="lever"><span>${m.cost}</span><output for="cost" dir="ltr">${active?minutes:0}</output>
 <input type="range" id="cost" min="0" max="300" step="5" value="${active?minutes:0}" ${active?'':'disabled'}></label>
 <div role="group" aria-label="${m.gate}" ${active?'':'hidden'}>${buttons('review',words('outcomes'),review)}</div></div>
 <div id="credits" aria-live="polite" aria-atomic="true">${credits(index)}</div></section>`;
}
function gaps(index){
 const weight=index===1,t=weight?(kind?'assembly':'cut'):'feed';
 const fields=inputs(index).map((v,i)=>`<label class="lever"><span>${words('rateInputs')[i%2]}</span>
 <output for="range${i}" dir="ltr">${v}</output><input id="range${i}" data-range="${i}" ${i>=2&&!fixes[index]?'disabled':''} type="range" min="${i%2?5:0}" max="${i%2?120:100}" step="${i%2?5:1}" value="${v}"></label>`);
 return heading(m.improveTitle,m.improveIntro)+linkTabs(preventKeys,words('patterns'),index)+
 `<div class="banner diagnosis"><div><span class="kicker">${m.obs}</span><h2>${m[weight?'wObs':'feedObs']}</h2></div><div class="case-links">${a(weight?'weight':'output',m.openTask)}<button class="next" id="jump-impact" type="button" aria-controls="impact-title">${m.jumpImpact} <span aria-hidden="true">↓</span></button></div></div>
 <div class="cards"><section class="box"><h2>${m.recheck}</h2>
 ${weight?buttons('kind',words('processKind'),kind):''}
 <div class="trace">${['Hyp','Check','Fix'].map((q,i)=>`<div><bdi>0${i+1}</bdi><h3>${[m.hyp,m.check,m.fixHead][i]}</h3><p>${m[t+q]}</p></div>`).join('')}</div>
 ${note(m.shared,m.sharedNote)}</section>
 <section class="box impact"><h2 id="impact-title" tabindex="-1">${m.impact}</h2><p class="sub">${m.metricIntro}</p>
 <div role="group" aria-label="${m.compareLabel}">${buttons('fix',words('compareModes'),Number(fixes[index]))}</div>
 <div class="levers">${[m.prior,m.after].map((title,j)=>`<fieldset><legend>${title}</legend>${fields[j*2]+fields[j*2+1]}</fieldset>`).join('')}</div>
 <h3>${m.per100}</h3><p class="sub">${m.formula}</p><div id="totals" aria-live="polite" aria-atomic="true">${totals(index)}</div>
 <p class="sub">${m.assumption}</p></section></div>${creditPanel(index)}`;
}
function render(focus){
 const key=route(), k=caseKeys.indexOf(key), g=preventKeys.indexOf(key);
 const pane=k>=0?'tasks':g>=0?'improve':'brief';
 document.querySelectorAll('[data-pane]').forEach(el=>el.setAttribute('aria-current',el.dataset.pane===pane?'page':'false'));
 document.querySelectorAll('[data-locale]').forEach(el=>el.hash=key);
 screen.innerHTML=k>=0?taskPanel(k):g>=0?gaps(g):snapshot();
 if(focus)screen.querySelector(focus)?.focus({preventScroll:true});
}
function resetBrief(){
 clearInterval(timer);timer=0;brief.recount=null;brief.done=brief.mode?127:0;
}
function resetPage(){
 const k=caseKeys.indexOf(route()),g=preventKeys.indexOf(route());
 if(k>=0)states[k]=initial(cases[k]);
 else if(g>=0){measures[g]=m.examples[g].slice();fixes[g]=true;decision[g]={minutes:60,review:0};kind=0}
 else {brief.mode=1;brief.condition=1;resetBrief()}
 render();
}
$('reset').hidden=false;
$('reset').onclick=resetPage;
screen.addEventListener('input',e=>{
 const i=e.target.dataset.range;
 const g=preventKeys.indexOf(route());
 if(g<0||e.target.disabled)return;
 if(e.target.id==='cost'){
  decision[g].minutes=e.target.valueAsNumber;
  e.target.closest('label').querySelector('output').value=e.target.value;
  $('credits').innerHTML=credits(g);
  return;
 }
 if(i===undefined)return;
 measures[g][i]=e.target.valueAsNumber;
 if(!fixes[g]){
  const paired=$('range'+(Number(i)+2));
  paired.value=e.target.value;
  paired.closest('label').querySelector('output').value=e.target.value;
 }
 e.target.closest('label').querySelector('output').value=e.target.value;
 $('totals').innerHTML=totals(g);
 $('credits').innerHTML=credits(g);
});
screen.addEventListener('change',e=>{
 const el=e.target,k=caseKeys.indexOf(route());
 if(k<0)return;
 const s=states[k],d=el.dataset;
 if(d.time!==undefined&&!s.accepted){s.times[+d.time]=+el.value;render(`[data-time="${d.time}"]`)}
 if(d.proof!==undefined){s.checked[+d.proof]=el.checked;render(`[data-proof="${d.proof}"]`)}
 if(el.id==='person'){s.person=+el.value;render('#person')}
});
screen.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el||el.disabled)return;
 const k=caseKeys.indexOf(route()), d=el.dataset, id=el.id;
 if(k>=0){
  const s=states[k];
  if(d.day!==undefined){s.day=+d.day;render(`[data-day="${s.day}"]`)}
  if(id==='move'){s.day=1;render('#accept')}
  if(id==='accept'){s.accepted=!s.accepted;render('#accept')}
  if(id==='verify'){s.checked.fill(!s.checked.every(Boolean));render('#verify')}
  if(id==='save')personal(k,true);
 }else if(route()==='brief'){
  if(d.mode!==undefined){brief.mode=+d.mode;resetBrief();render(`[data-mode="${d.mode}"]`)}
  if(d.situation!==undefined){brief.condition=+d.situation;resetBrief();render(`[data-situation="${d.situation}"]`)}
  if(d.source!==undefined){brief.done|=1<<Number(d.source);render()}
  if(id==='apply'){brief.recount=Number($('count').value);render('#apply')}
  if(id==='collect'){
   resetBrief();brief.done=0;
   if(matchMedia('(prefers-reduced-motion:reduce)').matches){brief.done=127;render('#collect');return}
   timer=setInterval(()=>{
    brief.done=(brief.done<<1)+1;
    if(brief.done===127){clearInterval(timer);timer=0}
    render();
   },brief.mode?220:640);render();
  }
 }else if(id==='jump-impact'){
  $('impact-title').focus({preventScroll:true});
  $('impact-title').scrollIntoView({block:'start'});
 }else if(d.review!==undefined){
  decision[preventKeys.indexOf(route())].review=+d.review;
  render(`[data-review="${d.review}"]`);
 }else if(d.fix!==undefined){
  fixes[preventKeys.indexOf(route())]=d.fix==='1';
  render(`[data-fix="${d.fix}"]`);
 }else if(d.kind!==undefined){kind=+d.kind;render(`[data-kind="${kind}"]`)}
});
window.addEventListener('hashchange',()=>{
 if(timer)resetBrief();
 render();window.scrollTo({top:0,behavior:'instant'});
});
render();
})();
