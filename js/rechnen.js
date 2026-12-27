// Rechentrainer: jede Vorlage erzeugt beliebig viele Aufgaben mit neuen Zahlen und zeigt den Rechenweg.
// felder: zahl (z, tol), ip (t), ip6 (t), text (t = erlaubte Antworten), wahl (o, t)
import { zahl } from './util.js';

export const ipZu = (s) => { const m = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(String(s).trim()); if (!m || m.slice(1).some((x) => +x > 255)) return null; return m.slice(1).reduce((a, x) => a * 256 + +x, 0); };
export const zuIp = (n) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join('.');
export const maske = (p) => zuIp(2 ** 32 - 2 ** (32 - p));
export const netz = (ip, p) => ip - (ip % 2 ** (32 - p));
export const lang6 = (s) => {
  const t = String(s).trim().toLowerCase().replace(/\/\d+$/, ''); if (!/^[0-9a-f:]+$/.test(t) || (t.match(/::/g) || []).length > 1 || /:::/.test(t)) return null;
  const [a, b] = t.split('::'), l = a ? a.split(':') : [], r = b === undefined ? [] : b ? b.split(':') : [];
  if (t.includes('::') ? l.length + r.length > 7 : l.length !== 8) return null;
  const g = b === undefined ? l : [...l, ...Array(8 - l.length - r.length).fill('0'), ...r];
  return g.some((x) => x.length > 4 || !x) ? null : g.map((x) => x.padStart(4, '0')).join(':');
};
export const kurz6 = (s) => {
  const g = lang6(s).split(':').map((x) => x.replace(/^0+(?=.)/, '')); let best = [-1, 1];
  for (let i = 0; i < 8; i++) { let j = i; while (j < 8 && g[j] === '0') j++; if (j - i > best[1]) best = [i, j - i]; }
  if (best[0] < 0) return g.join(':');
  return g.slice(0, best[0]).join(':') + '::' + g.slice(best[0] + best[1]).join(':');
};
const rund = (x, n = 2) => Math.round((x + Number.EPSILON) * 10 ** n) / 10 ** n;
const z = zahl, Z = (l, wert, e = '', tol = 0) => ({ l, typ: 'zahl', z: wert, e, tol });
const IP = (l, t) => ({ l, typ: 'ip', t }), IP6 = (l, t) => ({ l, typ: 'ip6', t }), T = (l, ...t) => ({ l, typ: 'text', t }), WA = (l, o, t) => ({ l, typ: 'wahl', o, t });
const dauer = (s) => { const g = Math.round(s), h = Math.floor(g / 3600), m = Math.floor((g % 3600) / 60), r = g % 60; return `${h ? h + ' h ' : ''}${m} min ${r} s`; };
const privat = (w) => w.aus([() => `10.${w.ganz(0, 255)}.${w.ganz(0, 255)}.${w.ganz(1, 254)}`, () => `172.${w.ganz(16, 31)}.${w.ganz(0, 255)}.${w.ganz(1, 254)}`, () => `192.168.${w.ganz(0, 255)}.${w.ganz(1, 254)}`])();

export const PORTS = [['FTP (Steuerung)', 21], ['SSH / SFTP', 22], ['Telnet', 23], ['SMTP', 25], ['DNS', 53], ['DHCP-Server', 67], ['DHCP-Client', 68], ['TFTP', 69], ['HTTP', 80], ['Kerberos', 88], ['POP3', 110], ['NTP', 123], ['IMAP', 143], ['SNMP-Abfrage', 161], ['SNMP-Trap', 162], ['LDAP', 389], ['HTTPS', 443], ['SMB', 445], ['SMTPS', 465], ['Syslog', 514], ['SMTP Submission', 587], ['LDAPS', 636], ['IMAPS', 993], ['POP3S', 995], ['OpenVPN', 1194], ['MSSQL', 1433], ['RADIUS (Anmeldung)', 1812], ['MQTT', 1883], ['MySQL / MariaDB', 3306], ['RDP', 3389], ['SIP', 5060], ['PostgreSQL', 5432], ['MQTT über TLS', 8883], ['WireGuard', 51820]];

export const GEN = {
  subnetz: { name: 'Subnetz bestimmen', kurz: 'Netz-ID, Broadcast und Hosts aus IP und Präfix', bereich: 'ga2', neu(w) {
    const p = w.ganz(18, 29), ip = privat(w), n = netz(ipZu(ip), p), g = 2 ** (32 - p), okt = Math.floor((p - 1) / 8), sp = 2 ** (8 - (p - okt * 8));
    return { f: `Ein Server hat die Adresse \`${ip}/${p}\`. Bestimme die Werte seines Subnetzes.`, felder: [IP('Subnetzmaske', maske(p)), IP('Netz-ID', zuIp(n)), IP('Broadcast', zuIp(n + g - 1)), Z('Nutzbare Hosts', g - 2)],
      weg: `1. /${p} heißt: ${p} Netzbits, ${32 - p} Hostbits. Maske: \`${maske(p)}\`\n2. Das ${okt + 1}. Oktett entscheidet. Blockgröße dort: 256 − ${256 - sp} = **${sp}**\n3. Größtes Vielfaches von ${sp}, das in ${ip.split('.')[okt]} passt: ${zuIp(n).split('.')[okt]}. Netz-ID: \`${zuIp(n)}\`\n4. Broadcast = nächstes Netz minus 1: \`${zuIp(n + g - 1)}\`\n5. Hosts: 2^${32 - p} − 2 = **${z(g - 2)}** (von \`${zuIp(n + 1)}\` bis \`${zuIp(n + g - 2)}\`)` }; } },
  praefix: { name: 'Passende Maske finden', kurz: 'Kleinstes Netz für eine Zahl von Geräten', bereich: 'ga2', neu(w) {
    const b = w.ganz(3, 11), h = w.ganz(2 ** (b - 1) - 1, 2 ** b - 2), p = 32 - b;
    return { f: `Eine Abteilung braucht Adressen für **${h} Hosts**. Welches ist das kleinste passende Subnetz?`, felder: [Z('Präfix /', p), IP('Subnetzmaske', maske(p)), Z('Freie Adressen danach', 2 ** b - 2 - h)],
      weg: `1. Gesucht ist die kleinste Zahl Hostbits n mit 2^n − 2 ≥ ${h}\n2. 2^${b - 1} − 2 = ${2 ** (b - 1) - 2} reicht nicht, 2^${b} − 2 = ${2 ** b - 2} reicht\n3. Präfix: 32 − ${b} = **/${p}**, Maske \`${maske(p)}\`\n4. Übrig: ${2 ** b - 2} − ${h} = **${2 ** b - 2 - h}**` }; } },
  vlsm: { name: 'Netz passend aufteilen (VLSM)', kurz: 'Abteilungen der Größe nach in ein Netz legen', bereich: 'ga2', neu(w) {
    const bits = w.aus([[7, 6, 5], [6, 5, 4], [7, 5, 4], [6, 6, 5], [7, 6, 4]]), n0 = ipZu(`192.168.${w.ganz(1, 250)}.0`), nam = w.misch(['Vertrieb', 'Technik', 'Verwaltung', 'Lager', 'Schulung', 'Gäste']);
    let a = n0, vor = 1e9; const ab = bits.map((b, i) => { const h = Math.min(w.ganz(2 ** (b - 1) + 1, 2 ** b - 3), vor - 1), r = { n: nam[i], h, p: 32 - b, id: zuIp(a) }; vor = h; a += 2 ** b; return r; });
    return { f: `Teile \`${zuIp(n0)}/24\` so auf, dass möglichst wenige Adressen verloren gehen. Beginne mit der größten Abteilung und vergib die Netze lückenlos ab der ersten Adresse.\n\n| Abteilung | Hosts |\n|---|---|\n${ab.map((x) => `| ${x.n} | ${x.h} |`).join('\n')}`, felder: ab.flatMap((x) => [IP(`${x.n}: Netz-ID`, x.id), Z(`${x.n}: Präfix /`, x.p)]),
      weg: ab.map((x, i) => `${i + 1}. **${x.n}** (${x.h} Hosts): 2^${32 - x.p} − 2 = ${2 ** (32 - x.p) - 2} reicht, also /${x.p}. Netz \`${x.id}/${x.p}\`, Broadcast \`${zuIp(ipZu(x.id) + 2 ** (32 - x.p) - 1)}\``).join('\n') + `\n${ab.length + 1}. Das nächste freie Netz beginnt bei \`${zuIp(a)}\`` }; } },
  teilen: { name: 'Netz in gleiche Teile', kurz: 'Neues Präfix und das n-te Subnetz', bereich: 'ga2', neu(w) {
    const p = w.aus([12, 14, 16, 20, 22, 24]), b = w.ganz(2, 4), anz = 2 ** b, brauch = w.ganz(2 ** (b - 1) + 1, anz), q = p + b, base = netz(ipZu(w.aus(['10.64.0.0', '172.16.0.0', '192.168.0.0', '10.128.0.0'])), p), n = w.ganz(2, anz);
    return { f: `Das Netz \`${zuIp(base)}/${p}\` soll in mindestens **${brauch} gleich große** Subnetze geteilt werden. Die Subnetze sollen so groß wie möglich sein.`, felder: [Z('Neues Präfix /', q), Z('Hosts pro Subnetz', 2 ** (32 - q) - 2), IP(`Netz-ID von Subnetz ${n}`, zuIp(base + (n - 1) * 2 ** (32 - q)))],
      weg: `1. 2^${b - 1} = ${2 ** (b - 1)} reicht nicht, 2^${b} = ${anz} reicht. Also ${b} Bits leihen: /${p} + ${b} = **/${q}**\n2. Hosts: 2^${32 - q} − 2 = **${z(2 ** (32 - q) - 2)}**\n3. Schrittweite: 2^${32 - q} = ${z(2 ** (32 - q))} Adressen. Maske \`${maske(q)}\`\n4. Subnetz ${n} beginnt nach ${n - 1} Schritten: \`${zuIp(base + (n - 1) * 2 ** (32 - q))}\`` }; } },
  route: { name: 'Routingtabelle lesen', kurz: 'Welcher Eintrag gilt für das Ziel?', bereich: 'ga2', neu(w) {
    const a = w.ganz(10, 200), b = w.ganz(0, 7) * 16, r = [[`10.${a}.0.0`, 16], [`10.${a}.${b}.0`, 20], [`10.${a}.${b + w.ganz(1, 15)}.0`, 24], ['0.0.0.0', 0]].map(([n, p], i) => ({ n, p, hop: `192.0.2.${[1, 5, 9, 254][i]}` }));
    const k = w.ganz(0, 3), basis = ipZu(r[k].n), g = 2 ** (32 - r[k].p); let ziel;
    for (let i = 0; i < 500; i++) { ziel = k === 3 ? ipZu(`${w.ganz(11, 200)}.${w.ganz(0, 255)}.${w.ganz(0, 255)}.${w.ganz(1, 254)}`) : basis + w.ganz(1, g - 2); const tr = r.filter((x) => netz(ziel, x.p) === ipZu(x.n)).sort((x, y) => y.p - x.p); if (tr[0] === r[k]) break; }
    const best = r.filter((x) => netz(ziel, x.p) === ipZu(x.n)).sort((x, y) => y.p - x.p);
    return { f: `Ein Router hat diese Tabelle. Ein Paket geht an \`${zuIp(ziel)}\`. An welchen Next-Hop schickt er es?\n\n| Netz | Next-Hop |\n|---|---|\n${w.misch(r).map((x) => `| \`${x.n}/${x.p}\` | \`${x.hop}\` |`).join('\n')}`, felder: [IP('Next-Hop', best[0].hop)],
      weg: `Es gilt immer der Eintrag mit dem **längsten passenden Präfix** (Longest Prefix Match).\n\n${best.map((x) => `- \`${x.n}/${x.p}\` passt`).join('\n')}\n\nAm genauesten ist /${best[0].p}, also \`${best[0].hop}\`.${best.length === 1 ? ' Kein anderes Netz passt, darum greift die Default-Route.' : ''}` }; } },
  v6netze: { name: 'IPv6-Subnetze', kurz: 'Zahl der /64-Netze, erstes und letztes', bereich: 'ga2', neu(w) {
    const p = w.aus([48, 52, 56, 60, 62]), c = w.ganz(16, 4095).toString(16), pre = `2001:db8:${c}`, b = 64 - p, anz = 2 ** b;
    return { f: `Der Provider teilt dir das Präfix \`${pre}::/${p}\` zu. Intern nutzt du nur /64-Netze.`, felder: [Z('Anzahl /64-Netze', anz), IP6('Erstes Netz (ohne /64)', `${pre}::`), IP6('Letztes Netz (ohne /64)', `${pre}:${(anz - 1).toString(16)}::`)],
      weg: `1. Die letzten 64 Bit gehören der Host-ID. Für Subnetze bleiben Bit ${p + 1} bis 64: 64 − ${p} = ${b} Bits\n2. 2^${b} = **${z(anz)}** Netze\n3. Der vierte Block zählt von 0 bis ${(anz - 1).toString(16)}: erstes Netz \`${pre}::/64\`, letztes Netz \`${pre}:${(anz - 1).toString(16)}::/64\`` }; } },
  v6kurz: { name: 'IPv6 kürzen', kurz: 'Führende Nullen und :: richtig einsetzen', bereich: 'ga2', neu(w) {
    const g = ['2001', '0db8', ...Array.from({ length: 6 }, () => w.r() < 0.55 ? '0000' : w.ganz(1, 65535).toString(16).padStart(4, '0'))]; if (g.slice(2).every((x) => x !== '0000')) { g[4] = '0000'; g[5] = '0000'; } if (g[7] === '0000') g[7] = '000' + w.ganz(1, 9);
    const l = g.join(':');
    return { f: `Kürze die Adresse so weit wie möglich:\n\n\`${l}\``, felder: [{ l: 'Kurzform', typ: 'ip6kurz', t: kurz6(l) }],
      weg: `1. In jedem Block die führenden Nullen streichen: \`${g.map((x) => x.replace(/^0+(?=.)/, '')).join(':')}\`\n2. Die **längste** Folge aus mindestens zwei Null-Blöcken einmal durch \`::\` ersetzen (bei Gleichstand die erste)\n3. Ergebnis: \`${kurz6(l)}\`` }; } },
  raid: { name: 'RAID: nutzbarer Speicher', kurz: 'Nettokapazität und erlaubte Ausfälle', bereich: 'ga1', neu(w) {
    const lv = w.aus([5, 6, 10, 1, 5, 6]), n = lv === 1 ? 2 : lv === 10 ? w.ganz(2, 8) * 2 : w.ganz(lv === 5 ? 3 : 4, 14), g = w.aus([2, 4, 6, 8, 12, 16]), hs = lv !== 1 && w.r() < 0.4 ? 1 : 0;
    const net = lv === 5 ? (n - 1) * g : lv === 6 ? (n - 2) * g : (n / 2) * g, aus = lv === 6 ? 2 : 1;
    return { f: `In einem Server stecken **${n + hs} Festplatten** zu je **${g} TiB**. ${hs ? 'Eine davon ist Hot-Spare, der Rest läuft' : 'Sie laufen'} als **RAID ${lv}**.`, felder: [Z('Nutzbar', net, 'TiB'), Z('Platten, die auf jeden Fall ausfallen dürfen', aus)],
      weg: `${hs ? `1. Hot-Spare zählt nicht mit: ${n + 1} − 1 = ${n} aktive Platten\n` : ''}${hs ? 2 : 1}. RAID ${lv}: ${lv === 5 ? 'eine Platte Parität' : lv === 6 ? 'zwei Platten Parität' : 'die Hälfte ist Spiegel'}\n${hs ? 3 : 2}. ${lv === 5 ? `(${n} − 1)` : lv === 6 ? `(${n} − 2)` : `${n} / 2`} × ${g} TiB = **${net} TiB**\n${hs ? 4 : 3}. Sicher verkraftet: ${lv === 10 ? '**1** Platte. Eine zweite nur, wenn sie zu einem anderen Spiegelpaar gehört' : `**${aus}** ${aus > 1 ? 'Platten' : 'Platte'}`}` }; } },
  raidzahl: { name: 'RAID: Platten zählen', kurz: 'Wie viele Platten braucht das System?', bereich: 'ga1', neu(w) {
    const g = w.aus([2, 4, 8]), bed = g * w.ganz(3, 9) - w.ganz(0, g - 1), d = Math.ceil(bed / g), hs = w.ganz(0, 1);
    return { f: `Du brauchst **${bed} TiB** nutzbaren Speicher. Verfügbar sind Platten mit **${g} TiB**.${hs ? ' Zusätzlich ist je System **eine Hot-Spare-Platte** gefordert.' : ''} Wie viele Platten brauchst du insgesamt?`, felder: [Z('RAID 5', d + 1 + hs), Z('RAID 6', d + 2 + hs), Z('RAID 10', d * 2 + hs)],
      weg: `1. Platten für Daten: ${bed} / ${g} = ${z(bed / g)}, aufgerundet **${d}**\n2. RAID 5: ${d} + 1 Parität${hs ? ' + 1 Hot-Spare' : ''} = **${d + 1 + hs}**\n3. RAID 6: ${d} + 2 Parität${hs ? ' + 1 Hot-Spare' : ''} = **${d + 2 + hs}**\n4. RAID 10: ${d} × 2 Spiegel${hs ? ' + 1 Hot-Spare' : ''} = **${d * 2 + hs}**` }; } },
  dauer: { name: 'Übertragungsdauer', kurz: 'Datenmenge, Leitung und Overhead', bereich: 'ga2', neu(w) {
    const g = w.ganz(2, 60), v = w.aus([50, 100, 250, 400, 500, 1000]), oh = w.aus([0, 5, 10, 10, 20]), bit = g * 1024 ** 3 * 8, ges = bit * (1 + oh / 100), s = ges / (v * 1e6);
    return { f: `Eine Datei mit **${g} GiB** wird über eine Leitung mit **${v} Mbit/s** übertragen.${oh ? ` Rechne **${oh} %** Protokoll-Overhead dazu.` : ''} Wie lange dauert das? (auf ganze Sekunden runden)`, felder: [Z('Dauer', Math.round(s), 's', Math.max(1, s * 0.002))],
      weg: `1. In Bit umrechnen: ${g} × 1.024³ × 8 = ${z(bit)} bit\n${oh ? `2. Overhead: × ${z(1 + oh / 100)} = ${z(ges, 0)} bit\n3` : '2'}. Durch die Bandbreite: ${z(ges, 0)} / ${z(v * 1e6)} bit/s = **${z(Math.round(s))} s** (${dauer(s)})\n\nGiB rechnet mit 1.024, Mbit/s mit 1.000.` }; } },
  zuwachs: { name: 'Speicher reicht wie lange?', kurz: 'Datenbestand, Wachstum, Jahre', bereich: 'ga1', neu(w) {
    const k = w.ganz(8, 40), bel = w.aus([40, 50, 60, 70]), mx = w.aus([80, 85, 90]), zu = w.ganz(4, 20) * 100, a = (k * 1024 * bel) / 100, m = (k * 1024 * mx) / 100, j = (m - a) / zu;
    return { f: `Ein SAN hat **${k} TiB** und ist zu **${bel} %** belegt. Pro Jahr kommen **${zu} GiB** dazu. Ab **${mx} %** Belegung muss erweitert werden. Wie viele **volle Jahre** reicht der Platz?`, felder: [Z('Freier Platz bis zur Grenze', rund(m - a), 'GiB', 1), Z('Volle Jahre', Math.floor(j + 1e-9))],
      weg: `1. Belegt: ${k} × 1.024 × ${z(bel / 100)} = ${z(a)} GiB\n2. Grenze: ${k} × 1.024 × ${z(mx / 100)} = ${z(m)} GiB\n3. Frei: ${z(m)} − ${z(a)} = **${z(m - a)} GiB**\n4. ${z(m - a)} / ${zu} = ${z(j)}, also **${Math.floor(j + 1e-9)}** volle Jahre (abrunden!)` }; } },
  sla: { name: 'Erlaubte Ausfallzeit', kurz: 'Verfügbarkeit in Stunden pro Jahr', bereich: 'ga1', neu(w) {
    const v = w.aus([98, 98.5, 99, 99.5, 99.9, 99.95, 99.99]), k = w.aus([0, 0, 200, 500, 1200]), h = (8760 * (100 - v)) / 100;
    return { f: `Ein Anbieter sichert **${z(v)} %** Verfügbarkeit pro Jahr zu (365 Tage, 24 h).${k ? ` Eine Stunde Ausfall kostet **${z(k)} €**.` : ''}`, felder: [Z('Erlaubter Ausfall', rund(h), 'h', 0.02), ...(k ? [Z('Kosten im schlimmsten Fall', rund(h * k), '€', k * 0.011)] : [])],
      weg: `1. Jahresstunden: 365 × 24 = 8.760 h\n2. Ausfallquote: 100 % − ${z(v)} % = ${z(100 - v)} %\n3. 8.760 h × ${z((100 - v) / 100, 5)} = **${z(h, 3)} h** (${z(h * 60)} min)${k ? `\n4. ${z(h, 3)} h × ${z(k)} € = **${z(h * k)} €**` : ''}` }; } },
  kette: { name: 'Verfügbarkeit kombinieren', kurz: 'Hintereinander und nebeneinander', bereich: 'ga1', neu(w) {
    const a = w.aus([98, 98.5, 99, 99.5]), b = w.aus([97, 98, 99, 99.9]), par = w.r() < 0.55, r = par ? 100 - ((100 - a) * (100 - b)) / 100 : (a * b) / 100;
    return { f: par ? `Zwei unabhängige Internetanschlüsse sichern sich gegenseitig ab. Verfügbarkeit: **${z(a)} %** und **${z(b)} %**. Wie hoch ist die Verfügbarkeit zusammen?` : `Eine Anwendung läuft nur, wenn Server **und** Datenbank laufen. Verfügbarkeit: **${z(a)} %** und **${z(b)} %**. Wie hoch ist sie zusammen?`, felder: [Z('Gesamt', rund(r, 4), '%', 0.006)],
      weg: par ? `Parallel (redundant): Es fällt nur aus, wenn **beide** ausfallen.\n\n1. Ausfallquoten: ${z((100 - a) / 100, 4)} und ${z((100 - b) / 100, 4)}\n2. Beide zugleich: ${z((100 - a) / 100, 4)} × ${z((100 - b) / 100, 4)} = ${z(((100 - a) * (100 - b)) / 1e4, 7)}\n3. 1 − ${z(((100 - a) * (100 - b)) / 1e4, 7)} = **${z(r, 4)} %**` : `In Reihe: Beide müssen laufen, also Verfügbarkeiten **multiplizieren**.\n\n${z(a / 100, 4)} × ${z(b / 100, 4)} = ${z(r / 100, 6)} = **${z(r, 4)} %**\n\nDas Ergebnis ist immer schlechter als das schwächste Glied.` }; } },
  mtbf: { name: 'MTBF, MTTR und Verfügbarkeit', kurz: 'Aus Betriebs- und Reparaturzeit', bereich: 'ga1', neu(w) {
    const b = w.ganz(10, 90) * 100, r = w.aus([4, 8, 12, 24, 48]), v = (b / (b + r)) * 100;
    return { f: `Ein System hat eine MTBF von **${z(b)} h** und eine MTTR von **${r} h**. Wie hoch ist die Verfügbarkeit? (2 Nachkommastellen)`, felder: [Z('Verfügbarkeit', rund(v), '%', 0.011)],
      weg: `Verfügbarkeit = MTBF / (MTBF + MTTR)\n\n${z(b)} / (${z(b)} + ${r}) = ${z(v / 100, 5)} = **${z(v)} %**` }; } },
  strom: { name: 'Stromkosten', kurz: 'Leistung, Laufzeit, Preis pro kWh', bereich: 'ga1', neu(w) {
    const n = w.ganz(2, 12), p = w.ganz(4, 18) * 50, ct = w.ganz(24, 42), e = (n * p) / 1000 * 8760;
    return { f: `**${n} Server** mit je **${p} W** laufen rund um die Uhr. Eine Kilowattstunde kostet **${ct} ct**. Was kostet das im Jahr (365 Tage)?`, felder: [Z('Energie', rund(e), 'kWh', 1), Z('Kosten', rund(e * ct / 100), '€', 1)],
      weg: `1. Leistung: ${n} × ${p} W = ${z(n * p)} W = ${z(n * p / 1000)} kW\n2. Energie: ${z(n * p / 1000)} kW × 24 h × 365 = **${z(e)} kWh**\n3. Kosten: ${z(e)} × ${z(ct / 100)} € = **${z(e * ct / 100)} €**` }; } },
  netzteil: { name: 'Netzteil auswählen', kurz: 'Puffer und Wirkungsgrad', bereich: 'ga1', neu(w) {
    const l = [['Mainboard', 1, w.aus([35, 40, 50])], ['CPU', w.ganz(1, 2), w.aus([90, 105, 120])], ['RAM-Riegel', w.aus([4, 8]), w.aus([3, 4, 5])], ['SSD/HDD', w.ganz(2, 8), w.aus([6, 8, 10])], ['Netzwerkkarte', w.ganz(1, 2), 6]], s = l.reduce((a, x) => a + x[1] * x[2], 0), pu = w.aus([10, 20, 25]), wg = w.aus([80, 90]), m = s * (1 + pu / 100), e = m / (wg / 100), k = Math.ceil(e / 50 - 1e-9) * 50;
    return { f: `Bestimme das Netzteil. Schlage **${pu} %** Puffer auf und rechne mit **${wg} %** Wirkungsgrad. Netzteile gibt es in Schritten von 50 W.\n\n| Komponente | Anzahl | je |\n|---|---|---|\n${l.map((x) => `| ${x[0]} | ${x[1]} | ${x[2]} W |`).join('\n')}`, felder: [Z('Summe der Komponenten', s, 'W'), Z('Benötigt', rund(e), 'W', 1), Z('Netzteil', k, 'W')],
      weg: `1. Summe: ${l.map((x) => `${x[1]}×${x[2]}`).join(' + ')} = **${s} W**\n2. Mit Puffer: ${s} × ${z(1 + pu / 100)} = ${z(m)} W\n3. Durch den Wirkungsgrad: ${z(m)} / ${z(wg / 100)} = **${z(e)} W**\n4. Nächste Größe: **${k} W**` }; } },
  usv: { name: 'USV-Laufzeit', kurz: 'Akku, Last und Reserve', bereich: 'ga1', neu(w) {
    const v = w.aus([24, 48, 96]), ah = w.aus([7, 9, 18, 40]), eta = w.aus([80, 85, 90]), last = w.ganz(3, 16) * 100, wh = v * ah, t = (wh * eta / 100) / last * 60;
    return { f: `Eine USV hat einen Akku mit **${v} V** und **${ah} Ah**. Der Wirkungsgrad liegt bei **${eta} %**, die Last bei **${last} W**. Wie lange hält sie durch? (ganze Minuten, abrunden)`, felder: [Z('Energie im Akku', wh, 'Wh'), Z('Laufzeit', Math.floor(t + 1e-9), 'min')],
      weg: `1. Energie: ${v} V × ${ah} Ah = **${z(wh)} Wh**\n2. Nutzbar: ${z(wh)} × ${z(eta / 100)} = ${z(wh * eta / 100)} Wh\n3. Zeit: ${z(wh * eta / 100)} Wh / ${last} W = ${z(t / 60, 4)} h = ${z(t)} min, also **${Math.floor(t + 1e-9)} min**` }; } },
  einheiten: { name: 'TB und TiB', kurz: 'Hersteller rechnen mit 1.000, Systeme mit 1.024', bereich: 'ga1', neu(w) {
    const a = w.aus([[1, 'TB', 'GiB', 1e12 / 1024 ** 3], [1, 'TB', 'TiB', 1e12 / 1024 ** 4], [100, 'GB', 'GiB', 1e9 / 1024 ** 3]]), n = a[0] * w.ganz(1, 16), e = n * a[3];
    return { f: `Auf der Verpackung stehen **${n} ${a[1]}**. Wie viel ${a[2]} zeigt das Betriebssystem? (2 Nachkommastellen)`, felder: [Z('Anzeige', rund(e), a[2], Math.max(0.011, e * 0.0002))],
      weg: `1. In Byte: ${n} ${a[1]} = ${n} × 10^${a[1] === 'TB' ? 12 : 9} Byte\n2. Durch 1.024^${a[2] === 'TiB' ? 4 : 3} teilen: **${z(e)} ${a[2]}**` }; } },
  bild: { name: 'Bild- und Videodaten', kurz: 'Pixel, Farbtiefe, Bilder pro Sekunde', bereich: 'ga1', neu(w) {
    const [x, y] = w.aus([[1920, 1080], [1280, 720], [3840, 2160], [2560, 1440]]), t = w.aus([16, 24]), f = w.aus([10, 15, 25, 30]), s = w.aus([10, 30, 60]), b = x * y * t / 8 * f * s, m = b / 1024 ** 2;
    return { f: `Eine Kamera nimmt **${x} × ${y}** Pixel mit **${t} Bit** Farbtiefe und **${f} Bildern pro Sekunde** auf. Wie groß sind **${s} Sekunden** ohne Kompression? (MiB, aufgerundet)`, felder: [Z('Größe', Math.ceil(m - 1e-9), 'MiB', 1)],
      weg: `1. Ein Bild: ${x} × ${y} × ${t} bit / 8 = ${z(x * y * t / 8)} Byte\n2. Mal ${f} Bilder × ${s} s = ${z(b)} Byte\n3. / 1.024² = ${z(m)} MiB, also **${z(Math.ceil(m - 1e-9))} MiB**` }; } },
  zahlen: { name: 'Zahlensysteme', kurz: 'Dezimal, binär, hexadezimal', bereich: 'ga1', neu(w) {
    const n = w.ganz(17, 255), art = w.ganz(0, 2), bi = n.toString(2).padStart(8, '0'), he = n.toString(16).toUpperCase();
    return { f: `Rechne ${art === 0 ? `die Dezimalzahl **${n}**` : art === 1 ? `die Binärzahl \`${bi}\`` : `die Hexadezimalzahl \`${he}\``} um.`, felder: [...(art !== 0 ? [Z('Dezimal', n)] : []), ...(art !== 1 ? [T('Binär', bi, n.toString(2))] : []), ...(art !== 2 ? [T('Hexadezimal', he, '0x' + he, he.padStart(2, '0'))] : [])],
      weg: `- Stellenwerte: 128, 64, 32, 16, 8, 4, 2, 1\n- \`${bi}\` = ${[...bi].map((c, i) => c === '1' ? 2 ** (7 - i) : 0).filter(Boolean).join(' + ')} = **${n}**\n- Je vier Bits sind eine Hex-Stelle: \`${bi.slice(0, 4)}\` = ${parseInt(bi.slice(0, 4), 2).toString(16).toUpperCase()}, \`${bi.slice(4)}\` = ${parseInt(bi.slice(4), 2).toString(16).toUpperCase()}, zusammen **${he}**` }; } },
  chmod: { name: 'Linux-Rechte', kurz: 'Oktal und rwx umrechnen', bereich: 'ga1', neu(w) {
    const o = [w.aus([7, 6, 7, 6, 5]), w.aus([7, 6, 5, 4, 0]), w.aus([5, 4, 0, 0, 1])], s = o.map((n) => (n & 4 ? 'r' : '-') + (n & 2 ? 'w' : '-') + (n & 1 ? 'x' : '-')).join(''), hin = w.r() < 0.5;
    const W = ['Eigentümer', 'Gruppe', 'Andere'];
    return { f: hin ? `Was zeigt \`ls -l\` nach \`chmod ${o.join('')} skript.sh\`? (9 Zeichen)` : `\`ls -l\` zeigt \`-${s}\`. Welche Oktalzahl gehört zu \`chmod\`?`, felder: [hin ? T('Rechte', s, '-' + s) : T('Oktal', o.join(''), '0' + o.join(''))],
      weg: `r = 4, w = 2, x = 1, pro Gruppe addieren.\n\n${o.map((n, i) => `- ${W[i]}: ${n} = ${[n & 4 && 'r (4)', n & 2 && 'w (2)', n & 1 && 'x (1)'].filter(Boolean).join(' + ') || 'nichts'} → \`${s.slice(i * 3, i * 3 + 3)}\``).join('\n')}` }; } },
  baender: { name: 'Welche Bänder brauchst du?', kurz: 'Wiederherstellung nach Voll, Diff und Inkrement', bereich: 'ga1', neu(w) {
    const diff = w.r() < 0.5, tg = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], k = w.ganz(2, 6), l = tg.slice(0, k).map((t, i) => (diff ? 'D' : 'I') + (i + 1));
    const r = diff ? ['V1', l.at(-1)] : ['V1', ...l];
    return { f: `Sonntags läuft eine Vollsicherung, an den anderen Tagen eine **${diff ? 'differenzielle' : 'inkrementelle'}** Sicherung. Nach der Sicherung am ${tg[k - 1]} fällt das System aus. Welche Bänder brauchst du, in der richtigen Reihenfolge? (mit Komma trennen)\n\n| So | ${tg.join(' | ')} |\n|${'---|'.repeat(7)}\n| V1 | ${tg.map((_, i) => (diff ? 'D' : 'I') + (i + 1)).join(' | ')} |`, felder: [T('Bänder', r.join(','), r.join(' '), r.join('+'))],
      weg: diff ? `Differenziell sichert immer alles **seit der letzten Vollsicherung**. Es reichen zwei Bänder: die Vollsicherung V1 und das letzte Differenzband **${l.at(-1)}**.` : `Inkrementell sichert nur, was sich **seit der letzten Sicherung** geändert hat. Du brauchst die Vollsicherung und **alle** Inkremente der Reihe nach: **${r.join(', ')}**. Fehlt eines, ist die Kette kaputt.` }; } },
  voip: { name: 'Bandbreite für Telefonie', kurz: 'Gespräche, Codec, Overhead', bereich: 'ga2', neu(w) {
    const n = w.ganz(5, 60), c = w.aus([64, 64, 80, 100]), oh = w.aus([10, 15, 20, 25]), b = n * c, g = b * (1 + oh / 100);
    return { f: `**${n} externe Gespräche** laufen gleichzeitig. Der Codec braucht **${c} kbit/s** pro Richtung, dazu kommen **${oh} %** Overhead. Wie viel Bandbreite braucht der Anschluss je Richtung?`, felder: [Z('Bandbreite', rund(g), 'kbit/s', 0.6)],
      weg: `1. Nutzdaten: ${n} × ${c} kbit/s = ${z(b)} kbit/s\n2. Overhead: ${z(b)} × ${z(1 + oh / 100)} = **${z(g)} kbit/s** (${z(g / 1000)} Mbit/s)` }; } },
  poe: { name: 'PoE-Budget', kurz: 'Reicht der Switch für alle Geräte?', bereich: 'ga2', neu(w) {
    const a = w.ganz(4, 14), pa = w.aus([12.5, 15, 17.9, 25]), t = w.ganz(4, 20), pt = w.aus([4, 6, 7]), s = a * pa + t * pt, b = w.aus([185, 240, 370, 500]), ja = s <= b;
    return { f: `An einen Switch mit **${b} W** PoE-Budget sollen **${a} Access Points** zu je ${z(pa)} W und **${t} Telefone** zu je ${pt} W.`, felder: [Z('Bedarf', rund(s, 1), 'W', 0.06), WA('Reicht das Budget?', ['ja', 'nein'], ja ? 'ja' : 'nein')],
      weg: `1. Access Points: ${a} × ${z(pa)} W = ${z(a * pa)} W\n2. Telefone: ${t} × ${pt} W = ${z(t * pt)} W\n3. Zusammen **${z(s)} W**, Budget ${b} W: **${ja ? 'reicht' : 'reicht nicht'}**${ja ? '' : '. Lösung: stärkerer Switch, zweiter Switch oder PoE-Injektoren'}` }; } },
  schreibtisch: { name: 'Schreibtischtest', kurz: 'Schleife Schritt für Schritt durchgehen', bereich: 'ga1', neu(w) {
    const a = Array.from({ length: 6 }, () => w.ganz(5, 95)), art = w.ganz(0, 2), c = `int[] werte = {${a.join(', ')}};\n`;
    if (art === 0) { const mx = Math.max(...a), g = w.ganz(30, 60), n = a.filter((x) => x > g).length; return { f: `Welche Werte haben \`max\` und \`anzahl\` nach der Schleife?\n\n\`\`\`\n${c}int max = 0, anzahl = 0;\nfor (int i = 0; i < 6; i++) {\n  if (werte[i] > max) max = werte[i];\n  if (werte[i] > ${g}) anzahl++;\n}\n\`\`\``, felder: [Z('max', mx), Z('anzahl', n)], weg: `| i | werte[i] | max | anzahl |\n|---|---|---|---|\n${a.map((x, i) => `| ${i} | ${x} | ${Math.max(...a.slice(0, i + 1))} | ${a.slice(0, i + 1).filter((y) => y > g).length} |`).join('\n')}` }; }
    if (art === 1) { let i1 = 0; const wt = [...a], zeilen = []; for (let i = 0; i < 5; i++) { if (wt[i] > wt[i + 1]) { [wt[i], wt[i + 1]] = [wt[i + 1], wt[i]]; i1++; } zeilen.push(`| ${i} | ${wt.join(', ')} |`); } return { f: `Wie sieht das Array nach **einem** Durchlauf aus, und wie oft wurde getauscht?\n\n\`\`\`\n${c}for (int i = 0; i < 5; i++) {\n  if (werte[i] > werte[i + 1]) {\n    int temp = werte[i];\n    werte[i] = werte[i + 1];\n    werte[i + 1] = temp;\n  }\n}\n\`\`\``, felder: [T('Array (mit Komma)', wt.join(','), wt.join(' ')), Z('Vertauschungen', i1)], weg: `Das ist ein Durchlauf von Bubble Sort. Der größte Wert wandert ganz nach rechts.\n\n| i | Array danach |\n|---|---|\n${zeilen.join('\n')}` }; }
    let s = 0; const st = w.aus([2, 3]), r = []; for (let i = 0; i < 6; i += st) { s += a[i]; r.push(`| ${i} | ${a[i]} | ${s} |`); } return { f: `Welchen Wert hat \`summe\` am Ende, und wie oft läuft die Schleife?\n\n\`\`\`\n${c}int summe = 0;\nfor (int i = 0; i < 6; i += ${st}) {\n  summe = summe + werte[i];\n}\n\`\`\``, felder: [Z('summe', s), Z('Durchläufe', r.length)], weg: `i springt in ${st}er-Schritten und beginnt bei 0.\n\n| i | werte[i] | summe |\n|---|---|---|\n${r.join('\n')}` }; } },
  kv: { name: 'Krankenkassenbeitrag', kurz: 'Allgemeiner Satz plus Zusatzbeitrag, geteilt', bereich: 'wiso', neu(w) {
    const b = w.ganz(22, 48) * 100, zu = w.aus([1.7, 2.1, 2.4, 2.5, 2.9]), an = b * (14.6 + zu) / 200;
    return { f: `Eine Angestellte verdient **${z(b)} €** brutto. Der allgemeine Beitragssatz der gesetzlichen Krankenversicherung beträgt **14,6 %**, der Zusatzbeitrag ihrer Kasse **${z(zu)} %**. Wie hoch ist **ihr Anteil**?`, felder: [Z('Arbeitnehmeranteil', rund(an), '€', 0.011)],
      weg: `1. Beide Sätze teilen sich Arbeitgeber und Arbeitnehmer je zur Hälfte\n2. (14,6 % + ${z(zu)} %) / 2 = ${z((14.6 + zu) / 2)} %\n3. ${z(b)} € × ${z((14.6 + zu) / 200, 5)} = **${z(an)} €**` }; } },
  rendite: { name: 'Rentabilität', kurz: 'Eigenkapital, Gesamtkapital, Umsatz', bereich: 'wiso', neu(w) {
    const ek = w.ganz(10, 60) * 10000, g = w.ganz(8, 90) * 1000, fk = w.ganz(5, 50) * 10000, zi = Math.round(fk * w.aus([0.03, 0.04, 0.05])), u = w.ganz(6, 30) * 100000, art = w.ganz(0, 2);
    const [n, e, f] = [['Eigenkapitalrentabilität', g / ek * 100, `Gewinn / Eigenkapital × 100 = ${z(g)} / ${z(ek)} × 100`], ['Gesamtkapitalrentabilität', (g + zi) / (ek + fk) * 100, `(Gewinn + Fremdkapitalzinsen) / Gesamtkapital × 100 = (${z(g)} + ${z(zi)}) / ${z(ek + fk)} × 100`], ['Umsatzrentabilität', g / u * 100, `Gewinn / Umsatz × 100 = ${z(g)} / ${z(u)} × 100`]][art];
    return { f: `Berechne die **${n}** (2 Nachkommastellen).\n\n| Größe | Wert |\n|---|---|\n| Eigenkapital | ${z(ek)} € |\n| Fremdkapital | ${z(fk)} € |\n| Fremdkapitalzinsen | ${z(zi)} € |\n| Umsatz | ${z(u)} € |\n| Gewinn | ${z(g)} € |`, felder: [Z(n, rund(e), '%', 0.011)], weg: `${f} = **${z(e)} %**` }; } },
  nutzwert: { name: 'Nutzwertanalyse', kurz: 'Gewichten, multiplizieren, vergleichen', bereich: 'projekt', neu(w) {
    const g = w.aus([[40, 30, 20, 10], [35, 30, 20, 15], [50, 25, 15, 10]]), k = w.misch(['Kosten', 'Sicherheit', 'Bedienung', 'Support', 'Leistung']).slice(0, 4); let A, B, a, b;
    do { A = g.map(() => w.ganz(1, 5)); B = g.map(() => w.ganz(1, 5)); a = g.reduce((s, x, i) => s + x * A[i], 0) / 100; b = g.reduce((s, x, i) => s + x * B[i], 0) / 100; } while (Math.abs(a - b) < 0.1);
    return { f: `Bewerte die Angebote (5 = sehr gut, 1 = schlecht).\n\n| Kriterium | Gewicht | A | B |\n|---|---|---|---|\n${k.map((x, i) => `| ${x} | ${g[i]} % | ${A[i]} | ${B[i]} |`).join('\n')}`, felder: [Z('Nutzwert A', rund(a), '', 0.006), Z('Nutzwert B', rund(b), '', 0.006), WA('Empfehlung', ['A', 'B'], a > b ? 'A' : 'B')],
      weg: `Gewicht × Punkte, dann addieren.\n\n- A: ${g.map((x, i) => `${z(x / 100)}×${A[i]}`).join(' + ')} = **${z(a)}**\n- B: ${g.map((x, i) => `${z(x / 100)}×${B[i]}`).join(' + ')} = **${z(b)}**\n\nHöherer Nutzwert gewinnt: **${a > b ? 'A' : 'B'}**` }; } },
  netzplan: { name: 'Netzplan: kritischer Weg', kurz: 'Projektdauer und Puffer', bereich: 'projekt', neu(w) {
    let a, b, c, d, e, o, u; do { [a, b, c, d, e] = Array.from({ length: 5 }, () => w.ganz(2, 9)); o = b + d; u = c; } while (o === u);
    const m = Math.max(o, u), g = a + m + e, puf = Math.abs(o - u), ob = o > u;
    return { f: `Wie lange dauert das Projekt mindestens, und wie viel Gesamtpuffer hat der Weg, der nicht kritisch ist?\n\n| Vorgang | Dauer (Tage) | Vorgänger |\n|---|---|---|\n| A | ${a} | – |\n| B | ${b} | A |\n| C | ${c} | A |\n| D | ${d} | B |\n| E | ${e} | C, D |`, felder: [Z('Projektdauer', g, 'Tage'), T('Kritischer Weg', ob ? 'ABDE' : 'ACE', ob ? 'A-B-D-E' : 'A-C-E', ob ? 'A,B,D,E' : 'A,C,E'), Z('Gesamtpuffer', puf, 'Tage')],
      weg: `1. Weg A–B–D–E: ${a} + ${b} + ${d} + ${e} = ${a + b + d + e}\n2. Weg A–C–E: ${a} + ${c} + ${e} = ${a + c + e}\n3. Der längste Weg ist kritisch: **${ob ? 'A–B–D–E' : 'A–C–E'}** mit **${g} Tagen**\n4. Puffer des anderen Wegs: ${g} − ${ob ? a + c + e : a + b + d + e} = **${puf} Tage**` }; } },
};

const glatt = (s) => String(s).toLowerCase().replace(/[\s;–—-]*[,;+\s–—-][\s;–—-]*/g, ',').replace(/^,|,$/g, '').trim();
export const zuZahl = (s) => { let t = String(s).trim().replace(/\s|€|%/g, ''); if (!t) return NaN; if (/,/.test(t)) t = t.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); return /^-?\d*\.?\d+$/.test(t) ? Number(t) : NaN; };
export function feldPruefen(f, e) {
  const s = String(e ?? '').trim(); if (!s) return false;
  if (f.typ === 'zahl') { const t = s.replace(/^\//, '').replace(/[\s€%]/g, ''), nah = (x) => Math.abs(x - f.z) <= (f.tol || 0) + 1e-9; return nah(zuZahl(t)) || (/^\d+\.\d+$/.test(t) && nah(Number(t))); } // 99.995 kann Tausenderpunkt oder Komma meinen
  if (f.typ === 'ip') return ipZu(s.replace(/\/\d+$/, '')) === ipZu(f.t);
  if (f.typ === 'ip6') return !!lang6(s) && lang6(s) === lang6(f.t);
  if (f.typ === 'ip6kurz') return s.toLowerCase() === f.t;
  if (f.typ === 'wahl') return s === f.t;
  return f.t.some((t) => s.toLowerCase() === String(t).toLowerCase() || glatt(s) === glatt(t));
}
export const feldLoesung = (f) => (f.typ === 'zahl' ? `${z(f.z, 4)}${f.e ? ' ' + f.e : ''}` : Array.isArray(f.t) ? f.t[0] : f.t);
