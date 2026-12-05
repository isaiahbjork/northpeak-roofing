import { initNav, initLeadForms, initLive, initChalk, initMobileBar } from './common.js';

initNav();
initLeadForms();
initLive();
initChalk();
initMobileBar();
const city = document.body.dataset.city;
if (city) {
  document.querySelectorAll(`.map_svg [data-city="${city}"]`).forEach((el) => el.classList.add('is-current'));
  document.querySelectorAll(`.map_city[data-city="${city}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));
}

// Blog posts: highlight the section you're reading in the "On this page" list.
const toc = [...document.querySelectorAll('.post_toc a')];
if (toc.length && 'IntersectionObserver' in window) {
  const map = new Map(toc.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      toc.forEach((a) => a.classList.remove('is-active'));
      map.get(e.target.id)?.classList.add('is-active');
    });
  }, { rootMargin: '-96px 0px -60% 0px' });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// Blog index: topic filter (the full list shows without JS).
const filter = document.querySelector('[data-blog-filter]');
if (filter) {

  const rows = [...document.querySelectorAll('[data-blog-list] .blog-row')];
  const status = document.querySelector('.blog-list_status');
  filter.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const cat = btn.dataset.cat;
    filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    let n = 0;
    rows.forEach((r) => { const show = !cat || r.dataset.cat === cat; r.hidden = !show; n += show; });
    const feat = document.querySelector('.blog-feature');
    if (feat) { const show = !cat || feat.dataset.cat === cat; feat.hidden = !show; n += show && !!cat; }
    const h = document.getElementById('all-h');
    if (h) h.textContent = cat || 'All articles';
    status.textContent = cat ? `${n} ${n === 1 ? 'article' : 'articles'} in ${cat}.` : '';
  });
}
