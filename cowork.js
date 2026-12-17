/* Scenario arithmetic only. There is no connection to a factory or real calendar. */
(() => {
  'use strict';
  const root = document.getElementById('team-tasks');
  if (!root) return;
  const copy = JSON.parse(root.querySelector('#cw-copy').textContent);
  const days = copy.days.split('/');
  const schedules = [[0,1,2],[1,2,3],[2,3,4]];
  const shifts = [...root.querySelectorAll('.cw-slot')];
  const film = root.querySelector('#cw-film');
  const demo = document.getElementById('product-film');
  film.addEventListener('play', () => demo.pause());
  demo.addEventListener('play', () => film.pause());
  const choice = key => Number(root.querySelector('[data-options="' + key + '"] [aria-pressed="true"]').dataset[key]);
  function schedule() {
    const calendar = schedules[choice('start')];
    const batches = choice('qty') / 6000;
    const overtime = calendar.slice(0,batches).filter(day => day >= 3).length;
    shifts.forEach((slot,i) => {
      const used = i < batches;
      const day = i === 3 ? 5 : calendar[i];
      slot.querySelector('span').textContent=days[day];
      slot.querySelector('bdi').textContent=used ? '6,000' : '0';
      slot.dataset.kind=!used?'empty':day===5?'short':day>=3?'extra':'work';
    });
    const result=root.querySelector('.cw-answer');
    result.dataset.state = batches>3 ? 'short' : ['zero','one','two'][overtime];
    result.dataset.overtime=String(overtime);
    const prefix = batches>3 ? copy.extra.split('/')[overtime]+' · ' : '';
    result.querySelector('strong').textContent=prefix+copy[result.dataset.state];
  }
  function capacity(key) {
    const isCell=key==='cell';
    const balance=isCell ? 4000-3840-10*choice(key) : (10*choice(key)-5383)/10;
    const result=root.querySelector('#cw-'+key+'-result');
    result.dataset.state=balance<0?'deficit':balance>0?'surplus':'neutral';
    result.querySelector('bdi').textContent=(balance>0?'+':'')+balance+' '+copy[isCell?'cunit':'tunit'];
    result.querySelector('strong').textContent=copy[result.dataset.state];
    result.querySelector('span').textContent=copy[(balance<0?'fail':'pass')+key];
  }
  root.querySelectorAll('[data-options]').forEach(group=>{
    const key=group.dataset.options;
    group.addEventListener('click',e=>{
      const btn=e.target.closest('button');
      if(!btn) return;
      group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
      if(key==='cell' || key==='team')capacity(key);
      else schedule();
    });
  });
  root.querySelectorAll('[data-wf-case]').forEach(button=>button.addEventListener('click',()=>{
    if (button.getAttribute('aria-controls')!=='cw-supply') film.pause();
  }));
  function follow(){
    const key=location.hash.slice(1);
    if(!['cw-supply','cw-capacity','wf-gap','wf-assignment','co-work','cw-film'].includes(key))return;
    const target=['co-work','cw-film'].includes(key)?'cw-supply':key;
    root.querySelector('[aria-controls="'+target+'"]').click();
    requestAnimationFrame(()=>root.scrollIntoView({block:'start',behavior:'instant'}));
  }
  schedule();capacity('cell');capacity('team');
  window.addEventListener('hashchange',follow);
  follow();
})();
