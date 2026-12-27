// Kleiner Textumwandler für die Lerninhalte. Alles wird maskiert, HTML aus Texten kommt nie durch.
import { esc } from './util.js';

const zeile = (s) => {
  const code = [];
  let t = String(s).replace(/`([^`]+)`/g, (_, c) => { code.push(c); return `\u0000${code.length - 1}\u0000`; });
  t = esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(„])_(.+?)_(?=[\s.,;:!?)“]|$)/g, '$1<em>$2</em>');
  // Lange technische Ausdrücke dürfen umbrechen, IP-Adressen und Befehle bleiben sonst zusammen
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code${code[i].length > 26 ? ' class="lang"' : ''}>${esc(code[i])}</code>`);
};
export const mdZeile = zeile;
const zellen = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

// Schaubilder: :::folge (Ablauf zwischen zwei Seiten), :::stapel (Schichten), :::kette (Weg), :::platten (RAID)
const BILD = {
  folge(kopf, ls) {
    const [a, b] = kopf.split('|').map((x) => x.trim());
    return `<div class="bild folge"><div class="fk"><b>${zeile(a)}</b><b>${zeile(b)}</b></div>${ls.map((l) => { const r = l[0] === '<' ? 'zu' : l[0] === '>' ? 'hin' : 'mitte'; return `<div class="fp ${r}"><span>${zeile(l.replace(/^[<>=]\s*/, ''))}</span></div>`; }).join('')}</div>`;
  },
  stapel: (_, ls) => `<div class="bild stapel">${ls.map((l) => { const [a, b] = l.split('|').map((x) => x.trim()); return `<div><b>${zeile(a)}</b>${b ? `<span>${zeile(b)}</span>` : ''}</div>`; }).join('')}</div>`,
  kette: (_, ls) => `<div class="bild kette">${ls.map((l) => { const [a, b] = l.split('|').map((x) => x.trim()); return `<div><b>${zeile(a)}</b>${b ? `<span>${zeile(b)}</span>` : ''}</div>`; }).join('<i></i>')}</div>`,
  platten: (_, ls) => { const sp = ls.map((l) => l.split(/\s+/)); return `<div class="bild platten">${sp.map((p, i) => `<div><em>Platte ${i + 1}</em>${p.map((b) => `<span class="${/^P/.test(b) ? 'par' : /^Q/.test(b) ? 'par2' : ''}">${esc(b)}</span>`).join('')}</div>`).join('')}</div>`; },
};

export function md(text) {
  const L = String(text || '').replace(/\r/g, '').split('\n'), out = [];
  let i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if (/^```/.test(l)) { const c = []; i++; while (i < L.length && !/^```/.test(L[i])) c.push(L[i++]); i++; out.push(`<pre tabindex="0"><code>${esc(c.join('\n'))}</code></pre>`); continue; }
    if ((m = /^:::(\w+)\s*(.*)$/.exec(l))) { const c = []; i++; while (i < L.length && L[i].trim() !== ':::') { if (L[i].trim()) c.push(L[i].trim()); i++; } i++; out.push(BILD[m[1]] ? BILD[m[1]](m[2], c) : ''); continue; }
    if ((m = /^(#{2,4})\s+(.*)$/.exec(l))) { out.push(`<h${m[1].length}>${zeile(m[2])}</h${m[1].length}>`); i++; continue; }
    if (/^\s*\|/.test(l)) {
      const r = []; while (i < L.length && /^\s*\|/.test(L[i])) r.push(L[i++]);
      const kopf = r[1] && /^[\s|:-]+$/.test(r[1]) ? r[0] : null, rest = kopf ? r.slice(2) : r;
      out.push(`<div class="tw" tabindex="0"><table>${kopf ? `<thead><tr>${zellen(kopf).map((c) => `<th>${zeile(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rest.map((x) => `<tr>${zellen(x).map((c) => `<td>${zeile(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue;
    }
    if (/^>\s?/.test(l)) { const c = []; while (i < L.length && /^>\s?/.test(L[i])) c.push(L[i++].replace(/^>\s?/, '')); m = /^(Merke|Falle|Prüfung|Rechenweg|Eselsbrücke):\s*(.*)$/s.exec(c.join('\n')); out.push(`<aside class="notiz${m && m[1] === 'Falle' ? ' falle' : ''}">${m ? `<b>${m[1]}</b>${md(m[2])}` : md(c.join('\n'))}</aside>`); continue; }
    // Nummerierte Liste nur, wenn wirklich 1., 2., … folgt. „3. Normalform“ am Zeilenanfang bleibt Text
    if (/^\s*-\s+/.test(l) || (/^\s*1\.\s+/.test(l) && /^\s*2\.\s+/m.test(L.slice(i + 1).join('\n').split(/\n\s*\n/)[0]))) {
      const zahl = /^\s*\d+\./.test(l), it = [];
      while (i < L.length && (/^\s*(-|\d+\.)\s+/.test(L[i]) || (/^\s{2,}\S/.test(L[i]) && it.length))) { if (/^\s*(-|\d+\.)\s+/.test(L[i])) it.push(L[i].replace(/^\s*(-|\d+\.)\s+/, '')); else it[it.length - 1] += ' ' + L[i].trim(); i++; }
      out.push(`<${zahl ? 'ol' : 'ul'}>${it.map((x) => `<li>${zeile(x)}</li>`).join('')}</${zahl ? 'ol' : 'ul'}>`); continue;
    }
    const p = [l]; i++;
    while (i < L.length && L[i].trim() && !/^(#{2,4}\s|```|:::|>|\s*\||\s*(-|1\.)\s)/.test(L[i])) p.push(L[i++]);
    out.push(`<p>${p.map(zeile).join('<br>')}</p>`);
  }
  return out.join('');
}
// Reiner Text, z. B. für Vorschau und Suche
export const blank = (t) => String(t || '').replace(/```[\s\S]*?```|:::[\s\S]*?:::/g, ' ').replace(/[*_`#>|]/g, '').replace(/\s+/g, ' ').trim();
