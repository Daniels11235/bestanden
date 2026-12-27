// Baut aus inhalte/ die Datei data/inhalte.json und prüft dabei alles. Aufruf: node tools/bauen.mjs
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { lesen } from './lesen.mjs';
const W = new URL('..', import.meta.url);
const fehler = [], alle = { themen: [], aufgaben: [] };
for (const o of ['inhalte/', 'inhalte/aufgaben/']) for (const f of (await readdir(new URL(o, W))).filter((x) => x.endsWith('.md') && x !== 'README.md').sort()) {
  const r = lesen(await readFile(new URL(o + f, W), 'utf8'), o + f, fehler);
  alle.themen.push(...r.themen); alle.aufgaben.push(...r.aufgaben);
}
const { GEN } = await import('../js/rechnen.js').catch((e) => { fehler.push('rechnen.js: ' + e.message); return { GEN: {} }; });
const ids = new Set(), neu = (id, wo) => { if (ids.has(id)) fehler.push(`Doppelt: ${id} (${wo})`); ids.add(id); };
const tid = new Set(alle.themen.map((t) => t.id));
for (const t of alle.themen) {
  neu(t.id, 'Thema'); if (!t.text) fehler.push(`Text fehlt: ${t.id}`); if (!t.kurz) fehler.push(`Kurz fehlt: ${t.id}`);
  if (t.karten.length < 6) fehler.push(`Nur ${t.karten.length} Karten: ${t.id}`); if (t.fragen.length < 4) fehler.push(`Nur ${t.fragen.length} Fragen: ${t.id}`);
  t.karten.forEach((k) => neu(k.id, k.f)); t.fragen.forEach((q) => neu(q.id, q.f)); t.rechnen.forEach((g) => GEN[g] || fehler.push(`Rechner ${g} fehlt (${t.id})`));
}
for (const a of alle.aufgaben) {
  neu(a.id, 'Aufgabe'); a.themen.forEach((t) => tid.has(t) || fehler.push(`Thema ${t} fehlt (${a.id})`)); a.p = a.teile.reduce((s, t) => s + t.p, 0);
  for (const t of a.teile) { const s = t.loesung.reduce((x, l) => x + l.p, 0); if (s < t.p) fehler.push(`${a.id} ${t.id}: Lösung hat ${s} von ${t.p} Punkten`); }
}
const saetze = {}; for (const a of alle.aufgaben) if (a.satz) (saetze[a.satz] ||= []).push(a.p);
for (const [n, l] of Object.entries(saetze)) if (l.length !== 4 || l.reduce((x, y) => x + y, 0) !== 100) fehler.push(`Satz ${n}: ${l.join(' + ')} ist nicht 4 Aufgaben mit 100 Punkten`);
const z = { themen: alle.themen.length, karten: alle.themen.reduce((s, t) => s + t.karten.length, 0), fragen: alle.themen.reduce((s, t) => s + t.fragen.length, 0), aufgaben: alle.aufgaben.length, rechner: Object.keys(GEN).length };
await writeFile(new URL('data/inhalte.json', W), JSON.stringify(alle));
console.log(z); if (fehler.length) { console.log(fehler.slice(0, 60).join('\n')); console.log(`${fehler.length} Fehler`); process.exitCode = 1; } else console.log('Alles in Ordnung');
