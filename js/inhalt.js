// Lerninhalte laden und nachschlagen. Eigene Karten kommen aus dem Lernstand dazu.
import * as S from './store.js';
export let themen = [], aufgaben = [];
const T = new Map(), K = new Map(), Q = new Map(), A = new Map();
export function einlesen(j) {
  themen = j.themen; aufgaben = j.aufgaben; T.clear(); K.clear(); Q.clear(); A.clear();
  for (const t of themen) { T.set(t.id, t); t.gewicht = t.bereich === 'projekt' ? 3 : Math.max(1, t.radar.length); t.karten.forEach((k) => { k.th = t.id; K.set(k.id, k); }); t.fragen.forEach((q) => { q.th = t.id; Q.set(q.id, q); }); }
  for (const a of aufgaben) A.set(a.id, a);
}
export async function laden() { const r = await fetch('data/inhalte.json'); if (!r.ok) throw new Error('Inhalte fehlen'); einlesen(await r.json()); }
export const thema = (id) => T.get(id);
export const frage = (id) => Q.get(id);
export const aufgabe = (id) => A.get(id);
export const eigene = () => S.regListe('karte.').map((k) => ({ ...k, id: 'e-' + k.id, eigen: true }));
export const karte = (id) => K.get(id) || eigene().find((k) => k.id === id);
export const alleKarten = () => [...K.values(), ...eigene()];
export const alleFragen = () => [...Q.values()];
export const vonBereich = (b) => themen.filter((t) => t.bereich === b);
