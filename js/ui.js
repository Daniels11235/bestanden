// Bausteine der Oberfläche
import { html, roh, esc } from './util.js';
const I = {
  heute: '<path d="M4 6.5h16M4 6.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5M4 6.5V5.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v1M8.5 13.2l2.4 2.4 4.6-5"/>',
  lernen: '<path d="M12 6.2C10.300 4.900 7.700 4.500 4 4.600v13.200c3.700-.1 6.300.4 8 1.700 1.700-1.300 4.300-1.800 8-1.700V4.600c-3.700-.1-6.300.3-8 1.600zM12 6.200v13.300"/>',
  ueben: '<path d="M7.500 8.500h12a1 1 0 0 1 1 1v9.500a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1V9.500a1 1 0 0 1 1-1zM3.500 15.500V5.500a1 1 0 0 1 1-1h12M10 14.300h7"/>',
  pruefung: '<path d="M6 3.500h9l4 4V20a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 6 20zM15 3.500v4h4M9 12h6M9 15.500h4"/>',
  stand: '<path d="M4 20V4M4 20h16M8 16.500v-4M12 16.500v-8M16 16.500v-6"/>',
  zahnrad: '<circle cx="12" cy="12" r="3"/><path d="M12 3.500v2.200M12 18.300v2.200M3.500 12h2.200M18.300 12h2.200M6 6l1.600 1.600M16.400 16.400 18 18M18 6l-1.600 1.600M7.600 16.400 6 18"/>',
  suche: '<circle cx="11" cy="11" r="6"/><path d="m15.500 15.500 4.500 4.500"/>',
  zu: '<path d="M6 6l12 12M18 6 6 18"/>', zurueck: '<path d="M14.500 5.500 8 12l6.500 6.500"/>', vor: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>',
  undo: '<path d="M8 5 4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11H9"/>', sync: '<path d="M19.500 9A8 8 0 0 0 5 8M4.500 4v4.300h4.300M4.500 15A8 8 0 0 0 19 16M19.500 20v-4.300h-4.300"/>',
  uhr: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.300 2"/>', rechner: '<path d="M6 3.500h12v17H6zM9 7h6M9 11.500h.01M12 11.500h.01M15 11.500h.01M9 14.500h.01M12 14.500h.01M15 14.500h.01M9 17.500h.01M12 17.500h.01M15 17.500h.01"/>',
  flamme: '<path d="M12 3c.6 3.200 4.800 5 4.800 10.200A4.900 4.900 0 0 1 12 18.300a4.900 4.900 0 0 1-4.800-5.100c0-2 .9-3.300 1.900-4.300.2 1.300.8 2 1.500 2.300C10.300 8 10.700 5 12 3zM8 21h8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', ton: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', kopie: '<path d="M8.500 8.500h11v11h-11zM5.500 15.500h-1v-11h11v1"/>', stift: '<path d="m5 19 .8-3.700L16.300 4.800a1.500 1.500 0 0 1 2.100 0l.8.8a1.500 1.500 0 0 1 0 2.100L8.700 18.200z"/>',
};
export const ikon = (n) => roh(`<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`);
// Rotstift: Haken und Strich wie von Hand gesetzt
export const haken = (neu) => roh(`<svg class="stift${neu ? ' neu' : ''}" viewBox="0 0 26 24" aria-hidden="true"><path pathLength="1" d="M3 13.200c2.300 1.800 4 4.300 5.300 7.600C11 13 15.700 6.700 23.600 2.400"/></svg>`);
export const kreuz = (neu) => roh(`<svg class="stift${neu ? ' neu' : ''}" viewBox="0 0 26 24" aria-hidden="true"><path pathLength="1" d="M5.200 3.600c5 4.600 9.700 9.600 14.900 16.900"/><path pathLength="1" d="M20.600 3.200C15 8 9.700 13.600 5 20.600"/></svg>`);

export const $ = (s, w = document) => w.querySelector(s);
const taten = {};
export const an = (o) => Object.assign(taten, o);
export const alleTaten = () => Object.keys(taten);
document.addEventListener('click', (e) => { const b = e.target.closest('[data-tu]'); if (!b || b.disabled) return; const [n, ...a] = b.dataset.tu.split('|'); if (taten[n]) { e.preventDefault(); taten[n](...a, b, e); } });
export const tu = (n, ...a) => taten[n]?.(...a);

let tz = null;
export function toast(t, aktion) {
  const el = $('#toast'); el.innerHTML = html`<span>${t}</span>${aktion ? html`<button data-tu="${aktion[1]}">${aktion[0]}</button>` : ''}`; el.classList.add('da');
  clearTimeout(tz); tz = setTimeout(() => el.classList.remove('da'), aktion ? 6000 : 2800);
}
// Blatt: auf dem iPhone von unten, auf dem Mac in der Mitte
export function blatt(titel, inhalt) {
  const d = $('#blatt'); d.innerHTML = html`<header><h2>${titel}</h2><button class="rund" data-tu="blattZu" aria-label="Schließen">${ikon('zu')}</button></header><div class="innen" tabindex="-1" autofocus>${inhalt}</div>`;
  if (!d.open) d.showModal(); d.querySelector('.innen').scrollTop = 0; return d;
}
export const blattZu = () => { const d = $('#blatt'); if (d.open) d.close(); };
an({ blattZu });
let jaFn = null;
export const frageNach = (titel, text, ja, fn, rot) => { jaFn = fn; blatt(titel, html`<p>${text}</p><div class="knoepfe"><button class="k" data-tu="blattZu">Abbrechen</button><button class="k voll${rot ? ' rot' : ''}" data-tu="jaSagen">${ja}</button></div>`); };
an({ jaSagen: () => { blattZu(); jaFn?.(); } });
document.addEventListener('click', (e) => { if (e.target.id === 'blatt') blattZu(); });

export const balken = (x, wort) => html`<span class="balken" role="img" aria-label="${wort || Math.round(x * 100) + ' Prozent'}"><i style="width:${Math.round(x * 100)}%"></i></span>`;
// Ring mit Prozentzahl für den Korrekturrand
export const ring = (x, wort) => { const p = Math.round(x * 100); return html`<span class="ring" role="img" aria-label="${wort || p + ' Prozent'}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/>${p ? html`<circle class="w" cx="20" cy="20" r="17" pathLength="100" stroke-dasharray="${p} 100"/>` : ''}</svg><b>${p}</b></span>`; };
export const punkt = (b) => html`<i class="punkt" data-f="${b}"></i>`;
export const stempel = (gross, klein) => html`<div class="stempel"><b>${gross}</b>${klein ? html`<span>${klein}</span>` : ''}</div>`;
export const kopf = (titel, { zurueck, rechts, unter, band } = {}) => html`<header class="kopf${band != null ? ' band ganz' : ''}">${band ? html`<span class="br">${band}</span>` : ''}${zurueck ? html`<a class="rueck" href="${zurueck[1]}">${ikon('zurueck')}${zurueck[0]}</a>` : ''}<div class="kz"><h1>${titel}</h1>${rechts || ''}</div>${unter ? html`<p class="unter">${unter}</p>` : ''}</header>`;
// Eine Zeile mit Eintrag im Korrekturrand
export const zeile = ({ weg, tut, titel, sub, rand, art = '', f }) => { const i = html`<span class="zt"><b>${f ? punkt(f) : ''}${titel}</b>${sub ? html`<small>${sub}</small>` : ''}</span><span class="zr">${rand ?? ''}</span>`; return weg ? html`<a class="zeile ${art}" href="${weg}">${i}</a>` : tut ? html`<button class="zeile ${art}" data-tu="${tut}">${i}</button>` : html`<div class="zeile ${art}">${i}</div>`; };
export const kopieren = async (t, wort = 'Kopiert') => { try { await navigator.clipboard.writeText(t); toast(wort); } catch { blatt('Zum Kopieren', html`<textarea class="feld hoch" readonly>${t}</textarea>`); } };
export async function datei(name, text, typ = 'application/json') {
  const f = new File([text], name, { type: typ });
  if (/iP(hone|ad)/.test(navigator.userAgent) && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return true;
}
export const dateiWaehlen = (accept) => new Promise((ok) => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = async () => ok(i.files[0] ? await i.files[0].text() : null); i.click(); });

// Taschenrechner wie in der Prüfung: Grundrechenarten, Klammern, Potenz
export function rechne(s) {
  const t = s.replace(/\s/g, '').replace(/×/g, '*').replace(/[÷:]/g, '/').replace(/−/g, '-').replace(/,/g, '.'); let i = 0;
  const zahl = () => { if (t[i] === '(') { i++; const v = summe(); if (t[i++] !== ')') throw 0; return v; } if (t[i] === '-') { i++; return -hoch(); } const m = /^\d*\.?\d+/.exec(t.slice(i)); if (!m) throw 0; i += m[0].length; return Number(m[0]); };
  const hoch = () => { const v = zahl(); if (t[i] === '^') { i++; return v ** hoch(); } return v; };
  const punkt = () => { let v = hoch(); while (t[i] === '*' || t[i] === '/') { const o = t[i++], w = hoch(); v = o === '*' ? v * w : v / w; } return v; };
  const summe = () => { let v = punkt(); while (t[i] === '+' || t[i] === '-') { const o = t[i++], w = punkt(); v = o === '+' ? v + w : v - w; } return v; };
  const v = summe(); if (i < t.length || !Number.isFinite(v)) throw 0; return v;
}
let ein = '';
const TASTEN = ['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', ',', '^', '='];
const zeigeR = () => { const o = $('#rechenfeld'); if (o) o.textContent = ein || '0'; };
an({ rechner: () => { blatt('Taschenrechner', html`<output id="rechenfeld" class="rfeld">0</output><div class="rtasten">${TASTEN.map((x) => html`<button data-tu="rt|${x}" class="${/[\d,]/.test(x) ? '' : 'op'}">${x}</button>`)}</div><button class="k leise" data-tu="rt|←">Letztes Zeichen löschen</button>`); zeigeR(); },
  rt: (x) => { if (x === 'C') ein = ''; else if (x === '←') ein = ein.slice(0, -1); else if (x === '=') { try { ein = String(Math.round(rechne(ein) * 1e10) / 1e10).replace('.', ',').replace('-', '−'); } catch { toast('Diese Rechnung geht nicht auf'); return; } } else ein += x; zeigeR(); } });
document.addEventListener('keydown', (e) => { if (!$('#rechenfeld') || !$('#blatt').open) return; const k = { '*': '×', '/': '÷', '-': '−', Enter: '=', '.': ',', Backspace: '←' }[e.key] || e.key; if (TASTEN.includes(k) || k === '←') { e.preventDefault(); e.stopImmediatePropagation(); tu('rt', k); } }, true);
