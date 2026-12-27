import test from 'node:test'; import assert from 'node:assert/strict';
import './browser.mjs';
import * as S from '../js/store.js'; import * as F from '../js/fsrs.js'; import * as Y from '../js/sync.js'; import * as P from '../js/plan.js'; import { tagNr, isoZuNr, nrZuIso, note } from '../js/util.js'; import { rechne } from '../js/ui.js'; import { md } from '../js/md.js';
test('FSRS-6: Startwerte und Vergessenskurve', () => {
  assert.ok(Math.abs(F.wissen(10, 10) - 0.9) < 1e-9, 'nach S Tagen 90 %'); assert.equal(F.abstand(10), 10); assert.equal(F.abstand(2.3065), 2);
  const k = F.schritt(null, 3, 100); assert.equal(k.s, 2.3065); const k2 = F.schritt(k, 3, 102); assert.ok(k2.s > 6 && k2.s < 15, 'wächst: ' + k2.s); const f = F.schritt(k2, 1, 110); assert.ok(f.s < k2.s && f.aus === 1 && f.d > k2.d);
  assert.ok(F.schritt(k, 4, 102).s > k2.s && F.schritt(k, 2, 102).s < k2.s); for (let g = 1; g < 5; g++) for (const t of [100, 101, 130, 400]) { const x = F.schritt(k, g, t); assert.ok(x.s > 0 && x.d >= 1 && x.d <= 10 && Number.isFinite(x.s)); }
});
const E = (t, d, ...r) => [t, d, ...r], R = (t, d, v) => ({ t, d, v });
test('Zusammenführen: Reihenfolge egal, doppelt schadet nicht, nichts geht verloren', () => {
  const a = { v: 1, ev: [E(1, 'a', 'K', 'x', 3), E(5, 'a', 'K', 'x', 1)], reg: { ziel: R(4, 'a', 30), n: R(1, 'a', 'alt') } }, b = { v: 1, ev: [E(1, 'a', 'K', 'x', 3), E(3, 'b', 'Q', 'y', 1, 0)], reg: { ziel: R(6, 'b', 45), m: R(2, 'b', null) } };
  const ab = S.mische(a, b), ba = S.mische(b, a); assert.deepEqual(ab, ba); assert.equal(ab.ev.length, 3); assert.deepEqual(S.mische(ab, a), ab); assert.equal(ab.reg.ziel.v, 45); assert.equal(ab.reg.n.v, 'alt'); assert.deepEqual(ab.ev.map((e) => e[0]), [1, 3, 5]);
});
test('Rückgängig nimmt genau eine Bewertung zurück', () => { S.testZugang(S.leer(), { geraet: 'g1' }); S.merke('K', 'k1', 3); const n = S.merke('K', 'k1', 1); assert.equal(S.index.karten.k1.aus, 1); S.zurueck(n); assert.equal(S.index.karten.k1.aus, 0); assert.equal(S.index.karten.k1.n, 1); });
test('Verschlüsseln und Koppeln', async () => { const key = Y.neuerSchluessel(), st = { v: 1, ev: [E(1, 'ä', 'K', 'x', 3)], reg: {} }, t = await Y.verschluesseln(st, key); assert.ok(!t.includes('"ev"')); assert.deepEqual(await Y.entschluesseln(t, key), st); await assert.rejects(Y.entschluesseln(t, Y.neuerSchluessel()), /Schlüssel passt nicht/); const z = { repo: 'a/b', token: 'github_pat_x_y', key }; assert.deepEqual(Y.kopplungLesen('Text ' + Y.kopplung(z) + ' mehr'), z); assert.throws(() => Y.kopplungLesen('PRUEFSTAND-abc'), /unvollständig/); });
// Nachgebautes GitHub: eine Datei mit Versionsnummer, lehnt veraltete Schreibversuche ab
function gitHub() { let sha = 0, inhalt = null, puts = 0; return { get puts() { return puts; }, vorPut: null, fetch: async function (u, o = {}) { const a = (s, j) => ({ ok: s < 300, status: s, json: async () => j, text: async () => '' }); if (!o.method) return inhalt == null ? a(404, {}) : a(200, { sha: String(sha), content: inhalt }); const b = JSON.parse(o.body); if (this.vorPut) { const f = this.vorPut; this.vorPut = null; await f(); } if (inhalt != null && b.sha !== String(sha)) return a(409, {}); inhalt = b.content; sha++; puts++; return a(200, {}); } }; }
test('Abgleich zweier Geräte, auch wenn beide gleichzeitig schreiben', async () => {
  const gh = gitHub(), key = Y.neuerSchluessel(), sync = { repo: 'a/b', token: 't', key }; globalThis.fetch = (u, o) => gh.fetch(u, o);
  const g = { iphone: [S.leer(), { geraet: 'ip', sync }], mac: [S.leer(), { geraet: 'mc', sync }] }, auf = (n) => S.testZugang(...g[n]), weg = (n) => { g[n][0] = S.stand; g[n][1] = S.lokal; };
  auf('iphone'); S.merke('K', 'k1', 3); await Y.abgleichen(); weg('iphone');
  auf('mac'); S.merke('Q', 'q1', 1, 0); S.setze('ziel', 45); assert.equal(await Y.abgleichen(), 1); assert.ok(S.index.karten.k1); weg('mac');
  auf('iphone'); assert.equal(await Y.abgleichen(), 1); assert.equal(S.reg('ziel'), 45); const p = gh.puts; await Y.abgleichen(); assert.equal(gh.puts, p, 'ohne Neues wird nicht geschrieben'); weg('iphone');
  // Konflikt: Während das iPhone schreibt, ist der Mac schneller
  auf('iphone'); S.merke('K', 'k2', 4); const altStand = S.stand, altLokal = S.lokal;
  gh.vorPut = async () => { const m = S.mische(g.mac[0], { v: 1, ev: [E(Date.now(), 'mc', 'K', 'k3', 2)], reg: {} }); await gh.fetch('x', { method: 'PUT', body: JSON.stringify({ sha: String(gh.puts), content: btoa(await Y.verschluesseln(S.mische(m, S.leer()), key)) }) }); };
  assert.equal(S.stand, altStand); await Y.abgleichen(); assert.equal(S.lokal, altLokal); assert.ok(S.index.karten.k1 && S.index.karten.k2 && S.index.karten.k3, 'alle drei Karten da');
});
test('Bestehensregeln nach § 24 FIAusbV', () => {
  const p = (ap1, projekt, ga1, ga2, wiso) => P.ergebnis({ ap1, projekt, ga1, ga2, wiso });
  assert.equal(p(50, 50, 50, 50, 50).bestanden, true); assert.equal(p(80, 80, 80, 80, 45).bestanden, true, 'ein Bereich unter 50 geht'); assert.equal(p(80, 80, 80, 45, 45).bestanden, false, 'zwei unter 50 nicht'); assert.equal(p(90, 90, 90, 90, 29).bestanden, false, 'ungenügend'); assert.equal(p(100, 45, 50, 50, 50).bestanden, false, 'Teil 2 unter 50'); assert.equal(p(20, 60, 60, 60, 60).bestanden, true, '20+… = 52'); assert.equal(p(0, 60, 60, 60, 60).bestanden, false, 'Gesamt 48');
  assert.deepEqual([100, 92, 91.9, 81, 80, 67, 66, 50, 49, 30, 29].map(note), [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6]);
});
test('Taschenrechner', () => { assert.equal(rechne('2+3×4'), 14); assert.equal(rechne('(2+3)×4^2'), 80); assert.equal(rechne('10÷4−−1'), 3.5); assert.equal(rechne('1,5×2'), 3); assert.equal(rechne('−2^2'), -4); assert.throws(() => rechne('2+')); assert.throws(() => rechne('1÷0')); });
test('Datum', () => { assert.equal(nrZuIso(isoZuNr('2027-04-28')), '2027-04-28'); assert.equal(tagNr(new Date(2026, 11, 27, 3, 59).getTime()), isoZuNr('2026-12-26')); assert.equal(tagNr(new Date(2026, 11, 27, 4, 1).getTime()), isoZuNr('2026-12-27')); assert.equal(isoZuNr('2027-03-29') - isoZuNr('2027-03-28'), 1); });
test('Textumwandler maskiert HTML', () => { assert.ok(!md('<img src=x onerror=alert(1)> `<b>` **a<i>**').includes('<img')); assert.ok(md('| a | b |\n|---|---|\n| 1 | 2 |').includes('<th>a</th>')); });
test('Tagesplan passt zum Tagesziel, an jedem Tag', async () => {
  const I = await import('../js/inhalt.js'), { readFileSync } = await import('node:fs'); I.einlesen(JSON.parse(readFileSync(new URL('../data/inhalte.json', import.meta.url), 'utf8')));
  const echt = Date.now; const arten = new Set();
  for (const ziel of [15, 30, 45, 60]) for (let d = 0; d < 12; d++) { S.testZugang(S.leer(), { geraet: 'p' }); Date.now = () => echt() + d * 864e5; S.setze('ziel', ziel); const l = P.tagesplan(), min = l.reduce((a, x) => a + x.min, 0); l.forEach((x) => arten.add(x.art)); assert.ok(min >= ziel * 0.55 && min <= ziel * 1.45, `Ziel ${ziel}, Tag ${d}: ${min} min`); assert.ok(l.every((x) => !x.fertig)); }
  Date.now = echt; assert.deepEqual([...arten].sort(), ['aufgabe', 'karten', 'quiz', 'rechnen', 'thema']);
});
test('Neue Karten reichen bis drei Wochen vor der Prüfung', async () => { S.testZugang(S.leer(), { geraet: 'p' }); S.setze('pruefung', nrZuIso(tagNr() + 122)); const n = P.neuProTag(); assert.ok(n >= 5 && n * 101 >= 472, String(n)); S.setze('pruefung', nrZuIso(tagNr() - 1)); assert.ok(P.neuProTag() <= 25); });
test('Neue Karten kommen aus dem gelesenen Thema, sonst gemischt', async () => {
  S.testZugang(S.leer(), { geraet: 'p' }); S.setze('ziel', 45); const l = P.tagesplan(); assert.deepEqual(l.slice(0, 2).map((x) => x.art), ['thema', 'karten']);
  S.merke('L', 'raid'); assert.ok(P.neueKarten().slice(0, 5).every((k) => k.th === 'raid')); const I = await import('../js/inhalt.js'); S.testZugang(S.leer(), { geraet: 'p' }); assert.ok(new Set(P.neueKarten().slice(0, 6).map((k) => k.th)).size >= 4);
  for (const k of I.thema('raid').karten) S.merke('K', k.id, 3); assert.equal(P.faelligeKarten().length, 0); assert.ok(P.koennen('raid') > 0.1 && P.koennen('raid') < 0.7); assert.equal(P.koennen('dns'), 0);
});
