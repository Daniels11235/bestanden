import test from 'node:test'; import assert from 'node:assert/strict';
import { GEN, feldPruefen, feldLoesung, kurz6, lang6, maske, netz, ipZu, zuIp, zuZahl } from '../js/rechnen.js';
import { wuerfel } from '../js/util.js';
test('IPv4-Helfer', () => { assert.equal(maske(26), '255.255.255.192'); assert.equal(zuIp(netz(ipZu('172.16.102.200'), 27)), '172.16.102.192'); assert.equal(maske(0), '0.0.0.0'); assert.equal(ipZu('300.1.1.1'), null); });
test('IPv6 kürzen und ausschreiben', () => { assert.equal(kurz6('2001:0db8:0000:0000:0001:0000:0000:0001'), '2001:db8::1:0:0:1'); assert.equal(kurz6('fe80:0:0:0:0:0:0:1'), 'fe80::1'); assert.equal(kurz6('2001:db8:0:1:1:1:1:1'), '2001:db8:0:1:1:1:1:1'); assert.equal(lang6('2001:db8:ff::'), '2001:0db8:00ff:0000:0000:0000:0000:0000'); assert.equal(lang6('1::2::3'), null); });
test('Deutsche Zahlen', () => { assert.equal(zuZahl('1.024'), 1024); assert.equal(zuZahl('8.409,60 €'), 8409.6); assert.equal(zuZahl('99.95'), 99.95); assert.ok(Number.isNaN(zuZahl('abc'))); });
test('Jede Vorlage liefert 300-mal eine lösbare Aufgabe', () => {
  for (const [id, g] of Object.entries(GEN)) for (let i = 1; i <= 300; i++) {
    const a = g.neu(wuerfel(i * 7919)); assert.ok(a.f && a.weg && a.felder.length, id);
    assert.ok(!/NaN|undefined|Infinity/.test(a.f + a.weg), `${id} #${i}: ${a.f}\n${a.weg}`);
    for (const f of a.felder) { assert.ok(feldPruefen(f, feldLoesung(f).replace(/ (TiB|GiB|MiB|h|s|min|W|Wh|kWh|kbit\/s|Tage)$/, '')), `${id} #${i} ${f.l}: ${feldLoesung(f)}`); assert.ok(!feldPruefen(f, 'xyz')); assert.ok(!feldPruefen(f, '')); if (f.typ === 'zahl') assert.ok(f.z >= 0, `${id} ${f.l} negativ`); }
  }
});
test('Bekannte Ergebnisse', () => {
  const s = (iv, p) => GEN.subnetz; const w = wuerfel(3); const a = GEN.subnetz.neu(w); const ip = /`([\d.]+)\/(\d+)`/.exec(a.f); assert.equal(a.felder[1].t, zuIp(netz(ipZu(ip[1]), +ip[2])));
  for (let i = 0; i < 200; i++) { const r = GEN.route.neu(wuerfel(i + 1)), ziel = ipZu(/an `([\d.]+)`/.exec(r.f)[1]), tr = [...r.f.matchAll(/\| `([\d.]+)\/(\d+)` \| `([\d.]+)`/g)].map((m) => [m[1], +m[2], m[3]]).filter((x) => netz(ziel, x[1]) === ipZu(x[0])).sort((x, y) => y[1] - x[1]); assert.equal(r.felder[0].t, tr[0][2]); }
});
