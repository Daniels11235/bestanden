// Seiten: Heute, Lernen, Thema, Üben, Stand, Einstellungen, Suche, eigene Karten
import * as S from './store.js';
import * as I from './inhalt.js';
import * as P from './plan.js';
import * as Y from './sync.js';
import { html, roh, BEREICH, tagNr, dLang, dKurz, dMini, dWt, mz, zahl, isoZuNr, nrZuIso, klemme, kurzname, TAG } from './util.js';
import { md, blank, mdZeile } from './md.js';
import { ikon, haken, ring, stempel, an, $, toast, zeile, kopf, balken, blatt, blattZu, frageNach, kopieren, datei, dateiWaehlen } from './ui.js';
import { GEN, PORTS } from './rechnen.js';

const neu = () => { const y = scrollY; dispatchEvent(new Event('neuzeigen')); window.scrollTo(0, y); };
const pz = (x) => `${Math.round(x * 100)} %`;

// ---------- Heute ----------
export function heute() {
  const h = tagNr(), tage = P.tageBis(), pl = P.tagesplan(), offen = pl.filter((x) => !x.fertig), min = pl.reduce((a, x) => a + x.min, 0), T = S.index.tage, se = P.serie(), start = h - ((new Date(h * TAG).getUTCDay() + 6) % 7);
  const mini = (d) => Math.round((T[d]?.sek || 0) / 60);
  const term = S.regListe('termin.').filter((t) => isoZuNr(t.datum) >= h).sort((a, b) => (a.datum < b.datum ? -1 : 1)).slice(0, 3);
  const fertig = pl.length - offen.length;
  return { titel: 'Heute', held: true, h: html`<header class="held ganz"><p>${dLang(h)}</p><a class="rund" href="#/einstellungen" aria-label="Einstellungen">${ikon('zahnrad')}</a>
      ${tage > 0 ? html`<div class="zaehler"><b>${tage}</b><span>${tage === 1 ? 'Tag' : 'Tage'} bis zur<br>Prüfung</span></div>` : tage === 0 ? html`<h1>Heute ist Prüfung.</h1><p>Du hast dafür gelernt. Erst alles lesen, dann mit der leichtesten Aufgabe anfangen.</p>` : html`<h1>Die schriftliche Prüfung ist geschafft.</h1><p>Jetzt zählen Doku, Präsentation und <a href="#/fachgespraech">Fachgespräch</a>.</p>`}
      <div class="etappen" role="img" aria-label="${fertig} von ${pl.length} Schritten geschafft">${pl.map((x) => html`<i class="${x.fertig ? 'ja' : ''}"></i>`)}</div>
      <p class="hs">${!offen.length ? 'Tagesplan geschafft. Stark!' : fertig ? `${fertig} von ${pl.length} geschafft, noch ${offen.reduce((a, x) => a + x.min, 0)} Minuten` : `${pl.length} Schritte, zusammen ${min} Minuten`}</p>
      <span class="serie" title="Tage in Folge">${ikon('flamme')}<b>${se}</b></span>${offen.length ? '' : stempel('Geschafft', dKurz(h))}</header>
    <h2 class="erste">${offen.length ? 'Heute dran' : 'Für heute fertig'}</h2>
    <div class="liste">${pl.map((x) => zeile({ weg: x.weg, titel: x.titel, sub: x.sub, f: x.f, rand: x.fertig ? haken() : html`<span>${x.min}<small>min</small></span>`, art: x.fertig ? 'fertig' : x === offen[0] ? 'dran' : '' }))}
      ${zeile({ titel: offen.length ? 'Zusammen' : 'Gelernt', rand: html`<span>${offen.length ? offen.reduce((a, x) => a + x.min, 0) : mini(h)}<small>min</small></span>`, art: 'summe' })}</div>
    <div class="start">${offen.length ? html`<a class="k voll breit gross" href="${offen[0].weg}">${pl.some((x) => x.fertig) ? 'Weiter' : 'Loslegen'}</a>` : html`<a class="k breit" href="#/quiz/gemischt">Noch 10 gemischte Fragen</a>`}</div>
    <h2 class="ab">Diese Woche</h2><div><div class="woche">${Array.from({ length: 7 }, (_, i) => { const d = start + i, ja = P.gelerntAm(d); return html`<div class="${ja ? 'ja' : d < h ? 'nein' : ''} ${d === h ? 'heute' : ''}" title="${mini(d)} Minuten"><i>${ja ? haken() : ''}</i>${dWt(d).replace('.', '')}</div>`; })}</div>
      <p class="leise" style="margin-top:12px">${se > 1 ? `${se} Tage in Folge. ${se < 7 ? 'Bis zum 7-Tage-Stempel: ' + (7 - se) + '.' : 'Bleib dran.'}` : P.gelerntAm(h) ? 'Der erste Haken sitzt. Morgen den nächsten?' : 'Ein Haken pro Tag, schon mit fünf Karten.'}</p></div>
    <h2 class="ab">So sicher sitzt der Stoff</h2><div class="liste">${['ga1', 'ga2', 'wiso'].map((b) => { const x = P.bereichStand(b); return zeile({ weg: '#/lernen/' + b, titel: BEREICH[b].name, sub: html`<span data-f="${b}">${balken(x)}</span>`, rand: html`<span data-f="${b}">${ring(x)}</span>` }); })}</div>
    ${term.length ? html`<h2 class="ab">Termine</h2><div class="liste">${term.map((t) => { const d = isoZuNr(t.datum) - h; return zeile({ weg: '#/einstellungen', titel: t.name, sub: dKurz(isoZuNr(t.datum)), rand: d === 0 ? 'heute' : html`<span>${d}<small>${d === 1 ? 'Tag' : 'Tage'}</small></span>` }); })}</div>` : ''}` };
}

// ---------- Lernen ----------
export function lernen(b = S.lokal.bereich || 'ga2') {
  if (S.lokal.bereich !== b) S.lokalSetzen({ bereich: b });
  const l = I.vonBereich(b);
  const x = P.bereichStand(b), gel = l.filter((t) => S.index.gelesen[t.id]).length;
  return { titel: 'Lernen', f: b, h: html`${kopf(BEREICH[b].name, { rechts: html`<a class="rund" href="#/suche" aria-label="Suchen">${ikon('suche')}</a>`, unter: `${gel} von ${l.length} Themen gelesen`, band: ring(x) })}
    <nav class="reiter ganz">${Object.entries(BEREICH).map(([k, y]) => html`<a href="#/lernen/${k}" ${k === b ? 'aria-current="page"' : ''}>${k === 'ga1' ? 'Systeme' : k === 'ga2' ? 'Netzwerke' : y.kurz}</a>`)}</nav>
    <div class="liste">${l.map((t) => { const n = t.radar.length; return zeile({ weg: '#/thema/' + t.id, titel: t.titel, sub: html`${t.kurz}${n ? html`<br><span class="oft">${n}× in alten Prüfungen</span>` : ''}`, rand: P.angefangen(t.id) ? ring(P.koennen(t.id)) : html`<span class="neu">neu</span>` }); })}</div>` };
}
const REITER = [['', 'Erklärung'], ['karten', 'Karten'], ['fragen', 'Fragen'], ['aufgaben', 'Aufgaben'], ['notiz', 'Notiz']];
export function thema(id, r = '') {
  const t = I.thema(id); if (!t) return lernen();
  const auf = I.aufgaben.filter((a) => a.themen.includes(id)), ei = I.eigene().filter((k) => k.th === id), l = I.vonBereich(t.bereich), n = l[l.indexOf(t) + 1];
  const anz = { karten: t.karten.length + ei.length, fragen: t.fragen.length, aufgaben: auf.length + t.rechnen.length };
  const tabs = html`<nav class="reiter ganz">${REITER.filter(([k]) => k !== 'aufgaben' || anz.aufgaben).map(([k, w]) => html`<a href="#/thema/${id}${k ? '/' + k : ''}" ${k === r ? 'aria-current="page"' : ''}>${w}${anz[k] ? html`<small>${anz[k]}</small>` : ''}</a>`)}</nav>`;
  const kp = kopf(t.titel, { zurueck: [BEREICH[t.bereich].name, '#/lernen/' + t.bereich], unter: r ? '' : t.kurz, band: ring(P.koennen(id)) }), f = t.bereich;
  if (r === 'karten') { const fl = P.faelligeKarten([...t.karten, ...ei]).length, nn = t.karten.filter((k) => !P.kartenStand(k.id)).length; return { titel: t.titel, f, h: html`${kp}${tabs}<div class="knoepfe" style="margin:0 0 20px"><a class="k voll" href="#/karten/thema/${id}">${fl || nn ? `${fl + nn} Karten lernen` : 'Alle wiederholen'}</a><button class="k" data-tu="karteNeu|${id}">${ikon('plus')} Eigene</button></div><div class="liste">${[...t.karten, ...ei].map((k) => { const s = P.kartenStand(k.id); return zeile({ tut: `karteZeig|${k.id}`, titel: roh(mdZeile(blank(k.f).slice(0, 140))), rand: s ? html`<span>${Math.max(0, s.zuletzt + P.naechsterAbstand(s.s) - tagNr())}<small>Tage</small></span>` : html`<span class="leise" style="font-weight:400">neu</span>` }); })}</div>` }; }
  if (r === 'fragen') return { titel: t.titel, f, h: html`${kp}${tabs}<div class="knoepfe" style="margin:0 0 20px"><a class="k voll" href="#/quiz/thema/${id}">${mz(t.fragen.length, 'Frage', 'Fragen')} starten</a></div><div class="liste">${t.fragen.map((q) => { const f = S.index.fragen[q.id]; return zeile({ titel: blank(q.f).slice(0, 120), rand: f ? (f.letzt ? haken() : html`<span class="rot">falsch</span>`) : html`<span class="leise" style="font-weight:400">offen</span>` }); })}</div>` };
  if (r === 'aufgaben') return { titel: t.titel, f, h: html`${kp}${tabs}${t.rechnen.length ? html`<h2>Rechnen</h2><div class="liste" style="margin-bottom:28px">${t.rechnen.map((g) => rechenZeile(g))}</div>` : ''}${auf.length ? html`<h2>Prüfungsaufgaben</h2><div class="liste">${auf.map((a) => { const s = S.index.aufgaben[a.id]; return zeile({ weg: '#/aufgabe/' + a.id, titel: a.titel, rand: s ? html`<span class="rot">${zahl(s.punkte, 1)}<small>von ${a.p}</small></span>` : html`<span>${a.p}<small>Punkte</small></span>` }); })}</div>` : ''}` };
  if (r === 'notiz') return { titel: t.titel, f, h: html`${kp}${tabs}<div><p class="leise" style="margin-bottom:10px">Erklär das Thema in eigenen Worten, als säße ein Praktikant neben dir. Wo du stockst, ist die Lücke.</p><textarea class="feld hoch" data-notiz="${id}" placeholder="In einfachen Worten …" aria-label="Notiz">${S.reg('notiz.' + id, '')}</textarea><div class="knoepfe"><button class="k leise" data-tu="notizClaude|${id}">${ikon('kopie')} Von Claude prüfen lassen</button></div></div>` };
  const gelesen = S.index.gelesen[id] === tagNr();
  return { titel: t.titel, f, lese: true, lernt: true, h: html`${kp}${tabs}<article class="lesen">${roh(md(t.text))}</article>
    <div class="knoepfe" style="margin-top:32px"><button class="k voll" data-tu="gelesen|${id}">${gelesen ? 'Zu den Fragen' : 'Gelesen, jetzt abfragen'}</button></div>
    ${n ? html`<p style="margin-top:22px"><a href="#/thema/${n.id}">Nächstes Thema: ${n.titel}</a></p>` : ''}` };
}
an({
  gelesen: (id) => { if (S.index.gelesen[id] !== tagNr()) S.merke('L', id); location.hash = '#/quiz/thema/' + id; },
  karteZeig: (id) => { const k = I.karte(id); blatt('Karte', html`<div class="md" style="font-weight:600;font-size:19px">${roh(md(k.f))}</div><hr style="border:0;border-top:1px solid var(--linie)"><div class="md">${roh(md(k.a))}</div>${k.eigen ? html`<div class="knoepfe"><button class="k rot" data-tu="karteWeg|${k.id.slice(2)}">Löschen</button><button class="k" data-tu="karteNeu|${k.th || ''}|${k.id.slice(2)}">Bearbeiten</button></div>` : ''}`); },
  notizClaude: (id) => kopieren(`Ich lerne für die IHK-Abschlussprüfung Fachinformatiker Systemintegration. Ich erkläre dir das Thema „${I.thema(id).titel}“ in eigenen Worten. Sag mir, was falsch ist, was fehlt und stell mir danach drei Fragen dazu.\n\n${S.reg('notiz.' + id, '') || '(noch nichts geschrieben)'}`, 'Kopiert. Jetzt in Claude einfügen'),
});
let nz = null; document.addEventListener('input', (e) => { const id = e.target.dataset.notiz; if (!id) return; clearTimeout(nz); const v = e.target.value; nz = setTimeout(() => S.setze('notiz.' + id, v.trim() ? v : null), 400); });

// ---------- Üben ----------
const rechenZeile = (id) => { const g = GEN[id], s = S.index.rechnen[id]; return zeile({ weg: '#/rechnen/' + id, titel: g.name, f: g.bereich, sub: g.kurz, rand: s ? html`<span>${s.letzte.filter(Boolean).length}<small>von ${s.letzte.length}</small></span>` : ikon('vor') }); };
export function ueben() {
  const f = P.faelligeKarten().length, n = P.neuHeute(), fh = P.fehlerheft().length, ei = I.eigene().length, end = P.tageBis() <= 21 && P.tageBis() > 0 ? P.endspurt().length : 0;
  return { titel: 'Üben', h: html`${kopf('Üben')}<h2>Karten</h2><div class="liste">
      ${zeile({ weg: '#/karten/heute', titel: 'Fällige Karten', sub: `${f} zum Wiederholen, ${n} neu`, rand: html`<span>${f + Math.min(n, P.neueKarten().length)}</span>`, art: f ? 'dran' : '' })}
      ${end ? zeile({ weg: '#/karten/endspurt', titel: 'Endspurt', sub: 'Was du bis zur Prüfung sonst vergisst', rand: end, art: 'dran' }) : ''}
      ${zeile({ weg: '#/eigene', titel: 'Eigene Karten', sub: 'Schreiben, einfügen, aus Anki holen', rand: ei || ikon('plus') })}</div>
    <h2 class="ab">Fragen</h2><div class="liste">
      ${zeile({ weg: '#/quiz/gemischt', titel: 'Gemischt', sub: '10 Fragen quer durch den Stoff', rand: ikon('vor') })}
      ${['ga1', 'ga2', 'wiso'].map((b) => zeile({ weg: '#/quiz/' + b, titel: BEREICH[b].name, f: b, sub: '15 Fragen', rand: ikon('vor') }))}
      ${zeile({ weg: '#/quiz/fehler', titel: 'Fehlerheft', sub: fh ? 'Bleibt drin, bis es an zwei Tagen sitzt' : 'Noch leer', rand: fh ? html`<span class="rot">${fh}</span>` : '0' })}
      ${zeile({ weg: '#/ports', titel: 'Port-Sprint', sub: '60 Sekunden, so viele Ports wie möglich', rand: S.reg('ports') ? html`<span>${S.reg('ports')}<small>Rekord</small></span>` : ikon('vor') })}</div>
    <h2 class="ab">Rechnen</h2><div class="liste">
      ${zeile({ weg: '#/rechnen/alle', titel: 'Alles durcheinander', sub: 'Erkennen, welcher Rechenweg passt', rand: ikon('vor') })}
      ${zeile({ weg: '#/ueben/rechnen', titel: 'Einzeln auswählen', sub: 'Immer neue Zahlen, mit Rechenweg', rand: Object.keys(GEN).length })}</div>` };
}
export const rechnenListe = () => ({ titel: 'Rechnen', h: html`${kopf('Rechnen', { zurueck: ['Üben', '#/ueben'], unter: 'Jede Aufgabe kommt mit neuen Zahlen und zeigt danach den Rechenweg.' })}${[['ga2', 'Netzwerke'], ['ga1', 'Systeme'], ['wiso', 'WiSo'], ['projekt', 'Projekt']].map(([b, t], i) => html`<h2 class="${i ? 'ab' : ''}">${t}</h2><div class="liste">${Object.keys(GEN).filter((g) => GEN[g].bereich === b).map(rechenZeile)}</div>`)}` });

// ---------- Port-Sprint ----------
let ps = null;
export function ports() {
  if (!ps) return { titel: 'Port-Sprint', h: html`${kopf('Port-Sprint', { zurueck: ['Üben', '#/ueben'], unter: 'Welcher Port gehört zum Dienst? Du hast 60 Sekunden. Ein Fehler kostet drei.' })}<div class="knoepfe" style="margin-top:0"><button class="k voll" data-tu="psStart">Start</button></div><h2 class="ab">Alle Ports</h2><div class="liste">${PORTS.map(([n, p]) => zeile({ titel: n, rand: p, art: '' }))}</div>` };
  const q = ps.q, rest = Math.max(0, Math.ceil((ps.ende - Date.now()) / 1000));
  if (!rest) { const r = S.reg('ports', 0), neuR = ps.ok > r; if (neuR && !ps.fertig) S.setze('ports', ps.ok); ps.fertig = true; return { titel: 'Port-Sprint', sitzung: true, h: html`<div class="oben ganz"><button class="rund" data-tu="psEnde" aria-label="Beenden">${ikon('zu')}</button></div><div class="karte"><div class="ergebnis"><span class="gross">${ps.ok}</span><span class="leise">richtige Ports${neuR ? html`<br><b class="gruen">Neuer Rekord</b>` : ''}</span></div>${ps.falsch.length ? html`<p style="margin:18px 0 6px;font-weight:600">Noch einmal merken:</p><ul class="md">${[...new Map(ps.falsch).entries()].map(([n, p]) => html`<li>${n}: <strong>${p}</strong></li>`)}</ul>` : ''}</div><div class="unten ganz"><div class="reihe"><button class="k" data-tu="psStart">Nochmal</button><button class="k voll" data-tu="psEnde">Fertig</button></div></div>` }; }
  return { titel: 'Port-Sprint', sitzung: true, lernt: true, h: html`<div class="oben ganz"><button class="rund" data-tu="psEnde" aria-label="Beenden">${ikon('zu')}</button><span class="num uhr" id="psuhr" style="flex:1;text-align:left;margin-left:12px">${rest}</span><span class="num">${ps.ok}</span></div><div class="karte" style="min-height:26dvh"><div class="vorn">${q[0]}</div></div><div class="antworten">${ps.o.map((p) => html`<button data-tu="psWahl|${p}" style="grid-template-columns:1fr;text-align:center;font-weight:600;font-size:20px" class="num">${p}</button>`)}</div>` };
}
const psNeu = () => { let q; do q = PORTS[Math.floor(Math.random() * PORTS.length)]; while (q === ps.q); ps.q = q; const o = new Set([q[1]]); while (o.size < 4) o.add(PORTS[Math.floor(Math.random() * PORTS.length)][1]); ps.o = [...o].sort((a, b) => a - b); };
an({ psStart: () => { ps = { ok: 0, falsch: [], ende: Date.now() + 60000 }; psNeu(); neu(); window.scrollTo(0, 0); }, psEnde: () => { ps = null; location.hash = '#/ueben'; }, psWahl: (p) => { if (+p === ps.q[1]) ps.ok++; else { ps.falsch.push(ps.q); ps.ende -= 3000; toast(`${ps.q[0]}: ${ps.q[1]}`); } psNeu(); neu(); } });
export const portsAus = () => { ps = null; };
setInterval(() => { const o = $('#psuhr'); if (!o || !ps) return; const r = Math.ceil((ps.ende - Date.now()) / 1000); if (r <= 0) return neu(); o.textContent = r; o.classList.toggle('rot', r <= 10); }, 250);

// ---------- Eigene Karten ----------
export function eigene() {
  const l = I.eigene().sort((a, b) => (a.f < b.f ? -1 : 1));
  return { titel: 'Eigene Karten', h: html`${kopf('Eigene Karten', { zurueck: ['Üben', '#/ueben'], unter: 'Zum Beispiel Fragen zu deinem Projekt. Sie kommen im Tagesplan und im Fachgespräch zuerst dran.' })}
    <div class="knoepfe" style="margin:0 0 20px"><button class="k voll" data-tu="karteNeu">${ikon('plus')} Neue Karte</button><button class="k" data-tu="kartenRein">Viele einfügen</button>${l.length ? html`<a class="k" href="#/karten/eigene">Alle lernen</a>` : ''}</div>
    ${l.length ? html`<div class="liste">${l.map((k) => zeile({ tut: `karteZeig|${k.id}`, titel: blank(k.f).slice(0, 140), sub: k.th ? I.thema(k.th)?.titel : '', rand: P.kartenStand(k.id) ? haken() : html`<span class="leise" style="font-weight:400">neu</span>` }))}</div><p style="margin-top:18px"><button class="k leise" data-tu="kartenRaus">Als Datei für Anki sichern</button></p>` : html`<p class="leise">Noch keine eigenen Karten.</p>`}` };
}
an({
  karteNeu: (th = '', id) => { const k = id && typeof id === 'string' ? S.reg('karte.' + id) : null; if (typeof th !== 'string') th = ''; blatt(k ? 'Karte bearbeiten' : 'Neue Karte', html`<label class="l" for="kf">Frage</label><textarea class="feld" id="kf" rows="2">${k?.f || ''}</textarea><label class="l" for="ka">Antwort</label><textarea class="feld" id="ka" rows="4">${k?.a || ''}</textarea><label class="l" for="kt">Thema</label><select class="feld" id="kt"><option value="">Keins</option>${I.themen.map((t) => html`<option value="${t.id}" ${(k?.th ?? th) === t.id ? 'selected' : ''}>${BEREICH[t.bereich].kurz}: ${t.titel}</option>`)}</select><div class="knoepfe"><button class="k voll" data-tu="karteSichern|${k ? id : ''}">Speichern</button></div>`); },
  karteSichern: (id) => { const f = $('#kf').value.trim(), a = $('#ka').value.trim(); if (!f || !a) return toast('Frage und Antwort bitte ausfüllen'); S.setze('karte.' + (id && typeof id === 'string' ? id : kurzname(f + Date.now())), { f, a, th: $('#kt').value }); blattZu(); toast('Gespeichert'); neu(); },
  karteWeg: (id) => frageNach('Karte löschen?', 'Sie verschwindet auf allen deinen Geräten.', 'Löschen', () => { S.setze('karte.' + id, null); neu(); }, true),
  kartenRein: () => blatt('Viele Karten einfügen', html`<p class="leise">Eine Karte pro Zeile: Frage, dann Tabulator oder Semikolon, dann Antwort. So kommt es auch aus Anki (Notizen als Text exportieren) und aus Tabellen.</p><textarea class="feld hoch" id="kviele" placeholder="Was macht pg_upgrade?;Hebt einen Cluster auf eine neue Hauptversion"></textarea><div class="knoepfe"><button class="k" data-tu="kartenDatei">Datei wählen</button><button class="k voll" data-tu="kartenLesen">Übernehmen</button></div>`),
  kartenDatei: async () => { const t = await dateiWaehlen('.txt,.csv,.tsv,text/*'); if (t) $('#kviele').value = t; },
  kartenLesen: () => { const da = new Set(I.eigene().map((k) => k.f)); let n = 0; for (const l of $('#kviele').value.split(/\r?\n/)) { if (!l.trim() || l.startsWith('#')) continue; const [f, ...r] = l.includes('\t') ? l.split('\t') : l.split(';'), a = r.join(l.includes('\t') ? ' ' : ';'); const sb = (x) => x.replace(/^"|"$/g, '').replace(/""/g, '"').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim(); const F = sb(f || ''), A = sb(a || ''); if (F && A && !da.has(F)) { S.setze('karte.' + kurzname(F), { f: F, a: A, th: '' }); da.add(F); n++; } } if (!n) return toast('Keine neuen Karten erkannt'); blattZu(); toast(`${mz(n, 'Karte', 'Karten')} übernommen`); neu(); },
  kartenRaus: () => datei('bestanden-karten.txt', I.eigene().map((k) => `${k.f.replace(/\n/g, '<br>')}\t${k.a.replace(/\n/g, '<br>')}`).join('\n'), 'text/plain'),
});

// ---------- Suche ----------
export function suche(q = '') {
  setTimeout(() => { const f = $('#q'); if (f && document.activeElement !== f) { f.focus(); f.setSelectionRange(99, 99); } }, 30);
  return { titel: 'Suche', h: html`${kopf('Suche', { zurueck: ['Lernen', '#/lernen'] })}<div><input class="feld" id="q" type="search" value="${q}" placeholder="z. B. APIPA, Hot-Spare, Kündigung" autocomplete="off" autocapitalize="off" aria-label="Suchbegriff"></div><div id="treffer" class="ganz" style="padding:0;margin-top:20px">${treffer(q)}</div>` };
}
function treffer(q) {
  const w = q.toLowerCase().trim(); if (w.length < 2) return html`<p class="leise" style="padding:0 var(--sp)">Durchsucht Erklärungen, Karten und deine Notizen.</p>`;
  const th = I.themen.map((t) => ({ t, p: (t.titel.toLowerCase().includes(w) ? 10 : 0) + (t.kurz.toLowerCase().includes(w) ? 4 : 0) + Math.min(5, blank(t.text).toLowerCase().split(w).length - 1) + (S.reg('notiz.' + t.id, '').toLowerCase().includes(w) ? 3 : 0) })).filter((x) => x.p).sort((a, b) => b.p - a.p).slice(0, 8), k = I.alleKarten().filter((x) => (x.f + ' ' + x.a).toLowerCase().includes(w)).slice(0, 25);
  if (!th.length && !k.length) return html`<p style="padding:0 var(--sp)">Nichts zu „${q}“ gefunden.</p>`;
  const stelle = (t) => { const b = blank(t.text), i = b.toLowerCase().indexOf(w); return i < 0 ? t.kurz : (i > 40 ? '… ' : '') + b.slice(Math.max(0, i - 40), i + 80) + ' …'; };
  return html`${th.length ? html`<h2 style="padding:0 var(--sp) 8px">Themen</h2><div class="liste">${th.map(({ t }) => zeile({ weg: '#/thema/' + t.id, titel: t.titel, sub: stelle(t), rand: ikon('vor') }))}</div>` : ''}${k.length ? html`<h2 style="padding:26px var(--sp) 8px">Karten</h2><div class="liste">${k.map((x) => zeile({ tut: `karteZeig|${x.id}`, titel: blank(x.f).slice(0, 120), sub: blank(x.a).slice(0, 110), rand: ikon('vor') }))}</div>` : ''}`;
}
document.addEventListener('input', (e) => { if (e.target.id === 'q') { $('#treffer').innerHTML = treffer(e.target.value); history.replaceState(null, '', '#/suche/' + encodeURIComponent(e.target.value)); } });

// ---------- Stand ----------
export function stand() {
  const h = tagNr(), T = S.index.tage, tage = Object.entries(T), ges = tage.reduce((a, [, x]) => a + x.sek, 0), alle = I.alleKarten(), ang = alle.filter((k) => P.kartenStand(k.id)), fest = ang.filter((k) => P.kartenStand(k.id).s >= 21).length;
  const fr = Object.values(S.index.fragen), fn = fr.reduce((a, f) => a + f.n, 0), fo = fr.reduce((a, f) => a + f.ok, 0), v = P.vorschauFaellig(), vm = Math.max(1, ...v), wt = (new Date(h * TAG).getUTCDay() + 6) % 7, w0 = h - wt - 7 * 13, end = P.pruefTag();
  const st = (d) => { const m = (T[d]?.sek || 0) / 60; return m >= 30 ? 'a3' : m >= 12 ? 'a2' : m >= 2 ? 'a1' : ''; }, schwach = I.themen.filter((t) => P.angefangen(t.id)).map((t) => ({ t, k: P.koennen(t.id) })).sort((a, b) => a.k - b.k).slice(0, 5), offen = I.themen.filter((t) => !P.angefangen(t.id) && t.bereich !== 'projekt').length;
  const y = Y.status, syncText = !Y.aktiv() ? 'Noch nicht eingerichtet' : y.art === 'fehler' ? y.text : y.art === 'offline' ? 'Offline, holt es nach' : y.art === 'laeuft' ? 'Gleicht gerade ab' : S.lokal.syncZeit ? `Zuletzt ${wann(S.lokal.syncZeit)}` : 'Bereit';
  return { titel: 'Stand', h: html`${kopf('Dein Stand', { rechts: html`<a class="rund" href="#/einstellungen" aria-label="Einstellungen">${ikon('zahnrad')}</a>` })}
    <div class="liste">${zeile({ titel: 'Lernzeit', sub: `an ${mz(tage.filter(([, x]) => x.sek > 60).length, 'Tag', 'Tagen')}`, rand: html`<span>${ges < 3600 ? Math.round(ges / 60) : zahl(ges / 3600, 1)}<small>${ges < 3600 ? 'min' : 'Stunden'}</small></span>` })}
      ${zeile({ titel: 'Karten im Gedächtnis', sub: html`${fest} davon halten länger als drei Wochen${balken(ang.length / (alle.length || 1))}`, rand: html`<span>${ang.length}<small>von ${alle.length}</small></span>` })}
      ${zeile({ titel: 'Fragen richtig', sub: `${zahl(fn)} beantwortet`, rand: fn ? pz(fo / fn) : '–' })}
      ${zeile({ weg: '#/lernen', titel: 'Themen noch offen', sub: offen ? `Bei einem Thema am Tag fertig am ${dMini(h + offen)}` : 'Alles einmal angefangen', rand: offen })}</div>
    <h2 class="ab">Nach Bereichen</h2><div class="liste">${Object.keys(BEREICH).map((b) => { const x = P.bereichStand(b); return zeile({ weg: '#/lernen/' + b, titel: BEREICH[b].name, sub: html`<span data-f="${b}">${balken(x)}</span>`, rand: html`<span data-f="${b}">${ring(x)}</span>` }); })}</div>
    <p class="leise klein" style="margin-top:10px">Das ist keine Notenprognose. Der Wert steigt mit gelernten Karten, richtigen Fragen und gelösten Aufgaben und sinkt wieder, wenn du länger nicht wiederholst.</p>
    ${schwach.length ? html`<h2 class="ab">Hier lohnt es sich am meisten</h2><div class="liste">${schwach.map(({ t, k }) => zeile({ weg: '#/thema/' + t.id, titel: t.titel, f: t.bereich, sub: BEREICH[t.bereich].name, rand: html`<span data-f="${t.bereich}">${ring(k)}</span>` }))}</div>` : ''}
    <h2 class="ab">Stempelheft</h2><p class="leise" style="margin-bottom:14px">${P.stempelheft().filter((x) => x.ok).length} von ${P.stempelheft().length} gesammelt</p><div><div class="heft">${P.stempelheft().map((x) => html`<div class="${x.ok ? 'ok' : ''}"><b>${x.name}</b><span>${x.text}</span>${x.ok ? '' : html`<small>${x.soll > 1 ? `${zahl(x.hat)} von ${zahl(x.soll)}` : 'offen'}</small>`}</div>`)}</div></div>
    <h2 class="ab">Karten in den nächsten 14 Tagen</h2><div><div class="saeulen">${v.map((n, i) => html`<div>${n || ''}<i style="height:${Math.round((n / vm) * 58)}px"></i>${i ? dWt(h + i).slice(0, 2) : 'heute'}</div>`)}</div></div>
    <h2 class="ab">Die letzten 14 Wochen</h2><div class="tw"><div class="kalender">${Array.from({ length: 14 * 7 }, (_, i) => { const d = w0 + i; return html`<i class="${d <= h ? st(d) : ''} ${d === end ? 'p' : ''}" title="${dKurz(d)}: ${Math.round((T[d]?.sek || 0) / 60)} min" ${d > h ? 'style="opacity:.35"' : ''}></i>`; })}</div></div>
    <h2 class="ab">Gerät und Daten</h2><div class="liste">${zeile({ weg: '#/sync', titel: 'Abgleich iPhone und Mac', sub: html`<span class="${Y.aktiv() && y.art === 'fehler' ? 'rot' : ''}">${syncText}</span>`, rand: ikon(Y.aktiv() ? 'sync' : 'vor') })}${zeile({ weg: '#/einstellungen', titel: 'Einstellungen', sub: 'Termin, Tagesziel, Aussehen, Sicherung', rand: ikon('zahnrad') })}${zeile({ weg: '#/methode', titel: 'So lernt die App mit dir', sub: 'Welche Techniken dahinterstecken', rand: ikon('vor') })}</div>` };
}
const wann = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'gerade eben' : m < 60 ? `vor ${m} min` : m < 1440 ? `vor ${mz(Math.round(m / 60), 'Stunde', 'Stunden')}` : `vor ${mz(Math.round(m / 1440), 'Tag', 'Tagen')}`; };

// ---------- Einstellungen ----------
export const LOOKS = [['bogen', 'Bogen'], ['heft', 'Heft'], ['konsole', 'Konsole']];
export const ICONS = [['korrekturrand', 'Rand'], ['tinte', 'Tinte'], ['eins', 'Eins'], ['rack', 'Rack']];
const wahl = (k, opt, jetzt) => html`<div class="wahlen${opt.length === 4 ? ' vier' : ''}">${opt.map(([v, t]) => html`<button data-tu="einst|${k}|${v}" aria-pressed="${String(jetzt) === String(v)}">${t}</button>`)}</div>`;
export function einstellungen() {
  const t = S.regListe('termin.').sort((a, b) => (a.datum < b.datum ? -1 : 1));
  return { titel: 'Einstellungen', rand: false, h: html`${kopf('Einstellungen', { zurueck: ['Heute', '#/heute'] })}
    <h2>Prüfung</h2><div><label class="l" for="pdat" style="margin-top:0">Schriftliche Prüfung</label><input class="feld" type="date" id="pdat" value="${S.reg('pruefung', '2027-04-28')}" style="max-width:260px"></div>
    <div><label class="l">Weitere Termine</label>${t.map((x) => html`<div class="an" style="border-bottom:1px solid var(--linie)"><span><b style="font-weight:560">${x.name}</b><br><span class="leise klein">${dKurz(isoZuNr(x.datum))}</span></span><button class="rund" data-tu="terminWeg|${x.id}" aria-label="${x.name} löschen">${ikon('zu')}</button></div>`)}<div class="knoepfe" style="margin-top:12px"><button class="k" data-tu="terminNeu">${ikon('plus')} Termin</button><button class="k" data-tu="kalender">In den Kalender</button></div></div>
    <h2 class="ab">Lernzeit am Tag</h2><div>${wahl('ziel', [[15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '60 min']], P.zielMin())}</div>
    <h2 class="ab">Aussehen</h2><div>${wahl('look', LOOKS, S.lokal.look || 'bogen')}<div style="height:10px"></div>${wahl('hell', [['auto', 'Automatisch'], ['hell', 'Hell'], ['dunkel', 'Dunkel']], S.lokal.hell || 'auto')}</div>
    <h2 class="ab">App-Icon</h2><div><div class="icons">${ICONS.map(([v, t]) => html`<button data-tu="einst|icon|${v}" aria-pressed="${(S.lokal.icon || 'korrekturrand') === v}"><img src="icons/${v}-192.png" alt="">${t}</button>`)}</div><p class="leise klein" style="margin-top:10px">Wähl zuerst das Icon und leg die App danach auf den Home-Bildschirm oder ins Dock. Ist sie schon dort, einmal löschen und neu hinzufügen. Vorher eine Sicherung speichern.</p></div>
    <h2 class="ab">Abgleich</h2><div><a class="k" href="#/sync">${ikon('sync')} iPhone und Mac verbinden</a></div>
    <h2 class="ab">Sicherung</h2><div><p class="leise">Der Lernstand liegt nur auf diesem Gerät${Y.aktiv() ? ' und verschlüsselt in deinem GitHub-Repo' : ''}.</p><div class="knoepfe"><button class="k" data-tu="sichern">Sicherung speichern</button><button class="k" data-tu="einspielen">Datei einspielen</button></div></div>
    <h2 class="ab">Über die App</h2><div class="md"><p>Version ${window.PS_VERSION || ''}, ${globalThis.navigator?.serviceWorker?.controller ? 'offline bereit' : 'offline ab dem nächsten Start'}. ${I.themen.length} Themen, ${I.themen.reduce((a, x) => a + x.karten.length, 0)} Karten, ${I.themen.reduce((a, x) => a + x.fragen.length, 0)} Fragen, ${I.aufgaben.length} Prüfungsaufgaben. <a href="#/methode">So lernt die App mit dir</a></p><p class="leise klein">Private Lernhilfe, kein Angebot der IHK. Inhalte nach bestem Wissen geschrieben, ohne Gewähr. Rechtsstand der WiSo-Themen: Dezember 2026.</p><p><button class="k leise rot" style="background:none;color:var(--rot);border:0;padding:0" data-tu="allesWeg">Lernstand auf diesem Gerät löschen</button></p></div>` };
}
an({
  einst: (k, v) => { if (k === 'ziel') { S.setze('ziel', +v); S.setze('plan.' + tagNr(), S.reg('plan.' + tagNr(), null)); } else { S.lokalSetzen({ [k]: v }); dispatchEvent(new Event('aussehen')); } neu(); },
  terminNeu: () => blatt('Neuer Termin', html`<label class="l" for="tn">Name</label><input class="feld" id="tn" placeholder="z. B. Abgabe Projektdokumentation"><label class="l" for="td">Datum</label><input class="feld" type="date" id="td" value="${nrZuIso(tagNr() + 30)}"><div class="knoepfe"><button class="k voll" data-tu="terminSichern">Speichern</button></div>`),
  terminSichern: () => { const n = $('#tn').value.trim(), d = $('#td').value; if (!n || !isoZuNr(d)) return toast('Name und Datum bitte ausfüllen'); S.setze('termin.' + kurzname(n + d), { name: n, datum: d }); blattZu(); neu(); },
  terminWeg: (id) => { const alt = S.reg('termin.' + id); S.setze('termin.' + id, null); neu(); toast(`${alt.name} gelöscht`); },
  kalender: () => { const dt = (iso) => iso.replace(/-/g, ''), e = (uid, iso, n, alarm) => `BEGIN:VEVENT\r\nUID:${uid}@bestanden\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}\r\nDTSTART;VALUE=DATE:${dt(iso)}\r\nDTEND;VALUE=DATE:${dt(nrZuIso(isoZuNr(iso) + 1))}\r\nSUMMARY:${n.replace(/([,;\\])/g, '\\$1')}\r\n${alarm ? `BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${n}\r\nTRIGGER:-P7D\r\nEND:VALARM\r\n` : ''}END:VEVENT\r\n`; const bis = dt(nrZuIso(P.pruefTag() - 1)), m = dt(nrZuIso(tagNr() + 1));
    datei('bestanden.ics', `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Bestanden//DE\r\n${e('pruefung', S.reg('pruefung', '2027-04-28'), 'Schriftliche Abschlussprüfung', true)}${S.regListe('termin.').map((t) => e(t.id, t.datum, t.name, true)).join('')}BEGIN:VEVENT\r\nUID:taeglich@bestanden\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}\r\nDTSTART:${m}T180000\r\nDTEND:${m}T18${String(Math.min(59, P.zielMin())).padStart(2, '0')}00\r\nRRULE:FREQ=DAILY;UNTIL=${bis}T220000\r\nSUMMARY:${P.zielMin()} Minuten für die Prüfung lernen\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:Lernen\r\nTRIGGER:PT0M\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`, 'text/calendar'); },
  sichern: async () => { if (await datei(`bestanden-${nrZuIso(tagNr())}.json`, JSON.stringify(S.stand))) toast('Sicherung erstellt'); },
  einspielen: async () => { const t = await dateiWaehlen('.json,application/json'); if (!t) return; try { const n = S.uebernehmen(S.pruefe(JSON.parse(t))); toast(n ? `${mz(n, 'Eintrag', 'Einträge')} ergänzt` : 'Eingespielt'); dispatchEvent(new Event('aussehen')); neu(); Y.anstossen(1000); } catch (e) { toast(e instanceof SyntaxError ? 'Das ist keine Sicherung aus dieser App.' : e.message); } },
  allesWeg: () => frageNach('Lernstand löschen?', 'Karten, Ergebnisse, Notizen und eigene Karten auf diesem Gerät werden gelöscht. Das geht nicht rückgängig zu machen. Ein Abgleich mit GitHub wird getrennt, die Daten dort bleiben.', 'Alles löschen', async () => { await S.allesLoeschen(); location.hash = '#/heute'; location.reload(); }, true),
});
document.addEventListener('change', (e) => { if (e.target.id === 'pdat' && isoZuNr(e.target.value)) { S.setze('pruefung', e.target.value); toast('Prüfungstermin gespeichert'); } });

// ---------- Abgleich ----------
export function sync() {
  const z = S.lokal.sync, s = Y.status;
  if (z) return { titel: 'Abgleich', rand: false, h: html`${kopf('Abgleich', { zurueck: ['Stand', '#/stand'], unter: `Verbunden mit ${z.repo}` })}
    <div><p class="${s.art === 'fehler' ? 'rot' : ''}">${s.art === 'fehler' || s.art === 'offline' ? s.text : s.art === 'laeuft' ? 'Gleicht gerade ab …' : S.lokal.syncZeit ? `Alles abgeglichen, ${wann(S.lokal.syncZeit)}.` : 'Bereit.'}</p><div class="knoepfe"><button class="k voll" data-tu="syncJetzt">${ikon('sync')} Jetzt abgleichen</button></div></div>
    <h2 class="ab">Weiteres Gerät verbinden</h2><div class="md"><ol><li>Hier den Kopplungscode kopieren.</li><li>Auf dem anderen Gerät die App öffnen, dann Stand und Abgleich.</li><li>Dort „Code einfügen“ antippen. iPhone und Mac mit demselben Apple Account teilen sich die Zwischenablage.</li></ol><p class="notiz falle"><b>Vorsicht</b>Der Code enthält den Zugang zum Lernstand-Repo. Nur auf eigene Geräte kopieren, nirgends hinschicken. Als Notfallkopie gehört er in deinen Passwortmanager.</p></div><div class="knoepfe"><button class="k" data-tu="koppelKopie">${ikon('kopie')} Kopplungscode kopieren</button></div>
    <h2 class="ab">Trennen</h2><div><p class="leise">Der Lernstand bleibt auf diesem Gerät.</p><div class="knoepfe"><button class="k" data-tu="syncTrennen">Verbindung trennen</button></div></div>` };
  const repo = S.lokal.syncRepo || '';
  return { titel: 'Abgleich', rand: false, h: html`${kopf('Abgleich', { zurueck: ['Stand', '#/stand'], unter: 'Lernen auf dem iPhone, weitermachen am Mac. Dein Lernstand liegt verschlüsselt in einem privaten GitHub-Repo, das nur dir gehört.' })}
    <h2>Zweites Gerät</h2><div><p class="leise">Du hast die App schon auf einem anderen Gerät verbunden? Kopier dort den Kopplungscode.</p><div class="knoepfe"><button class="k voll" data-tu="koppelRein">Code einfügen</button></div></div>
    <h2 class="ab">Erstes Gerät</h2><div class="md"><p>Einmalig, dauert etwa zwei Minuten. Am bequemsten am Mac.</p>
      <p><strong>1. Privates Repo</strong><br>Name eintragen, zum Beispiel <code>deinname/bestanden-daten</code>. Falls es noch fehlt: <a href="https://github.com/new?name=bestanden-daten&visibility=private" target="_blank" rel="noopener">Repo anlegen</a></p><input class="feld" id="srepo" value="${repo}" placeholder="name/bestanden-daten" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Repo">
      <p style="margin-top:18px"><strong>2. Token</strong><br>Öffne <button style="color:var(--blau)" data-tu="tokenAuf">die vorbereitete Seite bei GitHub</button>. Wähl dort unter „Repository access“ den Punkt <strong>Only select repositories</strong> und nur dieses Repo. Rechte und Ablauf sind schon eingestellt.</p><input class="feld" id="stok" type="password" placeholder="github_pat_…" autocomplete="off" aria-label="Token"></div>
    <div class="knoepfe"><button class="k voll" data-tu="syncAn">Verbinden</button></div>
    <p class="leise klein" style="margin-top:16px">Das Token bleibt auf deinen Geräten und kann nur dieses eine Repo ändern. Du kannst es bei GitHub jederzeit löschen.</p>` };
}
async function verbinden(z) { toast('Prüfe den Zugang …'); await Y.zugangTesten(z); S.lokalSetzen({ sync: z }); try { const n = await Y.abgleichen(); toast(n ? `Verbunden, ${mz(n, 'Eintrag', 'Einträge')} geholt` : 'Verbunden'); } catch (e) { if (!e.netz) S.lokalSetzen({ sync: null }); throw e; } dispatchEvent(new Event('aussehen')); neu(); }
an({
  tokenAuf: () => { const r = $('#srepo').value.trim(); if (!/^[\w.-]+\/[\w.-]+$/.test(r)) return toast('Trag zuerst das Repo ein'); S.lokalSetzen({ syncRepo: r }); window.open(Y.tokenLink(r), '_blank', 'noopener'); },
  syncAn: async (b) => { b.disabled = true; try { await verbinden({ repo: $('#srepo').value.trim(), token: $('#stok').value.trim(), key: Y.neuerSchluessel() }); } catch (e) { toast(/Schlüssel passt nicht/.test(e.message) ? 'In diesem Repo liegt schon ein Lernstand. Nutz „Code einfügen“ mit dem Code vom anderen Gerät.' : e.message); } finally { b.disabled = false; } },
  koppelKopie: () => kopieren(Y.kopplung(S.lokal.sync), 'Kopplungscode kopiert'),
  koppelRein: async () => { let t = ''; try { t = await navigator.clipboard.readText(); } catch { /* nicht erlaubt */ } if (/BESTANDEN-/.test(t)) return koppeln(t); blatt('Kopplungscode einfügen', html`<textarea class="feld" id="kcode" placeholder="BESTANDEN-…" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Kopplungscode"></textarea><div class="knoepfe"><button class="k voll" data-tu="koppelnFeld">Verbinden</button></div>`); },
  koppelnFeld: () => { const t = $('#kcode').value; blattZu(); koppeln(t); },
  syncJetzt: async () => { try { const n = await Y.abgleichen(); toast(n ? `${mz(n, 'neuer Eintrag', 'neue Einträge')} geholt` : 'Alles auf dem gleichen Stand'); } catch (e) { toast(e.message); } neu(); },
  syncTrennen: () => frageNach('Verbindung trennen?', 'Dieses Gerät gleicht dann nicht mehr ab. Mit dem Kopplungscode kannst du es wieder verbinden.', 'Trennen', () => { S.lokalSetzen({ sync: null, syncZeit: null }); neu(); }),
});
const koppeln = async (t) => { try { await verbinden(Y.kopplungLesen(t)); } catch (e) { toast(e.message); } };

// ---------- Methode ----------
export const methode = () => ({ titel: 'So lernt die App mit dir', lese: true, h: html`${kopf('So lernt die App mit dir', { zurueck: ['Stand', '#/stand'] })}<article class="lesen">${roh(md(`Nochmal lesen fühlt sich gut an, bringt aber wenig. Gut untersucht sind zwei Dinge: sich **selbst abfragen** und den Stoff **über Wochen verteilen**. Darauf ist alles hier gebaut.

## Abrufen statt lesen
Jede Erklärung endet in Fragen. Der Moment, in dem du nach der Antwort suchst, festigt das Wissen. Darum bei Karten erst antworten, dann aufdecken. Auch ein Fehlversuch hilft.

## Verteilt wiederholen
Für jede Karte schätzt die App, wann du sie vergisst, und zeigt sie kurz davor. Dahinter steckt FSRS, das Verfahren, das auch Anki nutzt. Deine Bewertung steuert den Abstand:

- **Nochmal**: nicht gewusst. Kommt gleich wieder und morgen nochmal.
- **Schwer**: gewusst, aber mühsam.
- **Gewusst**: der Normalfall.
- **Leicht**: ohne Nachdenken.

Neue Karten werden so verteilt, dass drei Wochen vor der Prüfung alles einmal dran war. Danach wird nur noch gefestigt.

## Durcheinander üben
In der Prüfung sagt dir niemand, welcher Rechenweg gefragt ist. Gemischte Fragen und „Alles durcheinander“ trainieren genau das. Es fühlt sich schwerer an und hält länger.

## Ehrlich bleiben
Hak „Ich habe geraten“ an, wenn es so war. Geratene Treffer zählen nicht als gekonnt und kommen ins Fehlerheft. Dort bleibt eine Frage, bis du sie an zwei verschiedenen Tagen richtig hast.

## Selbst erklären
Im Reiter „Notiz“ erklärst du ein Thema in eigenen Worten. Wo du stockst, ist die Lücke. Mit einem Tipp kopierst du den Text für Claude und lässt ihn prüfen.

## Prüfung simulieren
Ab etwa acht Wochen vorher jede Woche eine Simulation oder eine alte Prüfung, auf Zeit und ohne Hilfen. Danach streng korrigieren.

## Ein guter Tag
1. Karten, solange der Kopf frisch ist
2. Ein Thema lesen und direkt abfragen
3. Drei Rechenaufgaben
4. An jedem dritten Tag statt des Themas eine ganze Prüfungsaufgabe, am besten auf Papier

Das sind rund 30 Minuten, in den Einstellungen kannst du mehr oder weniger wählen. Mehr als eine Stunde am Stück bringt kaum noch etwas, eine Pause schon.

> Merke: Quellen: Dunlosky u. a. (2013), Improving Students’ Learning With Effective Learning Techniques. Roediger und Karpicke (2006), Test-Enhanced Learning. FSRS: open-spaced-repetition, MIT-Lizenz.`))}</article>` });
