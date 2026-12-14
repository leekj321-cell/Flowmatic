/* One order, three levels of integration and optional reassignment. No scroll capture. */
(() => {
'use strict';
// All diagram coordinates are in CSS pixels. Each box follows its original task index.
function diagram(W,language,words,model,from,ratio,compact) {
 const mobile=compact===undefined?W<830:compact, rtl=language==='ar', ko=language==='ko';
 const T=ratio===1?1:ratio*ratio*(3-2*ratio), mix=(a,b)=>a+(b-a)*T, n=x=>Math.round(x*10)/10;
 const m=mobile? Math.max(4,Math.min(14,(W-260)/6)):10;
 const H=mobile?426:274, w=W-2*m, margin=ko?109:126, nw=Math.min(128,(w-margin)/7-23);
 const fz=mobile? (W<344?11:12) : W<910?12:W<1030?13:14;
 const ink='#101820',gray='#51606d',blue='#1264d8',red='#cb3c35';
 let bg='',links='',nodes='',labels='';
 const reflect=x=>rtl?W-x:x;
 const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 function txt(x,y,s,c=ink,size=13,bold=0,opacity=1) {
  return '<text text-anchor="middle" x="'+n(reflect(x))+'" y="'+n(y+size*.347)+'" fill="'+c+'" font-size="'+size+'" font-weight="'+(bold?700:400)+'" opacity="'+n(opacity)+'">'+escape(s)+'</text>';
 }
 function box(x,y,b,h,color,stroke='none',thick=1,opacity=1){
  return '<rect x="'+n(reflect(x)-b/2)+'" y="'+n(y-h/2)+'" width="'+n(b)+'" height="'+n(h)+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="'+thick+'" opacity="'+opacity+'"/>';
 }
 function lane(g,i) {
  const total=g.groups.length;
  return mobile ? m+(i+.5)*w/total : H/2+(i-(total-1)/2)*(total===4?64:total===3?79:98);
 }
 // Follow the tasks that survive each merge. Shared labels move once, at the same speed as their tasks.
 const collapse=from.groups.length>=model.groups.length;
 const many=collapse?from:model, few=collapse?model:from;
 const q=collapse?T:1-T, stepTo=(a,b)=>a+(b-a)*q;
 const size=many.groups.length,target=few.groups.length;
 const heights={1:106,2:83,3:70,4:57};
 const bh=stepTo(heights[size],heights[target]),ww=stepTo(w/size,w/target)-4;
 const mapped=many.groups.map((id,i)=>few.rows[many.rows.indexOf(i)]);
 const smooth=x=>Math.max(0,Math.min(1,x));
 const mark=(text,lc,opacity,nRows,final)=>{
  if(opacity<=.001)return;
  const name=words.teams[text], X=mobile?lc:m+margin/2,Y=mobile?22:lc;
  if(mobile&&nRows>2&&!ko&&name.includes('|')){
   const p=name.split('|');
   labels+=txt(X,Y-7,p[0],ink,fz-1,1,opacity)+txt(X,Y+6,p[1],ink,fz-1,1,opacity);
  }else{
   labels+=txt(X,Y,name.replace('|',' '),final?blue:ink,mobile?Math.min(fz+1,language==='en'&&nRows===4?11:14):language==='en'?12:14,1,opacity);
  }
 };
 const single=target===1&&q>.52;
 many.groups.forEach((id,i)=>{
   const match=mapped[i], first=mapped.indexOf(match)===i, same=few.groups[match]===id;
   const lc=stepTo(lane(many,i),lane(few,match));
   const x=mobile?lc:W/2,y=mobile?H/2:lc,h=mobile?H-8:bh,bw=mobile?ww:w;
   const fade=first?1:smooth((1-q)*1.3);
   bg+=box(x,y,bw,h,single?'#ebf4ff':'#f4f6f7','none',1,fade);
   if(mobile)bg+=box(x,39,bw,1,single?'#bed5f8':'#d9dfe4','none',1,fade);
   else bg+=box(m+margin-3,y,1,h-18,single?'#c4d9f6':'#d9dfe4','none',1,fade);
   if(same)mark(id,lc,1,q>.5?target:size,single);
   else {
    mark(id,lc,smooth(1-q*2.4),size,false);
    if(first)mark(few.groups[match],lc,smooth((q-.53)/.47),target,single);
   }
 });
 if(!mobile&&target===1&&q>.54){
   const fade=smooth((q-.54)/.46);
   [.5,2.5,5].forEach((idx,i)=>{
    const xx=m+margin+(idx+.5)*(w-margin)/7;
    bg+=box(xx,65,1,36,'#92b9ee','none',1,fade)+box(xx,82,5,5,blue,'none',1,fade);
    labels+=txt(xx,35,words.stages[i],blue,13,1,fade);
   });
   labels+=txt(W/2,H-34,words.keep,gray,13,0,fade);
 }
 const xy=(g,i)=>mobile?[lane(g,g.rows[i]),68+i*53,Math.min(200,w/g.groups.length-10),37]:[m+margin+(i+.5)*(w-margin)/7,lane(g,g.rows[i]),nw,45];
 const at=words.names.map((v,i)=>xy(from,i).map((o,k)=>mix(o,xy(model,i)[k])));
 for(let i=0;i<6;i++){
  let [x,y,b,h]=at[i], [X,Y,B,D]=at[i+1];
  if(mobile){y+=h/2+.5;Y-=D/2+1;}else{x+=b/2+.5;X-=B/2+1;}
  function arrow(x1,y1,x2,y2,auto,alpha) {
   if(alpha<.00001)return '';
   const c=auto?blue:red, a=mobile?5.4:6.9, t=mobile?3.3:4, ax=mobile?x2:x2-a,ay=mobile?y2-a:y2;
   const ctr=(x1+x2)/2, mid=(y1+y2)/2, s=mobile?Math.sign(x2-x1):Math.sign(y2-y1), r=mobile?Math.min(3,Math.abs(x2-x1)/2):Math.min(7,Math.abs(y2-y1)/2);
   const p=(px,py)=>n(reflect(px))+' '+n(py);
   let d='M'+p(x1,y1);
   if(!s||r<.2)d+=' L'+p(ax,ay);
   else if(mobile)d+=' L'+p(x1,mid-r)+' Q'+p(x1,mid)+' '+p(x1+s*r,mid)+' L'+p(x2-s*r,mid)+' Q'+p(x2,mid)+' '+p(x2,mid+r)+' L'+p(ax,ay);
   else d+=' L'+p(ctr-r,y1)+' Q'+p(ctr,y1)+' '+p(ctr,y1+s*r)+' L'+p(ctr,y2-s*r)+' Q'+p(ctr,y2)+' '+p(ctr+r,y2)+' L'+p(ax,ay);
   const tip='M'+p(x2,y2)+'L'+p(ax-t*(mobile?1:0),ay-t*(mobile?0:1))+'L'+p(ax+t*(mobile?1:0),ay+t*(mobile?0:1))+'Z';
   return '<g opacity="'+alpha+'"><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(mobile?1.9:2.3)+'" '+(auto?'':'stroke-dasharray="4 2.6"')+'/><path d="'+tip+'" fill="'+c+'"/></g>';
  }
  let am=mix(from.auto[i],model.auto[i]);
  links+=arrow(x,y,X,Y,false,1-am)+arrow(x,y,X,Y,true,am);
 }
 at.forEach(([x,y,b,h],i)=>{
  const act=mix(from.steps[i],model.steps[i]);
  const c=act>.5?blue:'#a5b2bf';
  const weight=mobile && W<340?10.5:fz;
  nodes+=box(x,y,b,h,'white',c,1.2);
  nodes+=txt(x,y-(mobile?7.4:9),words.names[i],ink,weight,1)+txt(x,y+(mobile?7.4:9),words.values[i],act>.5?blue:gray,Math.max(10,weight-1),0);
 });
 return {body:bg+labels+links+nodes,W,H,at};
}

// The seven tasks keep their identities. The four original owners are sales,
// engineering, planning and production. Repeat orders use an approved route.
const root = document.getElementById('workflow');
if (!root) return;
const find = selector => root.querySelector(selector);
const lang = document.documentElement.lang;
const copy = JSON.parse(find('#order-strings').textContent);
const board = find('.order-board');
const graph = find('#order-flow-diagram');
const frame = find('.order-frame');
const play = find('.order-play');
const story = find('#order-story');
const checkbox = find('.order-alternative input');
const choices = Array.from(root.querySelectorAll('[data-order-step]'));
const counts = root.querySelectorAll('.order-totals bdi');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
// The three tabs change the technology in the scenario. Frames 3 to 5 only
// redistribute the residual work. They never reduce the labor estimate.
const share = find('.order-share');
const pair = find('.order-pair');
const bar = find('.order-bar');
const metrics = Array.from(pair.children);
const base = [0,3,1,1,2,2,1];
const groups = [[0,1,2,3],[0,4,3],[5,3],[6]];
const lanes = [base,[0,2,1,1,1,1,1],[0,1,0,0,0,0,0],[0,0,0,0,0,0,0]];
const timeline = [0,3800,7850,12400,14500,17000];
const last = timeline.length-1;
function model(i, exceptions) {
  const phase=Math.min(i,2);
  const group=exceptions ? 0 : Math.max(0,i-2);
  const rows=lanes[group];
  const auto=phase===1 ? [1,1,1,0,0,1] : Array(6).fill(Number(phase===2));
  const steps=phase===1 ? [0,1,1,1,0,0,1] : Array(7).fill(Number(phase===2));
  const manual=auto.filter((linked,j)=> !linked && rows[j]!==rows[j+1]).length;
  const rates=copy.savings[exceptions?'volatile':'mixed'];
  const saving=rates[[0,1,4][phase]];
  return {rows,auto,steps,manual,groups:groups[group],phase,saving,goal:rates[4]};
}
// Keep the diagram in place while switching among captions of different lengths.
const caption = document.createElement('p');
story.append(caption);
copy.captions.forEach(text=>{
  const ghost=document.createElement('p');
  ghost.className='order-measure';
  ghost.setAttribute('aria-hidden','true');
  ghost.textContent=text;
  story.append(ghost);
});
let step=0, limit=false, running=!reduced.matches, visible=false;
let elapsed=0, prev=null, job=0, transition=null, width=0;
let current=model(0,false);
const inView = () => visible && !document.hidden;
const duration = 920;
const terminal = () => limit ? 2 : last;
function draw(from=current,t=1) {
  if(!width)return;
  const scene=diagram(width,lang,copy,current,from,t);
  graph.setAttribute('viewBox','0 0 '+width+' '+scene.H);
  graph.style.height=scene.H+'px';
  graph.innerHTML=scene.body;
}
function status() {
  const name=running?copy.pause:step===terminal()?copy.again:copy.play;
  const icon=running?'<path d="M4 3h4v14H4zm8 0h4v14h-4z"/>':step===terminal()?
    '<path fill="none" stroke="currentColor" stroke-width="1.9" d="M4 8a6.6 6.6 0 1 1 .7 6M4 2v6h6"/>':'<path d="M5 2L18 10L5 18Z"/>';
  play.innerHTML='<svg width="17" height="17" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">'+icon+'</svg><span></span>';
  play.lastChild.textContent=name;
  play.title=name;
  play.setAttribute('aria-label',name);
  story.setAttribute('aria-live',running?'off':'polite');
}
function describe() {
  const {phase,saving,goal}=current;
  choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===phase)));
  status();
  const before=phase===0;
  const rate=value=>Number(value.toFixed(1))+'%';
  metrics[0].firstChild.textContent=before?copy.baseline:copy.remaining;
  metrics[0].lastChild.textContent=rate(100-saving);
  metrics[1].firstChild.textContent=before?copy.potential:copy.saving;
  metrics[1].lastChild.textContent=rate(before?goal:saving);
  bar.dataset.before=String(before);
  bar.style.setProperty('--remain',rate(100-saving));
  bar.style.setProperty('--after',rate(100-goal));
  find('#order-hours').dataset.saved=String(saving);
  share.disabled=limit;
  share.setAttribute('aria-pressed',String(step>2));
  share.textContent=step>2?copy.separate:copy.combine;
  caption.textContent=copy.captions[limit&&phase===2?6:step];
  [current.manual,current.groups.length].forEach((value,i)=>{
    counts[i].textContent=value+copy.units[i];
  });
  find('#order-narration').textContent=copy.names.map((task,i)=>{
    const owner=copy.teams[current.groups[current.rows[i]]].replace('|',' ');
    const method=i===6?'':' ('+copy.key[current.auto[i]]+')';
    return owner+' · '+task+' '+copy.values[i]+method;
  }).join(' / ');
}
function schedule(){
  if (!job && inView() && (running || transition)) job=requestAnimationFrame(tick);
}
function move(next) {
  const old=current;
  step=next;
  current=model(step,limit);
  if(step===terminal())running=false;
  describe();
  if(reduced.matches || !inView() || JSON.stringify(current)===JSON.stringify(old)){
    transition=null;
    draw();
  } else transition={from:old,clock:0};
  schedule();
}
function tick(now){
  job=0;
  if(!inView()){prev=null;return}
  const dt=prev===null?0:Math.max(0,Math.min(90,now-prev));
  prev=now;
  if(running) {
    elapsed+=dt;
    if(step<terminal() && elapsed>=timeline[step+1])move(step+1);
  }
  if(transition){
    transition.clock+=dt;
    const progress=Math.min(1,transition.clock/duration);
    draw(transition.from,progress);
    if(progress===1)transition=null;
  }
  if(!running&&!transition)prev=null;
  schedule();
}
function pause(){
  running=false;
  prev=null;
  transition=null;
  draw();
  status();
}
function select(next){
  running=false;
  elapsed=timeline[next];
  prev=null;
  move(next);
}
function updateVisibility(){
  prev=null;
  if(inView())schedule();
  else if(job){cancelAnimationFrame(job);job=0}
}
function measure(){
  const pixels=Math.round(frame.getBoundingClientRect().width);
  if(pixels && pixels!==width){width=pixels;draw()}
}
choices.forEach(button=>button.addEventListener('click',()=>select(Number(button.dataset.orderStep))));
checkbox.checked=false;
checkbox.addEventListener('change',()=>{
  limit=checkbox.checked;
  select(2);
});
share.addEventListener('click',()=>{
  if(step>2){select(2);return}
  if(step<2 && !reduced.matches){
    select(2);
    elapsed=timeline[3]-2400;
    running=true;
    status();
    schedule();
  }else select(last);
});
play.addEventListener('click',()=>{
  if(running){pause();return}
  running=true;
  prev=null;
  if(step===terminal()){elapsed=0;move(0)}
  status();
  schedule();
});
document.addEventListener('visibilitychange',updateVisibility);
reduced.addEventListener?.('change',()=>{if(reduced.matches)pause()});
board.hidden=false;
try {
  measure();
  describe();
  find('.order-summary').hidden=true;
  find('.order-reel').hidden=false;
} catch(error) {
  board.hidden=true;
  throw error;
}
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting && entry.intersectionRatio>=.4;
    updateVisibility();
  },{threshold:[0,.4,.8]});
  observer.observe(frame);
} else {visible=true;schedule()}
if('ResizeObserver' in window)new ResizeObserver(measure).observe(frame);
window.addEventListener('resize',measure,{passive:true});
})();
