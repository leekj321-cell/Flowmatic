/* Compact product navigation. No wheel/touch interception or scroll-driven tabs. */
(() => {
  'use strict';
  const evidenceNode = document.getElementById('product-evidence');
  if (!evidenceNode) return;
  const shots = JSON.parse(evidenceNode.textContent);
  const byId = new Map(shots.map(shot => [shot.id, shot]));
  const tabs = [...document.querySelectorAll('[data-feature]')];
  const panels = [...document.querySelectorAll('[role=tabpanel]')];
  const section = document.getElementById('product');
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function selectFeature(id, updateUrl = false) {
    if (!byId.has(id)) return;
    tabs.forEach(tab => {
      const active = tab.dataset.feature === id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach(panel => {
      const active = panel.id === `panel-${id}`;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
    section.dataset.activeFeature = id;
    if (updateUrl) history.replaceState(null, '', `#feature-${id}`);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectFeature(tab.dataset.feature, true));
    tab.addEventListener('keydown', event => {
      const rtl = document.documentElement.dir === 'rtl';
      let next = null;
      if (event.key === 'ArrowRight') next = (index + (rtl ? tabs.length - 1 : 1)) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + (rtl ? 1 : tabs.length - 1)) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        selectFeature(tabs[next].dataset.feature, true);
        tabs[next].focus({preventScroll: true});
      }
    });
  });
  const oldFeatures = {machining: 'process', handover: 'logistics', operations: 'scada', logistics: 'logistics'};
  function followFeatureLink() {
    const hash = location.hash;
    let id = hash.startsWith('#feature-') ? hash.slice(9) : null;
    if (hash.startsWith('#step-')) id = oldFeatures[hash.slice(6)];
    if (hash.startsWith('#panel-')) id = hash.slice(7);
    if (id && byId.has(id)) {
      selectFeature(id);
      requestAnimationFrame(() => section.scrollIntoView({block: 'start', behavior: 'instant'}));
    }
  }
  selectFeature(tabs[0].dataset.feature);

  const film = document.getElementById('product-film');
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  let pendingMetadata = null;
  document.querySelectorAll('[data-video-time]').forEach(button => {
    button.addEventListener('click', () => {
      const start = Number(button.dataset.videoTime);
      if (!film || !Number.isFinite(start)) return;
      if (pendingMetadata) film.removeEventListener('loadedmetadata', pendingMetadata);
      const playSection = () => {
        pendingMetadata = null;
        // Move one frame past the subtitle boundary when seeking a new chapter.
        const seek = start > 0 ? start + 1 / 60 : 0;
        film.currentTime = Math.max(0, Math.min(seek, Number.isFinite(film.duration) ? film.duration : seek));
        const play = film.play();
        if (play?.catch) play.catch(() => {});
        film.focus({preventScroll: true});
        film.scrollIntoView({block: 'center', behavior: reducedMotion() ? 'instant' : 'smooth'});
      };
      if (film.readyState >= 1) playSection();
      else {
        pendingMetadata = playSection;
        film.addEventListener('loadedmetadata', playSection, {once: true});
        film.load();
      }
    });
  });
  film?.addEventListener('timeupdate', () => {
    const current = [...chapters].reverse().find(button => Number(button.dataset.videoTime) <= film.currentTime + .1);
    chapters.forEach(button => {
      if (button === current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  });

  const dialog = document.getElementById('image-dialog');
  let lastOpener = null;
  document.querySelectorAll('[data-open-shot]').forEach(button => {
    button.addEventListener('click', () => {
      const shot = byId.get(button.dataset.openShot);
      if (!shot) return;
      lastOpener = button;
      document.getElementById('dialog-title').textContent = shot.label;
      const image = document.getElementById('dialog-image');
      image.src = shot.src;
      image.alt = shot.alt;
      document.getElementById('dialog-note').textContent = `${shot.caption}. ${shot.boundary}`;
      dialog.showModal();
      document.body.classList.add('modal-open');
    });
  });
  document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    lastOpener?.focus({preventScroll: true});
  });

  const header = document.querySelector('.site-header');
  const menu = document.getElementById('menu-toggle');
  const navigation = document.getElementById('navigation');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => {if (!header.contains(event.target)) closeMenu();});
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  function openMeetingRequest() {
    if (location.hash === '#voov') document.getElementById('voov').open = true;
  }
  addEventListener('hashchange', openMeetingRequest);
  openMeetingRequest();

  async function sendInquiry(event) {
    const form = event.currentTarget;
    event.preventDefault();
    if (!form.reportValidity()) return;
    const submit = form.querySelector('button[type=submit]');
    const status = form.querySelector('[role=status]');
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = form.dataset.sending;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new FormData(form), headers: {Accept: 'application/json'}, signal: controller.signal
      });
      if (!response.ok) throw new Error('Submission failed');
      status.textContent = form.dataset.success;
      form.reset();
    } catch (_) {
      status.textContent = form.dataset.failed;
    } finally {
      clearTimeout(timer);
      submit.disabled = false;
    }
  }
  document.querySelectorAll('[data-contact-form], [data-meeting-request]').forEach(form => {
    form.addEventListener('submit', sendInquiry);
  });
  document.documentElement.classList.add('js');
  addEventListener('hashchange', followFeatureLink);
  addEventListener('load', followFeatureLink);
  followFeatureLink();
})();
