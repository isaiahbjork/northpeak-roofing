import { initNav, initLeadForms, initIssueLinks, initLive, reduceMotion, initChalk, initMobileBar } from './common.js';
import { estimate } from './estimate-calc.mjs';

initNav();
initLeadForms();
initIssueLinks();
initLive();
initChalk();
initMobileBar();

let lenis = null;
document.addEventListener('np:scroll-lock', (e) => (e.detail ? lenis?.stop() : lenis?.start())); // phone menu open

/* ------------------------------------------------ instant estimate */
const est = document.getElementById('estimator');
let lastEstimate = null;
if (est) {
  const size = est.querySelector('#est-size');
  const sizeOut = est.querySelector('#est-size-out');
  const price = est.querySelector('.estimator_price');
  const out = (k) => est.querySelector(`[data-out="${k}"]`);
  const read = () => ({
    size: +size.value,
    stories: +est.querySelector('input[name="stories"]:checked').value,
    shape: est.querySelector('input[name="shape"]:checked').value,
    material: est.querySelector('input[name="material"]:checked').value,
    garage: est.querySelector('input[name="garage"]:checked').value === 'yes',
  });
  // start from the server-rendered range so the first update() doesn't force a layout for the tick animation
  let prevRange = est.querySelector('[data-out="range"]').textContent;
  const update = () => {
    const a = read();
    const e = estimate(a);
    lastEstimate = e;
    const label = `${a.size.toLocaleString('en-US')} sq ft`;
    sizeOut.textContent = label;
    size.setAttribute('aria-valuetext', `${a.size.toLocaleString('en-US')} square feet`);
    size.style.setProperty('--fill', `${((a.size - 1000) / 4000) * 100}%`);
    if (e.range !== prevRange) {
      out('range').textContent = e.range;
      price.classList.remove('is-tick'); void price.offsetWidth; price.classList.add('is-tick');
      prevRange = e.range;
    }
    out('monthly').textContent = e.monthlyText;
    out('squares').textContent = `About ${e.squares} squares of roof`;
    out('days').textContent = `Usually ${e.days} ${e.days === 1 ? 'day' : 'days'} on site`;
    e.split.forEach((x, i) => {
      est.querySelector(`[data-split-l="${i}"]`).textContent = x.label;
      est.querySelector(`[data-split-p="${i}"]`).textContent = `${x.pct}%`;
      est.querySelector(`[data-split-v="${i}"]`).textContent = x.text;
      est.querySelector(`[data-split-bar="${i}"]`).style.flexGrow = x.pct;
    });
  };
  est.addEventListener('input', update);
  est.addEventListener('change', update);
  update();

  // hand the answers to the quote form
  est.querySelector('[data-handoff]').addEventListener('click', () => {
    const form = document.getElementById('wf-form-Quote');
    if (!form || !lastEstimate) return;
    form.querySelector('input[name="estimate"]').value = lastEstimate.summary;
    const box = form.querySelector('.lead-form_estimate');
    box.querySelector('[data-estimate-summary]').textContent = lastEstimate.summary;
    box.hidden = false;
    const replace = form.querySelector('input[name="issue"][value="replace"]');
    if (replace) replace.checked = true;
    const target = document.getElementById('quote');
    const focusField = () => form.querySelector('input[name="address"]').focus({ preventScroll: true });
    if (lenis) lenis.scrollTo(target, { offset: -70, duration: 1.2, onComplete: focusField });
    else { target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); setTimeout(focusField, reduceMotion ? 0 : 700); }
  });
}

/* ------------------------------------------------ before / after */
const frame = document.querySelector('.ba_frame');
if (frame) {
  const range = frame.querySelector('.ba_range');
  const setPos = (v) => frame.style.setProperty('--pos', `${v}%`);
  range.addEventListener('input', () => setPos(range.value));
  const tabs = [...document.querySelectorAll('.ba_tab')];
  const sets = [...frame.querySelectorAll('.ba_set')];
  const metas = [...document.querySelectorAll('.ba_meta-set')];
  const panel = document.getElementById('ba-panel');
  const select = (i, focus) => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    sets.forEach((s, k) => s.classList.toggle('is-active', k === i));
    metas.forEach((m, k) => m.classList.toggle('is-active', k === i));
    panel.setAttribute('aria-labelledby', tabs[i].id);
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select((i + d + tabs.length) % tabs.length, true); }
    });
  });
  // one gentle hint sweep the first time it scrolls into view
  if (!reduceMotion) {
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const path = (t) => 50 + Math.sin(t * Math.PI * 2) * 14 * (1 - t);
      const step = (now) => {
        const t = Math.min(1, (now - start) / 1600);
        if (document.activeElement !== range) { const v = path(t); setPos(v); range.value = Math.round(v); }
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(frame);
  }
}

/* ------------------------------------------------ reviews carousel */
const track = document.querySelector('.reviews_track');
if (track) {
  const prev = document.querySelector('[data-rev="prev"]');
  const next = document.querySelector('[data-rev="next"]');
  const card = () => track.querySelector('.review-card').getBoundingClientRect().width + 16;
  const sync = () => {
    const atStart = track.scrollLeft <= 8; // the first card snaps to the 4px focus-ring padding
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    prev.disabled = atStart; next.disabled = atEnd;
    track.classList.toggle('is-mid', !atStart && !atEnd);
    track.classList.toggle('is-end', atEnd);
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -card(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: card(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  // measuring scrollWidth forces layout; wait until the page has loaded and gone idle
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(sync, { timeout: 3000 }) : setTimeout(sync, 1500));
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
}

/* ------------------------------------------------ service-area map <-> list */
const hot = (slug, on) => document.querySelectorAll(`[data-city="${slug}"]`).forEach((p) => p.classList.toggle('is-hot', on));
let userOnMap = false;
document.querySelectorAll('[data-city]').forEach((el) => {
  const slug = el.dataset.city;
  const on = () => { userOnMap = true; document.querySelectorAll('.is-hot[data-city]').forEach((p) => p.classList.remove('is-hot')); hot(slug, true); };
  const off = () => { userOnMap = false; hot(slug, false); };
  el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off);
  el.addEventListener('focus', on); el.addEventListener('blur', off);
});

// Map motion: county lines trace in, the rivers run down through the cities, the eight cities fill in
// nearest-first from the yard, then the map tours each city's drive from Roseville until you take over.
const areaMap = document.querySelector('.section_area .area_map');
if (areaMap && !reduceMotion && 'IntersectionObserver' in window) {
  areaMap.classList.add('is-armed');
  const tour = [...areaMap.querySelectorAll('.map_city')].sort((a, b) => a.style.getPropertyValue('--i') - b.style.getPropertyValue('--i')).map((a) => a.dataset.city);
  let timer = 0, step = 0, current = null;
  const tick = () => {
    if (!userOnMap) {
      if (current) hot(current, false);
      current = tour[step++ % tour.length];
      hot(current, true);
    }
    timer = setTimeout(tick, 2200);
  };
  const stop = () => { clearTimeout(timer); timer = 0; if (current) hot(current, false); current = null; };
  let revealed = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      if (!revealed) {
        revealed = true;
        requestAnimationFrame(() => areaMap.classList.add('is-in'));
        setTimeout(() => areaMap.classList.add('is-settled'), 2600);
        timer = setTimeout(tick, 2900);
      } else if (!timer) timer = setTimeout(tick, 600);
    } else if (revealed) stop();
  }, { threshold: 0.35 }).observe(areaMap);
}

/* ------------------------------------------------ crew intro dialog */
document.querySelectorAll('[data-dialog]').forEach((btn) => {
  const dlg = document.getElementById(`dialog-${btn.dataset.dialog}`);
  // The page behind the dialog holds still: Lenis stops the wheel, overflow on <html> keeps scrollY,
  // and the touchmove guard covers iOS (touches inside the dialog still scroll it).
  const guard = (e) => { if (!e.target.closest('.dialog_inner')) e.preventDefault(); };
  const lock = (on) => {
    const root = document.documentElement;
    root.style.paddingRight = on ? `${window.innerWidth - root.clientWidth}px` : '';
    root.classList.toggle('is-menu-locked', on);
    document[on ? 'addEventListener' : 'removeEventListener']('touchmove', guard, { passive: false });
  };
  btn.addEventListener('click', () => { lock(true); dlg.showModal(); lenis?.stop(); });
  dlg.addEventListener('close', () => { lock(false); lenis?.start(); btn.focus({ preventScroll: true }); });
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
});

/* ------------------------------------------------ motion (skipped entirely for reduced motion) */
if (!reduceMotion) {
  // GSAP + Lenis (~50 KB gz) stay off the first-screen critical path: they load on the first
  // scroll / touch / key press, or after the page has sat idle for a few seconds.
  let booted = false;
  const boot = () => { if (booted) return; booted = true; import('./motion.js').then((m) => { lenis = m.initMotion(); }); };
  ['scroll', 'pointerdown', 'touchstart', 'keydown', 'wheel'].forEach((ev) => window.addEventListener(ev, boot, { once: true, passive: true }));
  const idle = () => setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(boot, { timeout: 2000 }) : boot()), 4000);
  if (location.hash || scrollY > 0) boot();
  else if (document.readyState === 'complete') idle();
  else window.addEventListener('load', idle, { once: true });
}
