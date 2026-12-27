// Fachliche und handwerkliche Prüfung der Lerninhalte
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import './browser.mjs';
import { GEN } from '../js/rechnen.js'; import { md } from '../js/md.js'; import { frageVorbereiten, frageRichtig, frageAnteil, beantwortet } from '../js/sitzung.js';
const j = JSON.parse(readFileSync(new URL('../data/inhalte.json', import.meta.url), 'utf8')), fragen = j.themen.flatMap((t) => t.fragen.map((q) => ({ ...q, th: t.id })));
test('Umfang', () => { assert.ok(j.themen.length >= 60); assert.ok(j.themen.filter((t) => t.bereich === 'wiso').flatMap((t) => t.fragen).length >= 90, 'genug WiSo-Fragen für drei Simulationen'); assert.equal(new Set(j.aufgaben.map((a) => a.satz)).size, 6); });
test('Datenbestand ist aktuell gebaut', async () => { const { lesen } = await import('../tools/lesen.mjs'); const f = [], t = lesen(readFileSync(new URL('../inhalte/20-netzwerke-a.md', import.meta.url), 'utf8'), 'x', f).themen; assert.deepEqual(f, []); assert.deepEqual(j.themen.find((x) => x.id === 'ipv4').fragen, t.find((x) => x.id === 'ipv4').fragen); });
test('Jede Frage ist lösbar, und falsche Antworten werden erkannt', () => {
  for (const q of fragen) { const f = frageVorbereiten(q); assert.ok(!beantwortet(f), q.id); assert.ok(!frageRichtig(f), 'leer darf nicht richtig sein: ' + q.f);
    if (q.typ === 'wahl') { f.gew = q.o.map((o, i) => (o.ok ? i : -1)).filter((i) => i >= 0); assert.ok(frageRichtig(f)); assert.equal(frageAnteil({ ...f, gew: q.o.map((_, i) => i) }) < 1, true); f.gew = [q.o.findIndex((o) => !o.ok)]; }
    else if (q.typ === 'reihe') { f.gew = q.o.map((_, i) => i); assert.ok(frageRichtig(f)); f.gew = [...f.gew].reverse(); }
    else if (q.typ === 'paare') { q.o.forEach((p, i) => (f.paare[i] = p[1])); assert.ok(frageRichtig(f)); assert.ok(new Set(q.o.map((p) => p[1])).size > 1, q.f); f.paare[0] = 'x'; }
    else { f.ein = q.typ === 'zahl' ? String(q.z).replace('.', ',') : q.l[0]; assert.ok(frageRichtig(f), `${q.f}: ${f.ein}`); if (q.e) { f.ein += ' ' + q.e; assert.ok(frageRichtig(f), 'mit Einheit: ' + f.ein); } f.ein = '99999'; }
    assert.ok(!frageRichtig(f), 'falsch darf nicht richtig sein: ' + q.f); } });
test('Die richtige Antwort verrät sich nicht durch ihre Länge', () => { const w = fragen.filter((q) => q.typ === 'wahl' && !q.mehr), auf = w.filter((q) => { const r = q.o.find((o) => o.ok).t.length, m = Math.max(...q.o.filter((o) => !o.ok).map((o) => o.t.length)); return r > m * 1.6 && r - m > 18; }); assert.deepEqual(auf.map((q) => q.f.slice(0, 50)), []); });
test('Texte sind sauber gesetzt', () => { for (const t of j.themen) { const h = md(t.text); assert.ok(!/\*\*|:::|\u0000/.test(h.replace(/<pre[\s\S]*?<\/pre>/g, '')), `${t.id}: ${/.{30}(\*\*|:::).{30}/.exec(h)?.[0]}`); } for (const k of [...j.themen.flatMap((t) => t.karten), ...fragen.map((q) => ({ f: q.f, a: q.w }))]) assert.ok(!/\*\*/.test(md(k.f) + md(k.a)), k.f); });
test('Keine persönlichen Angaben in öffentlichen Dateien', async (t) => { // Wörter stehen in privat/sperrliste.txt, die nicht veröffentlicht wird
  const { existsSync, readdirSync } = await import('node:fs'), W = new URL('..', import.meta.url), l = new URL('privat/sperrliste.txt', W); if (!existsSync(l)) return t.skip('keine Sperrliste');
  const w = readFileSync(l, 'utf8').split('\n').filter(Boolean), alle = (d) => readdirSync(new URL(d, W), { withFileTypes: true }).flatMap((f) => (/^(\.git|privat|\.DS_Store|icons)$/.test(f.name) ? [] : f.isDirectory() ? alle(d + f.name + '/') : [d + f.name]));
  for (const f of alle('./')) for (const x of w) assert.ok(!readFileSync(new URL(f, W), 'utf8').toLowerCase().includes(x.toLowerCase()), `${f} enthält ein gesperrtes Wort`); });
test('Jede Rechenvorlage hängt an einem Thema', () => { const da = new Set(j.themen.flatMap((t) => t.rechnen)); assert.deepEqual(Object.keys(GEN).filter((g) => !da.has(g)), []); });
test('Nummerierung: nur echte Listen werden Listen', () => { assert.ok(!md('3. Normalform: Der Ort hängt an der PLZ').includes('<ol')); assert.ok(!md('2. NF und keine transitiven Abhängigkeiten').includes('<ol')); assert.ok(md('1. Eins\n2. Zwei').includes('<ol>')); assert.ok(md('Text\n\n1. Eins\n2. Zwei\n\nEnde').includes('<ol>')); assert.equal(md('a\nb'), '<p>a<br>b</p>');
  for (const t of j.themen) { const h = md(t.text), n = t.text.split('\n').filter((l) => /^\d+\. /.test(l)).length, li = (h.match(/<ol>[\s\S]*?<\/ol>/g) || []).join('').match(/<li>/g)?.length || 0; assert.equal(li, n, t.id); } });
