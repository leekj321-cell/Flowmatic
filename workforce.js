/* Local playback of a synthetic request. The page never submits a task. */
(() => {
  'use strict';
  const box = document.getElementById('team-tasks');
  if (!box) return;
  const controls = box.querySelector('.wf-controls');
  const stages = [...controls.querySelectorAll('[data-wf-step]')];
  const player = controls.querySelector('.wf-play');
  const views = [...box.querySelectorAll('.wf-view')];
  const narration = box.querySelector('#wf-example');
  const switcher = box.querySelector('.wf-switch');
  const examples = [...switcher.querySelectorAll('[data-wf-case]')];
  const assignment = document.getElementById('wf-assignment');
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
    if (!assignment.hidden && playing && visible && !document.hidden)
      timer = setTimeout(() => show(stage + 1), 4800);
  }

  function show(index, manual = false) {
    stage = index;
    if (manual || index === 2) playing = false;
    narration.setAttribute('aria-live', manual ? 'polite' : 'off');
    box.dataset.stage = String(index);
    stages.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(index === i));
      views[i].hidden = i !== index;
    });
    update();
  }
  function selectExample(active) {
    examples.forEach(button => {
      const selected = button === active;
      button.setAttribute('aria-pressed', String(selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    });
    update();
  }
  examples.forEach(button => button.addEventListener('click', () => selectExample(button)));
  selectExample(examples[0]);
  switcher.hidden = false;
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
    }, {rootMargin:'-12% 0px -12% 0px'}).observe(narration);
  } else visible = true;
  document.addEventListener('visibilitychange', update);
  reduce.addEventListener?.('change', () => {
    if (reduce.matches) { playing = false; update(); }
  });
  controls.hidden = false;
  show(0);
})();
