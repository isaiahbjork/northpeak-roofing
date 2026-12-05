// Loaded after `load`, only when motion is allowed: Lenis, GSAP ScrollTrigger, the roof explode.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initMotion() {
  const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('visibilitychange', () => (document.hidden ? lenis.stop() : lenis.start()));

  initAnatomy();
  initReveals();
  ScrollTrigger.refresh();
  return lenis;
}

/* The signature: the roof comes apart one layer at a time, then closes back up. */
function initAnatomy() {
  const sec = document.querySelector('.section_anatomy');
  if (!sec) return;
  const layers = [...sec.querySelectorAll('.roof_layer')];
  const items = [...sec.querySelectorAll('.anatomy_item')];
  const stage = sec.querySelector('.roof_stage');
  const model = sec.querySelector('.roof_model');
  const fill = sec.querySelector('.anatomy_meter-fill');
  const N = layers.length;
  const VH = +stage.dataset.h;
  const GAP = (+stage.dataset.gap / VH) * 100;     // % of the stage height
  const total = (+stage.dataset.lift / VH) * 100;
  sec.classList.add('is-animated');

  const A = 0.05, B = 0.8, C = 0.92;        // hold, steps, reassemble
  const len = (B - A) / N;
  let lastActive = -2, lastDone = null;

  function render(p) {
    const close = 1 - ease(clamp((p - B) / (C - B)));
    // Step i opens the gap ABOVE layer i (everything over it lifts), so the active layer's own top face,
    // its highlight and its callout dot are what the visitor sees. The decking never leaves the rafters.
    let acc = 0, open = 0, active = 0;
    for (let i = 0; i < N; i++) {
      const t = clamp((p - (A + i * len)) / len);
      const g = ease(clamp(t / 0.6)) * close;
      layers[i].style.transform = `translate3d(0, ${(-GAP * acc).toFixed(3)}%, 0)`;
      if (i < N - 1) { acc += g; open += g; }
      if (p >= A + i * len) active = i;
    }
    model.style.transform = `translate3d(0, ${(-(total / 2) * (1 - open / (N - 1))).toFixed(3)}%, 0)`;
    const done = p >= C;
    if (done) active = -1;
    if (active !== lastActive) {
      layers.forEach((l, i) => { l.classList.toggle('is-active', i === active); l.classList.toggle('is-above', active >= 0 && i > active); });
      items.forEach((l, i) => l.classList.toggle('is-active', i === active));
      lastActive = active;
    }
    if (done !== lastDone) { sec.classList.toggle('is-done', done); lastDone = done; }
    fill.style.transform = `scaleX(${p.toFixed(3)})`;
  }

  // Desktop: hold the list at its tallest state (any one layer open, or the closing line), so the column's
  // height never changes while pinned and nothing re-centres between steps.
  const list = sec.querySelector('.anatomy_list');
  const fin = sec.querySelector('.anatomy_final');
  const skip = sec.querySelector('.anatomy_skip');
  const wide = window.matchMedia('(min-width: 992px)');
  function reserve() {
    list.style.minHeight = '';
    if (!wide.matches) return;
    const was = items.findIndex((x) => x.classList.contains('is-active'));
    items.forEach((x) => x.classList.remove('is-active'));
    const closed = list.offsetHeight;
    let tall = closed;
    for (const it of items) { it.classList.add('is-active'); tall = Math.max(tall, list.offsetHeight); it.classList.remove('is-active'); }
    if (was >= 0) items[was].classList.add('is-active');
    const closing = closed + Math.max(0, fin.offsetHeight + 14 - skip.offsetHeight);
    list.style.minHeight = `${Math.ceil(Math.max(tall, closing))}px`;
  }
  // The pinned screen is a fixed 100vh on desktop, so measuring can wait until the section is about a
  // screen away: it never changes the page's height, and the first-load work stays small.
  let reserved = false, rz = 0;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); reserved = true; reserve(); } }, { rootMargin: '120% 0px' });
  io.observe(sec);
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (reserved) reserve(); ScrollTrigger.refresh(); }, 180); }, { passive: true });

  const state = { p: 0 };
  render(0);
  const mobile = window.matchMedia('(max-width: 767px)').matches;
  gsap.to(state, {
    p: 1,
    ease: 'none',
    onUpdate: () => render(state.p),
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: mobile ? '+=210%' : '+=230%',
      pin: sec.querySelector('.anatomy_pin'),
      scrub: 0.5,
      anticipatePin: 1,
    },
  });
}

function initReveals() {
  const els = document.querySelectorAll('.section-header, .path-card, .services_item, .why_item, .review-card, .reviews_summary, .area_copy, .crew_copy, .crew_video, .faq_item, .cta_copy, .financing_layout > *');
  els.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return; // never hide anything already on screen
    gsap.from(el, { y: 22, opacity: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}
