@thema raid | RAID und Festplatten | ga1
@radar S22 W22 S23 W23 S24 W24 S25 W25
@kurz Kapazität rechnen, Level begründen, Hot-Spare, JBOD und Badewannenkurve.
@rechnen raid raidzahl
@text
Ein RAID verbindet mehrere Platten zu einem Verbund: für mehr **Ausfallsicherheit**, mehr **Tempo** oder beides.

| Level | Aufbau | Nutzbar | Ausfall verkraftet | Mind. |
|---|---|---|---|---|
| 0 | Streifen, keine Reserve | n | 0 | 2 |
| 1 | Spiegel | 1 (bei zwei Platten) | 1 | 2 |
| 5 | Streifen + 1 × Parität | n − 1 | 1 | 3 |
| 6 | Streifen + 2 × Parität | n − 2 | 2 | 4 |
| 10 | Spiegel, darüber Streifen | n / 2 | 1 sicher, mehr bei Glück | 4 |

## So liegen die Daten bei RAID 5
:::platten
A1 B1 P3
A2 P2 C1
P1 B2 C2
:::

Die Parität **P** wandert über alle Platten. Fällt eine aus, wird ihr Inhalt aus den übrigen berechnet.

## Welches Level wofür?
- **RAID 10:** Datenbanken, viele Schreibzugriffe. Schnell, schneller Rebuild, aber halbe Kapazität
- **RAID 5:** günstig, gut zum Lesen, kleine Verbünde
- **RAID 6:** große Verbünde mit großen Platten. Während des langen Rebuilds darf noch eine zweite ausfallen
- **RAID 0:** nur für Daten, die weg sein dürfen

RAID 6 übersteht **beliebige** zwei Ausfälle. RAID 10 übersteht zwei nur, wenn sie nicht dasselbe Spiegelpaar treffen.

## Begriffe
- **Hot-Spare:** Platte läuft leer mit. Fällt eine aus, springt sie automatisch ein, und der Rebuild beginnt sofort. Sie zählt **nicht** zur Kapazität
- **Hot-Plug / Hot-Swap:** Tausch im laufenden Betrieb
- **JBOD:** Platten einfach aneinandergehängt. Volle Kapazität, aber keine Redundanz und kein Tempo-Gewinn
- **Mix-and-Match:** Platten aus verschiedenen Chargen, damit nicht mehrere mit demselben Fehler gleichzeitig ausfallen
- **Badewannenkurve:** Frühausfälle durch Fertigungsfehler, dann lange ruhig, am Ende Verschleiß

**Auswahl eines RAID-Controllers:** unterstützte Level, Cache (mit Akku), Zahl der Anschlüsse, Schnittstelle (SAS, SATA, NVMe), PCIe-Version.

> Merke: RAID ist **kein Backup**. Gelöschte oder verschlüsselte Dateien sind auf allen Platten sofort weg.

> Falle: Erst Hot-Spare abziehen, dann die Parität. Und bei der Plattenzahl immer aufrunden.
@karten
F: Nettokapazität bei RAID 5, 6 und 10 mit n Platten der Größe k?
A: RAID 5: (n − 1) × k. RAID 6: (n − 2) × k. RAID 10: n / 2 × k.
F: Was ist eine Hot-Spare-Platte?
A: Eine eingebaute, laufende, aber unbenutzte Platte. Fällt eine andere aus, übernimmt sie automatisch, der Rebuild startet ohne Eingriff.
F: Warum ist RAID 6 bei großen Platten besser als RAID 5?
A: Der Rebuild dauert lange. RAID 6 verkraftet in dieser Zeit noch einen zweiten Ausfall, bei RAID 5 wären die Daten verloren.
F: Welches RAID für eine schreibintensive Datenbank, und warum?
A: RAID 10: kein Rechnen von Parität beim Schreiben, hohe Leistung, schneller Rebuild. Nachteil: nur halbe Kapazität.
F: Warum ersetzt RAID kein Backup?
A: Löschen, Ransomware und Softwarefehler treffen alle Platten sofort. RAID schützt nur vor dem Ausfall einzelner Platten.
F: Erkläre die drei Phasen der Badewannenkurve.
A: 1: viele Frühausfälle durch Fertigungsfehler. 2: lange niedrige, stabile Rate. 3: Anstieg durch Verschleiß.
F: Nachteile von JBOD gegenüber RAID?
A: Keine Redundanz, fällt eine Platte aus, sind Daten weg. Kein Tempo-Gewinn durch Verteilung.
F: Nenne vier Merkmale bei der Auswahl eines RAID-Controllers.
A: Unterstützte RAID-Level, Cache-Größe, Zahl und Art der Anschlüsse, Durchsatz, PCIe-Version
F: Warum mischt man Platten aus verschiedenen Chargen?
A: Platten aus einer Charge können denselben Fertigungsfehler haben und fast gleichzeitig ausfallen.
@fragen
?# 8 Platten zu je 4 TiB laufen als RAID 6. Wie viel ist nutzbar?
+ 24 | TiB
= (8 − 2) × 4 TiB = 24 TiB.
?# Du brauchst 26 TiB mit 4-TiB-Platten, RAID 5 und einer Hot-Spare. Wie viele Platten?
+ 9
= 26 / 4 = 6,5, aufgerundet 7 Datenplatten. Plus 1 Parität, plus 1 Hot-Spare = 9.
? Welche Aussage zu RAID 10 mit acht Platten stimmt?
+ Vier Ausfälle sind möglich, wenn jedes Spiegelpaar höchstens eine Platte verliert.
- Mehr als ein Ausfall führt immer zu Datenverlust.
- Es übersteht immer genau zwei beliebige Ausfälle, egal welche Platten es trifft.
- Es nutzt 75 % der Kapazität, weil nur jede vierte Platte ein Spiegel ist.
= Sicher ist nur ein Ausfall. Mehr hängt davon ab, welche Platten es trifft.
? In einem RAID 5 mit fünf Platten fällt eine aus. Was passiert?
+ Das System läuft langsamer weiter, bis die Platte ersetzt und der Verbund neu aufgebaut ist.
- Alle Daten sind verloren, weil auf jeder Platte ein Teil jeder Datei liegt.
- Das System steht still, bis eine neue Platte eingebaut ist.
- Es passiert nichts, die Leistung bleibt auch während des Rebuilds völlig gleich.
= Der Zustand heißt „degraded“. Fehlende Daten werden bei jedem Zugriff berechnet. Ein weiterer Ausfall wäre das Ende.
?~ Ordne Anforderung und Level zu.
Höchstes Tempo, Daten sind egal => RAID 0
Betriebssystem auf zwei Platten spiegeln => RAID 1
Großes Archiv, zwei beliebige Ausfälle erlaubt => RAID 6
Datenbank mit vielen Schreibzugriffen => RAID 10
= RAID 6 beim Archiv, weil Kapazität und Sicherheit zählen, nicht Schreibtempo.

@thema speicher | Speicherlösungen: NAS, SAN, Dateisysteme | ga1
@radar W21 S23 W23 W24
@kurz NAS oder SAN, Clustergröße, Deduplizierung, Kompression und Wachstum.
@rechnen zuwachs einheiten bild
@text
| | DAS | NAS | SAN |
|---|---|---|---|
| Anschluss | direkt am Server | über das LAN | eigenes Speichernetz |
| Zugriff | Block | **Datei** | **Block** |
| Protokoll | SATA, SAS | SMB, NFS | iSCSI, Fibre Channel |
| Für | einzelne Server | gemeinsame Ordner, kleine Firmen | Virtualisierung, Datenbanken |

Beim **NAS** verwaltet das Gerät das Dateisystem, du greifst auf Dateien zu. Beim **SAN** sieht der Server eine LUN wie eine eigene Festplatte und formatiert sie selbst.

**iSCSI** schickt SCSI-Befehle über normales IP und Ethernet: günstig, vorhandene Technik. **Fibre Channel** braucht eigene Switches und Karten, ist dafür sehr schnell und verlustfrei.

## Größe der Zuordnungseinheit (Cluster)
Ein Cluster ist der kleinste Platz, den eine Datei belegt. Eine 1-KiB-Datei belegt bei 64-KiB-Clustern trotzdem 64 KiB.

- **Viele kleine Dateien:** kleine Cluster, weniger Verschnitt
- **Große Dateien** (Video, Datenbank, VMs): große Cluster, weniger Verwaltung, schneller

## Platz sparen
- **Deduplizierung:** Gleiche Blöcke werden nur einmal gespeichert, danach folgt nur ein Verweis. Stark bei Backups und VMs
- **Kompression verlustfrei** (ZIP, LZ4): Original exakt wiederherstellbar. Für Programme, Texte, Datenbanken
- **Kompression verlustbehaftet** (JPEG, MP3, H.265): Unwichtiges fällt weg. Für Bilder, Ton, Video
- **Thin Provisioning:** Platz wird versprochen, aber erst bei Bedarf belegt. Gefahr: Alle brauchen ihn gleichzeitig

## Dateisysteme
| | System | Besonderheit |
|---|---|---|
| NTFS | Windows | Rechte, Journaling, Verschlüsselung |
| ReFS | Windows Server | prüft und repariert Daten |
| ext4, XFS | Linux | Standard, robust |
| Btrfs, ZFS | Linux, Unix | Snapshots, Prüfsummen |
| exFAT | alle | USB-Sticks, keine Rechte |

> Merke: Hersteller rechnen TB mit 1.000, Systeme TiB mit 1.024. 1 TB sind rund 0,91 TiB.
@karten
F: Unterschied NAS und SAN beim Zugriff?
A: NAS: dateibasiert über SMB oder NFS im LAN. SAN: blockbasiert über iSCSI oder Fibre Channel, für den Server wie eine lokale Platte.
F: Was ist iSCSI, und was ist sein Vorteil?
A: SCSI-Befehle über IP. Vorteil: Es läuft über vorhandenes Ethernet und ist günstiger als Fibre Channel.
F: Welche Clustergröße für viele kleine Textdateien?
A: Eine kleine. Jede Datei belegt mindestens einen Cluster, große Cluster würden viel Platz verschwenden.
F: Wie funktioniert Deduplizierung? Nenne ein Beispiel.
A: Gleiche Datenblöcke werden nur einmal gespeichert, sonst steht dort ein Verweis. Beispiel: derselbe Mailanhang in 50 Postfächern.
F: Unterschied verlustfreie und verlustbehaftete Kompression?
A: Verlustfrei: Original exakt wiederherstellbar (ZIP). Verlustbehaftet: Details fehlen für immer, dafür viel kleiner (JPEG, MP3).
F: Was ist Thin Provisioning, und wo ist das Risiko?
A: VMs bekommen mehr Platz zugesagt, als wirklich da ist. Belegt wird erst bei Nutzung. Risiko: Der echte Speicher läuft voll, und alle VMs stehen.
F: Wie viele GiB sind 3 TiB?
A: 3 × 1.024 = 3.072 GiB
@fragen
? Ein Virtualisierungs-Cluster braucht gemeinsamen, blockbasierten Speicher über vorhandenes Ethernet. Was passt?
+ iSCSI-SAN
- NAS mit SMB
- DAS mit SATA
- Fibre Channel
= Blockbasiert und Ethernet: iSCSI. Fibre Channel bräuchte ein eigenes Netz.
? Welche Daten darfst du nicht verlustbehaftet komprimieren?
+ ausführbare Programme
- Urlaubsfotos
- Musik
- Überwachungsvideos
= Bei Programmen muss jedes Bit stimmen.
?# Eine Datei ist 9 KiB groß, die Clustergröße beträgt 4 KiB. Wie viel Platz belegt sie?
+ 12 | KiB
= Zwei Cluster reichen nicht (8 KiB), also drei: 3 × 4 = 12 KiB.
? Wobei bringt Deduplizierung am meisten?
+ bei Backups von 40 fast gleichen Windows-VMs
- bei einer Sammlung verschiedener Videos
- bei verschlüsselten Dateien
- bei bereits komprimierten Fotos
= Gleiche Systemdateien liegen vielfach vor. Verschlüsselte und komprimierte Daten enthalten kaum gleiche Blöcke.
?~ Ordne die Protokolle zu.
SMB => Dateizugriff, Windows-Welt
NFS => Dateizugriff, Unix-Welt
iSCSI => Blockzugriff über IP
Fibre Channel => Blockzugriff über eigenes Netz
= SMB und NFS gehören zum NAS, iSCSI und Fibre Channel zum SAN.

@thema backup | Datensicherung und Archivierung | ga1
@radar W21 S22 W22 W23 S24 S25 W25
@kurz Voll, differenziell, inkrementell, 3-2-1, RPO, RTO und der Unterschied zum Archiv.
@rechnen baender dauer
@text
## Verfahren
| | Sichert | Für die Wiederherstellung | Archivbit |
|---|---|---|---|
| Voll | alles | nur dieses Band | zurückgesetzt |
| Differenziell | Änderungen seit dem letzten **Voll**backup | Voll + letztes Diff | bleibt |
| Inkrementell | Änderungen seit der letzten Sicherung **egal welcher** | Voll + **alle** Inkremente | zurückgesetzt |

- **Inkrementell:** schnell, wenig Platz, aber lange Wiederherstellung. Fehlt ein Glied, ist der Rest wertlos
- **Differenziell:** wächst täglich, dafür schnelle Wiederherstellung

**Archivbit:** Markiert geänderte Dateien. Läuft zwischen zwei differenziellen Sicherungen aus Versehen eine inkrementelle, setzt sie das Bit zurück. Die nächste differenzielle sichert dann nur noch, was danach kam, und du brauchst zusätzlich das inkrementelle Band.

## 3-2-1-Regel
**3** Kopien der Daten, auf **2** verschiedenen Medien, **1** davon an einem anderen Ort. Gegen Ransomware zusätzlich: eine Kopie **offline oder unveränderlich**.

## RPO und RTO
- **RPO** (Recovery Point Objective): Wie viele Daten darf ich höchstens verlieren? Bestimmt, **wie oft** du sicherst
- **RTO** (Recovery Time Objective): Wie lange darf der Ausfall höchstens dauern? Bestimmt, **wie schnell** du wiederherstellen musst

RPO von 1 Stunde heißt: mindestens stündlich sichern, z. B. mit Snapshots oder Transaktionslogs.

## Generationen (GFS)
Sohn: täglich. Vater: wöchentlich. Großvater: monatlich. So kommst du an alte Stände, ohne alles aufzuheben.

**D2D2T:** erst schnell auf Platte, dann in Ruhe auf Band. Wiederherstellung von Platte ist schnell, das Band liegt sicher woanders. **Band (LTO)** ist günstig pro TB, langlebig und lässt sich offline lagern.

## Backup oder Archiv?
| | Backup | Archiv |
|---|---|---|
| Zweck | Wiederherstellen nach Verlust | langfristig aufbewahren |
| Daten | aktuell, Kopie | selten gebraucht, Original |
| Dauer | Tage bis Monate | Jahre, oft gesetzlich |

**Revisionssicher** heißt: vollständig, unveränderbar (WORM), nachvollziehbar, geschützt und wieder auffindbar.

> Merke: Ein Backup, dessen Wiederherstellung nie getestet wurde, ist keins.
@karten
F: Unterschied differenzielle und inkrementelle Sicherung?
A: Differenziell: alles seit der letzten Vollsicherung. Inkrementell: alles seit der letzten Sicherung, egal welcher Art.
F: Welche Bänder brauchst du bei inkrementeller Sicherung?
A: Die letzte Vollsicherung und danach alle Inkremente in der richtigen Reihenfolge.
F: Erkläre die 3-2-1-Regel.
A: Drei Exemplare der Daten, auf zwei verschiedenen Medien, eines davon an einem anderen Ort.
F: Unterschied RPO und RTO?
A: RPO: maximal erlaubter Datenverlust, gemessen in Zeit. RTO: maximal erlaubte Zeit bis zur Wiederherstellung.
F: Wie verkürzt man die Wiederherstellung, wenn Backups auf Band liegen?
A: D2D2T: zuerst auf Festplatten sichern und von dort wiederherstellen, das Band dient als zweite Kopie.
F: Unterschied Backup und Archiv?
A: Backup: Kopie zum Wiederherstellen nach Verlust. Archiv: langfristige, unveränderbare Aufbewahrung selten genutzter Daten.
F: Was heißt revisionssicher?
A: Vollständig, unveränderbar, nachvollziehbar, vor unbefugtem Zugriff geschützt, jederzeit auffindbar
F: Wie schützt man Backups vor Ransomware?
A: Eine Kopie offline oder unveränderlich (immutable, WORM), eigene Zugangsdaten für das Backupsystem, getrenntes Netz
F: Was macht das Archivbit?
A: Es zeigt, dass eine Datei seit der letzten Sicherung geändert wurde. Voll und inkrementell setzen es zurück, differenziell nicht.
@fragen
? Sonntag voll, Montag bis Freitag differenziell. Am Freitagmittag fällt der Server aus, die letzte Sicherung war Donnerstagabend. Was brauchst du?
+ Sonntag und Donnerstag
- Sonntag, Montag, Dienstag, Mittwoch, Donnerstag
- nur Donnerstag
- Mittwoch und Donnerstag
= Differenziell enthält alles seit Sonntag. Die Änderungen vom Freitagvormittag sind verloren.
? Eine Bank verlangt ein RPO von 15 Minuten. Was folgt daraus?
+ Es muss mindestens alle 15 Minuten gesichert werden.
- Das System muss in 15 Minuten wieder laufen.
- Die Sicherung darf höchstens 15 Minuten dauern.
- Backups werden nach 15 Minuten gelöscht.
= RPO beschreibt den Datenverlust. Die Zeit bis zum Wiederanlauf ist das RTO.
? Was erfüllt die 3-2-1-Regel?
+ Original auf dem SAN, Kopie auf einem NAS, Kopie auf Band im Bankschließfach
- Original auf RAID 6 und Kopie auf derselben Platte
- drei Kopien auf drei NAS im selben Serverraum
- Original und eine Kopie in der Cloud
= Drei Exemplare, zwei Medienarten, eins außer Haus. Drei NAS im selben Raum brennen gemeinsam ab.
? Welche Eigenschaften gehören zu einem Archiv? (zwei Antworten)
+ Die Daten sind vor Änderung geschützt.
+ Es dient der langfristigen Aufbewahrung.
- Es wird täglich überschrieben.
- Es muss in Sekunden wiederherstellbar sein.
- Es ersetzt die Datensicherung.
= Wartezeiten spielen beim Archiv kaum eine Rolle, Unveränderbarkeit schon.
?> Bringe die Schritte nach einem Totalausfall in die richtige Reihenfolge (inkrementelle Sicherung).
1. Ersatzsystem bereitstellen
2. Vollsicherung einspielen
3. Inkremente der Reihe nach einspielen
4. Daten und Dienste prüfen
5. Für die Nutzer freigeben
= Die Inkremente bauen aufeinander auf. Freigegeben wird erst nach der Prüfung.

@thema verfuegbarkeit | Verfügbarkeit, Cluster, Load Balancer | ga1
@radar W21 W22 S23 S24 W24 W25 S26
@kurz SLA rechnen, Redundanz planen, skalieren, Last verteilen.
@rechnen sla kette mtbf
@text
## Rechnen
Ein Jahr hat **8.760 Stunden**.

| Verfügbarkeit | Erlaubter Ausfall pro Jahr |
|---|---|
| 99 % | 87,6 h |
| 99,9 % | 8,76 h |
| 99,99 % | 52,6 min |
| 99,999 % | 5,3 min |

- **In Reihe** (alle müssen laufen): multiplizieren, 0,99 × 0,99 = 98,01 %
- **Parallel** (einer reicht): 1 − (Ausfall × Ausfall), 1 − 0,01 × 0,01 = 99,99 %

**MTBF:** mittlere Zeit zwischen zwei Ausfällen, für **reparierbare** Systeme wie Server. **MTTF:** mittlere Zeit bis zum Ausfall, für Teile, die man wegwirft, wie Festplatten. **MTTR:** mittlere Reparaturzeit. Verfügbarkeit = MTBF / (MTBF + MTTR).

## Single Points of Failure beseitigen
| Bauteil | Maßnahme |
|---|---|
| Netzteil | zwei, an getrennten Stromkreisen, dazu USV |
| Festplatten | RAID, Hot-Spare |
| Netzwerkkarte | zwei, an verschiedenen Switches (Teaming) |
| Arbeitsspeicher | ECC erkennt und korrigiert Bitfehler |
| Ganzer Server | Cluster |
| Ganzer Standort | zweites Rechenzentrum |

## Cluster
Mehrere Server (Nodes) arbeiten wie einer. **Aktiv/Passiv:** Einer arbeitet, einer wartet, Failover bei Ausfall. **Aktiv/Aktiv:** Alle arbeiten. Voraussetzungen: gleiche oder zertifizierte Hardware, gleicher Softwarestand, gemeinsamer Speicher, eigenes Netz für den **Heartbeat**.

## Skalieren
- **Vertikal** (scale up): ein Server bekommt mehr RAM oder CPU. Einfach, aber begrenzt und oft mit Ausfallzeit
- **Horizontal** (scale out): mehr Server dazu. Fast unbegrenzt, ohne Unterbrechung, braucht Lastverteilung

## Load Balancer
Nimmt Anfragen an und verteilt sie auf mehrere Server. Defekte Server nimmt er per Health Check heraus.

- **Round Robin:** reihum, gut bei gleichen Servern
- **Least Connections:** an den mit den wenigsten offenen Verbindungen, gut bei unterschiedlich langen Anfragen
- **IP-Hash:** dieselbe Client-IP landet immer beim selben Server, gut für Sitzungen

> Falle: Ein einzelner Load Balancer ist selbst ein Single Point of Failure. Also doppelt auslegen.
@karten
F: Wie viele Stunden Ausfall pro Jahr erlauben 99,5 %?
A: 0,5 % von 8.760 h = **43,8 h**
F: Verfügbarkeit bei zwei parallelen Systemen mit je 99 %?
A: 1 − 0,01 × 0,01 = 99,99 %
F: Unterschied MTBF und MTTF?
A: MTBF: mittlere Zeit zwischen Ausfällen bei reparierbaren Systemen. MTTF: mittlere Lebensdauer bei Teilen, die ersetzt statt repariert werden.
F: Unterschied horizontale und vertikale Skalierung?
A: Horizontal: weitere Server hinzufügen. Vertikal: einen Server mit mehr Ressourcen ausstatten.
F: Erkläre Round Robin, Least Connections und IP-Hash.
A: Round Robin: reihum. Least Connections: an den Server mit den wenigsten Verbindungen. IP-Hash: feste Zuordnung über die Client-IP.
F: Was ist ein Failover?
A: Fällt ein System aus, übernimmt automatisch ein anderes seine Aufgabe.
F: Nenne drei Voraussetzungen für einen Server-Cluster.
A: Identische oder zertifizierte Hardware, gleicher Software- und Firmwarestand, gemeinsamer Speicher, Netzwerk für den Heartbeat
F: Was bringt ECC-RAM?
A: Es erkennt und korrigiert einzelne Bitfehler. Das verhindert Abstürze und falsche Daten.
F: Was ist ein Single Point of Failure?
A: Ein Bauteil, dessen Ausfall das ganze System lahmlegt, weil es nur einmal vorhanden ist.
@fragen
?# Ein SLA sichert 99,9 % zu. Wie viele Stunden Ausfall sind pro Jahr erlaubt? (2 Nachkommastellen)
+ 8,76 | h
= 8.760 h × 0,001 = 8,76 h.
?# Webserver (99 %) und Datenbank (98 %) müssen beide laufen. Wie hoch ist die Gesamtverfügbarkeit in Prozent?
+ 97,02 | %
= Reihe: 0,99 × 0,98 = 0,9702.
? Ein Onlineshop hat an Weihnachten zehnmal so viele Besucher. Welche Skalierung passt am besten?
+ horizontal, zusätzliche Webserver hinter einem Load Balancer
- vertikal, mehr RAM im laufenden Webserver
- gar keine, eine USV genügt
- ein größeres RAID
= Server lassen sich in der Cloud kurzfristig dazunehmen und wieder abbauen.
? Nutzer verlieren hinter dem Load Balancer ständig ihren Warenkorb. Die Sitzung liegt lokal auf dem Webserver. Was hilft?
+ IP-Hash oder gemeinsamer Sitzungsspeicher
- ein zweiter Load Balancer mit Round Robin
- mehr Arbeitsspeicher in beiden Webservern
- eine kürzere DNS-TTL
= Bei Round Robin landet jede Anfrage auf einem anderen Server, der die Sitzung nicht kennt.
? Welche Angabe ist für eine Festplatte sinnvoll, die bei Defekt entsorgt wird?
+ MTTF
- MTTR
- RPO
- MTBF nach Reparatur
= Nicht reparierbar, also mittlere Zeit bis zum Ausfall.

@thema cloud | Cloud-Modelle | ga1
@radar W21 W22 W23 S24 W24 S26
@kurz IaaS, PaaS, SaaS, öffentlich oder privat, und wann lieber im eigenen Keller.
@text
## Wer kümmert sich worum?
| | Eigener Betrieb | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Anwendung | du | du | du | Anbieter |
| Laufzeit, Datenbank | du | du | Anbieter | Anbieter |
| Betriebssystem | du | du | Anbieter | Anbieter |
| Virtualisierung, Hardware | du | Anbieter | Anbieter | Anbieter |
| **Beispiel** | Server im Keller | EC2, Azure VM | Azure App Service, Heroku | Microsoft 365, Salesforce |

- **IaaS:** gemietete Rechner, Speicher, Netze. Größte Freiheit
- **PaaS:** Plattform für eigene Anwendungen. Du bringst nur den Code mit
- **SaaS:** fertige Software im Browser. Kein Aufwand, wenig Einfluss

Für **Daten und Zugriffsrechte** bleibst du immer selbst verantwortlich (Shared Responsibility).

## Bereitstellung
| | Plus | Minus |
|---|---|---|
| **Public** | sofort verfügbar, skaliert, Pay-per-Use | weniger Kontrolle, Datenschutz prüfen |
| **Private** | volle Kontrolle, eigene Regeln | teuer, eigenes Personal |
| **Hybrid** | Sensibles bleibt intern, Rest in der Cloud | komplexer, zwei Welten verbinden |
| **Community** | mehrere mit gleichen Anforderungen teilen sich eine | Abstimmung nötig |

## Vorteile und Nachteile richtig begründen
**Dafür:** schnelle Skalierung bei Lastspitzen, keine Anfangsinvestition, keine Pflege der Hardware, Zugriff von überall, moderne Sicherheitsdienste.

**Dagegen:** abhängig vom Internet und vom Anbieter (**Vendor Lock-in**), laufende Kosten, Datenschutz, weniger Einfluss auf Wartungszeiten.

> Prüfung: „Billiger“ allein gibt keine Punkte. Schreib: „Keine Investition in eigene Hardware, abgerechnet wird nur tatsächliche Nutzung.“

## Anbieter auswählen
Standort der Rechenzentren (EU), Zertifikate (ISO 27001, C5 vom BSI), SLA mit Verfügbarkeit und Reaktionszeit, Verschlüsselung, Auftragsverarbeitungsvertrag, Kostenmodell, **Exit-Strategie**.

**Housing:** Dein Server steht beim Anbieter. **Hosting:** Du mietest seinen Server. **Edge und Fog:** Vorverarbeitung nah am Gerät, wenn Latenz zählt.
@karten
F: Erkläre IaaS, PaaS und SaaS mit je einem Beispiel.
A: IaaS: gemietete Infrastruktur, z. B. Azure VM. PaaS: Plattform für eigene Anwendungen, z. B. App Service. SaaS: fertige Software, z. B. Microsoft 365.
F: Wer spielt bei IaaS Updates des Betriebssystems ein?
A: Der Kunde. Der Anbieter kümmert sich nur um Hardware und Virtualisierung.
F: Nenne je zwei Argumente für Public und Private Cloud.
A: Public: sofort skalierbar, keine Investition. Private: volle Kontrolle über Daten und Sicherheit, unabhängig vom Anbieter.
F: Was bedeutet Pay-per-Use?
A: Bezahlt wird nur die tatsächliche Nutzung, z. B. Rechenzeit, Speicher, Datenverkehr. Keine feste Pauschale.
F: Was ist Vendor Lock-in?
A: Abhängigkeit vom Anbieter: Ein Wechsel ist durch eigene Formate, Dienste oder Kosten schwer.
F: Welche Kriterien sind bei der Wahl eines Cloud-Anbieters wichtig?
A: Serverstandort und DSGVO, Zertifikate wie ISO 27001 oder C5, SLA, Kostenmodell, Support, Verschlüsselung, Ausstieg
F: Unter welchen Voraussetzungen dürfen Kundendaten in die Cloud?
A: Rechtsgrundlage, Auftragsverarbeitungsvertrag, Verarbeitung in der EU oder gleichwertiges Schutzniveau, passende TOM wie Verschlüsselung und Zugriffsrechte
F: Unterschied Housing und Hosting?
A: Housing: eigene Server im fremden Rechenzentrum. Hosting: Man mietet Server oder Dienste des Anbieters.
@fragen
? Ein Team will eine selbst geschriebene Web-App betreiben, aber keine Server pflegen. Was passt?
+ PaaS
- IaaS
- SaaS
- Housing
= Die App ist eigen, also kein SaaS. Betriebssystem und Laufzeit soll der Anbieter machen, also PaaS.
?~ Ordne die Beispiele zu.
Virtuelle Maschine bei Azure => IaaS
Microsoft 365 => SaaS
Verwaltete PostgreSQL-Datenbank => PaaS
= Bei der verwalteten Datenbank stellt der Anbieter die Plattform, die Daten und das Schema sind deine.
? Eine Klinik will Patientendaten im Haus behalten, aber Webseite und Videokonferenzen auslagern. Welches Modell?
+ Hybrid Cloud
- Public Cloud
- Private Cloud
- Community Cloud
= Sensibles intern, unkritische Dienste öffentlich: Hybrid.
? Welche Formulierung bringt in der Prüfung volle Punkte als Cloud-Vorteil?
+ Ressourcen lassen sich bei Lastspitzen kurzfristig zubuchen und danach wieder abgeben.
- Die Cloud ist insgesamt billiger als eigene Server im Keller zu betreiben.
- Die Cloud ist moderner, und die meisten Unternehmen nutzen sie heute schon.
- In der Cloud muss man sich um nichts mehr kümmern, auch nicht um den Datenschutz.
= Konkret sagen, was und warum. Schlagworte allein sind zu ungenau.
? Wer ist bei SaaS dafür verantwortlich, dass ein ausgeschiedener Mitarbeiter keinen Zugang mehr hat?
+ der Kunde
- der Cloud-Anbieter
- die Aufsichtsbehörde
- niemand
= Konten, Rechte und Daten bleiben immer Sache des Kunden.

@thema virtualisierung | Virtualisierung und Container | ga1
@radar S22 W23 S25 W25
@kurz Hypervisor Typ 1 und 2, VM oder Container, Vor- und Nachteile.
@text
Ein **Hypervisor** verteilt die echte Hardware auf mehrere virtuelle Maschinen. Jede VM glaubt, einen eigenen Rechner zu haben.

| | Typ 1 (Bare Metal) | Typ 2 (Hosted) |
|---|---|---|
| Läuft auf | direkt auf der Hardware | auf einem Betriebssystem |
| Leistung | hoch | geringer, weil ein System dazwischen sitzt |
| Einsatz | Rechenzentrum, Server | Arbeitsplatz, Test, Entwicklung |
| Produkte | VMware ESXi, Hyper-V, KVM, Proxmox VE | VirtualBox, VMware Workstation, Parallels |

## Container
:::stapel
VM | Anwendung, Bibliotheken, **eigenes Betriebssystem**, Hypervisor
Container | Anwendung, Bibliotheken, **gemeinsamer Kernel** des Hosts
:::

Ein Container verpackt eine Anwendung mit allem, was sie braucht, aber ohne eigenes Betriebssystem. Deshalb startet er in Sekunden und ist klein. Eine VM ist stärker getrennt und kann ein ganz anderes Betriebssystem haben.

- **Docker:** Container bauen und starten. **Kubernetes:** viele Container verteilen, neu starten, skalieren
- **Image:** Vorlage, **Container:** laufende Instanz, **Volume:** Daten, die bleiben sollen

## Vorteile der Virtualisierung
Hardware besser ausgelastet, weniger Strom und Platz, neue Server in Minuten, Snapshots, Umzug im Betrieb (Live-Migration), alte Systeme weiter nutzbar, Tests getrennt vom Betrieb.

## Nachteile
Fällt der Host aus, fallen alle VMs aus (**Single Point of Failure**, darum Cluster). Leistungsfähige Hardware nötig, Lizenzen, mehr Know-how, Konkurrenz um Ressourcen.

**Dimensionieren:** Viel RAM und viele Kerne. RAM ist meist zuerst knapp, weil er sich schlecht überbuchen lässt.

> Falle: Ein **Snapshot** ist kein Backup. Er liegt auf demselben Speicher und wird mit der Zeit langsam und groß.
@karten
F: Unterschied Hypervisor Typ 1 und Typ 2, je ein Produkt?
A: Typ 1 läuft direkt auf der Hardware (ESXi, Hyper-V). Typ 2 läuft als Programm auf einem Betriebssystem (VirtualBox).
F: Unterschied Container und VM?
A: VM: eigenes Betriebssystem, stark getrennt, größer. Container: teilt sich den Kernel des Hosts, klein, startet in Sekunden.
F: Nenne drei Vorteile von Virtualisierung.
A: Bessere Auslastung und weniger Strom, schnelle Bereitstellung, Snapshots und Live-Migration, Trennung der Systeme
F: Nenne zwei Nachteile von Virtualisierung.
A: Host ist Single Point of Failure, leistungsstarke Hardware und Know-how nötig, VMs konkurrieren um Ressourcen
F: Warum ist ein Snapshot kein Backup?
A: Er liegt auf demselben Speicher wie die VM und hängt von der Originaldatei ab. Fällt der Speicher aus, ist beides weg.
F: Was macht Kubernetes?
A: Es verteilt Container auf mehrere Hosts, überwacht sie, startet sie bei Fehlern neu und skaliert sie.
F: Was ist Live-Migration?
A: Eine laufende VM zieht ohne spürbare Unterbrechung auf einen anderen Host um. Nötig ist meist gemeinsamer Speicher.
@fragen
? Ein Entwickler testet am Laptop kurz ein Linux unter Windows. Was passt?
+ Hypervisor Typ 2
- Hypervisor Typ 1 im Cluster
- ein zweiter Server
- ein SAN
= Typ 2 läuft als normales Programm neben Windows.
? Zehn Microservices sollen schnell starten und leicht skalieren. Was nimmst du?
+ Container
- zehn physische Server
- zehn VMs mit je eigenem Windows
- JBOD
= Container sind klein, starten in Sekunden und lassen sich vervielfachen.
? Du musst eine alte Anwendung betreiben, die nur unter Windows Server 2012 läuft. Der Host ist Linux. Was geht?
+ eine VM mit Windows Server 2012
- ein Container auf dem Linux-Host
- nur ein eigener physischer Server
- gar nichts
= Container teilen sich den Kernel des Hosts, unter Linux läuft kein Windows-Container. Weil es keine Updates mehr gibt, gehört die VM in ein abgeschottetes Netz.
? Welche Ressource begrenzt meist zuerst die Zahl der VMs?
+ Arbeitsspeicher
- Grafikkarte
- Netzwerkkabel
- Gehäusegröße
= CPU-Zeit lässt sich gut teilen, belegter RAM kaum.
? Welche Aussagen zu Containern stimmen? (zwei Antworten)
+ Sie nutzen den Kernel des Hosts.
+ Daten gehen beim Löschen verloren, wenn kein Volume genutzt wird.
- Jeder Container hat ein eigenes BIOS.
- Sie sind stärker getrennt als VMs.
- Sie laufen nur in der Cloud.
= Der gemeinsame Kernel macht sie leicht, aber auch weniger isoliert.

@thema energie | USV, Netzteil und Stromkosten | ga1
@radar S23 W23 S25 S26
@kurz USV-Klassen, Laufzeit, passendes Netzteil und Jahreskosten.
@rechnen usv netzteil strom
@text
## USV-Klassen
| Klasse | Name | Umschaltzeit | Schützt vor |
|---|---|---|---|
| **VFD** | Offline / Standby | 4 bis 10 ms | Stromausfall |
| **VI** | Line-Interactive | 2 bis 4 ms | Ausfall, Über- und Unterspannung |
| **VFI** | Online / Doppelwandler | keine | allem, auch Frequenzschwankungen |

**VFI** heißt: Ausgang unabhängig von Spannung und Frequenz des Netzes. Der Strom läuft immer über Gleich- und Wechselrichter. Vorteil: keine Umschaltzeit. Nachteil: teurer, geringerer Wirkungsgrad, mehr Wärme. Für Server ist das trotzdem erste Wahl.

Die USV überbrückt Minuten: Zeit zum geordneten Herunterfahren oder bis das **Notstromaggregat** läuft.

## Rechnen
**P = U × I** (Leistung in Watt), **W = P × t** (Energie in Wh)

**Laufzeit:** 48 V × 9 Ah = 432 Wh. Bei 85 % Wirkungsgrad und 600 W Last: 432 × 0,85 / 600 = 0,612 h = **36 min**

**Netzteil:** Summe der Bauteile × Puffer ÷ Wirkungsgrad, dann nächste Größe nehmen.

**Stromkosten im Jahr:** kW × 24 h × 365 × Preis. Ein Server mit 400 W bei 0,35 €/kWh: 0,4 × 8.760 × 0,35 = **1.226,40 €**

## Scheinleistung
USVs werden in **VA** angegeben, Geräte in **W**. W = VA × Leistungsfaktor. 1.000 VA bei Faktor 0,9 sind 900 W.

## Dimensionieren
- Nur Wichtiges anschließen, kein Drucker
- Zwei Netzteile pro Server an zwei Stromkreise, eines davon über die USV
- Akkus alle 3 bis 5 Jahre tauschen und testen
- Die USV meldet per Netzwerk an den Server, wann er herunterfahren soll

> Merke: **Wirkungsgrad** 90 % heißt: Aus der Steckdose kommt mehr, als hinten ankommt. Der Rest ist Wärme, die gekühlt werden muss.
@karten
F: Nenne die drei USV-Klassen mit ihrer Bauart.
A: VFD: Offline. VI: Line-Interactive. VFI: Online mit Doppelwandler.
F: Vor- und Nachteile einer Online-USV?
A: Vorteile: keine Umschaltzeit, filtert alle Netzstörungen. Nachteile: teurer, geringerer Wirkungsgrad, mehr Abwärme.
F: Was bedeutet VFI?
A: Voltage and Frequency Independent: Der Ausgang ist unabhängig von Spannung und Frequenz des Stromnetzes.
F: Formel für elektrische Leistung und Energie?
A: P = U × I in Watt, W = P × t in Wattstunden
F: Unterschied VA und W bei einer USV?
A: VA ist die Scheinleistung, W die nutzbare Wirkleistung. W = VA × Leistungsfaktor.
F: Wie berechnest du die nötige Netzteilleistung?
A: Leistung aller Bauteile addieren, Puffer aufschlagen, durch den Wirkungsgrad teilen, auf die nächste Größe aufrunden
F: Wie viele kWh verbraucht ein Gerät mit 100 W im Jahr bei Dauerbetrieb?
A: 0,1 kW × 8.760 h = 876 kWh
@fragen
? Ein Server reagiert empfindlich auf jede Unterbrechung und auf Frequenzschwankungen. Welche USV?
+ VFI
- VFD
- VI
- Steckdosenleiste mit Überspannungsschutz
= Nur die Online-USV hat keine Umschaltzeit und entkoppelt die Frequenz.
?# Drei Server mit je 500 W laufen durchgehend. Wie viele kWh sind das im Jahr (365 Tage)?
+ 13140 | kWh
= 1,5 kW × 8.760 h = 13.140 kWh.
?# Eine USV hält bei voller Ladung 40 Minuten. Das Notstromaggregat braucht 4 Minuten zum Anlaufen und soll starten, wenn danach noch 20 % Ladung übrig sind. Bei wie viel Prozent Ladung startet es?
+ 30 | %
= 4 von 40 Minuten sind 10 %. 20 % + 10 % = 30 %.
? Eine USV hat 1.500 VA und Leistungsfaktor 0,8. Wie viel Watt darfst du höchstens anschließen?
+ 1.200 W
- 1.500 W
- 1.875 W
- 800 W
= 1.500 × 0,8 = 1.200 W.
?~ Ordne die Klasse zu.
VFD => Offline-USV
VI => Line-Interactive
VFI => Online-USV
= Je mehr „Independent“, desto besser der Schutz. D steht für Dependent, abhängig.

@thema hardware | Server auswählen | ga1
@radar S22 W22 W24 W25 S26
@kurz Kerne, RAM, NVMe, Schnittstellen, und Einheiten sicher umrechnen.
@rechnen einheiten zahlen bild
@text
## Welcher Server wofür?
| Aufgabe | Worauf es ankommt |
|---|---|
| Virtualisierung | sehr viel RAM, viele Kerne, schnelles Netz |
| Datenbank | viel RAM (Cache), schnelle NVMe-SSDs, hoher Takt |
| Dateiserver | viel Speicher, RAID 6, gutes Netz |
| Webserver | viele kleine Anfragen, mehrere Kerne, eher mehrere Server |
| Backup | große Platten, hoher Durchsatz |

> Prüfung: Begründe die Wahl immer mit **zwei Werten aus der Tabelle** und der Anforderung: „24 Kerne und 256 GiB RAM, damit mehrere VMs gleichzeitig laufen.“

## Arbeitsspeicher
- **DDR5-4800:** 4.800 Millionen Übertragungen pro Sekunde
- Datenrate = Übertragungen × 8 Byte (64 Bit): 4.800 × 8 = 38.400 MB/s = **38,4 GB/s** je Modul
- **CL** (CAS Latency): Wartezeit in Takten, kleiner ist besser
- **ECC:** korrigiert Bitfehler, Pflicht in Servern. **Registered:** mehr Module möglich

## Datenträger
| | Tempo | Anschluss | Einsatz |
|---|---|---|---|
| HDD | rund 200 MB/s | SATA, SAS | Masse, Backup |
| SATA-SSD | rund 550 MB/s | SATA | Arbeitsplatz |
| NVMe-SSD | 3.000 bis 14.000 MB/s | PCIe | Datenbank, VMs |

**IOPS** zählen Zugriffe pro Sekunde. Für Datenbanken wichtiger als MB/s. **S.M.A.R.T.** warnt vor dem Ausfall.

## RAM zu 90 % belegt, was tun?
RAM erweitern, Dienste auslagern, Speicherlecks suchen, Anwendungen anpassen. Die Auslagerungsdatei hilft nur kurz, weil sie viel langsamer ist.

## Einheiten
| Dezimal | Binär |
|---|---|
| 1 KB = 1.000 Byte | 1 KiB = 1.024 Byte |
| 1 GB = 1.000³ | 1 GiB = 1.024³ |
| 1 TB = 1.000⁴ | 1 TiB = 1.024⁴ |

**Bits für Adressen:** 1 TiB = 2^40 Byte. Um sie einzeln anzusprechen, brauchst du 40 Bit.
@karten
F: Worauf achtest du bei einem Virtualisierungsserver?
A: Viel RAM, viele Kerne, schneller gemeinsamer Speicher, mehrere schnelle Netzwerkkarten, redundante Netzteile
F: Warum sind NVMe-SSDs schneller als SATA-SSDs?
A: Sie hängen direkt an PCIe und nutzen viele parallele Warteschlangen. SATA ist auf rund 600 MB/s begrenzt.
F: Wie berechnest du die Datenrate eines DDR-Moduls?
A: Übertragungen pro Sekunde × 8 Byte. DDR4-3200: 3.200 × 8 = 25.600 MB/s = 25,6 GB/s
F: Was sind IOPS?
A: Lese- und Schreibzugriffe pro Sekunde. Entscheidend bei vielen kleinen Zugriffen wie in Datenbanken.
F: Der Arbeitsspeicher ist zu 91 % belegt. Nenne drei Maßnahmen.
A: RAM erweitern, speicherhungrige Dienste auslagern, auf Memory Leaks prüfen, Anwendungen anpassen
F: Wie viele Bit brauchst du, um 16 TiB byteweise zu adressieren?
A: 16 TiB = 2^4 × 2^40 = 2^44 Byte, also **44 Bit**
F: Was ist ein Memory Leak?
A: Ein Programm gibt belegten Speicher nicht wieder frei. Der Verbrauch steigt, bis das System langsam wird oder abstürzt.
@fragen
?# Wie hoch ist die Datenrate von DDR4-3200 in GB/s?
+ 25,6 | GB/s
= 3.200 Millionen × 8 Byte = 25.600 MB/s = 25,6 GB/s.
? Welcher Server passt für 15 virtuelle Maschinen?
+ 32 Kerne, 512 GiB RAM, 2 × 25 GbE
- 8 Kerne mit 5 GHz, 32 GiB RAM, 2 × 1 GbE
- 16 Kerne, 64 GiB RAM, 48 TB HDD
- 4 Kerne, 128 GiB RAM, 1 × 1 GbE
= VMs brauchen zuerst RAM, dann Kerne. 512 GiB geben jeder VM Luft.
?# Wie viele MiB sind 5 GiB?
+ 5120 | MiB
= 5 × 1.024 = 5.120.
? Eine Datenbank wird bei vielen kleinen Zugriffen langsam. Welcher Wert des Datenträgers ist entscheidend?
+ IOPS
- Kapazität
- Drehzahl des Lüfters
- maximale Datenrate beim Lesen großer Dateien
= Viele kleine Zugriffe: Zugriffe pro Sekunde zählen, nicht MB/s.
? Warum ist eine Auslagerungsdatei kein Ersatz für mehr RAM?
+ Der Datenträger ist um ein Vielfaches langsamer als RAM.
- Sie ist auf 1 GiB begrenzt.
- Windows kennt keine Auslagerungsdatei.
- Sie wird beim Neustart verschlüsselt.
= Das System läuft weiter, wird aber zäh. Als Notlösung in Ordnung.
