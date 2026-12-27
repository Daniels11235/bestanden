// Abgleich über ein eigenes, privates GitHub-Repo. Der Lernstand wird vorher auf dem Gerät gepackt und
// mit AES-256-GCM verschlüsselt. GitHub sieht nur Zeichensalat und behält automatisch alte Fassungen.
// Zugang: ein Token, das nur dieses eine Repo lesen und schreiben darf.
import * as S from './store.js';

const API = 'https://api.github.com', DATEI = 'lernstand.txt';
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode(...u8.subarray(i, i + 32768)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s.replace(/\s/g, '')), (c) => c.charCodeAt(0));
const url64 = (s) => s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const vonUrl64 = (s) => s.replace(/-/g, '+').replace(/_/g, '/');
const strom = async (u8, s) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(s)).arrayBuffer());

const schluessel = (roh) => crypto.subtle.importKey('raw', unb64(roh), 'AES-GCM', false, ['encrypt', 'decrypt']);
export const neuerSchluessel = () => b64(crypto.getRandomValues(new Uint8Array(32)));
export async function verschluesseln(obj, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const klein = await strom(new TextEncoder().encode(JSON.stringify(obj)), new CompressionStream('gzip'));
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await schluessel(key), klein));
  return `PS1.${b64(iv)}.${b64(c)}`;
}
export async function entschluesseln(text, key) {
  const [v, iv, c] = text.trim().split('.');
  if (v !== 'PS1' || !c) throw new Error('Die Datei im Repo stammt nicht aus Prüfstand.');
  let klein;
  try { klein = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, await schluessel(key), unb64(c))); }
  catch { throw new Error('Der Schlüssel passt nicht. Koppel dieses Gerät neu mit dem Code vom anderen Gerät.'); }
  return JSON.parse(new TextDecoder().decode(await strom(klein, new DecompressionStream('gzip'))));
}

export const kopplung = (z) => 'PRUEFSTAND-' + url64(b64(new TextEncoder().encode(JSON.stringify([z.repo, z.token, z.key]))));
export function kopplungLesen(t) {
  const m = /PRUEFSTAND-([\w-]+)/.exec(t || ''); if (!m) throw new Error('Das ist kein Kopplungscode.');
  try { const [repo, token, key] = JSON.parse(new TextDecoder().decode(unb64(vonUrl64(m[1])))); if (!repo || !token || !key) throw 0; return { repo, token, key }; }
  catch { throw new Error('Der Kopplungscode ist unvollständig. Kopier ihn noch einmal ganz.'); }
}
export const tokenLink = (name) => `https://github.com/settings/personal-access-tokens/new?name=Pr%C3%BCfstand&description=${encodeURIComponent(`Abgleich der Lern-App, nur für das Repo ${name}`)}&expires_in=240&contents=write`;

async function ruf(z, pfad, o = {}) {
  let r;
  try { r = await fetch(`${API}/repos/${z.repo}${pfad}`, { ...o, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${z.token}`, 'X-GitHub-Api-Version': '2022-11-28', ...o.headers } }); }
  catch { throw Object.assign(new Error('Keine Verbindung zu GitHub.'), { netz: true }); }
  if (r.status === 401) throw new Error('GitHub nimmt das Token nicht an. Vielleicht ist es abgelaufen.');
  return r;
}
async function lies(z) {
  const r = await ruf(z, `/contents/${DATEI}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GitHub antwortet mit Fehler ${r.status}.`);
  const j = await r.json();
  if (j.content) return { sha: j.sha, text: new TextDecoder().decode(unb64(j.content)) };
  const gross = await ruf(z, `/contents/${DATEI}`, { headers: { Accept: 'application/vnd.github.raw+json' } });
  return { sha: j.sha, text: await gross.text() };
}
export async function zugangTesten(z) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(z.repo)) throw new Error('Das Repo bitte als „name/repo“ eintragen.');
  const r = await ruf(z, '');
  if (r.status === 404) throw new Error('Repo nicht gefunden. Hat das Token Zugriff auf genau dieses Repo?');
  if (!r.ok) throw new Error(`GitHub antwortet mit Fehler ${r.status}.`);
  const j = await r.json();
  if (!j.private) throw new Error('Dieses Repo ist öffentlich. Nimm für den Lernstand ein privates.');
  if (j.permissions && !j.permissions.push) throw new Error('Das Token darf hier nur lesen. Es braucht „Contents: Read and write“.');
}

let laeuft = null;
export const status = { art: 'aus', text: '', zeit: 0 };
const hoerer = new Set(); export const beiStatus = (f) => hoerer.add(f);
const melde = (art, text = '') => { status.art = art; status.text = text; if (art === 'ok') status.zeit = Date.now(); hoerer.forEach((f) => f(status)); };
export const aktiv = () => !!S.lokal.sync;
export function abgleichen() {
  if (!aktiv()) return Promise.resolve(0);
  return (laeuft ||= lauf().finally(() => { laeuft = null; }));
}
async function lauf() {
  const z = S.lokal.sync; melde('laeuft');
  try {
    for (let versuch = 0; versuch < 4; versuch++) {
      const da = await lies(z); let neu = 0;
      if (da) {
        const fern = S.pruefe(await entschluesseln(da.text, z.key));
        neu = S.uebernehmen(fern);
        // Nur schreiben, wenn dieses Gerät etwas hat, das dort noch fehlt
        const zusammen = S.mische(fern, S.stand);
        if (zusammen.ev.length === fern.ev.length && JSON.stringify(regZeiten(zusammen)) === JSON.stringify(regZeiten(fern))) { fertig(); return neu; }
      }
      const r = await ruf(z, `/contents/${DATEI}`, { method: 'PUT', body: JSON.stringify({ message: `Lernstand von Gerät ${S.lokal.geraet}`, content: b64(new TextEncoder().encode(await verschluesseln(S.stand, z.key))), ...(da ? { sha: da.sha } : {}) }) });
      if (r.ok) { fertig(); return neu; }
      if (r.status !== 409 && r.status !== 422) throw new Error(r.status === 403 || r.status === 404 ? 'Das Token darf in dieses Repo nicht schreiben.' : `GitHub antwortet mit Fehler ${r.status}.`);
      await new Promise((k) => setTimeout(k, 300 * (versuch + 1))); // Das andere Gerät war gerade schneller: neu lesen, neu mischen
    }
    throw new Error('Das andere Gerät schreibt gerade. Gleich noch einmal versuchen.');
  } catch (e) { melde(e.netz ? 'offline' : 'fehler', e.message); throw e; }
}
const regZeiten = (s) => Object.entries(s.reg).map(([k, r]) => k + r.t).sort();
const fertig = () => { S.lokalSetzen({ syncZeit: Date.now() }); melde('ok'); };

let uhr = null;
export function anstossen(ms = 20000) { if (!aktiv()) return; clearTimeout(uhr); uhr = setTimeout(() => abgleichen().catch(() => {}), ms); }
