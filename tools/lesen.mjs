// Liest die Lerninhalte aus inhalte/*.md. Format siehe inhalte/README.md
import { kurzname } from '../js/util.js';
const PRUEF = ['W21', 'S22', 'W22', 'S23', 'W23', 'S24', 'W24', 'S25', 'W25', 'S26'];

export function lesen(text, datei, fehler) {
  const themen = [], aufgaben = []; let th = null, au = null, teil = null, ab = null, puffer = [];
  const sag = (nr, s) => fehler.push(`${datei}:${nr + 1} ${s}`);
  const L = text.replace(/\r/g, '').split('\n');
  const schluss = () => {
    const t = puffer.join('\n').trim(); puffer = [];
    if (!ab || !t) return;
    if (ab === 'text') th.text = t;
    else if (ab === 'karten') th.karten.push(...karten(t, th.id));
    else if (ab === 'fragen') th.fragen.push(...fragen(t, th.id, (s) => fehler.push(`${datei} [${th.id}] ${s}`)));
    else if (ab === 'lage') au.lage = t;
    else if (ab === 'teil') teil.frage = t;
    else if (ab === 'loesung') { teil.loesung = t.split('\n').reduce((a, l) => { const m = /^(\d+|i)\|\s?(.*)$/.exec(l); if (m) a.push({ p: m[1] === 'i' ? 0 : +m[1], t: m[2] }); else if (a.length) a.at(-1).t += '\n' + l; return a; }, []); }
  };
  L.forEach((l, nr) => {
    const m = /^@(\w+)\s*(.*)$/.exec(l);
    if (!m) { puffer.push(l); return; }
    const [, w, r] = m, T = r.split('|').map((x) => x.trim());
    schluss(); ab = null;
    if (w === 'thema') { th = { id: T[0], titel: T[1], bereich: T[2], kurz: '', radar: [], rechnen: [], text: '', karten: [], fragen: [] }; themen.push(th); if (!T[2]) sag(nr, 'Thema unvollständig'); }
    else if (w === 'kurz') th.kurz = r;
    else if (w === 'radar') { th.radar = r.split(/\s+/).filter(Boolean); th.radar.forEach((x) => PRUEF.includes(x) || sag(nr, `Prüfung ${x} unbekannt`)); }
    else if (w === 'rechnen') th.rechnen = r.split(/\s+/).filter(Boolean);
    else if (w === 'aufgabe') { au = { id: T[0], titel: T[1], bereich: T[2], themen: (T[3] || '').split(/\s+/).filter(Boolean), satz: T[4] || '', lage: '', teile: [] }; aufgaben.push(au); }
    else if (w === 'teil') { teil = { id: T[0], p: +T[1], frage: '', loesung: [] }; au.teile.push(teil); ab = 'teil'; if (!teil.p) sag(nr, 'Punkte fehlen'); }
    else if (['text', 'karten', 'fragen', 'lage', 'loesung'].includes(w)) ab = w;
    else sag(nr, `Unbekannte Marke @${w}`);
  });
  schluss();
  return { themen, aufgaben };
}
function karten(t, id) {
  return t.split(/\n(?=F:)/).map((b) => { const m = /^F:\s*([\s\S]*?)\nA:\s*([\s\S]*)$/.exec(b.trim()); if (!m) throw new Error(`Karte kaputt in ${id}: ${b.slice(0, 60)}`); return { id: `${id}-${kurzname(m[1].trim())}`, f: m[1].trim(), a: m[2].trim() }; });
}
function fragen(t, id, sag) {
  return t.split(/\n(?=\?)/).map((b) => {
    const ls = b.trim().split('\n'), m = /^\?([#>~:]?)\s*(.*)$/.exec(ls[0]); if (!m) { sag(`Frage kaputt: ${b.slice(0, 60)}`); return null; }
    let frage = m[2]; const q = { id: `${id}-q${kurzname(m[2])}`, typ: { '': 'wahl', '#': 'zahl', '>': 'reihe', '~': 'paare', ':': 'text' }[m[1]], w: '' }; const o = [];
    let inWarum = false;
    for (const l of ls.slice(1)) {
      if (/^= ?/.test(l)) { q.w = l.replace(/^= ?/, ''); inWarum = true; } else if (inWarum) q.w += '\n' + l;
      else if (/^[+-] /.test(l) && q.typ !== 'reihe') o.push({ t: l.slice(2), ok: l[0] === '+' });
      else if (/^\d+\. /.test(l) && q.typ === 'reihe') o.push(l.replace(/^\d+\. /, ''));
      else if (/ => /.test(l) && q.typ === 'paare') o.push(l.split(' => ').map((x) => x.trim()));
      else frage += '\n' + l;
    }
    q.f = frage.trim();
    if (q.typ === 'wahl') { q.o = o; const r = o.filter((x) => x.ok).length; if (!r || o.length < 3) sag(`Wahl braucht richtige und mind. 3 Antworten: ${q.f.slice(0, 50)}`); q.mehr = r > 1; }
    else if (q.typ === 'zahl') { const [z, e, tol] = (o[0]?.t || '').split('|').map((x) => x.trim()); q.z = Number(z.replace(',', '.')); q.e = e || ''; q.tol = tol ? Number(tol.replace(',', '.')) : 0; if (!Number.isFinite(q.z)) sag(`Zahl fehlt: ${q.f.slice(0, 50)}`); }
    else if (q.typ === 'text') { q.l = (o[0]?.t || '').split('|').map((x) => x.trim()); if (!q.l[0]) sag(`Antwort fehlt: ${q.f.slice(0, 50)}`); }
    else { q.o = o; if (o.length < 3) sag(`Zu wenig Einträge: ${q.f.slice(0, 50)}`); }
    if (!q.w) sag(`Erklärung fehlt: ${q.f.slice(0, 50)}`);
    return q;
  }).filter(Boolean);
}
