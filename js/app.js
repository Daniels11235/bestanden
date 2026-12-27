// Start, Seitenwechsel, Aussehen, Zeitmessung, Offline-Betrieb
import * as S from './store.js';
import * as I from './inhalt.js';
import * as A from './ansichten.js';
import * as X from './pruefung.js';
import * as Z from './sitzung.js';
import * as Y from './sync.js';
import { ikon, $, blattZu, toast } from './ui.js';
import { html } from './util.js';

let bereit = false; // vor dem Laden des Lernstands darf nichts gezeichnet oder gebucht werden
window.PS_VERSION = '1.2.1';
const SEITEN = {
  heute: () => A.heute(), lernen: A.lernen, thema: A.thema, ueben: (x) => (x === 'rechnen' ? A.rechnenListe() : A.ueben()), eigene: A.eigene, suche: (q) => A.suche(q ? decodeURIComponent(q) : ''), stand: A.stand, einstellungen: A.einstellungen, sync: A.sync, methode: A.methode, ports: A.ports,
  pruefung: X.uebersicht, aufgaben: X.aufgabenListe, aufgabe: X.aufgabe, simulation: X.simulation, ergebnis: X.ergebnis, originale: X.originale, original: X.original, radar: X.radar, fachgespraech: X.fachgespraech, noten: X.noten, regeln: X.regeln,
};
const SITZUNG = { karten: Z.kartenStart, quiz: Z.quizStart, rechnen: Z.rechnenStart };
const TAB = { heute: 'heute', lernen: 'lernen', thema: 'lernen', suche: 'lernen', ueben: 'ueben', eigene: 'ueben', ports: 'ueben', pruefung: 'pruefung', aufgaben: 'pruefung', aufgabe: 'pruefung', simulation: 'pruefung', ergebnis: 'pruefung', originale: 'pruefung', original: 'pruefung', radar: 'pruefung', fachgespraech: 'pruefung', noten: 'pruefung', regeln: 'pruefung', stand: 'stand', einstellungen: 'stand', sync: 'stand', methode: 'stand' };
const LEISTE = [['heute', 'Heute'], ['lernen', 'Lernen'], ['ueben', 'Üben'], ['pruefung', 'Prüfung'], ['stand', 'Stand']];

// Die Statusleiste des iPhones nimmt die Farbe des Seitenkopfs an
function leisteFarbe(v) { $('meta[name="theme-color"]').content = getComputedStyle($('#sicht')).getPropertyValue(v).trim() || '#ffffff'; }
const pos = {}; let jetzt = '', lernt = false;
function zeigen(neueSeite) {
  const [s = 'heute', ...arg] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean), v = $('#sicht');
  if (SITZUNG[s]) { document.body.classList.add('sitzung'); v.className = ''; leisteFarbe('--blatt'); lernt = true; SITZUNG[s](...arg); document.title = 'Bestanden'; return; }
  if (neueSeite) Z.beenden();
  const r = (SEITEN[s] || A.heute)(...arg);
  document.body.classList.toggle('sitzung', !!r.sitzung); lernt = !!r.lernt;
  v.className = `${r.rand === false ? '' : 'mitrand'}${r.lese ? ' lese' : ''}`;
  if (r.lese && innerWidth < 860) v.classList.remove('mitrand');
  if (r.f) v.dataset.f = r.f; else delete v.dataset.f; v.innerHTML = r.h; leisteFarbe(r.held ? '--held' : $('#sicht .band') ? '--band' : '--blatt'); document.title = r.titel === 'Heute' ? 'Bestanden' : `${r.titel} – Bestanden`;
  document.querySelectorAll('#leiste a[data-t]').forEach((a) => (a.dataset.t === (TAB[s] || 'heute') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
}
addEventListener('hashchange', () => { if (!bereit) return; const neu = location.hash; pos[jetzt] = scrollY; zeitBuchen(); blattZu(); if (!neu.startsWith('#/ports')) A.portsAus(); zeigen(true); const rueck = letzte.at(-2) === neu; if (rueck) letzte.pop(); else letzte.push(neu); window.scrollTo(0, rueck ? pos[neu] || 0 : 0); jetzt = neu; if (!document.body.classList.contains('sitzung')) Y.anstossen(4000); });
const letzte = (window.PS_WEG = []); // besuchte Seiten, damit „Fertig“ dorthin zurückführt, wo man herkam
addEventListener('neuzeigen', () => zeigen());

// ---------- Aussehen ----------
const dunkelM = matchMedia('(prefers-color-scheme: dark)');
function aussehen() {
  const h = S.lokal.hell || 'auto', d = h === 'dunkel' || (h === 'auto' && dunkelM.matches), e = document.documentElement;
  e.dataset.hell = d ? 'dunkel' : 'hell'; e.dataset.look = S.lokal.look || 'bogen';
  try { localStorage.setItem('bestanden-aussehen', JSON.stringify([h, S.lokal.look || 'bogen'])); } catch { /* privater Modus */ }
  const ic = S.lokal.icon || 'korrekturrand'; $('link[rel="apple-touch-icon"]').href = `icons/${ic}-180.png`; $('link[rel="manifest"]').href = ic === 'korrekturrand' ? 'manifest.webmanifest' : `manifest-${ic}.webmanifest`; const mk = $('#leiste .marke img'); if (mk) mk.src = `icons/${ic}-192.png`;
}
const neuFaerben = () => { aussehen(); if (bereit && !SITZUNG[location.hash.split('/')[1]]) zeigen(); };
addEventListener('aussehen', neuFaerben); dunkelM.addEventListener('change', neuFaerben);

// ---------- Lernzeit: zählt nur, wenn wirklich etwas passiert ----------
let acc = 0, puls = 0;
const tick = () => { const n = Date.now(); if (lernt && puls) acc += Math.min(75, (n - puls) / 1000); puls = n; };
['pointerdown', 'keydown', 'scroll'].forEach((e) => addEventListener(e, tick, { passive: true }));
function zeitBuchen() { if (lernt) tick(); if (acc >= 8) { S.merke('Z', Math.round(acc)); acc = 0; } puls = Date.now(); }

document.addEventListener('visibilitychange', () => { if (!bereit) return; if (document.visibilityState === 'hidden') { zeitBuchen(); S.sichern().catch(() => {}); Y.abgleichen().catch(() => {}); } else { puls = Date.now(); Y.abgleichen().then((n) => { if (n && !document.body.classList.contains('sitzung')) zeigen(); }).catch(() => {}); if (!document.body.classList.contains('sitzung')) zeigen(); } });
addEventListener('pagehide', () => { if (!bereit) return; zeitBuchen(); S.sichern().catch(() => {}); });
addEventListener('online', () => bereit && Y.abgleichen().catch(() => {}));
S.beiAenderung(() => Y.anstossen());
Y.beiStatus(() => { if (/^#\/(stand|sync)/.test(location.hash) && !$('#blatt').open && document.activeElement?.tagName !== 'INPUT') zeigen(); });

// ---------- Tastatur am Mac ----------
document.addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.body.classList.contains('sitzung') || $('#blatt').open) return; const n = '12345'.indexOf(e.key); if (n >= 0) location.hash = '#/' + LEISTE[n][0]; else if (e.key === '/') { e.preventDefault(); location.hash = '#/suche'; } });

async function los() {
  $('#leiste').innerHTML = html`<div class="marke"><img src="icons/icon-192.png" alt="">Bestanden</div>${LEISTE.map(([k, t]) => html`<a href="#/${k}" data-t="${k}">${ikon(k)}<span>${t}</span></a>`)}<div class="fuss"><a href="#/einstellungen">${ikon('zahnrad')}<span>Einstellungen</span></a></div>`;
  try { await Promise.all([S.laden(), I.laden()]); }
  catch (e) { console.error(e); $('#sicht').innerHTML = html`<header class="kopf"><h1>Die App konnte nicht starten</h1><p class="unter">${e.message}. Lade die Seite neu. Hilft das nicht, prüf die Internetverbindung.</p></header>`; return; }
  bereit = true; aussehen(); jetzt = location.hash || '#/heute'; letzte.push(jetzt); zeigen(true); document.documentElement.classList.add('bereit');
  if (!S.reg('gestartet')) { S.setze('gestartet', Date.now()); (await import('./willkommen.js')).willkommen(); }
  Y.abgleichen().then((n) => { if (n && !document.body.classList.contains('sitzung')) zeigen(); }).catch(() => {});
  // Beim Entwickeln stört der Offline-Speicher, dort nur mit ?sw
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.search.includes('sw'))) {
    const da = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then((r) => { setInterval(() => r.update().catch(() => {}), 36e5); }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (da) toast('Neue Version ist da', ['Laden', 'neuLaden']); });
  }
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-tu="neuLaden"]')) location.reload(); });
los();
