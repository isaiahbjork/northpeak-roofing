// Shared behaviour for every page: nav, lead forms, quick-contact bar.
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initNav() {
  const bar = document.querySelector('.navbar');
  const toggle = document.querySelector('.navbar_toggle');
  const menu = document.getElementById('site-menu');
  if (toggle && menu) {
    // The phone menu locks the page behind it (overflow on <html> keeps scrollY, so nothing jumps on close;
    // the touchmove guard covers older iOS; Lenis on the home page stops via the np:scroll-lock event).
    menu.setAttribute('data-lenis-prevent', '');
    const guard = (e) => { if (!menu.contains(e.target)) e.preventDefault(); };
    const lock = (on) => {
      document.documentElement.classList.toggle('is-menu-locked', on);
      document[on ? 'addEventListener' : 'removeEventListener']('touchmove', guard, { passive: false });
      document.dispatchEvent(new CustomEvent('np:scroll-lock', { detail: on }));
    };
    const close = () => { if (toggle.getAttribute('aria-expanded') === 'true') lock(false); toggle.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      lock(open);
      if (open) menu.querySelector('a, button')?.focus();
    });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { close(); toggle.focus(); } });
    window.matchMedia('(min-width: 992px)').addEventListener('change', (e) => { if (e.matches) close(); });
  }
  // Services: a panel on desktop (hover or click), an accordion inside the phone menu.
  document.querySelectorAll('[data-nav-dd]').forEach((dd) => {
    const btn = dd.querySelector('.navbar_dd-btn');
    const wide = window.matchMedia('(min-width: 992px)');
    const hover = window.matchMedia('(hover: hover)');
    let t = 0, hoverAt = 0;
    const set = (open) => { clearTimeout(t); btn.setAttribute('aria-expanded', String(open)); dd.classList.toggle('is-open', open); };
    // a click right after hover opened the panel keeps it open instead of toggling it shut
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true' || performance.now() - hoverAt < 600));
    dd.addEventListener('mouseenter', () => { hoverAt = performance.now(); });
    dd.addEventListener('mouseenter', () => { if (wide.matches && hover.matches) { clearTimeout(t); t = setTimeout(() => set(true), 60); } });
    dd.addEventListener('mouseleave', () => { if (wide.matches && hover.matches) { clearTimeout(t); t = setTimeout(() => set(false), 160); } });
    dd.addEventListener('focusout', (e) => { if (wide.matches && !dd.contains(e.relatedTarget)) set(false); });
    dd.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dd.classList.contains('is-open')) { e.stopPropagation(); set(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (wide.matches && !dd.contains(e.target)) set(false); });
  });
  if (bar) {
    const onScroll = () => bar.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
}

const digits = (s) => s.replace(/\D/g, '');
function formatPhone(v) {
  let d = digits(v);
  if (d.length === 11 && d[0] === '1') d = d.slice(1);
  if (d.length !== 10) return v;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

// When the office calls back: within the hour (rounded up to 5 minutes) during Mon–Fri 7a–6p,
// otherwise first thing the next working morning.
export function callbackWhen(now = new Date()) {
  const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  if (d >= 1 && d <= 5 && h >= 7 && h < 17) {
    const t = new Date(now.getTime() + 60 * 60000);
    t.setMinutes(Math.ceil(t.getMinutes() / 5) * 5, 0, 0);
    return `by ${t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase()}`;
  }
  const next = (d === 5 && h >= 17) || d === 6 || (d === 0) ? 'Monday' : (h < 7 ? 'this morning' : 'tomorrow');
  return next === 'this morning' ? 'first thing this morning, 7–8 am' : `first thing ${next}, 7–8 am`;
}

// The snapped chalk line: draws once when it scrolls into view (static for reduced motion or no JS).
export function initChalk() {
  const lines = document.querySelectorAll('.chalk');
  if (!lines.length || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-snapped'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  lines.forEach((l) => { l.classList.add('is-armed'); io.observe(l); });
}

// Phones: the quick-contact bar stays tucked away while the hero form (with its own button) is on screen.
export function initMobileBar() {
  const bar = document.querySelector('.mobile-bar');
  const heroForm = document.querySelector('.section_hero [data-lead-form]');
  if (!bar || !heroForm || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => bar.classList.toggle('is-tucked', e.isIntersecting), { threshold: 0.15 }).observe(heroForm.closest('.w-form') || heroForm);
}

export function initLeadForms() {
  document.querySelectorAll('[data-lead-form]').forEach((form) => {
    const wrap = form.closest('.w-form');
    const done = wrap.querySelector('.w-form-done');
    const phone = form.querySelector('input[name="phone"]');
    const addr = form.querySelector('input[name="address"]');
    phone.addEventListener('blur', () => { phone.value = formatPhone(phone.value); });
    const setErr = (input, bad) => {
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      document.getElementById(input.getAttribute('aria-describedby')).hidden = !bad;
    };
    [phone, addr].forEach((i) => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') validate(false); }));
    function validate(focus = true) {
      const badAddr = addr.value.trim().length < 5;
      const d = digits(phone.value);
      const badPhone = !(d.length === 10 || (d.length === 11 && d[0] === '1'));
      setErr(addr, badAddr); setErr(phone, badPhone);
      if (focus) (badAddr ? addr : badPhone ? phone : null)?.focus();
      return !badAddr && !badPhone;
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) return;
      const btn = form.querySelector('button[type="submit"]');
      const label = btn.innerHTML;
      btn.disabled = true; btn.setAttribute('aria-busy', 'true');
      btn.innerHTML = '<span class="lead-form_spin" aria-hidden="true"></span> Sending…';
      const street = addr.value.split(',')[0].trim();
      done.querySelector('[data-done-street]').textContent = street || 'your street';
      done.querySelector('[data-done-h]').textContent = `Got it. Hannah will call ${formatPhone(phone.value)} ${callbackWhen()}.`;
      setTimeout(() => {
        form.hidden = true; done.hidden = false; done.focus();
        btn.disabled = false; btn.removeAttribute('aria-busy'); btn.innerHTML = label;
      }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650);
    });
  });
}

// Path cards / financing links pre-select the "What's going on?" chip on the quote form.
export function initIssueLinks() {
  document.querySelectorAll('[data-issue]').forEach((a) => {
    a.addEventListener('click', () => {
      const r = document.querySelector(`#wf-form-Quote input[name="issue"][value="${a.dataset.issue}"]`);
      if (r) r.checked = true;
    });
  });
}

// "Live" details computed from today's date, so the page never shows a stale week.
// The HTML ships honest no-JS fallbacks ("this week", "about two weeks out").
export function initLive(now = new Date()) {
  const fmt = (d, o) => d.toLocaleDateString('en-US', o);
  const set = (k, v) => document.querySelectorAll(`[data-live="${k}"]`).forEach((el) => { el.textContent = v; });
  // Next open install week: the Monday on or after today + 10 days.
  const w = new Date(now); w.setDate(w.getDate() + 10);
  w.setDate(w.getDate() + ((8 - w.getDay()) % 7));
  const wk = fmt(w, { month: 'short', day: 'numeric' });
  set('install-week', `the week of ${wk}`);
  set('install-week-cap', `Week of ${wk}`);
  // Last finished job: crews finish Mon-Sat, so count back to the latest weekday 1-3 days ago.
  const day = Math.floor(now / 864e5);
  let n = 1 + (day % 3);
  const last = new Date(now); last.setDate(last.getDate() - n);
  if (last.getDay() === 0) n += 1;
  set('last-job', n === 1 ? 'yesterday' : `${n} days ago`);
  set('year', String(now.getFullYear()));
  const c = new Date(now.getFullYear(), now.getMonth() - 2, 1);
  set('cert-date', fmt(c, { month: 'long', year: 'numeric' }));
}
