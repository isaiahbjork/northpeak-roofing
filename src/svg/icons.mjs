// Northpeak trade icon set. 24px grid, 1.75 stroke, round caps/joins, 1.5 corner radius.
const P = {
  leak: '<path d="M3 10.5 12 3.5l9 7"/><path d="M12 10.5c-1.9 2.4-3 4.1-3 5.4a3 3 0 0 0 6 0c0-1.3-1.1-3-3-5.4z"/>',
  replace: '<path d="M2.5 12.5 12 5l9.5 7.5"/><path d="M6 15.5 12 11l6 4.5"/><path d="M9.5 18.5 12 16.8l2.5 1.7"/>',
  hail: '<path d="M7 15h10a3.8 3.8 0 0 0 .6-7.6A5.3 5.3 0 0 0 7.5 8 3.5 3.5 0 0 0 7 15z"/><circle cx="8.5" cy="19" r="1"/><circle cx="12.5" cy="20.5" r="1"/><circle cx="16" cy="18.6" r="1"/>',
  gutter: '<path d="M2.5 6.5h19"/><path d="M4 6.5v3.3c0 .9.7 1.7 1.7 1.7h12.6c1 0 1.7-.8 1.7-1.7V6.5"/><path d="M16.5 11.5v7.5c0 .8-.7 1.5-1.5 1.5h-2"/>',
  siding: '<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 7.7h16M4 11.9h16M4 16.1h16"/>',
  icedam: '<path d="M3 10.5 12 4l9 6.5"/><path d="M4.5 12.5h15"/><path d="M7 12.5v3.5M10.2 12.5v6M13.4 12.5v3M16.6 12.5v5"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.2 2.9 7.9 7 9.5 4.1-1.6 7-5.3 7-9.5V6z"/><path d="m9 12 2.1 2.1L15 10"/>',
  crew: '<path d="M3.5 16.5h17"/><path d="M5.5 16.5a6.5 6.5 0 0 1 13 0"/><path d="M10 10.4V8.5h4v1.9"/><path d="M12 10v6.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="m9 14.6 2 2 4-4"/>',
  financing: '<rect x="2.5" y="6" width="19" height="12.5" rx="1.5"/><path d="M2.5 10h19"/><path d="M6.5 14.5h4"/>',
  magnet: '<path d="M5.5 4h4v8a2.5 2.5 0 0 0 5 0V4h4v8a6.5 6.5 0 0 1-13 0z"/><path d="M5.5 8h4M14.5 8h4"/>',
  claim: '<path d="M8.5 4.5H7A1.5 1.5 0 0 0 5.5 6v13.5A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V6A1.5 1.5 0 0 0 17 4.5h-1.5"/><rect x="8.5" y="3" width="7" height="3" rx="1"/><path d="m9 13.5 2 2 4-4"/>',
  flat: '<path d="M4.5 20.5V9.5h15v11"/><path d="M3 9.5h18"/><path d="M14 9.5v-3h3.5v3"/><path d="M8 13.5h2.5M13.5 13.5H16M8 17h2.5M13.5 17H16"/>',
  phone: '<path d="M5.2 3.8h3.3l1.6 4.4-2.1 1.4a11.2 11.2 0 0 0 6.4 6.4l1.4-2.1 4.4 1.6v3.3a1.6 1.6 0 0 1-1.7 1.6C11.2 19.9 4.1 12.8 3.6 5.5a1.6 1.6 0 0 1 1.6-1.7z"/>',
  text: '<path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-7.5l-4.5 3.8v-3.8H5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5z"/><path d="M8 9.5h8M8 12.5h5"/>',
  arrow: '<path d="M4.5 12h15"/><path d="m13.5 6 6 6-6 6"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevL: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  chevR: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  tarp: '<path d="M3 11 12 4l9 7"/><path d="M6 13.5 12 9l6 4.5v6H6z"/><path d="m9 16.5 6-3"/>',
};

export function icon(name, cls = 'icon') {
  return `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name]}</svg>`;
}

export const STAR = '<svg class="icon-star" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M10 1.6l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/></svg>';
export const stars = (n = 5) => `<span class="stars" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<span class="${i < n ? 'is-on' : 'is-off'}">${STAR}</span>`).join('')}</span>`;

// Brand mark: a roof chevron whose right leg climbs higher, a peak with a snow cap.
export const LOGO_MARK = `<svg class="logo_mark" viewBox="0 0 40 32" width="40" height="32" aria-hidden="true" focusable="false"><path d="M2 27 17 12l5 5 7-12 9 22" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linejoin="miter" stroke-linecap="square"/><path d="m25.6 10.8 3.4-5.8 2.6 6-3-1.4z" fill="#F2A63B"/></svg>`;

// Roof-shape glyphs for the estimator.
export const SHAPES = {
  gable: '<svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true" focusable="false"><path d="M8 34V20L24 8l16 12v14z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M24 8h24l8 12v14H40" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M40 20h16" stroke="currentColor" stroke-width="1.75"/></svg>',
  hip: '<svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true" focusable="false"><path d="M6 22 20 10h24l14 12z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M10 22v12h44V22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/></svg>',
  complex: '<svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true" focusable="false"><path d="M4 24 18 12l8 7 10-12 10 9 4-3 10 11" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M8 21v13h48V25" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M26 19v15" stroke="currentColor" stroke-width="1.75"/></svg>',
};

// Our own warranty badge (no real certification marks).
export const BADGE_WARRANTY = `<svg class="badge-warranty" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="25-Year Written Warranty badge">
<defs><path id="bw-arc" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0"/></defs>
<circle cx="60" cy="60" r="58" fill="#1F3B2D"/><circle cx="60" cy="60" r="52" fill="none" stroke="#F2A63B" stroke-width="1.5" stroke-dasharray="2 3"/>
<text font-family="Archivo Expanded, Archivo, sans-serif" font-weight="600" font-size="8.6" letter-spacing="2.2" fill="#FAF8F4"><textPath href="#bw-arc" startOffset="0" textLength="262" lengthAdjust="spacing">WRITTEN WARRANTY · WORKMANSHIP ·</textPath></text>
<text x="60" y="66" text-anchor="middle" font-family="Archivo Expanded, Archivo, sans-serif" font-weight="800" font-size="34" fill="#FAF8F4">25</text>
<text x="60" y="80" text-anchor="middle" font-family="Archivo Expanded, Archivo, sans-serif" font-weight="600" font-size="8" letter-spacing="2" fill="#F2A63B">YEARS</text>
</svg>`;
