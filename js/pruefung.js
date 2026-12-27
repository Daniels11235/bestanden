// Alles rund um die Prüfung: Aufgaben mit Punkten, Simulation, Originale, Themenradar, Fachgespräch, Notenrechner
import * as S from './store.js';
import * as I from './inhalt.js';
import * as P from './plan.js';
import { html, roh, BEREICH, note, notenwort, zahl, mz, dKurz, tagNr, neuerWuerfel, klemme, mittel } from './util.js';
import { md, mdZeile } from './md.js';
import { ikon, haken, stempel, an, $, toast, zeile, kopf, frageNach, kopieren, blatt, blattZu, balken } from './ui.js';
import { frageVorbereiten, frageHtml, frageRichtig, frageAnteil, beantwortet, beiFrage } from './sitzung.js';

export const PRUEFUNGEN = [['S26', 'Sommer 2026'], ['W25', 'Winter 2025/26'], ['S25', 'Sommer 2025'], ['W24', 'Winter 2024/25'], ['S24', 'Sommer 2024'], ['W23', 'Winter 2023/24'], ['S23', 'Sommer 2023'], ['W22', 'Winter 2022/23'], ['S22', 'Sommer 2022'], ['W21', 'Winter 2021/22']];
const uhr = (s) => { const v = Math.max(0, Math.ceil(s)); return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; };
export const saetze = (b) => [...new Set(I.aufgaben.filter((a) => a.bereich === b && a.satz).map((a) => a.satz))].sort();

// ---------- Übersicht ----------
export function uebersicht() {
  const best = (b) => { const l = S.index.sim.filter((x) => x.bereich === b); return l.length ? l.at(-1).punkte : null; }, off = S.lokal.sim;
  return { titel: 'Prüfung', f: 'pruefung', h: html`${kopf('Prüfung', { unter: 'Unter echten Bedingungen üben. Rechts steht dein letztes Ergebnis.', band: '' })}
    ${off ? html`<div class="liste" style="margin-bottom:26px">${zeile({ weg: '#/simulation', titel: `${BEREICH[off.b].kurz} weitermachen`, sub: off.phase === 'korrektur' ? 'Wartet auf deine Korrektur' : 'Läuft gerade', rand: ikon('vor'), art: 'dran' })}</div>` : ''}
    <h2>Simulation</h2><div class="liste">${['ga1', 'ga2', 'wiso'].map((b) => zeile({ tut: `simWahl|${b}`, titel: BEREICH[b].lang, f: b, sub: `${BEREICH[b].min} Minuten · ${b === 'wiso' ? '30 Fragen' : '4 Aufgaben, 100 Punkte'}`, rand: best(b) == null ? ikon('vor') : html`<span>${zahl(best(b), 0)}<small>Punkte</small></span>` }))}</div>
    <h2 class="ab">Einzeln üben</h2><div class="liste">
      ${zeile({ weg: '#/aufgaben', titel: 'Prüfungsaufgaben', sub: 'Mit Punkten und Musterlösung', rand: html`<span>${Object.keys(S.index.aufgaben).length}<small>von ${I.aufgaben.length}</small></span>` })}
      ${zeile({ weg: '#/originale', titel: 'Alte IHK-Prüfungen', sub: 'Mit Timer schreiben, Punkte eintragen', rand: html`<span>${Object.keys(S.index.orig).length}<small>von ${PRUEFUNGEN.length * 3}</small></span>` })}
      ${zeile({ weg: '#/fachgespraech', titel: 'Fachgespräch', sub: '15 Minuten Fragen, laut antworten', rand: ikon('vor') })}</div>
    <h2 class="ab">Einschätzen</h2><div class="liste">
      ${zeile({ weg: '#/radar', titel: 'Themenradar', sub: 'Was in zehn Prüfungen wie oft drankam', rand: ikon('vor') })}
      ${zeile({ weg: '#/noten', titel: 'Notenrechner', sub: 'Bestanden? Und was fehlt zur Wunschnote?', rand: ikon('vor') })}
      ${zeile({ weg: '#/regeln', titel: 'Ablauf und Regeln', sub: 'Gewichtung, Zeiten, Tipps für den Prüfungstag', rand: ikon('vor') })}</div>` };
}

// ---------- Aufgaben ----------
export function aufgabenListe(b = 'ga1') {
  const l = I.aufgaben.filter((a) => a.bereich === b);
  return { titel: 'Prüfungsaufgaben', f: b, h: html`${kopf('Prüfungsaufgaben', { zurueck: ['Prüfung', '#/pruefung'], unter: 'Alle Aufgaben sind neu geschrieben, im Stil und Umfang der IHK.' })}
    <nav class="reiter ganz">${['ga1', 'ga2'].map((x) => html`<a href="#/aufgaben/${x}" ${x === b ? 'aria-current="page"' : ''}>${BEREICH[x].name}</a>`)}</nav>
    <div class="liste">${l.map((a) => { const s = S.index.aufgaben[a.id]; return zeile({ weg: '#/aufgabe/' + a.id, titel: a.titel, sub: a.themen.map((t) => I.thema(t).titel).join(', '), rand: s ? html`<span class="rot">${zahl(s.punkte, 1)}<small>von ${a.p}</small></span>` : html`<span>${a.p}<small>Punkte</small></span>`, art: s ? 'fertig' : '' }); })}</div>` };
}
let u = null; // geöffnete Einzelaufgabe
const woher = (a) => { const v = window.PS_WEG?.findLast((x) => !x.startsWith('#/aufgabe/')); return v && /^#\/(heute|thema|aufgaben)/.test(v) ? v : '#/aufgaben/' + a.bereich; };
const kritSumme = (t, k) => Math.min(t.p, (k || []).reduce((a, x) => a + (x || 0), 0));
function teilHtml(a, t, ant, krit, loes, wo) {
  const s = kritSumme(t, krit);
  return html`<section class="teil"><div class="tk">${t.id})</div><span class="soll ${loes ? 'gegeben' : ''}">${loes ? zahl(s, 1) : t.p}<small>${loes ? `von ${t.p}` : t.p === 1 ? 'Punkt' : 'Punkte'}</small></span><div class="md">${roh(md(t.frage))}</div>
    ${loes ? html`${ant ? html`<div class="meine">${ant}</div>` : ''}<div class="loesungskopf">Lösung: Tippe an, was du hast</div>${t.loesung.map((l, i) => { const v = krit?.[i] || 0; return l.p ? html`<button class="kriterium" data-tu="krit|${wo}|${t.id}|${i}" aria-pressed="${v === l.p}"><span>${roh(l.t.split('\n').map(mdZeile).join('<br>'))}</span><span class="rk">${v && v < l.p ? html`<span class="rot">${zahl(v, 1)}</span>` : html`<span>${l.p}</span>`}${v === l.p ? haken(frisch === `${wo}|${t.id}|${i}`) : ''}</span></button>` : html`<div class="kriterium nur">${roh(l.t.split('\n').map(mdZeile).join('<br>'))}</div>`; })}`
      : html`<textarea class="feld" data-ant="${wo}|${t.id}" rows="${klemme(t.p, 3, 8)}" placeholder="Antwort, Stichworte reichen" aria-label="Antwort zu ${t.id}">${ant || ''}</textarea>`}</section>`;
}
const setzeKrit = (krit, t, i) => { const p = t.loesung[i].p, k = (krit[t.id] ||= []), v = k[i] || 0; k[i] = v === 0 ? p : v === p && p > 1 ? Math.floor(p / 2) || 1 : 0; };
let frisch = ''; // nur der zuletzt angetippte Haken wird gezeichnet
export function aufgabe(id) {
  const a = I.aufgabe(id); if (!a) return aufgabenListe();
  if (u?.a !== a) u = { a, ant: { ...(S.lokal.entwurf?.[id] || {}) }, krit: {}, loes: false, fertig: false };
  const s = a.teile.reduce((x, t) => x + kritSumme(t, u.krit[t.id]), 0);
  return { titel: a.titel, f: a.bereich, sitzung: true, lernt: true, h: html`<div class="oben ganz"><a class="rund" href="${woher(a)}" aria-label="Schließen">${ikon('zu')}</a><span style="flex:1"></span><button class="rund" data-tu="rechner" aria-label="Taschenrechner">${ikon('rechner')}</button></div>
    ${kopf(a.titel, { unter: `${BEREICH[a.bereich].kurz} · etwa ${Math.round(a.p * 0.9)} Minuten` })}<div class="md">${roh(md(a.lage))}</div>
    ${a.teile.map((t) => teilHtml(a, t, u.ant[t.id], u.krit[t.id], u.loes, a.id))}
    ${u.loes ? html`<p><button class="k leise" data-tu="fuerClaude|${a.id}">${ikon('kopie')} Antworten von Claude prüfen lassen</button></p>` : ''}
    <div class="unten ganz"><div class="reihe">${u.loes ? html`<span style="flex:1"><b class="rot num">${zahl(s, 1)}</b> von ${a.p} Punkten</span><button class="k voll" data-tu="aufgabeFertig">Speichern</button>` : html`<button class="k voll" data-tu="aufgabeLoesen">Mit der Lösung vergleichen</button>`}</div></div>` };
}
let entw = null;
document.addEventListener('input', (e) => { const d = e.target.dataset.ant; if (!d) return; const [w, t] = d.split('|'), v = e.target.value; if (S.lokal.sim?.a?.includes(w)) S.lokal.sim.ant[w + '|' + t] = v; else if (u) { u.ant[t] = v; (S.lokal.entwurf ||= {})[w] = u.ant; } clearTimeout(entw); entw = setTimeout(() => S.lokalSetzen({}), 500); });
const neu = () => { const y = scrollY; dispatchEvent(new Event('neuzeigen')); window.scrollTo(0, y); };
const claudeText = (a, ant) => `Du bist Prüfer im IHK-Prüfungsausschuss für Fachinformatiker Systemintegration. Bewerte meine Antworten streng nach der Musterlösung. Nenne pro Teilaufgabe die Punkte, was fehlt oder falsch ist, und eine bessere Formulierung. Erkläre am Ende kurz, was ich noch lernen sollte.\n\n# ${a.titel} (${a.p} Punkte)\n${a.lage}\n${a.teile.map((t) => `\n## ${t.id}) ${t.p} Punkte\n${t.frage}\n\nMeine Antwort:\n${ant(t.id) || '(keine Antwort)'}\n\nMusterlösung:\n${t.loesung.map((l) => `- ${l.p ? `(${l.p} P) ` : 'Hinweis: '}${l.t}`).join('\n')}`).join('\n')}`;
an({
  aufgabeLoesen: () => { u.loes = true; neu(); $('.loesungskopf')?.scrollIntoView({ block: 'center' }); },
  aufgabeFertig: () => { const a = u.a, s = a.teile.reduce((x, t) => x + kritSumme(t, u.krit[t.id]), 0); S.merke('A', a.id, s, a.p); if (S.lokal.entwurf) { delete S.lokal.entwurf[a.id]; S.lokalSetzen({}); } u = null; toast(`${zahl(s, 1)} von ${a.p} Punkten gespeichert`); location.hash = woher(a); },
  krit: (w, t, i) => { const sim = S.lokal.sim, a = I.aufgabe(w), te = a.teile.find((x) => x.id === t); if (sim?.a?.includes(w) && !(u?.a === a && location.hash.startsWith('#/aufgabe/'))) { setzeKrit(sim.krit[w] ||= {}, te, +i); S.lokalSetzen({}); } else setzeKrit(u.krit, te, +i); frisch = `${w}|${t}|${i}`; neu(); frisch = ''; },
  fuerClaude: (id) => { const a = I.aufgabe(id), sim = S.lokal.sim; kopieren(claudeText(a, (t) => (sim?.a?.includes(id) ? sim.ant[id + '|' + t] : u?.ant[t])), 'Kopiert. Jetzt in Claude einfügen'); },
});

// ---------- Simulation ----------
an({
  simWahl: (b) => {
    if (S.lokal.sim) return frageNach('Es läuft schon eine Simulation', `${BEREICH[S.lokal.sim.b].kurz} ist noch nicht fertig. Willst du sie verwerfen und neu beginnen?`, 'Verwerfen', () => { S.lokalSetzen({ sim: null }); simBlatt(b); }, true);
    simBlatt(b);
  },
  simStart: (b, satz) => {
    const w = neuerWuerfel(), ende = Date.now() + BEREICH[b].min * 60000; let sim;
    if (b === 'wiso') { const th = I.vonBereich('wiso'), fr = []; let r = 0; const topf = th.map((t) => ({ g: t.gewicht, l: w.misch(t.fragen).sort((x, y) => (S.index.fragen[x.id]?.zuletzt || 0) - (S.index.fragen[y.id]?.zuletzt || 0)) })); while (fr.length < 30 && r < 40) { for (const t of topf) if (fr.length < 30 && t.l.length && (r < 2 || t.g > 5)) fr.push(t.l.shift()); r++; } sim = { b, satz: 'Zufall', phase: 'laeuft', ende, i: 0, fr: w.misch(fr).map((q) => { const f = frageVorbereiten(q); return { id: q.id, r: f.r, rechts: f.rechts, gew: [], ein: '', paare: {} }; }) }; }
    else sim = { b, satz, phase: 'laeuft', ende, a: I.aufgaben.filter((a) => a.satz === satz).map((a) => a.id), ant: {}, krit: {} };
    S.lokalSetzen({ sim }); blattZu(); location.hash = '#/simulation'; if (location.hash === '#/simulation') neu();
  },
  simAbgeben: () => { const s = S.lokal.sim, off = s.fr ? s.fr.filter((f) => !beantwortet({ ...f, q: I.frage(f.id) })).length : s.a.flatMap((id) => I.aufgabe(id).teile.map((t) => s.ant[id + '|' + t.id])).filter((x) => !x?.trim()).length; frageNach('Abgeben?', off ? `${off === 1 ? 'Eine Antwort fehlt' : off + ' Antworten fehlen'} noch. Danach kannst du nichts mehr ändern.` : 'Danach kannst du nichts mehr ändern.', 'Abgeben', simAbgabe); },
  simPos: (d) => { const s = S.lokal.sim; s.i = klemme(s.i + +d, 0, s.fr.length - 1); S.lokalSetzen({}); neu(); window.scrollTo(0, 0); }, simZu: (i) => { S.lokal.sim.i = +i; blattZu(); neu(); window.scrollTo(0, 0); },
  simListe: () => { const s = S.lokal.sim; blatt('Fragen', html`<div class="wahlen">${s.fr.map((f, i) => html`<button data-tu="simZu|${i}" aria-pressed="${beantwortet({ ...f, q: I.frage(f.id) })}" style="min-width:52px;text-align:center">${i + 1}</button>`)}</div><p class="leise klein">Blau: beantwortet</p>`); },
  simFertig: () => { const s = S.lokal.sim, max = s.a.reduce((x, id) => x + I.aufgabe(id).p, 0), p = s.a.reduce((x, id) => { const a = I.aufgabe(id), q = a.teile.reduce((y, t) => y + kritSumme(t, s.krit[id]?.[t.id]), 0); S.merke('A', id, q, a.p); return x + q; }, 0); simErgebnis((p / max) * 100, s); },
});
function simBlatt(b) {
  const l = saetze(b), getan = (s) => S.index.sim.filter((x) => x.bereich === b && x.info?.satz === s).at(-1);
  blatt(`${BEREICH[b].kurz} simulieren`, html`<p>${BEREICH[b].min} Minuten am Stück, wie am Prüfungstag. Leg Taschenrechner, Papier und Stift bereit. Die Zeit läuft weiter, auch wenn du die App schließt.</p>
    ${b === 'wiso' ? html`<div class="knoepfe"><button class="k voll" data-tu="simStart|wiso|">30 Fragen starten</button></div>` : html`<div class="liste">${l.map((s) => { const g = getan(s); return zeile({ tut: `simStart|${b}|${s}`, titel: s.replace(/^.*?-/, ''), sub: I.aufgaben.filter((a) => a.satz === s).map((a) => a.titel).join(' · '), rand: g ? html`<span class="rot">${zahl(g.punkte, 0)}<small>Punkte</small></span>` : ikon('vor') }); })}</div>`}`);
}
function simAbgabe() {
  const s = S.lokal.sim;
  if (s.fr) { let p = 0; for (const f of s.fr) { const q = I.frage(f.id), x = { ...f, q }; p += frageAnteil(x); if (beantwortet(x)) S.merke('Q', q.id, frageRichtig(x) ? 1 : 0, 0); } simErgebnis((p / s.fr.length) * 100, s); }
  else { s.phase = 'korrektur'; S.lokalSetzen({}); neu(); window.scrollTo(0, 0); }
}
function simErgebnis(p, s) { const r = Math.round(p * 10) / 10; S.merke('S', s.b, r, { satz: s.satz }); S.lokalSetzen({ sim: null, simLetzt: { ...s, punkte: r } }); location.hash = '#/ergebnis'; }
export function simulation() {
  const s = S.lokal.sim; if (!s) return uebersicht();
  const rest = (s.ende - Date.now()) / 1000; if (rest <= 0 && s.phase === 'laeuft') { setTimeout(() => { toast('Die Zeit ist um'); simAbgabe(); }, 0); }
  const obenH = (m) => html`<div class="oben ganz"><a class="rund" href="#/pruefung" aria-label="Verlassen, die Zeit läuft weiter">${ikon('zu')}</a><span class="num uhr" id="uhr" data-ende="${s.ende}" style="flex:1;text-align:left;margin-left:12px">${uhr(rest)}</span>${m}</div>`;
  if (s.fr) {
    const f = { ...s.fr[s.i], q: I.frage(s.fr[s.i].id) };
    return { titel: 'Simulation', f: s.b, sitzung: true, lernt: true, h: html`${obenH(html`<button class="rund" data-tu="rechner" aria-label="Taschenrechner">${ikon('rechner')}</button><button class="k leise num" data-tu="simListe">${s.i + 1} von ${s.fr.length}</button>`)}<div style="padding-top:12px">${frageHtml(f, false)}</div>
      <div class="unten ganz"><div class="reihe"><button class="k" data-tu="simPos|-1" ${s.i ? '' : 'disabled'}>Zurück</button>${s.i < s.fr.length - 1 ? html`<button class="k voll" data-tu="simPos|1">Weiter</button>` : html`<button class="k voll" data-tu="simAbgeben">Abgeben</button>`}</div></div>` };
  }
  const kor = s.phase === 'korrektur', pt = s.a.reduce((x, id) => x + I.aufgabe(id).teile.reduce((y, t) => y + kritSumme(t, s.krit[id]?.[t.id]), 0), 0);
  return { titel: 'Simulation', f: s.b, sitzung: true, lernt: true, h: html`${kor ? html`<div class="oben ganz"><a class="rund" href="#/pruefung" aria-label="Später weiter">${ikon('zu')}</a><span style="flex:1;margin-left:12px;font-weight:600">Korrigieren</span></div>` : obenH(html`<button class="rund" data-tu="rechner" aria-label="Taschenrechner">${ikon('rechner')}</button>`)}
    ${kor ? html`<p class="leise">Sei streng: Punkte gibt es nur für das, was wirklich dasteht. Zweimal tippen heißt halb richtig.</p>` : ''}
    ${s.a.map((id, n) => { const a = I.aufgabe(id); return html`<h2 class="${n ? 'ab' : ''}">${n + 1}. Aufgabe: ${a.titel}</h2><div class="md" style="padding-bottom:14px">${roh(md(a.lage))}</div>${a.teile.map((t) => teilHtml(a, t, s.ant[id + '|' + t.id], s.krit[id]?.[t.id], kor, id))}${kor ? html`<p><button class="k leise" data-tu="fuerClaude|${id}">${ikon('kopie')} Von Claude prüfen lassen</button></p>` : ''}`; })}
    <div class="unten ganz"><div class="reihe">${kor ? html`<span style="flex:1"><b class="rot num">${zahl(pt, 1)}</b> Punkte</span><button class="k voll" data-tu="simFertig">Ergebnis</button>` : html`<button class="k voll" data-tu="simAbgeben">Abgeben und korrigieren</button>`}</div></div>` };
}
beiFrage(Object.assign(() => neu(), { frage: () => { const s = S.lokal.sim; if (!s?.fr || !location.hash.startsWith('#/simulation')) return null; const f = s.fr[s.i]; return { q: I.frage(f.id), get r() { return f.r; }, get rechts() { return f.rechts; }, get gew() { return f.gew; }, set gew(v) { f.gew = v; S.lokalSetzen({}); }, get ein() { return f.ein; }, set ein(v) { f.ein = v; S.lokalSetzen({}); }, paare: f.paare }; }, eingabe: () => S.lokalSetzen({}) }));
let gemeldet = 0;
setInterval(() => { const o = $('#uhr'); if (!o) return; const r = (+o.dataset.ende - Date.now()) / 1000; o.textContent = uhr(r); o.classList.toggle('rot', r < 600); if (r <= 0 && gemeldet !== +o.dataset.ende) { gemeldet = +o.dataset.ende; if (S.lokal.sim?.phase === 'laeuft' && location.hash.startsWith('#/simulation')) { toast('Die Zeit ist um'); simAbgabe(); } else toast('Die Zeit ist um'); } }, 500);

export function ergebnis() {
  const s = S.lokal.simLetzt; if (!s) return uebersicht(); const p = s.punkte, n = note(p), falsch = s.fr ? s.fr.map((f) => ({ ...f, q: I.frage(f.id) })).filter((f) => !frageRichtig(f)) : [];
  const schwach = s.a ? s.a.map((id) => I.aufgabe(id)).map((a) => ({ a, q: a.teile.reduce((y, t) => y + kritSumme(t, s.krit[a.id]?.[t.id]), 0) / a.p })).sort((x, y) => x.q - y.q) : [];
  return { titel: 'Ergebnis', f: s.b, h: html`${kopf(BEREICH[s.b].lang, { zurueck: ['Prüfung', '#/pruefung'] })}${p >= 50 ? stempel(p >= 92 ? 'Sehr gut' : 'Bestanden', `Note ${n}`) : ''}<div class="ergebnis"><span class="gross rot">${zahl(p, 1)}</span><span>von 100 Punkten<br><b>Note ${n}, ${notenwort[n]}</b></span></div>
    <p style="margin-top:14px">${p >= 50 ? (p >= 81 ? 'Stark. So kann der Prüfungstag kommen.' : 'Bestanden wäre das. Die Lücken unten bringen dich weiter.') : 'Das reicht noch nicht. Gut, dass es jetzt auffällt und nicht am Prüfungstag.'}</p>
    ${schwach.length ? html`<h2 class="ab">Nach Aufgaben</h2><div class="liste">${schwach.map(({ a, q }) => zeile({ weg: '#/thema/' + a.themen[0], titel: a.titel, sub: 'Nachlesen: ' + I.thema(a.themen[0]).titel, rand: html`<span class="rot">${Math.round(q * 100)} %</span>` }))}</div>` : ''}
    ${falsch.length ? html`<h2 class="ab">Falsch beantwortet</h2>${falsch.map((f) => html`<div class="teil">${frageHtml(f, true)}<div class="warum md">${roh(md(f.q.w))}</div></div>`)}` : ''}` };
}

// ---------- Originale ----------
export function originale() {
  return { titel: 'Alte Prüfungen', h: html`${kopf('Alte IHK-Prüfungen', { zurueck: ['Prüfung', '#/pruefung'], unter: 'Die Originale darf die App nicht enthalten. Leg dir die PDF oder den Ausdruck daneben, starte hier den Timer und trag deine Punkte ein.' })}
    <div class="tw ganz" style="padding:0 var(--sp)"><table><thead><tr><th>Prüfung</th><th>GA1</th><th>GA2</th><th>WiSo</th></tr></thead><tbody>${PRUEFUNGEN.map(([k, n]) => html`<tr><td style="padding:14px 8px 14px 0;font-weight:560">${n}</td>${['ga1', 'ga2', 'wiso'].map((b) => { const o = S.index.orig[`${k}-${b}`]; return html`<td><a href="#/original/${k}-${b}" class="num" style="display:block;padding:6px 0;min-width:44px">${o ? html`<b class="rot">${zahl(o.punkte, 0)}</b>` : 'offen'}</a></td>`; })}</tr>`)}</tbody></table></div>`, rand: false };
}
export function original(id) {
  const [k, b] = id.split('-'), n = PRUEFUNGEN.find((x) => x[0] === k)?.[1] || k, o = S.index.orig[id], t = S.lokal.timer, meins = t?.id === id, th = I.vonBereich(b).filter((x) => x.radar.includes(k));
  return { titel: n, h: html`${kopf(`${BEREICH[b].kurz}, ${n}`, { zurueck: ['Alte Prüfungen', '#/originale'], unter: BEREICH[b].lang })}
    ${meins && t.ende > Date.now() - 36e5 ? html`<p class="gross num" id="uhr" data-ende="${t.ende}">${uhr((t.ende - Date.now()) / 1000)}</p><div class="knoepfe"><button class="k" data-tu="timerStopp">Timer beenden</button></div>` : html`<div class="knoepfe" style="margin-top:4px"><button class="k voll" data-tu="timerStart|${id}|${BEREICH[b].min}">${ikon('uhr')} ${BEREICH[b].min} Minuten starten</button></div>`}
    <h2 class="ab">Deine Punkte</h2><div><div style="display:flex;gap:10px;max-width:340px"><input class="feld" id="opunkte" inputmode="decimal" placeholder="0 bis 100" value="${o ? zahl(o.punkte, 1) : ''}" aria-label="Punkte"><button class="k voll" data-tu="origSpeichern|${id}">Speichern</button></div>${o ? html`<p style="margin-top:10px">Note ${note(o.punkte)}, ${notenwort[note(o.punkte)]}</p>` : ''}</div>
    ${th.length ? html`<h2 class="ab">Diese Themen kamen dran</h2><p class="leise klein">Erst nach dem Schreiben anschauen.</p><details><summary style="padding:8px 0;color:var(--blau)">Themen zeigen</summary><div class="liste">${th.map((x) => zeile({ weg: '#/thema/' + x.id, titel: x.titel, rand: html`${Math.round(P.koennen(x.id) * 100)} %` }))}</div></details>` : ''}` };
}
an({
  timerStart: (id, m) => { S.lokalSetzen({ timer: { id, ende: Date.now() + m * 60000 } }); neu(); }, timerStopp: () => { S.lokalSetzen({ timer: null }); neu(); },
  origSpeichern: (id) => { const v = Number($('#opunkte').value.replace(',', '.')); if (!$('#opunkte').value.trim() || !(v >= 0 && v <= 100)) return toast('Bitte eine Zahl von 0 bis 100 eintragen'); S.merke('O', id, v); if (S.lokal.timer?.id === id) S.lokalSetzen({ timer: null }); toast('Gespeichert'); neu(); },
});

// ---------- Themenradar ----------
export function radar(b = 'ga2') {
  const l = I.vonBereich(b).sort((x, y) => y.radar.length - x.radar.length), pr = PRUEFUNGEN.map((x) => x[0]).filter((k) => l.some((t) => t.radar.includes(k)));
  return { titel: 'Themenradar', f: b, rand: false, h: html`${kopf('Themenradar', { zurueck: ['Prüfung', '#/pruefung'], unter: 'Ausgewertet aus zehn alten Prüfungen für Systemintegration. Häufige Themen zuerst lernen, aber seltene nicht streichen: Jede Prüfung bringt auch etwas Neues.' })}
    <nav class="reiter ganz" style="margin-left:0">${['ga2', 'ga1', 'wiso'].map((x) => html`<a href="#/radar/${x}" ${x === b ? 'aria-current="page"' : ''}>${BEREICH[x].name}</a>`)}</nav>
    <div class="tw"><table class="radar"><thead><tr><th>Thema</th><th></th>${pr.map((k) => html`<th>${k}</th>`)}</tr></thead><tbody>${l.map((t) => html`<tr><td><a href="#/thema/${t.id}">${t.titel}</a></td><td>${t.radar.length}×</td>${pr.map((k) => html`<td><i class="${t.radar.includes(k) ? '' : 'nein'}" title="${t.radar.includes(k) ? 'kam dran' : 'kam nicht dran'}"></i></td>`)}</tr>`)}</tbody></table></div>
    <p class="leise klein" style="margin-top:14px">S = Sommer, W = Winter, die neueste Prüfung steht links. Ein Kästchen heißt: Das Thema war Gegenstand mindestens einer Teilaufgabe.</p>` };
}

// ---------- Fachgespräch ----------
let fg = null;
const sprich = (t) => { try { speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(t.replace(/[*_`]/g, '')); s.lang = 'de-DE'; s.rate = 0.98; speechSynthesis.speak(s); } catch { /* Gerät ohne Sprachausgabe */ } };
export function fachgespraech() {
  if (!fg) return { titel: 'Fachgespräch', h: html`${kopf('Fachgespräch', { zurueck: ['Prüfung', '#/pruefung'], unter: 'Der Ausschuss fragt rund 15 Minuten nach: zu deinem Projekt, deinen Entscheidungen und den Grundlagen dahinter.' })}
    <div class="md"><ol><li>Stell dich hin und antworte <strong>laut</strong>, in ganzen Sätzen.</li><li>Dann die Stichworte ansehen und ehrlich bewerten.</li><li>Wackelige Fragen landen in deinen Karten und kommen wieder.</li></ol></div>
    <label class="geraten"><input type="checkbox" id="vorlesen" checked>Fragen vorlesen</label><div class="knoepfe"><button class="k voll" data-tu="fgStart">15 Minuten starten</button></div>
    <h2 class="ab">Eigene Fragen</h2><p class="leise">Die wichtigsten Fragen stellt dein eigenes Projekt. Leg sie als <a href="#/eigene">eigene Karten</a> an, sie kommen hier zuerst dran.</p>` };
  const k = fg.l[fg.i];
  if (!k) return { titel: 'Fachgespräch', sitzung: true, h: html`<div class="oben ganz"><button class="rund" data-tu="fgEnde" aria-label="Beenden">${ikon('zu')}</button></div><div class="karte"><div class="ergebnis"><span class="gross">${fg.gut}</span><span class="leise">von ${fg.i} Fragen sicher beantwortet</span></div></div><div class="unten ganz"><div class="reihe"><button class="k voll" data-tu="fgEnde">Fertig</button></div></div>` };
  return { titel: 'Fachgespräch', sitzung: true, lernt: true, h: html`<div class="oben ganz"><button class="rund" data-tu="fgEnde" aria-label="Beenden">${ikon('zu')}</button><span class="num uhr" id="uhr" data-ende="${fg.ende}" style="flex:1;text-align:left;margin-left:12px">${uhr((fg.ende - Date.now()) / 1000)}</span><button class="rund" data-tu="fgSprich" aria-label="Frage vorlesen">${ikon('ton')}</button></div>
    <div class="karte"><div class="vorn md">${roh(md(k.f))}</div>${fg.auf ? html`<div class="hinten md">${roh(md(k.a))}</div>` : ''}</div>
    <div class="unten ganz"><div class="reihe">${fg.auf ? html`<button class="k" data-tu="fgNote|1">Wackelig</button><button class="k voll" data-tu="fgNote|3">Sicher</button>` : html`<button class="k voll" data-tu="fgAuf">Stichworte zeigen</button>`}</div></div>` };
}
an({
  fgStart: () => { const w = neuerWuerfel(), e = I.eigene(), r = [...w.misch(e).slice(0, 8), ...w.misch(I.vonBereich('projekt').flatMap((t) => t.karten)), ...w.misch(I.themen.filter((t) => ['ga1', 'ga2'].includes(t.bereich)).flatMap((t) => t.karten.slice(0, 2)))].slice(0, 40); fg = { l: r, i: 0, gut: 0, ende: Date.now() + 9e5, laut: $('#vorlesen')?.checked, auf: false }; neu(); window.scrollTo(0, 0); if (fg.laut) sprich(r[0].f); },
  fgAuf: () => { fg.auf = true; neu(); }, fgSprich: () => sprich(fg.l[fg.i].f),
  fgNote: (g) => { S.merke('K', fg.l[fg.i].id, +g); if (+g > 1) fg.gut++; fg.i++; fg.auf = false; if (Date.now() > fg.ende) fg.l.length = fg.i; neu(); window.scrollTo(0, 0); if (fg.laut && fg.l[fg.i]) sprich(fg.l[fg.i].f); },
  fgEnde: () => { try { speechSynthesis.cancel(); } catch { /* egal */ } fg = null; neu(); window.scrollTo(0, 0); },
});
export const fgLaeuft = () => !!fg;

// ---------- Notenrechner ----------
const NF = [['ap1', 'Teil 1 (AP1)', '20 %'], ['doku', 'Projektdokumentation', '25 %'], ['praes', 'Präsentation und Fachgespräch', '25 %'], ['ga1', 'Konzeption und Administration', '10 %'], ['ga2', 'Netzwerke', '10 %'], ['wiso', 'WiSo', '10 %']];
function werteLesen() { const n = S.reg('noten', {}), p = { ...n }; p.projekt = n.doku != null && n.praes != null ? (n.doku + n.praes) / 2 : null; return p; }
function notenText() {
  const p = werteLesen(), e = P.ergebnis(p), sim = (b) => { const l = [...S.index.sim.filter((x) => x.bereich === b).map((x) => x.punkte)].slice(-3); return l.length ? mittel(l) : null; };
  const offen = NF.filter(([k]) => p[k] == null), teil = { ...p, projekt: p.projekt };
  const wunsch = !offen.length ? '' : html`<h2 class="ab">Was brauchst du noch?</h2><p class="leise klein">Punkte im Schnitt in allen Bereichen, die noch leer sind.</p><div class="liste">${[[92, 1], [81, 2], [67, 3], [50, 4]].map(([s, n]) => { let hab = 0, g = 0; const gw = { ap1: 20, doku: 25, praes: 25, ga1: 10, ga2: 10, wiso: 10 }; for (const [k] of NF) { if (p[k] == null) g += gw[k]; else hab += p[k] * gw[k]; } const x = (s * 100 - hab) / g; return zeile({ titel: `Gesamtnote ${n}`, sub: `ab ${s} Punkten`, rand: x > 100 ? html`<span class="leise">geht nicht</span>` : x <= 0 ? html`<span class="gruen">sicher</span>` : html`<span>${zahl(Math.ceil(x), 0)}<small>Punkte</small></span>` }); })}</div>`;
  return html`${e.gesamt != null ? html`<div class="ergebnis" style="margin-top:26px"><span class="gross ${e.bestanden ? '' : 'rot'}">${zahl(e.gesamt, 1)}</span><span><b>${e.bestanden ? `Bestanden, Note ${note(e.gesamt)}` : 'Nicht bestanden'}</b><br>Teil 2: ${zahl(e.teil2, 1)} Punkte</span></div>${e.gruende.length ? html`<ul class="md" style="margin-top:10px">${e.gruende.map((g) => html`<li>${g}</li>`)}</ul><p class="leise klein" style="margin-top:8px">In GA1, GA2 oder WiSo kannst du eine mündliche Ergänzungsprüfung beantragen, wenn sie über das Bestehen entscheiden kann. Sie zählt ein Drittel, das alte Ergebnis zwei Drittel.</p>` : ''}` : ''}${wunsch}`;
}
export function noten() {
  const n = S.reg('noten', {});
  return { titel: 'Notenrechner', h: html`${kopf('Notenrechner', { zurueck: ['Prüfung', '#/pruefung'], unter: 'Trag ein, was du schon weißt. Alles andere bleibt leer.' })}
    <div class="liste">${NF.map(([k, t, g]) => html`<div class="zeile"><label class="zt" for="n-${k}"><b>${t}</b><small>zählt ${g}</small></label><span class="zr" style="padding:0 5px"><input class="feld num" id="n-${k}" data-note="${k}" value="${n[k] ?? ''}" inputmode="decimal" placeholder="–" style="text-align:center;padding:8px 2px;min-height:42px"></span></div>`)}</div><div id="notenErg" class="ganz" style="padding:0"><div class="ne">${notenText()}</div></div>` };
}
document.addEventListener('input', (e) => { const k = e.target.dataset.note; if (!k) return; const v = e.target.value.trim().replace(',', '.'), n = { ...S.reg('noten', {}) }; if (v === '' || !(Number(v) >= 0 && Number(v) <= 100)) delete n[k]; else n[k] = Number(v); S.setze('noten', n); $('#notenErg .ne').innerHTML = notenText(); });

// ---------- Regeln ----------
export const regeln = () => ({ titel: 'Ablauf und Regeln', lese: true, h: html`${kopf('Ablauf und Regeln', { zurueck: ['Prüfung', '#/pruefung'] })}<article class="lesen">${roh(md(`## So setzt sich die Note zusammen
| Prüfungsbereich | Zeit | Anteil |
|---|---|---|
| Teil 1: Einrichten eines IT-gestützten Arbeitsplatzes | 90 min | 20 % |
| Projekt: Dokumentation | bis 40 h Projekt | 25 % |
| Projekt: Präsentation und Fachgespräch | je bis 15 min | 25 % |
| Konzeption und Administration von IT-Systemen | 90 min | 10 % |
| Analyse und Entwicklung von Netzwerken | 90 min | 10 % |
| Wirtschafts- und Sozialkunde | 60 min | 10 % |

## Bestanden ist, wenn alles davon stimmt
1. Gesamt mindestens 50 Punkte
2. Teil 2 mindestens 50 Punkte
3. Mindestens drei der vier Bereiche von Teil 2 mit 50 Punkten oder mehr
4. Kein Bereich von Teil 2 unter 30 Punkten

> Merke: Ein Bereich darf also zwischen 30 und 49 Punkten liegen, wenn der Rest das auffängt.

Reicht es knapp nicht, kannst du in **einem** der drei schriftlichen Bereiche eine mündliche Ergänzungsprüfung beantragen (etwa 15 Minuten). Bisheriges Ergebnis und Ergänzung zählen 2 zu 1. Grundlage: §§ 19 bis 25 der Ausbildungsverordnung für Fachinformatiker.

## Notenschlüssel
| Punkte | Note |
|---|---|
| 100 bis 92 | 1 |
| unter 92 bis 81 | 2 |
| unter 81 bis 67 | 3 |
| unter 67 bis 50 | 4 |
| unter 50 bis 30 | 5 |
| unter 30 | 6 |

## In der schriftlichen Prüfung
- **Punkte sind Minuten.** GA1 und GA2: 100 Punkte in 90 Minuten. Eine Aufgabe mit 25 Punkten darf also gut 22 Minuten dauern.
- **Erst alles lesen**, dann mit der leichtesten Aufgabe anfangen. Die Reihenfolge ist egal.
- **Das Verb zählt.** „Nennen“ heißt Stichwort. „Beschreiben“ heißt, wie etwas aussieht oder abläuft. „Erläutern“ heißt, zusätzlich das Warum oder ein Beispiel.
- **Nicht mehr hinschreiben als verlangt.** Sind zwei Angaben gefragt, zählen nur die ersten zwei.
- **Rechenweg immer hinschreiben.** Auf den Ansatz gibt es Punkte, auch wenn das Ergebnis falsch ist. Ein Folgefehler kostet nur einmal.
- **Gerundet weiterrechnen:** Wer ein gerundetes Zwischenergebnis einträgt, rechnet damit weiter.
- **Nichts leer lassen.** Für einen sinnvollen Versuch gibt es oft einen Punkt.
- **„Billiger“ und „schneller“ allein** reichen nicht. Schreib dazu, wodurch.
- **Englischer Text:** Nur die Frage beantworten, nicht übersetzen.

## Am Tag davor
Keine neuen Themen mehr. Die schwächsten Karten durchgehen, Taschenrechner (nicht programmierbar), Ausweis, Einladung und zwei Stifte einpacken, früh schlafen.`))}</article>` });
