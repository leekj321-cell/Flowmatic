'use strict';
const api = 'https://udkaqfqvptszlfjkmtrg.supabase.co/functions/v1/flowmatic-booking';
const strings={
en:{
title:'Business & technology meeting',length:'30 minutes · Video call',platform:'Meeting platform',tz:'Time zone',
meet:'Join via Google Meet. A link will follow by email.',voov:'Join via VooV Meeting or Tencent Meeting. No Google sign-in is required.',
open:'Available',selected:'Selected',notice:'Book between 24 hours and 30 days ahead. All times are shown in the selected time zone.',
prev:'Previous month',next:'Next month',local:'Start times',none:'No available times',loading:'Checking availability…',
back:'Change date or time',details:'Meeting details',name:'Name',email:'Work email',org:'Company (optional)',topic:'Discussion topic (optional)',
privacy:'I agree to the use of these details to arrange this meeting. Flowmatic processes booking requests in South Korea.',
send:'Request meeting',sending:'Reserving time…',success:'Time held',follow:'Flowmatic will confirm the meeting by email and send the joining link. The calendar file below is a tentative hold.',
ref:'Booking reference',ics:'Save tentative calendar entry',retry:'Try again',help:'For changes or cancellations, email',
offline:'The schedule is unavailable. Try again or use the email below.',uncertain:'The response did not arrive. Retry with the same details to check the request.',
taken:'This time is no longer available. Choose another time.',invalid:'Check the dates and contact details.',limit:'Online booking limit reached. Please contact Flowmatic by email.',time:'Time in'
},
zh:{
title:'业务与技术交流会',length:'30 分钟 · 视频会议',platform:'会议平台',tz:'时区',
meet:'使用 Google Meet 参会。会议链接将通过邮件发送。',voov:'可使用腾讯会议或 VooV Meeting 参会，无需登录 Google 账号。',
open:'可预约',selected:'已选择',notice:'请提前 24 小时至 30 天预约。页面显示所选时区的当地时间。',
prev:'上个月',next:'下个月',local:'开始时间',none:'暂无可预约时段',loading:'正在查询可预约时段…',
back:'更改日期或时间',details:'预约信息',name:'姓名',email:'工作邮箱',org:'公司名称（选填）',topic:'交流主题（选填）',
privacy:'我同意将以上信息用于安排本次会议。Flowmatic 在韩国处理预约信息。',
send:'提交预约',sending:'正在预留时段…',success:'已为您预留时段',follow:'Flowmatic 将通过电子邮件确认会议时间并发送入会链接。下方的日历文件用于暂时预留时间。',
ref:'预约编号',ics:'添加临时日程',retry:'重试',help:'如需更改或取消预约，请联系',
offline:'暂时无法加载时间表。请重试，或通过下方邮箱联系。',uncertain:'暂未收到服务器回复。请使用相同信息重试，以核实预约状态。',
taken:'该时段已不可预约，请选择其他时间。',invalid:'请检查所选时间和联系信息。',limit:'已达到线上预约上限，请通过邮件联系。',time:'当地时间'
},
ko:{
title:'사업·기술 협력 미팅',length:'30분 · 화상 회의',platform:'화상 회의 플랫폼',tz:'시간대',
meet:'Google Meet 접속 링크를 이메일로 안내합니다.',voov:'VooV Meeting 또는 腾讯会议로 참여할 수 있습니다. Google 로그인은 필요하지 않습니다.',
open:'예약 가능',selected:'선택한 날짜',notice:'24시간 이후부터 30일 이내로 예약할 수 있습니다. 모든 시간은 선택한 시간대 기준입니다.',
prev:'이전 달',next:'다음 달',local:'시작 시간',none:'예약 가능한 시간이 없습니다.',loading:'예약 가능한 시간을 확인 중입니다.',
back:'날짜 또는 시간 변경',details:'예약자 정보',name:'이름',email:'업무용 이메일',org:'회사명 (선택)',topic:'미팅 주제 (선택)',
privacy:'입력한 정보를 이번 미팅 조율에 사용하는 데 동의합니다. Flowmatic은 예약 정보를 한국에서 처리합니다.',
send:'미팅 신청',sending:'시간 확보 중…',success:'시간을 확보했습니다',follow:'일정 확인 후 이메일로 확정 안내와 접속 링크를 보내드립니다. 아래 일정 파일은 임시 일정입니다.',
ref:'예약 번호',ics:'임시 일정 저장',retry:'다시 시도',help:'일정 변경 및 취소 문의',
offline:'시간표에 연결할 수 없습니다. 다시 시도하거나 아래 이메일로 문의해 주세요.',uncertain:'응답이 지연되고 있습니다. 같은 정보로 다시 시도하면 신청 여부를 확인할 수 있습니다.',
taken:'해당 시간은 마감되었습니다. 다른 시간을 선택해 주세요.',invalid:'예약 시간과 연락처를 확인해 주세요.',limit:'온라인 신청 한도에 도달했습니다. 이메일로 문의해 주세요.',time:'현지 시간'
},
ar:{
title:'اجتماع الأعمال والتقنية',length:'30 دقيقة · اجتماع فيديو',platform:'منصة الاجتماع',tz:'المنطقة الزمنية',
meet:'سيصلك رابط اجتماع Google Meet عبر البريد الإلكتروني.',voov:'يمكن الانضمام عبر VooV Meeting أو Tencent Meeting دون تسجيل الدخول إلى Google.',
open:'متاح',selected:'التاريخ المحدد',notice:'تتوفر المواعيد من 24 ساعة إلى 30 يومًا مقدمًا. جميع الأوقات حسب المنطقة الزمنية المحددة.',
prev:'الشهر السابق',next:'الشهر التالي',local:'أوقات البدء',none:'لا توجد مواعيد متاحة',loading:'جارٍ التحقق من المواعيد…',
back:'تغيير التاريخ أو الوقت',details:'بيانات الحجز',name:'الاسم',email:'البريد الإلكتروني للعمل',org:'الشركة (اختياري)',topic:'موضوع الاجتماع (اختياري)',
privacy:'أوافق على استخدام هذه البيانات لترتيب الاجتماع. تعالج Flowmatic بيانات الحجز في كوريا الجنوبية.',
send:'طلب الاجتماع',sending:'جارٍ حجز الموعد…',success:'تم حجز الموعد مبدئيًا',follow:'سترسل Flowmatic تأكيد الموعد ورابط الاجتماع عبر البريد الإلكتروني. ملف التقويم أدناه مخصص للحجز المبدئي.',
ref:'رقم الحجز',ics:'حفظ الموعد المبدئي',retry:'إعادة المحاولة',help:'لتعديل الموعد أو إلغائه، يرجى التواصل عبر',
offline:'تعذّر تحميل المواعيد. يرجى إعادة المحاولة أو التواصل عبر البريد أدناه.',uncertain:'تأخّر الرد. أعد المحاولة بنفس البيانات للتحقق من الطلب.',
taken:'لم يعد الموعد متاحًا. يرجى اختيار وقت آخر.',invalid:'تحقق من موعد الاجتماع وبيانات الاتصال.',limit:'تم بلوغ الحد الأقصى للحجز. يرجى التواصل عبر البريد الإلكتروني.',time:'التوقيت المحلي'
}};
const $=id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s));
const query=new URLSearchParams(location.search), browserLang=navigator.language.split('-')[0];
const lang=[query.get('lang'),browserLang,'en'].find(l=>Object.prototype.hasOwnProperty.call(strings,l)), t=strings[lang];
const loc=({zh:'zh-CN',ko:'ko-KR',ar:'ar-EG',en:'en-US'})[lang]+'-u-ca-gregory-nu-latn';
document.documentElement.lang=lang;
document.documentElement.dir=lang==='ar'?'rtl':'ltr';
document.title=t.title+' | Flowmatic';
$('home').href='/'+(lang==='zh'?'en':lang)+'/';
if(lang==='ko') $('logo').src='/assets/branding/canonical/flowmatic-ci-ko-horizontal.png';
all('[data-k]').forEach(el=>{el.textContent=t[el.dataset.k]});
$('prev').ariaLabel=t.prev;$('next').ariaLabel=t.next;
let zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Seoul';
let channel=['meet','voov'].includes(query.get('platform'))?query.get('platform'):lang==='zh'||zone==='Asia/Shanghai'?'voov':'meet';
const zones=[...new Set([zone,'Asia/Shanghai','Asia/Seoul','Asia/Riyadh','Asia/Dubai','Europe/London','Europe/Berlin','America/New_York','America/Chicago','America/Los_Angeles','Asia/Kolkata','Asia/Singapore','Asia/Tokyo','Australia/Sydney','UTC',...(Intl.supportedValuesOf?.('timeZone')||[])])];
zones.forEach(z=>$('tz').add(new Option(z,z)));$('tz').value=zone;
let state='pick',data=null,grid=new Map(),day='',month=0,start=null,id=null,serial=0,submitting=false;
const fmt=(ms,opts,timezone=zone)=>new Intl.DateTimeFormat(loc,{...opts,timeZone:timezone}).format(ms);
const two=n=>String(n).padStart(2,'0');
function localDay(ms){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(ms);
 const get=k=>parts.find(p=>p.type===k).value;
 return get('year')+'-'+get('month')+'-'+get('day');
}
const dateLabel=ms=>fmt(ms,{weekday:'short',month:'short',day:'numeric'});
const tm=ms=>fmt(ms,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function offset(ms){
 for(const name of ['longOffset','short']){
   try{return new Intl.DateTimeFormat('en-GB',{timeZone:zone,timeZoneName:name}).formatToParts(ms).find(p=>p.type==='timeZoneName').value}
   catch{}
 }
 return zone;
}
const monthIndex=date=>Number(date.slice(0,4))*12+Number(date.slice(5,7))-1;
function say(message='',retry=false){$('info').textContent=message;$('retry').hidden=!retry;}
function platform(c){
 channel=c;
 all('[data-channel]').forEach(b=>b.setAttribute('aria-pressed',String(c===b.dataset.channel)));
 $('hint').textContent=t[c];
 all('nav a').forEach(a=>{a.href='?lang='+a.lang+'&platform='+channel;if(a.lang===lang)a.setAttribute('aria-current','page')});
}
all('[data-channel]').forEach(b=>b.onclick=()=>{if(state==='pick')platform(b.dataset.channel)});
platform(channel);
function display(step){
 state=step;
 ['pick','details','done'].forEach(s=>$(s).hidden=step!==s);
 all('[data-channel],#tz').forEach(b=>b.disabled=step!=='pick');
 $('summary').hidden=step==='pick';
 if(step!=='pick'){
   $('summary').textContent=dateLabel(start)+'\n'+tm(start)+' – '+tm(start+1800000);
   $(step==='done'?'thanks':'details-title').focus({preventScroll:true});
   document.querySelector('.board').scrollIntoView({block:'nearest'});
 }
}
function choose(ms){
 start=ms;
 if(!id)id=crypto.randomUUID?.()||'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+c/4).toString(16));
 say();display('details');
}
function render(){
 const dates=Array.from(grid.keys()), list=grid.get(day)||[];
 const first=new Date(Date.UTC(Math.floor(month/12),month%12,1)), startDay=(first.getUTCDay()+6)%7;
 const today=localDay(data?.serverTime||Date.now());
 $('month').textContent=fmt(first,{month:'long',year:'numeric'},'UTC');
 $('prev').disabled=!dates.length||month<=monthIndex(dates[0]);
 $('next').disabled=!dates.length||month>=monthIndex(dates[dates.length-1]);
 $('week').replaceChildren();$('days').replaceChildren();$('times').replaceChildren();
 for(let i=0;i<7;i++){
   const tag=document.createElement('span');tag.textContent=fmt(Date.UTC(2024,0,i+1),{weekday:lang==='ar'?'narrow':'short'},'UTC');$('week').append(tag);
 }
 const weeks=Math.max(5,Math.ceil((startDay+new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate())/7));
 for(let i=0;i<weeks*7;i++){
   const d=new Date(+first+(i-startDay)*86400000), key=d.toISOString().slice(0,10);
   const open=grid.has(key),el=document.createElement(open?'button':'span');
   if(open||d.getUTCMonth()===first.getUTCMonth()) el.textContent=String(d.getUTCDate());
   if(open){
     el.setAttribute('aria-pressed',String(key===day));el.setAttribute('aria-label',dateLabel(grid.get(key)[0]));el.dataset.date=key;
     if(monthIndex(key)!==month) el.dataset.adjacent='1';
     el.onclick=()=>{day=key;month=monthIndex(key);id=null;render();$('date').focus({preventScroll:true});if(innerWidth<=700)$('period').scrollIntoView({block:'nearest'})};
   }else el.className='off';
   if(key===today)el.setAttribute('aria-current','date');$('days').append(el);
 }
 $('date').textContent=list.length?dateLabel(list[0]):data?t.none:t.loading;
 $('local').textContent=list.length?t.local+' · '+offset(list[0]):'';
 $('offset').textContent=offset(list[0]||Date.now());
 list.forEach(ms=>{
   const btn=document.createElement('button');btn.textContent=tm(ms);btn.dir='ltr';btn.dataset.slot=ms;
   btn.setAttribute('aria-label',tm(ms)+' – '+tm(ms+1800000));btn.onclick=()=>choose(ms);$('times').append(btn);
 });
}
function group(reset=false){
 grid=new Map();
 (data?.slots||[]).forEach(ms=>{const k=localDay(ms);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(ms)});
 if(!grid.has(day)||reset){day=grid.keys().next().value||localDay(Date.now());month=monthIndex(day);}
 render();
}
function move(delta){
 const k=[...grid.keys()].find(s=>monthIndex(s)===month+delta);
 if(k){day=k;month+=delta;id=null;render()}
}
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
$('tz').onchange=()=>{zone=$('tz').value;id=null;group(true)};
async function server(payload){
 const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),14000);
 try{
   const r=await fetch(api,{signal:stop.signal,cache:'no-store',credentials:'omit',...(payload?{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(payload)}:{})});
   const v=await r.json();
   if(r.status>=500||(!r.ok&&!v.error))throw Error();
   return v;
 }finally{clearTimeout(timer)}
}
async function load(){
 const seq=++serial;
 try{
  let d;
  try{d=await server()}
  catch{
    if(seq!==serial||state!=='pick'||submitting) return;
    await new Promise(resolve=>setTimeout(resolve,600));
    if(seq!==serial||state!=='pick'||submitting) return;
    d=await server();
  }
  if(seq!==serial||state==='done'||submitting)return;
  if(!Array.isArray(d.slots)||!d.ticket)throw Error();
  data=d;
  if(state==='pick'){if($('info').textContent===t.offline)say();group()}
 }catch{
  if(seq===serial&&state==='pick'){data={slots:[]};group();say(t.offline,true)}
 }
}
$('retry').onclick=()=>{say();load()};
document.querySelector('[data-back]').onclick=()=>{if(!submitting){say();id=null;display('pick');group();load()}};
$('request').onsubmit=async ev=>{
 ev.preventDefault();if(submitting||!start||!id)return;
 const meta=Object.fromEntries(new FormData(ev.target));
 submitting=true;++serial;say();$('send').disabled=true;$('send').textContent=t.sending;
 try{
   let info=await server({...meta,id,platform:channel,lang,start,zone,ticket:data.ticket});
   if(info.error==='expired'){
     data=await server();
     if(!data.ticket)throw Error();
     info=await server({...meta,id,platform:channel,lang,start,zone,ticket:data.ticket});
   }
   if(info.ok&&info.ref){
     $('ref').textContent=t.ref+' · '+info.ref;$('ics').onclick=()=>save(info.ref);
     display('done');ev.target.reset();
   }else if(info.error==='taken'){
     id=null;display('pick');say(t.taken);submitting=false;await load();
   }else say(info.error==='limit'?t.limit:t.invalid);
 }catch{say(t.uncertain)}
 finally{submitting=false;$('send').disabled=false;$('send').textContent=t.send}
};
function save(ref){
 const iso=val=>new Date(val).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Flowmatic//Meetings//EN','BEGIN:VEVENT','UID:'+id+'@flowmatic-os.com','DTSTAMP:'+iso(Date.now()),'DTSTART:'+iso(start),'DTEND:'+iso(start+1800000),'STATUS:TENTATIVE','SUMMARY:Flowmatic - '+(channel==='meet'?'Google Meet':'VooV Meeting')+' ('+ref+')','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const link=document.createElement('a');link.download='Flowmatic-'+ref+'.ics';link.href=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);
}
group(true);load();
setInterval(()=>{if(!document.hidden&&state==='pick')load()},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state==='pick')load()});
