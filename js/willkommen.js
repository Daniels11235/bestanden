// Erster Start: Termin, Tagesziel, Verbindung zum anderen Gerät
import * as S from './store.js';
import * as P from './plan.js';
import { html } from './util.js';
import { blatt, blattZu, an, $ } from './ui.js';
export function willkommen() {
  blatt('Los geht’s, Richtung bestanden', html`<p>Dein Weg durch die Abschlussprüfung Teil 2, Fachrichtung Systemintegration. Jeden Tag ein kurzer Plan: Karten, ein Thema, etwas Rechnen, eine Prüfungsaufgabe.</p>
    <div><label class="l" for="wd">Wann ist deine schriftliche Prüfung?</label><input class="feld" type="date" id="wd" value="${S.reg('pruefung', '2027-04-28')}"><p class="leise klein" style="margin-top:6px">Sommer 2027 ist am 28. April.</p></div>
    <div><label class="l">Wie lange willst du am Tag lernen?</label><div class="wahlen vier">${[15, 30, 45, 60].map((m) => html`<button data-tu="wZiel|${m}" aria-pressed="${P.zielMin() === m}">${m} min</button>`)}</div></div>
    <div class="knoepfe"><button class="k" data-tu="wKoppeln">Lernstand vom anderen Gerät holen</button><button class="k voll" data-tu="wLos">Starten</button></div>`);
}
const sichern = () => { const d = $('#wd')?.value; if (d && d !== S.reg('pruefung', '2027-04-28')) S.setze('pruefung', d); blattZu(); };
an({ wZiel: (m, b) => { S.setze('ziel', +m); b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); }, wLos: () => { sichern(); dispatchEvent(new Event('neuzeigen')); }, wKoppeln: () => { blattZu(); location.hash = '#/sync'; } });
