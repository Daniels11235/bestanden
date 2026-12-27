// Was ist heute dran, und wie sicher sitzt der Stoff?
import * as S from './store.js';
import * as I from './inhalt.js';
import { tagNr, isoZuNr, klemme, mittel, neuerWuerfel, BEREICH } from './util.js';
import { wissen, faellig, abstand } from './fsrs.js';
import { GEN } from './rechnen.js';

// Bundesweit einheitliche Termine der schriftlichen AP2 für IT-Berufe. Weitere trägt man selbst ein.
export const TERMINE = [['2027-04-28', 'Sommer 2027']];
export const pruefTag = () => isoZuNr(S.reg('pruefung', '2027-04-28'));
export const tageBis = () => pruefTag() - tagNr();
export const zielMin = () => S.reg('ziel', 30);
export const ZIEL_WISSEN = 0.9;

// ---------- Karten ----------
export const kartenStand = (id) => S.index.karten[id];
export function faelligeKarten(liste = I.alleKarten()) {
  const h = tagNr();
  return liste.filter((k) => { const s = kartenStand(k.id); return s && faellig(s, ZIEL_WISSEN) <= h; }).sort((a, b) => { const x = kartenStand(a.id), y = kartenStand(b.id); return wissen(h - x.zuletzt, x.s) - wissen(h - y.zuletzt, y.s); });
}
// Neue Karten: eigene, dann aus gelesenen Themen, dann aus dem Thema von heute, sonst reihum aus den häufigsten Themen
export function neueKarten() {
  const g = S.index.gelesen, heute = S.reg('plan.' + tagNr())?.thema, nr = {};
  return I.alleKarten().filter((k) => !kartenStand(k.id)).map((k) => { const n = (nr[k.th] = (nr[k.th] || 0) + 1); return { k, w: k.eigen ? 1000 - n / 1e3 : g[k.th] ? 500 + (g[k.th] - tagNr()) - n / 1e3 : k.th === heute ? 90 - n / 1e3 : (I.thema(k.th)?.gewicht || 0) - n * 1.5 }; }).sort((a, b) => b.w - a.w).map((x) => x.k);
}
// So viele neue Karten pro Tag, dass drei Wochen vor der Prüfung alles einmal dran war
export function neuProTag() { const offen = I.alleKarten().filter((k) => !kartenStand(k.id)).length + (S.index.tage[tagNr()]?.neu || 0), t = Math.max(1, tageBis() - 21); return klemme(Math.ceil(offen / t), S.reg('ziel', 30) >= 45 ? 8 : 5, 25); }
export const neuHeute = () => Math.max(0, neuProTag() - (S.index.tage[tagNr()]?.neu || 0));
// Wie viele Karten am Prüfungstag noch sitzen, wenn man ab jetzt nichts mehr tut
export function endspurt() { const p = pruefTag(); return I.alleKarten().filter((k) => kartenStand(k.id)).map((k) => { const s = kartenStand(k.id); return { k, r: wissen(p - s.zuletzt, s.s) }; }).filter((x) => x.r < 0.9).sort((a, b) => a.r - b.r).map((x) => x.k); }
export const naechsterAbstand = (s) => abstand(s, ZIEL_WISSEN);
export function vorschauFaellig(n = 14) { const h = tagNr(), a = Array(n).fill(0); for (const k of I.alleKarten()) { const s = kartenStand(k.id); if (!s) continue; const d = Math.max(0, faellig(s, ZIEL_WISSEN) - h); if (d < n) a[d]++; } return a; }

// ---------- Fragen ----------
export const frageSitzt = (id) => { const f = S.index.fragen[id]; return !!f && f.letzt === 1; };
// Fehlerheft: bleibt drin, bis die Frage zweimal in Folge an verschiedenen Tagen richtig war
export const fehlerheft = () => I.alleFragen().filter((q) => { const f = S.index.fragen[q.id]; return f && (f.falsch || f.n > f.reihe) && !(f.reihe >= 2 && f.zuletzt > f.seit); });
export function frageWert(q) { const f = S.index.fragen[q.id], h = tagNr(); if (!f) return 1.2 + (S.index.gelesen[q.th] ? 1 : 0); if (!f.letzt) return f.zuletzt < h ? 4 : 2; return Math.min(1.5, (h - f.zuletzt) / (7 * f.reihe)); }
export function gemischt(n, filter = () => true) {
  const w = neuerWuerfel(), l = I.alleFragen().filter(filter).map((q) => ({ q, w: frageWert(q) * (0.6 + 0.8 * w.r()) * (0.7 + (I.thema(q.th).gewicht || 1) / 15) })).sort((a, b) => b.w - a.w);
  // Verschränkt lernen: nie mehr als zwei Fragen aus demselben Thema
  const z = {}, r = []; for (const x of l) { if ((z[x.q.th] = (z[x.q.th] || 0) + 1) > 2) continue; r.push(x.q); if (r.length === n) break; }
  return w.misch(r);
}

// ---------- Können ----------
const h5 = (g) => (g && g.letzte.length ? (g.letzte.reduce((a, b) => a + b, 0) / g.letzte.length) * klemme(g.letzte.length / 3, 0, 1) : 0);
export function koennen(id) {
  const t = I.thema(id), h = tagNr(); if (!t) return 0;
  const k = mittel(t.karten.map((x) => { const s = kartenStand(x.id); return s ? wissen(h - s.zuletzt, s.s) * klemme(0.45 + s.s / 20, 0, 1) : 0; }));
  const q = mittel(t.fragen.map((x) => { const f = S.index.fragen[x.id]; return f ? (f.letzt ? klemme(0.7 + 0.15 * f.reihe, 0, 1) : 0) : 0; }));
  const au = I.aufgaben.filter((a) => a.themen[0] === id), pr = [...t.rechnen.map((g) => h5(S.index.rechnen[g])), ...au.map((a) => S.index.aufgaben[a.id]?.letzt || 0)];
  return pr.length ? 0.4 * k + 0.3 * q + 0.3 * mittel(pr) : 0.55 * k + 0.45 * q;
}
export function bereichStand(b) { const l = I.vonBereich(b), g = l.reduce((a, t) => a + t.gewicht, 0); return g ? l.reduce((a, t) => a + t.gewicht * koennen(t.id), 0) / g : 0; }
export const angefangen = (id) => { const t = I.thema(id); return !!S.index.gelesen[id] || t.karten.some((k) => kartenStand(k.id)) || t.fragen.some((q) => S.index.fragen[q.id]); };

// ---------- Tagesplan ----------
const ROTATION = ['ga2', 'ga1', 'wiso', 'ga2', 'ga1', 'ga2', 'ga1', 'wiso', 'ga2', 'ga1', 'projekt'];
export function naechstesThema(b, ohne = []) {
  const h = tagNr(); return I.themen.filter((t) => (!b || t.bereich === b) && !ohne.includes(t.id)).map((t) => ({ t, w: t.gewicht * (1.02 - koennen(t.id)) * (h - (S.index.gelesen[t.id] ?? -99) < 3 ? 0.1 : 1) })).sort((a, b2) => b2.w - a.w)[0]?.t;
}
function tagesauswahl() {
  const h = tagNr(), da = S.reg('plan.' + h); if (da && I.thema(da.thema)) return da;
  const b = ROTATION[h % ROTATION.length], th = naechstesThema(b) || naechstesThema();
  const rech = Object.entries(GEN).map(([id, g]) => ({ id, w: (1.05 - h5(S.index.rechnen[id])) * (1 + (S.index.rechnen[id] ? Math.min(1, (h - S.index.rechnen[id].zuletzt) / 10) : 0.6)) * (g.bereich === 'projekt' || g.bereich === 'wiso' ? 0.7 : 1) * (0.75 + 0.5 * neuerWuerfel().r()) })).sort((a, b2) => b2.w - a.w)[0].id;
  const auf = I.aufgaben.map((a) => ({ a, w: (S.index.aufgaben[a.id] ? 0.6 * (1 - S.index.aufgaben[a.id].letzt) : 1) * (a.themen.some((t) => angefangen(t) || t === th.id) ? 2 : 1) * (0.8 + 0.4 * neuerWuerfel().r()) })).sort((x, y) => y.w - x.w)[0]?.a.id;
  const neu = { thema: th.id, rechnen: rech, aufgabe: auf }; S.setze('plan.' + h, neu);
  // Alte Tagespläne räumen, damit der Lernstand klein bleibt
  for (const k of Object.keys(S.stand.reg)) if (k.startsWith('plan.') && +k.slice(5) < h - 7 && S.stand.reg[k].v !== null) S.setze(k, null);
  return neu;
}
export function tagesplan() {
  const p = tagesauswahl(), h = tagNr(), T = S.index.tage[h], ziel = zielMin(), l = [];
  const f = faelligeKarten().length, n = Math.min(neuHeute(), neueKarten().length), gemacht = T?.k || 0;
  l.push({ art: 'karten', titel: 'Karten', sub: f || n ? [f && `${f} fällig`, n && `${n} neu`].filter(Boolean).join(', ') : gemacht ? `${gemacht} wiederholt` : 'Heute ist nichts fällig', min: Math.max(f || n ? 1 : 0, Math.round(f * 0.17 + n * 0.5)), fertig: !f && !n, weg: '#/karten/heute' });
  // Bei 15 bis 30 Minuten wechseln sich ab: zwei Tage neues Thema, ein Tag Prüfungsaufgabe. Ab 45 Minuten gibt es alles.
  const viel = ziel >= 45, themenTag = h % 3 !== 2, th = I.thema(p.thema), rT = S.index.rechnen[p.rechnen], au = I.aufgabe(p.aufgabe);
  if (viel || themenTag) l.push({ art: 'thema', titel: th.titel, sub: `Thema · ${BEREICH[th.bereich].kurz}`, min: 10, fertig: S.index.gelesen[p.thema] === h, weg: '#/thema/' + p.thema, f: th.bereich });
  if (ziel >= 30 || !themenTag) l.push({ art: 'rechnen', titel: GEN[p.rechnen].name, sub: 'Rechnen · 3 Aufgaben', min: 5, fertig: rT?.zuletzt === h && rechnenHeute(p.rechnen) >= 3, weg: `#/rechnen/${p.rechnen}/3`, f: GEN[p.rechnen].bereich });
  if (au && (viel || (ziel >= 30 && !themenTag))) l.push({ art: 'aufgabe', titel: au.titel, sub: `Prüfungsaufgabe · ${au.p} Punkte`, min: Math.round(au.p * 0.9), fertig: S.index.aufgaben[au.id]?.zuletzt === h, weg: '#/aufgabe/' + au.id, f: au.bereich });
  if (ziel >= 60 || (ziel === 30 ? themenTag : ziel < 30 && !themenTag)) l.push({ art: 'quiz', titel: 'Gemischte Fragen', sub: '10 Fragen quer durch den Stoff', min: 8, fertig: fragenGemischtHeute() >= 10, weg: '#/quiz/gemischt/heute' });
  // Ist nichts fällig, kommt erst das Thema und dann die neuen Karten dazu
  if (!f && l[1]?.art === 'thema' && !l[1].fertig && !gemacht) l.splice(0, 2, l[1], l[0]);
  return l;
}
// Fragen von heute, die nicht zum Tagesthema gehören
function fragenGemischtHeute() { const h = tagNr(), th = S.reg('plan.' + h)?.thema; let n = 0; for (let i = S.stand.ev.length - 1; i >= 0; i--) { const e = S.stand.ev[i]; if (tagNr(e[0]) !== h) break; if (e[2] === 'Q' && I.frage(e[3])?.th !== th) n++; } return n; }
function rechnenHeute(id) { const h = tagNr(); let n = 0; for (let i = S.stand.ev.length - 1; i >= 0; i--) { const e = S.stand.ev[i]; if (tagNr(e[0]) !== h) break; if (e[2] === 'R' && e[3] === id) n++; } return n; }

export function serie() { const t = S.index.tage, h = tagNr(), da = (d) => t[d] && (t[d].k + t[d].q >= 5 || t[d].sek >= 300 || t[d].art.has('A') || t[d].art.has('S')); let d = da(h) ? h : h - 1, n = 0; while (da(d)) { n++; d--; } return n; }

// Ergebnis nach §§ 24 und 25 FIAusbV. p: Punkte je Prüfungsbereich oder null
export const GEWICHT = { ap1: 20, projekt: 50, ga1: 10, ga2: 10, wiso: 10 };
export function ergebnis(p) {
  const t2 = ['projekt', 'ga1', 'ga2', 'wiso'], voll = Object.keys(GEWICHT).every((k) => p[k] != null);
  const teil2 = t2.every((k) => p[k] != null) ? t2.reduce((a, k) => a + p[k] * GEWICHT[k], 0) / 80 : null, gesamt = voll ? Object.entries(GEWICHT).reduce((a, [k, g]) => a + p[k] * g, 0) / 100 : null;
  const gruende = [];
  if (gesamt != null && gesamt < 50) gruende.push('Gesamtergebnis unter 50 Punkten');
  if (teil2 != null && teil2 < 50) gruende.push('Teil 2 unter 50 Punkten');
  if (t2.filter((k) => p[k] != null && p[k] < 50).length > 1) gruende.push('Mehr als ein Bereich von Teil 2 unter 50 Punkten');
  for (const k of t2) if (p[k] != null && p[k] < 30) gruende.push(`Ein Bereich mit „ungenügend“ (${{ projekt: 'Projekt', ga1: 'GA1', ga2: 'GA2', wiso: 'WiSo' }[k]})`);
  return { gesamt, teil2, bestanden: gesamt != null ? !gruende.length : null, gruende };
}
// Welche Punktzahl braucht der fehlende Bereich, damit gesamt „soll“ herauskommt?
export function fehlt(p, soll) { const off = Object.keys(GEWICHT).filter((k) => p[k] == null), g = off.reduce((a, k) => a + GEWICHT[k], 0); if (!g) return null; const hab = Object.entries(GEWICHT).reduce((a, [k, x]) => a + (p[k] ?? 0) * x, 0); return (soll * 100 - hab) / g; }

// Stempelheft: belohnt Dranbleiben und echte Fortschritte, nichts davon kann man verlieren
export function stempelheft() {
  const x = S.index, k = Object.keys(x.karten).length, fest = Object.values(x.karten).filter((c) => c.s >= 21).length, f = Object.values(x.fragen).reduce((a, q) => a + q.ok, 0), r = Object.values(x.rechnen).reduce((a, q) => a + q.ok, 0), g = Object.keys(x.gelesen).length, sim = Math.max(0, ...x.sim.map((s) => s.punkte)), std = Object.values(x.tage).reduce((a, t) => a + t.sek, 0) / 3600;
  let best = 0, lauf = 0, vor = null; for (const d of Object.keys(x.tage).map(Number).sort((a, b) => a - b)) { const t = x.tage[d], ok = t.k + t.q >= 5 || t.sek >= 300 || t.art.has('A') || t.art.has('S'); if (!ok) continue; lauf = vor === d - 1 ? lauf + 1 : 1; vor = d; best = Math.max(best, lauf); }
  const alle = (b) => I.vonBereich(b).every((t) => x.gelesen[t.id]);
  return [['3 Tage', 'in Folge gelernt', best, 3], ['7 Tage', 'in Folge gelernt', best, 7], ['30 Tage', 'in Folge gelernt', best, 30], ['100 Karten', 'einmal gelernt', k, 100], ['Alle Karten', 'einmal gelernt', k, I.themen.reduce((a, t) => a + t.karten.length, 0)], ['50 Karten', 'halten drei Wochen', fest, 50], ['100 Fragen', 'richtig beantwortet', f, 100], ['50 Aufgaben', 'richtig gerechnet', r, 50], ['20 Themen', 'gelesen', g, 20], ['Netzwerke', 'alle Themen gelesen', alle('ga2') ? 1 : 0, 1], ['Systeme', 'alle Themen gelesen', alle('ga1') ? 1 : 0, 1], ['WiSo', 'alle Themen gelesen', alle('wiso') ? 1 : 0, 1], ['Bestanden', 'Simulation ab 50 Punkten', sim, 50], ['Note 1', 'Simulation ab 92 Punkten', sim, 92], ['25 Stunden', 'gelernt', Math.floor(std), 25]].map(([name, text, hat, soll]) => ({ name, text, hat: Math.min(hat, soll), soll, ok: hat >= soll }));
}
export const gelerntAm = (d) => { const t = S.index.tage[d]; return !!t && (t.k + t.q >= 5 || t.sek >= 300 || t.art.has('A') || t.art.has('S')); };
