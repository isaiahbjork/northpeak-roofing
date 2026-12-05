// Build check: every source photo fills exactly one slot. Reads the export map in tools/photos.py
// (op('<unsplash id>') -> export name) and fails if one photo is exported under two slot names.
// Crops of one photo for the same person (dave, dave-face) count as one slot.
import { readFileSync } from 'node:fs';
const py = readFileSync(new URL('../tools/photos.py', import.meta.url), 'utf8');
const SAME_SLOT = [['dave', 'dave-face']];
const uses = new Map();
const add = (id, slot) => { if (!uses.has(id)) uses.set(id, new Set()); uses.get(id).add(slot); };
// direct exports: export(...op('ID')..., 'name', ...)
for (const m of py.matchAll(/export\([^\n]*?op\('([^']+)'\)[^\n]*?,\s*'([a-z0-9-]+)'/g)) add(m[1], m[2]);
// table-driven exports: ('name', 'ID', ...) tuples and 'slug': ('ID', ...) dicts
for (const m of py.matchAll(/\('([a-z0-9-]+)',\s*'([A-Za-z0-9_-]{11})'/g)) add(m[2], m[1]);
for (const m of py.matchAll(/'([a-z-]+)':\s*\('([A-Za-z0-9_-]{11})'/g)) add(m[2], `city-${m[1]}`);
for (const m of py.matchAll(/^D = grade\(op\('([^']+)'\)\)/gm)) add(m[1], 'dave');
const bad = [...uses].filter(([, slots]) => { const s = [...slots]; return s.length > 1 && !SAME_SLOT.some((g) => s.every((x) => g.includes(x))); });
if (bad.length) { console.error('photo-audit: a photo fills more than one slot:\n' + bad.map(([id, s]) => `  ${id}: ${[...s].join(', ')}`).join('\n')); process.exit(1); }
console.log(`photo-audit: ${uses.size} photos, one slot each`);
