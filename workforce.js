/* Local playback of a synthetic request. The page never submits a task. */
(() => {
  'use strict';
  const box = document.getElementById('team-tasks');
  if (!box) return;
  const controls = box.querySelector('.wf-controls');
  const stages = [...controls.querySelectorAll('[data-wf-step]')];
  const player = controls.querySelector('.wf-play');
  const rows = box.querySelector('#wf-rows');
  const narration = box.querySelector('#wf-narration');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let stage = 0;
  let playing = !reduce.matches && 'IntersectionObserver' in window;
  let visible = false;
  let timer;

  function update() {
    clearTimeout(timer);
    const label = playing ? player.dataset.pause : stage === 2 ? player.dataset.repeat : player.dataset.play;
    player.title = label;
    player.setAttribute('aria-label', label);
    player.firstElementChild.textContent = playing ? 'Ⅱ' : stage === 2 ? '↻' : '▶';
    if (playing && visible && !document.hidden)
      timer = setTimeout(() => show(stage + 1), 4800);
  }

  function show(index, manual = false) {
    stage = index;
    if (manual || index === 2) playing = false;
    narration.setAttribute('aria-live', manual ? 'polite' : 'off');
    box.dataset.stage = String(index);
    stages.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(index === i));
      narration.children[i].hidden = i !== index;
    });
    rows.querySelectorAll('.wf-status').forEach((badge, i) => {
      badge.textContent = !index ? rows.dataset.draft :
        index === 2 && i === 2 ? rows.dataset.done : rows.dataset.wait;
    });
    update();
  }
  stages.forEach((btn, i) => btn.addEventListener('click', () => show(i, true)));
  player.addEventListener('click', () => {
    playing = !playing;
    if (stage === 2) show(0);
    else update();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, {rootMargin:'-12% 0px -12% 0px'}).observe(rows);
  } else visible = true;
  document.addEventListener('visibilitychange', update);
  reduce.addEventListener?.('change', () => {
    if (reduce.matches) { playing = false; update(); }
  });
  controls.hidden = false;
  show(reduce.matches ? 2 : 0);
})();
