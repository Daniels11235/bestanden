// Lernsitzungen: Karten, Fragen und Rechnen. Jede Sitzung füllt den ganzen Bildschirm.
import * as S from './store.js';
import * as I from './inhalt.js';
import * as P from './plan.js';
import { html, roh, tagNr, neuerWuerfel, mz, BEREICH } from './util.js';
import { md, mdZeile, blank } from './md.js';
import { ikon, haken, kreuz, stempel, an, $, toast } from './ui.js';
import { schritt } from './fsrs.js';
import { GEN, feldPruefen, feldLoesung, zuZahl } from './rechnen.js';

let z = null; // laufende Sitzung
export const aktiveSitzung = () => z;
export const beenden = () => { z = null; };
const sicht = () => $('#sicht');
const raus = () => { const w = z?.zurueck || '#/heute'; z = null; location.hash = w; };
an({ raus });
export const oben = (i, n, extra = '') => html`<div class="oben ganz"><button class="rund" data-tu="raus" aria-label="Beenden">${ikon('zu')}</button><span class="fort"><i style="width:${n ? Math.round((i / n) * 100) : 0}%"></i></span>${extra}<span class="num">${i} / ${n}</span></div>`;
const unten = (...k) => html`<div class="unten ganz"><div class="reihe">${k}</div></div>`;
const maleHin = (h) => { sicht().innerHTML = h; window.scrollTo(0, 0); };
// Farbe des Bereichs für die laufende Karte oder Frage
const farbe = (th, b) => { const f = b || I.thema(th)?.bereich; if (f) sicht().dataset.f = f; else delete sicht().dataset.f; };
const themaWort = (id) => { const t = I.thema(id); return t ? `${BEREICH[t.bereich].kurz} · ${t.titel}` : 'Eigene Karte'; };

// ---------- Karten ----------
export function kartenStart(art, arg) {
  let l = [], zur = '#/ueben';
  if (art === 'heute') { const f = P.faelligeKarten(), n = P.neueKarten().slice(0, P.neuHeute()); l = [...f]; const jede = Math.max(2, Math.floor(f.length / (n.length || 1))); n.forEach((k, i) => l.splice(Math.min(l.length, (i + 1) * jede + i), 0, k)); zur = '#/heute'; }
  else if (art === 'thema') { const t = I.thema(arg); l = [...P.faelligeKarten(t.karten), ...t.karten.filter((k) => !P.kartenStand(k.id))]; if (!l.length) l = neuerWuerfel().misch(t.karten); zur = `#/thema/${arg}/karten`; }
  else if (art === 'eigene') { l = I.eigene(); zur = '#/eigene'; }
  else if (art === 'endspurt') l = P.endspurt().slice(0, 40);
  else if (art === 'fach') { l = neuerWuerfel().misch(I.vonBereich('projekt').flatMap((t) => t.karten)).slice(0, 20); }
  z = { art: 'karten', l, i: 0, n: l.length, auf: false, zurueck: zur, z: [0, 0, 0, 0, 0], letzte: null, nochmal: {} };
  karteZeigen();
}
function karteZeigen() {
  if (!z.l.length) return maleHin(html`${oben(0, 0)}<div class="karte"><p class="vorn">Hier ist gerade nichts fällig.</p><p class="leise" style="margin-top:10px">Die Karten kommen wieder, kurz bevor du sie vergisst.</p></div>${unten(html`<button class="k voll" data-tu="raus">Zurück</button>`)}`);
  if (z.i >= z.l.length) return kartenEnde();
  const k = z.l[z.i], st = P.kartenStand(k.id), h = tagNr(); farbe(k.th);
  const tage = (g) => { if (g === 1) return 'gleich'; const d = P.naechsterAbstand(schritt(st || null, g, h).s); return d < 31 ? mz(d, 'Tag', 'Tage') : `${Math.round(d / 30.4)} Mon.`; };
  maleHin(html`${oben(z.i, z.l.length, z.letzte ? html`<button class="rund" data-tu="karteUndo" aria-label="Letzte Bewertung zurücknehmen">${ikon('undo')}</button>` : '')}
    <div class="karte bunt${z.auf ? ' auf' : ''}"><p class="herkunft">${themaWort(k.th)}${st ? '' : html`<span class="neu">neu</span>`}</p><div class="vorn md">${roh(md(k.f))}</div>${z.auf ? html`<div class="hinten md">${roh(md(k.a))}</div>` : ''}</div>
    <div class="unten ganz">${z.auf ? html`<div class="noten"><button class="n1" data-tu="karteNote|1">Nochmal<small>${tage(1)}</small></button><button data-tu="karteNote|2">Schwer<small>${tage(2)}</small></button><button class="n3" data-tu="karteNote|3">Gewusst<small>${tage(3)}</small></button><button data-tu="karteNote|4">Leicht<small>${tage(4)}</small></button></div>` : html`<div class="reihe"><button class="k voll" data-tu="karteAuf">Antwort zeigen</button></div>`}</div>`);
}
an({
  karteAuf: () => { z.auf = true; karteZeigen(); const h = $('.hinten'); if (h && h.getBoundingClientRect().bottom > innerHeight - 110) h.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  karteNote: (g) => { g = +g; const k = z.l[z.i]; z.letzte = { name: S.merke('K', k.id, g), i: z.i, l: [...z.l], z: [...z.z] }; z.z[g]++; if (g === 1 && (z.nochmal[k.id] = (z.nochmal[k.id] || 0) + 1) < 4) z.l.splice(Math.min(z.l.length, z.i + 4), 0, k); z.i++; z.auf = false; karteZeigen(); },
  karteUndo: () => { const u = z.letzte; if (!u) return; S.zurueck(u.name); z.i = u.i; z.l = u.l; z.z = u.z; z.letzte = null; z.auf = true; karteZeigen(); toast('Bewertung zurückgenommen'); },
});
function kartenEnde() {
  const [, a, b, c, d] = z.z, n = a + b + c + d, gut = n ? Math.round(((c + d + b) / n) * 100) : 0;
  maleHin(html`${oben(1, 1)}<div class="karte"><div class="ergebnis"><span class="gross">${z.n}</span><span class="leise">${z.n === 1 ? 'Karte' : 'Karten'} geschafft</span></div>${stempel('Erledigt', gut >= 90 ? 'sitzt' : 'weiter so')}
    <p style="margin-top:14px">${gut} % gleich gewusst.${a ? ` ${mz(a, 'Mal', 'Mal')} „Nochmal“: Diese Karten kommen morgen wieder.` : ''}</p></div>${unten(html`<button class="k voll" data-tu="raus">Fertig</button>`)}`);
}

// ---------- Fragen ----------
export function quizStart(art, arg) {
  let l = [], zur = '#/ueben', titel = 'Gemischt';
  if (art === 'gemischt') { l = P.gemischt(10); zur = arg === 'heute' ? '#/heute' : zur; }
  else if (art === 'thema') { const t = I.thema(arg); l = neuerWuerfel().misch(t.fragen); zur = S.reg('plan.' + tagNr())?.thema === arg ? '#/heute' : `#/thema/${arg}/fragen`; titel = t.titel; }
  else if (art === 'fehler') { l = neuerWuerfel().misch(P.fehlerheft()).slice(0, 15); titel = 'Fehlerheft'; }
  else if (BEREICH[art]) { l = P.gemischt(15, (q) => I.thema(q.th).bereich === art); titel = BEREICH[art].kurz; }
  z = { art: 'quiz', l, i: 0, zurueck: zur, titel, ok: 0, falsch: [] }; neueFrage();
}
// Zustand einer Frage: gemischte Reihenfolge und Eingabe. Auch die WiSo-Simulation nutzt das.
export function frageVorbereiten(q) {
  const w = neuerWuerfel(), f = { q, gew: [], ein: '', paare: {} };
  if (q.typ === 'wahl') f.r = w.misch(q.o.map((_, i) => i)); if (q.typ === 'reihe') { do f.r = w.misch(q.o.map((_, i) => i)); while (f.r.every((x, i) => x === i)); } if (q.typ === 'paare') { f.r = w.misch(q.o.map((_, i) => i)); f.rechts = w.misch([...new Set(q.o.map((x) => x[1]))]); }
  return f;
}
export function frageRichtig(f) {
  const q = f.q;
  if (q.typ === 'wahl') return f.gew.length === q.o.filter((o) => o.ok).length && f.gew.every((i) => q.o[i].ok);
  if (q.typ === 'reihe') return f.gew.length === q.o.length && f.gew.every((x, i) => x === i);
  if (q.typ === 'paare') return q.o.every((p, i) => f.paare[i] === p[1]);
  if (q.typ === 'zahl') return Math.abs(zuZahl(f.ein.replace(new RegExp(`\\s*${q.e.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\s*$`, 'i'), '')) - q.z) <= q.tol + 1e-9;
  return feldPruefen({ typ: 'text', t: q.l }, f.ein);
}
// Teilpunkte wie bei der maschinellen Auswertung: Mehrfachwahl und Zuordnung anteilig
export function frageAnteil(f) {
  const q = f.q; if (frageRichtig(f)) return 1;
  if (q.typ === 'wahl' && q.mehr) { const r = q.o.filter((o) => o.ok).length, g = f.gew.filter((i) => q.o[i].ok).length, s = f.gew.length - g; return Math.max(0, (g - s) / r); }
  if (q.typ === 'paare') return q.o.filter((p, i) => f.paare[i] === p[1]).length / q.o.length;
  return 0;
}
export const beantwortet = (f) => (f.q.typ === 'wahl' ? f.gew.length > 0 : f.q.typ === 'reihe' ? f.gew.length === f.q.o.length : f.q.typ === 'paare' ? Object.values(f.paare).filter(Boolean).length === f.q.o.length : !!f.ein.trim());
export function frageHtml(f, fertig) {
  const q = f.q, B = 'ABCDEFGH';
  const kopf = html`<div class="frage md">${roh(md(q.f))}</div>`;
  if (q.typ === 'wahl') return html`${kopf}${q.mehr && !/zwei|drei|vier|mehrere/i.test(q.f) ? html`<p class="leise klein" style="margin:-8px 0 12px">Mehrere Antworten sind richtig.</p>` : ''}<div class="antworten">${f.r.map((i, n) => { const o = q.o[i], g = f.gew.includes(i); return html`<button data-tu="wahl|${i}" aria-pressed="${g}" ${fertig ? 'disabled' : ''} class="${fertig ? (o.ok ? 'richtig' : g ? 'falsch' : '') : ''}"><span class="kz2">${B[n]}</span><span>${roh(mdZeile(o.t))}</span>${fertig && g ? (o.ok ? haken(true) : kreuz(true)) : html`<span></span>`}</button>`; })}</div>`;
  if (q.typ === 'reihe') return html`${kopf}<p class="leise klein" style="margin:-8px 0 12px">Tippe die Schritte in der richtigen Reihenfolge an.</p><div class="antworten">${(fertig ? q.o.map((_, i) => i) : f.r).map((i) => { const p = f.gew.indexOf(i); return html`<button data-tu="reihe|${i}" aria-pressed="${p >= 0}" ${fertig ? 'disabled' : ''} class="${fertig ? (p === i ? 'richtig' : 'falsch') : ''}"><span class="kz2">${p >= 0 ? p + 1 : ''}</span><span>${roh(mdZeile(q.o[i]))}</span><span class="rot num">${fertig && p !== i ? i + 1 : ''}</span></button>`; })}</div>`;
  if (q.typ === 'paare') return html`${kopf}<div>${f.r.map((i) => { const [a, b] = q.o[i], ok = f.paare[i] === b; return html`<div class="paar"><span>${roh(mdZeile(a))}</span>${fertig ? html`<span class="${ok ? 'gruen' : 'rot'}">${roh(mdZeile(b))}</span>${ok ? haken(true) : kreuz(true)}` : html`<select class="feld" data-paar="${i}" aria-label="${blank(a)}"><option value="">wählen</option>${f.rechts.map((r) => html`<option ${f.paare[i] === r ? 'selected' : ''}>${r}</option>`)}</select><span></span>`}</div>`; })}</div>`;
  const ok = fertig && frageRichtig(f);
  return html`${kopf}<div class="wert"><span class="eh"><input class="feld" id="eingabe" value="${f.ein}" ${fertig ? 'disabled' : ''} inputmode="${q.typ === 'zahl' ? 'decimal' : 'text'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Deine Antwort" aria-label="Deine Antwort">${q.e ? html`<span>${q.e}</span>` : ''}</span>${fertig ? (ok ? haken(true) : kreuz(true)) : html`<span></span>`}${fertig && !ok ? html`<span class="loes">Richtig: ${q.typ === 'zahl' ? feldLoesung({ typ: 'zahl', z: q.z, e: q.e }) : q.l[0]}</span>` : ''}</div>`;
}
function neueFrage() {
  if (!z.l.length) return maleHin(html`${oben(0, 0)}<div class="karte"><p class="vorn">${z.titel === 'Fehlerheft' ? 'Dein Fehlerheft ist leer.' : 'Keine Fragen gefunden.'}</p>${z.titel === 'Fehlerheft' ? html`<p class="leise" style="margin-top:10px">Falsch beantwortete Fragen landen hier und bleiben, bis du sie an zwei Tagen richtig hast.</p>` : ''}</div>${unten(html`<button class="k voll" data-tu="raus">Zurück</button>`)}`);
  if (z.i >= z.l.length) return quizEnde();
  z.f = frageVorbereiten(z.l[z.i]); z.fertig = false; z.geraten = false; frageZeigen(true);
}
function frageZeigen(neu) {
  const y = scrollY, f = z.f, ok = z.fertig && frageRichtig(f); farbe(f.q.th);
  sicht().innerHTML = html`${oben(z.i, z.l.length)}<p class="herkunft">${themaWort(f.q.th)}</p><div>${frageHtml(f, z.fertig)}
    ${z.fertig ? html`<div class="warum"><div class="urteil ${ok ? 'gruen' : 'rot'}">${ok ? (z.geraten ? 'Richtig geraten' : z.reihe >= 3 ? `Richtig, ${z.reihe} in Folge` : 'Richtig') : 'Falsch'}</div><div class="md">${roh(md(f.q.w))}</div><p style="margin-top:12px"><a href="#/thema/${f.q.th}">Thema nachlesen</a></p></div>` : html`<label class="geraten"><input type="checkbox" id="geraten" ${z.geraten ? 'checked' : ''}>Ich habe geraten</label>`}</div>
    ${unten(z.fertig ? html`<button class="k voll" data-tu="quizWeiter">Weiter</button>` : html`${f.q.typ === 'zahl' ? html`<button class="k schmal" data-tu="rechner" aria-label="Taschenrechner">${ikon('rechner')}</button>` : ''}<button class="k voll" data-tu="quizPruefen" ${beantwortet(f) ? '' : 'disabled'}>Prüfen</button>`)}`;
  if (neu) { window.scrollTo(0, 0); if (['zahl', 'text'].includes(f.q.typ) && matchMedia('(hover:hover)').matches) $('#eingabe').focus(); } else window.scrollTo(0, y);
  if (z.fertig) $('.warum').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
export const aktiveFrage = () => z?.f;
let neuMalen = null; export const beiFrage = (fn) => { neuMalen = fn; };
const malen = () => (z ? frageZeigen() : neuMalen?.()), jetztF = () => z?.f || neuMalen?.frage();
an({
  wahl: (i) => { const f = jetztF(), n = +i; if (!f) return; if (f.q.mehr) f.gew = f.gew.includes(n) ? f.gew.filter((x) => x !== n) : [...f.gew, n]; else f.gew = [n]; malen(); },
  reihe: (i) => { const f = jetztF(), n = +i; if (!f) return; f.gew = f.gew.includes(n) ? f.gew.slice(0, f.gew.indexOf(n)) : [...f.gew, n]; malen(); },
  quizPruefen: () => { if (!z || z.fertig || !beantwortet(z.f)) return; z.fertig = true; const ok = frageRichtig(z.f); S.merke('Q', z.f.q.id, ok ? 1 : 0, z.geraten ? 1 : 0); if (ok) z.ok++; else z.falsch.push(z.f.q); z.reihe = ok && !z.geraten ? (z.reihe || 0) + 1 : 0; frageZeigen(); },
  quizWeiter: () => { z.i++; neueFrage(); },
});
document.addEventListener('input', (e) => { const f = jetztF(); if (e.target.id === 'eingabe' && f) { f.ein = e.target.value; const b = $('[data-tu="quizPruefen"]'); if (b) b.disabled = !beantwortet(f); neuMalen?.eingabe?.(); } });
document.addEventListener('change', (e) => { const f = jetztF(); if (e.target.dataset.paar && f) { f.paare[e.target.dataset.paar] = e.target.value; const b = $('[data-tu="quizPruefen"]'); if (b) b.disabled = !beantwortet(f); neuMalen?.eingabe?.(); } if (e.target.id === 'geraten' && z) z.geraten = e.target.checked; });
function quizEnde() {
  const n = z.l.length, th = [...new Set(z.falsch.map((q) => q.th))];
  maleHin(html`${oben(n, n)}<div class="karte"><div class="ergebnis"><span class="gross">${z.ok}</span><span class="leise">von ${n} richtig</span></div>${z.ok === n ? stempel('Fehlerfrei', `${n} von ${n}`) : ''}
    ${th.length ? html`<p style="margin:18px 0 8px;font-weight:600">Schau dir das noch einmal an:</p><ul class="md">${th.slice(0, 5).map((t) => html`<li><a href="#/thema/${t}">${I.thema(t).titel}</a></li>`)}</ul><p class="leise klein" style="margin-top:12px">Die falschen Fragen liegen jetzt im Fehlerheft.</p>` : html`<p style="margin-top:14px">Alles richtig. Das Thema sitzt.</p>`}</div>${unten(html`<button class="k voll" data-tu="raus">Fertig</button>`)}`);
}

// ---------- Rechnen ----------
export function rechnenStart(id, n) { z = { art: 'rechnen', id, n: +n || 0, i: 0, ok: 0, zurueck: n ? '#/heute' : '#/ueben/rechnen' }; neueAufgabe(); }
function neueAufgabe() {
  if (z.n && z.i >= z.n) return maleHin(html`${oben(z.n, z.n)}<div class="karte"><div class="ergebnis"><span class="gross">${z.ok}</span><span class="leise">von ${z.n} richtig</span></div>${z.ok === z.n ? stempel('Fehlerfrei', 'nachgerechnet') : ''}<p style="margin-top:14px">${z.ok === z.n ? 'Alles richtig gerechnet.' : 'Rechne die Schritte aus dem Lösungsweg einmal von Hand nach, dann klappt es beim nächsten Mal.'}</p></div>${unten(html`<button class="k" data-tu="rechnenMehr">Noch eine</button>`, html`<button class="k voll" data-tu="raus">Fertig</button>`)}`);
  const id = z.id === 'alle' ? neuerWuerfel().aus(Object.keys(GEN)) : z.id; z.g = id; z.a = GEN[id].neu(neuerWuerfel()); farbe(null, GEN[id].bereich); z.ein = z.a.felder.map(() => ''); z.fertig = false; rechnenZeigen(); window.scrollTo(0, 0);
}
function rechnenZeigen() {
  const a = z.a, gut = z.fertig && a.felder.every((f, i) => feldPruefen(f, z.ein[i])), y = scrollY;
  sicht().innerHTML = html`${z.n ? oben(z.i, z.n) : html`<div class="oben ganz"><button class="rund" data-tu="raus" aria-label="Beenden">${ikon('zu')}</button><span style="flex:1"></span><span class="num" style="min-width:90px">${z.ok} richtig</span></div>`}<p class="herkunft">${GEN[z.g].name}</p><div class="frage md">${roh(md(a.f))}</div>
    <div class="werte">${a.felder.map((f, i) => { const ok = z.fertig && feldPruefen(f, z.ein[i]); return html`<div class="wert"><label for="r${i}">${f.l}</label><span class="eh">${f.typ === 'wahl' ? html`<select class="feld" id="r${i}" data-r="${i}" ${z.fertig ? 'disabled' : ''}><option value="">wählen</option>${f.o.map((o) => html`<option ${z.ein[i] === o ? 'selected' : ''}>${o}</option>`)}</select>` : html`<input class="feld ${f.typ === 'zahl' ? '' : 'mono'}" id="r${i}" data-r="${i}" value="${z.ein[i]}" ${z.fertig ? 'disabled' : ''} inputmode="${f.typ === 'zahl' || f.typ === 'ip' ? 'decimal' : 'text'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next">${f.e ? html`<span>${f.e}</span>` : ''}`}</span>${z.fertig ? (ok ? haken(true) : kreuz(true)) : html`<span></span>`}${z.fertig && !ok ? html`<span class="loes">Richtig: ${feldLoesung(f)}</span>` : ''}</div>`; })}</div>
    ${z.fertig ? html`<div class="warum"><div class="urteil ${gut ? 'gruen' : 'rot'}">${gut ? 'Richtig' : 'Noch nicht ganz'}</div><h2 style="margin-top:14px">Rechenweg</h2><div class="md">${roh(md(a.weg))}</div></div>` : ''}
    ${unten(z.fertig ? html`<button class="k voll" data-tu="rechnenWeiter">Nächste Aufgabe</button>` : html`<button class="k schmal" data-tu="rechner" aria-label="Taschenrechner">${ikon('rechner')}</button><button class="k voll" data-tu="rechnenPruefen">${z.ein.some((x) => x) ? 'Prüfen' : 'Lösung zeigen'}</button>`)}`;
  window.scrollTo(0, y); if (z.fertig) $('.warum').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); else if (matchMedia('(hover:hover)').matches) $('[data-r]')?.focus();
}
const rEin = (e) => { if (e.target.dataset.r && z?.art === 'rechnen') { let v = e.target.value; if (z.a.felder[+e.target.dataset.r].typ === 'ip' && v.includes(',')) { v = v.replace(/,/g, '.'); e.target.value = v; } z.ein[+e.target.dataset.r] = v; const b = $('[data-tu="rechnenPruefen"]'); if (b) b.textContent = z.ein.some((x) => x) ? 'Prüfen' : 'Lösung zeigen'; } };
document.addEventListener('input', rEin); document.addEventListener('change', rEin);
an({
  rechnenPruefen: () => { if (z.fertig) return; z.fertig = true; const ok = z.a.felder.every((f, i) => feldPruefen(f, z.ein[i])); S.merke('R', z.g, ok ? 1 : 0); if (ok) z.ok++; rechnenZeigen(); },
  rechnenWeiter: () => { z.i++; neueAufgabe(); }, rechnenMehr: () => { z.n = 0; neueAufgabe(); },
});

// ---------- Tastatur (Mac) ----------
document.addEventListener('keydown', (e) => {
  if (!z || e.metaKey || e.ctrlKey || e.altKey || $('#blatt').open) return; const feld = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'checkbox';
  const tat = (n) => { const b = $(`[data-tu^="${n}"]`); if (b && !b.disabled) { e.preventDefault(); b.click(); } };
  if (e.key === 'Escape') return tat('raus');
  if (z.art === 'karten') { if (!z.auf && (e.key === ' ' || e.key === 'Enter')) return tat('karteAuf'); if (z.auf) { if ('1234'.includes(e.key)) return tat('karteNote|' + e.key); if (e.key === ' ' || e.key === 'Enter') return tat('karteNote|3'); } if (e.key === 'z') return tat('karteUndo'); if (e.key === 'Enter') tat('raus'); }
  if (z.art === 'quiz') { if (e.key === 'Enter') return z.i >= z.l.length ? tat('raus') : z.fertig ? tat('quizWeiter') : tat('quizPruefen'); if (feld) return; const n = '12345678'.indexOf(e.key) >= 0 ? +e.key - 1 : 'abcdefgh'.indexOf(e.key.toLowerCase()); if (n >= 0 && !z.fertig) { const b = document.querySelectorAll('.antworten button')[n]; if (b) { e.preventDefault(); b.click(); } } }
  if (z.art === 'rechnen' && e.key === 'Enter') { e.preventDefault(); if (z.fertig) return tat('rechnenWeiter'); const l = [...document.querySelectorAll('[data-r]')], i = l.indexOf(e.target); if (i >= 0 && i < l.length - 1) l[i + 1].focus(); else tat('rechnenPruefen'); }
});
