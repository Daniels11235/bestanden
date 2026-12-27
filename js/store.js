// Lernstand. Alles, was passiert, ist ein Ereignis in einer Liste, die nur wächst.
// Vorteil: Zwei Geräte lassen sich ohne Konflikt zusammenführen, weil beide Listen einfach vereinigt werden.
// Einstellungen, eigene Karten und Notizen sind Einträge mit Zeitstempel, da gilt der neuere.
import { tagNr } from './util.js';
import { schritt } from './fsrs.js';

const DBNAME = 'bestanden';
let db = null;
const auf = () => new Promise((ok, nein) => {
  const r = indexedDB.open(DBNAME, 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error);
});
const kv = (art, fn) => new Promise((ok, nein) => { const t = db.transaction('kv', art), q = fn(t.objectStore('kv')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => nein(t.error); });
export const holen = (k) => kv('readonly', (s) => s.get(k));
export const legen = (k, v) => kv('readwrite', (s) => s.put(v, k));

export const leer = () => ({ v: 1, ev: [], reg: {} });
export let stand = leer();
export let lokal = {}; // nur dieses Gerät: Kennung, Sync-Zugang, Entwürfe
export let index = null;

const schl = (e) => e[0] + e[1];
// Reine Funktion: vereinigt zwei Lernstände. Reihenfolge egal, doppelt ausgeführt ändert sich nichts.
export function mische(a, b) {
  const m = new Map();
  for (const e of a.ev) m.set(schl(e), e);
  for (const e of b.ev) if (!m.has(schl(e))) m.set(schl(e), e);
  const reg = { ...a.reg };
  for (const [k, x] of Object.entries(b.reg)) { const y = reg[k]; if (!y || x.t > y.t || (x.t === y.t && x.d > y.d)) reg[k] = x; }
  return { v: 1, ev: [...m.values()].sort((x, y) => x[0] - y[0] || (x[1] < y[1] ? -1 : 1)), reg };
}
export function pruefe(x) {
  if (!x || x.v !== 1 || !Array.isArray(x.ev) || typeof x.reg !== 'object' || !x.reg) throw new Error('Das ist kein Lernstand aus dieser App.');
  return { v: 1, ev: x.ev.filter((e) => Array.isArray(e) && Number.isFinite(e[0]) && typeof e[1] === 'string' && typeof e[2] === 'string'), reg: Object.fromEntries(Object.entries(x.reg).filter(([, r]) => r && Number.isFinite(r.t))) };
}

// Auswertung aus der Ereignisliste
const neuerIndex = () => ({ karten: {}, fragen: {}, rechnen: {}, aufgaben: {}, sim: [], orig: {}, gelesen: {}, tage: {} });
const tagvon = (ix, ts) => (ix.tage[tagNr(ts)] ||= { sek: 0, k: 0, q: 0, neu: 0, themen: new Set(), art: new Set() });
export function anwenden(ix, e) {
  const [ts, , typ, id, a, b] = e, T = tagvon(ix, ts);
  if (typ === 'K') { if (!ix.karten[id]) T.neu++; ix.karten[id] = schritt(ix.karten[id] || null, a, tagNr(ts)); T.k++; T.art.add('K'); }
  else if (typ === 'Q') { const f = (ix.fragen[id] ||= { n: 0, ok: 0, reihe: 0, falsch: 0, sicherFalsch: 0 }); f.n++; const gut = a && !b; if (a) f.ok++; else { f.falsch++; } f.reihe = gut ? f.reihe + 1 : 0; f.zuletzt = tagNr(ts); f.letzt = gut ? 1 : 0; if (gut && f.reihe === 1) f.seit = f.zuletzt; T.q++; T.art.add('Q'); }
  else if (typ === 'R') { const g = (ix.rechnen[id] ||= { n: 0, ok: 0, letzte: [] }); g.n++; if (a) g.ok++; g.letzte = [...g.letzte, a ? 1 : 0].slice(-5); g.zuletzt = tagNr(ts); T.q++; T.art.add('R'); }
  else if (typ === 'A') { const g = (ix.aufgaben[id] ||= { n: 0, best: 0, letzt: 0 }); g.n++; g.letzt = b ? a / b : 0; g.best = Math.max(g.best, g.letzt); g.punkte = a; g.max = b; g.zuletzt = tagNr(ts); T.art.add('A'); }
  else if (typ === 'S') { ix.sim.push({ ts, bereich: id, punkte: a, info: b }); T.art.add('S'); }
  else if (typ === 'O') { ix.orig[id] = { ts, punkte: a }; T.art.add('S'); }
  else if (typ === 'L') { ix.gelesen[id] = tagNr(ts); T.themen.add(id); T.art.add('L'); }
  else if (typ === 'Z') T.sek += id;
}
export function auswerten(st) {
  const ix = neuerIndex(), weg = new Set(st.ev.filter((e) => e[2] === 'X').map((e) => e[3]));
  for (const e of st.ev) if (e[2] !== 'X' && !weg.has(schl(e))) anwenden(ix, e);
  return ix;
}

let warte = null, letzteZeit = 0;
const hoerer = new Set();
export const beiAenderung = (f) => hoerer.add(f);
export async function sichern() { clearTimeout(warte); warte = null; if (!db) return; await legen('stand', stand); await legen('lokal', lokal); }
const spaeter = () => { clearTimeout(warte); warte = setTimeout(sichern, 250); };
export const lokalSetzen = (o) => { Object.assign(lokal, o); spaeter(); };

const jetzt = () => (letzteZeit = Math.max(Date.now(), letzteZeit + 1));
export function merke(typ, ...werte) {
  const e = [jetzt(), lokal.geraet, typ, ...werte];
  stand.ev.push(e);
  if (typ === 'X') index = auswerten(stand); else anwenden(index, e);
  spaeter(); hoerer.forEach((f) => f());
  return schl(e);
}
export const zurueck = (name) => merke('X', name);
export const reg = (k, sonst) => (stand.reg[k] && stand.reg[k].v !== null ? stand.reg[k].v : sonst);
export function setze(k, v) { stand.reg[k] = { v, t: jetzt(), d: lokal.geraet }; spaeter(); hoerer.forEach((f) => f()); }
export const regListe = (praefix) => Object.entries(stand.reg).filter(([k, r]) => k.startsWith(praefix) && r.v !== null).map(([k, r]) => ({ id: k.slice(praefix.length), ...r.v }));

export function uebernehmen(anderer) {
  const vorher = stand.ev.length;
  stand = mische(stand, anderer); index = auswerten(stand);
  letzteZeit = Math.max(letzteZeit, stand.ev.at(-1)?.[0] || 0);
  spaeter();
  return stand.ev.length - vorher;
}
export async function laden() {
  db = await auf();
  stand = (await holen('stand')) || leer(); lokal = (await holen('lokal')) || {};
  if (!lokal.geraet) { lokal.geraet = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => (b % 36).toString(36)).join(''); await legen('lokal', lokal); }
  index = auswerten(stand); letzteZeit = stand.ev.at(-1)?.[0] || 0;
  navigator.storage?.persist?.().catch(() => {});
}
export async function allesLoeschen() { stand = leer(); lokal = { geraet: lokal.geraet }; index = auswerten(stand); await sichern(); }
export const testZugang = (st, lo) => { stand = st; lokal = lo; index = auswerten(st); };
