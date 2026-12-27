// Kleine Helfer: HTML bauen (immer maskiert), Datum, Zufall, Zahlenformat

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
class Roh { constructor(s) { this.s = s; } toString() { return this.s; } }
export const roh = (s) => new Roh(String(s ?? ''));
const teil = (v) => (v instanceof Roh ? v.s : Array.isArray(v) ? v.map(teil).join('') : v === false || v == null ? '' : esc(v));
// html`…` maskiert jeden eingesetzten Wert. Nur roh(…) und andere html`…` bleiben, wie sie sind.
export const html = (t, ...w) => new Roh(t.reduce((a, s, i) => a + s + (i < w.length ? teil(w[i]) : ''), ''));

export const TAG = 86400000;
// Ein Lerntag beginnt um 4 Uhr, damit Lernen nach Mitternacht noch zu „heute“ zählt
export const tagNr = (ts = Date.now()) => { const d = new Date(ts - 4 * 3600000); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / TAG); };
export const nrZuDatum = (n) => new Date(n * TAG);
export const isoZuNr = (iso) => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ''); return m ? Math.round(Date.UTC(+m[1], m[2] - 1, +m[3]) / TAG) : null; };
export const nrZuIso = (n) => nrZuDatum(n).toISOString().slice(0, 10);
const fmtD = (o) => { const f = new Intl.DateTimeFormat('de-DE', { ...o, timeZone: 'UTC' }); return (n) => f.format(nrZuDatum(n)); };
export const dLang = fmtD({ weekday: 'long', day: 'numeric', month: 'long' });
export const dKurz = fmtD({ day: '2-digit', month: '2-digit', year: 'numeric' });
export const dMini = fmtD({ day: 'numeric', month: 'short' });
export const dWt = fmtD({ weekday: 'short' });

export const zahl = (n, st = 2) => Number(n).toLocaleString('de-DE', { maximumFractionDigits: st });
export const mz = (n, eins, viele) => `${zahl(n)} ${n === 1 ? eins : viele}`;
export const klemme = (x, a, b) => Math.min(b, Math.max(a, x));
export const mittel = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

// Wiederholbarer Zufall: gleiche Startzahl, gleiche Aufgabe
export function wuerfel(start) {
  let a = (start >>> 0) || 1;
  const r = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { r, ganz: (x, y) => x + Math.floor(r() * (y - x + 1)), aus: (l) => l[Math.floor(r() * l.length)], misch: (l) => { const c = [...l]; for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; } };
}
export const neuerWuerfel = () => wuerfel((Math.random() * 2 ** 32) >>> 0);
// Kurzer, stabiler Name aus einem Text (FNV-1a). So behält eine Karte ihren Lernstand, auch wenn andere dazukommen
export const kurzname = (s) => { let h = 0x811c9dc5; for (const c of new TextEncoder().encode(s)) { h ^= c; h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };

// IHK-Notenschlüssel
export const note = (p) => (p >= 92 ? 1 : p >= 81 ? 2 : p >= 67 ? 3 : p >= 50 ? 4 : p >= 30 ? 5 : 6);
export const notenwort = ['', 'sehr gut', 'gut', 'befriedigend', 'ausreichend', 'mangelhaft', 'ungenügend'];
export const BEREICH = {
  ga1: { kurz: 'GA1', name: 'Konzeption und Administration', lang: 'Konzeption und Administration von IT-Systemen', min: 90 },
  ga2: { kurz: 'GA2', name: 'Netzwerke', lang: 'Analyse und Entwicklung von Netzwerken', min: 90 },
  wiso: { kurz: 'WiSo', name: 'Wirtschafts- und Sozialkunde', lang: 'Wirtschafts- und Sozialkunde', min: 60 },
  projekt: { kurz: 'Projekt', name: 'Projekt und Fachgespräch', lang: 'Planen und Umsetzen eines Projektes der Systemintegration', min: 30 },
};
