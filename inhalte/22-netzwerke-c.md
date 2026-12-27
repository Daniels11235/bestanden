@thema kabel | Kabel, Glasfaser und PoE | ga2
@radar W21 S23 W23 W24 W25
@kurz Kupfer oder LWL, SFP-Module, strukturierte Verkabelung, Strom übers Netzwerkkabel.
@rechnen poe
@text
## Kupfer oder Glasfaser?
| | Kupfer (Twisted Pair) | Glasfaser (LWL) |
|---|---|---|
| Reichweite | 100 m | Multimode bis einige 100 m, Singlemode viele km |
| Datenrate | bis 10 Gbit/s üblich | 10 bis 400 Gbit/s |
| Störungen | empfindlich, Schirmung nötig | unempfindlich gegen elektromagnetische Felder |
| Strom | PoE möglich | leitet keinen Strom |
| Preis | günstig | teurer, Spleißen braucht Können |

**Zwischen Gebäuden immer LWL:** Reichweite, dazu galvanische Trennung. Zwei Gebäude können unterschiedliches Erdpotenzial haben, über Kupfer flösse ein Ausgleichsstrom. Und bei Blitzschlag leitet Glas nichts weiter.

## Kabelklassen
Cat 5e bis 1 Gbit/s, **Cat 6A** und **Cat 7** bis 10 Gbit/s auf 100 m. Schirmung liest du so: `S/FTP` = Geflecht außen, Folie um jedes Paar.

## Strukturierte Verkabelung
- **Primär:** zwischen Gebäuden (LWL)
- **Sekundär:** zwischen Etagen (meist LWL)
- **Tertiär:** Etagenverteiler bis zur Dose (Kupfer, 90 m fest plus 10 m Patchkabel)

## SFP-Module
Einschübe am Switch, mit denen du Glasfaser anschließt. **SFP** bis 1 Gbit/s, **SFP+** bis 10, **SFP28** bis 25, **QSFP28** bis 100 Gbit/s.

Kein Link? Prüf der Reihe nach:
1. Sende- und Empfangsfaser vertauscht (auf **einer** Seite drehen)
2. Module mit verschiedener Wellenlänge oder Fasertyp
3. Stecker verschmutzt oder Modul defekt
4. Konfiguration liegt nach dem Switch-Tausch auf dem falschen Port

## Power over Ethernet
| Standard | Leistung am Port | Beispiel |
|---|---|---|
| 802.3af (PoE) | 15,4 W | Telefon |
| 802.3at (PoE+) | 30 W | Access Point |
| 802.3bt (PoE++) | 60 oder 90 W | Kamera mit Heizung, Display |

Zwei Dinge prüfen: Leistung **pro Port** und das **Gesamtbudget** des Switches. Und an den Uplink denken: Acht Access Points brauchen mindestens neun Ports.
@karten
F: Nenne drei Gründe für Glasfaser zwischen zwei Gebäuden.
A: Reichweite über 100 m. Galvanische Trennung, kein Ausgleichsstrom und kein Weiterleiten von Blitzschlag. Unempfindlich gegen elektromagnetische Störungen.
F: Maximale Länge einer Kupferstrecke nach strukturierter Verkabelung?
A: 100 m gesamt: 90 m fest verlegt plus 10 m Patchkabel
F: Unterschied Multimode und Singlemode?
A: Multimode: dickerer Kern, viele Lichtwege, kurze Strecken, günstigere Technik. Singlemode: ein Lichtweg, viele Kilometer.
F: Unterschied SFP und SFP+?
A: SFP bis 1 Gbit/s, SFP+ bis 10 Gbit/s
F: Was beschreiben Primär-, Sekundär- und Tertiärverkabelung?
A: Primär: zwischen Gebäuden. Sekundär: zwischen Stockwerken. Tertiär: vom Etagenverteiler zur Anschlussdose.
F: Welche PoE-Leistung liefern 802.3af, at und bt pro Port?
A: af: 15,4 W, at: 30 W, bt: 60 oder 90 W
F: Nach dem Einstecken eines neuen SFP-Moduls gibt es keinen Link. Nenne drei Ursachen.
A: Sende- und Empfangsfaser vertauscht, Wellenlänge oder Fasertyp passt nicht, Stecker verschmutzt oder Modul defekt
@fragen
? Zwei Hallen liegen 150 m auseinander und sollen mit 10 Gbit/s verbunden werden. Was nimmst du?
+ Glasfaser mit SFP+-Modulen
- Cat 7 mit PoE
- Cat 5e mit einem Repeater
- WLAN mit 2,4 GHz
= Kupfer endet bei 100 m. Glasfaser schafft Strecke und Tempo und trennt die Gebäude elektrisch.
? Ein Switch hat 8 PoE-Ports mit 124 W Budget. Du brauchst 8 Access Points zu je 17,9 W. Was ist das Problem? (zwei Antworten)
+ Das Budget reicht nicht, nötig sind 143,2 W.
+ Es bleibt kein Port für den Uplink.
- 17,9 W kann PoE grundsätzlich nicht liefern.
- Access Points brauchen immer eigene Netzteile.
- Der Switch darf nur Telefone versorgen.
= 8 × 17,9 W = 143,2 W. Und acht Geräte plus Uplink brauchen neun Ports.
? Was ist bei Glasfaser anders als bei Kupfer?
+ Sie überträgt keinen Strom und stört sich nicht an Magnetfeldern.
- Sie ist wie Kupfer auf 100 m begrenzt, überträgt aber schneller.
- Sie überträgt nur in eine Richtung, der Rückweg braucht Kupfer.
- Sie versorgt Geräte per PoE mit mehr Leistung als ein Kupferkabel.
= Licht statt Strom. PoE ist deshalb unmöglich, dafür gibt es keine Störungen durch Motoren oder Leitungen.
?~ Ordne die Verkabelungsbereiche zu.
Zwischen zwei Gebäuden => Primär
Zwischen Erdgeschoss und 3. Stock => Sekundär
Etagenverteiler zur Dose im Büro => Tertiär
= Von außen nach innen: Gelände, Gebäude, Etage.

@thema internet | Internetanbindung und Bandbreite | ga2
@radar S22 W22 S25 W25
@kurz Anschlussarten vergleichen, Übertragungsdauer rechnen, Ausfälle abfangen.
@rechnen dauer kette sla
@text
## Technologien
| | Stärke | Schwäche |
|---|---|---|
| ADSL, VDSL | fast überall | Upload klein, Tempo sinkt mit der Entfernung |
| Kabel (DOCSIS) | hoher Download | Shared Medium, Upload oft klein |
| FTTH (GPON) | schnell, geringe Latenz | noch nicht überall, GPON ist geteilt |
| LTE, 5G | schnell da, gute Reserve | geteilt, schwankt, oft CGNAT |
| Satellit | auch im Nirgendwo | Latenz, Wetter |

**Shared Medium** heißt: Alle Kunden im Segment teilen sich die Leitung. Abends oder zu Bürozeiten kann es langsam werden.

**Symmetrisch** heißt gleicher Upload und Download. Firmen brauchen Upload: für Backup in die Cloud, Videokonferenzen, eigene Server und VPN.

## Business statt Privat
Feste öffentliche IP, garantierte Verfügbarkeit (SLA), schnelle Entstörung, eigene Hotline.

## Übertragungsdauer rechnen
Zeit = Datenmenge in Bit ÷ Bandbreite in bit/s

15 GiB mit 10 % Overhead über 250 Mbit/s:
1. 15 × 1.024³ × 8 = 128.849.018.880 bit
2. × 1,1 = 141.733.920.768 bit
3. ÷ 250.000.000 = 566,9 s = **9 min 27 s**

> Falle: Drei Fehler kosten hier Punkte: Byte und Bit verwechselt (× 8), GiB mit 1.000 statt 1.024 gerechnet, Overhead vergessen. Mbit/s rechnet immer mit 1.000.000.

## Zwei Leitungen
Redundanz wirkt nur, wenn beide **unabhängig** sind: andere Technik, anderer Provider, anderer Weg ins Haus. Zwei Leitungen mit je 99 % kommen zusammen auf 1 − 0,01 × 0,01 = **99,99 %**.

**Latenz** ist die Verzögerung zwischen Senden und Empfangen. Sie wächst mit Strecke, Zahl der Geräte und Auslastung. Viele kleine Anfragen, etwa an eine Datenbank, leiden darunter stärker als ein großer Download.
@karten
F: Was bedeutet Shared Medium beim Internetanschluss?
A: Mehrere Kunden teilen sich die Bandbreite im Segment. Bei starker Nutzung durch andere sinkt die eigene Geschwindigkeit.
F: Nenne drei Vorteile eines Business-Anschlusses.
A: Feste öffentliche IP-Adresse, garantierte Verfügbarkeit per SLA, schnellere Entstörung mit eigener Hotline
F: Formel für die Übertragungsdauer?
A: Datenmenge in Bit (Byte × 8), mal Overhead, geteilt durch Bandbreite in bit/s
F: Rechnet man GiB und Mbit/s mit 1.000 oder 1.024?
A: GiB mit 1.024³ Byte. Mbit/s mit 1.000.000 bit/s.
F: Warum ist LTE oft nur als Reserve geeignet?
A: Schwankende Bandbreite, geteilt mit anderen, oft nur private IPv4 über CGNAT, damit keine eingehenden Verbindungen
F: Was ist Latenz, und wodurch steigt sie?
A: Die Zeit zwischen Senden und Empfangen. Sie steigt mit Entfernung, Zahl der Netzwerkgeräte und Überlast (Warteschlangen).
F: Worauf achtest du bei einer zweiten Internetleitung?
A: Sie muss unabhängig sein: andere Technik, anderer Anbieter, andere Trasse. Sonst fallen beide gemeinsam aus.
@fragen
?# Wie viele Sekunden dauert die Übertragung von 2 GiB über 100 Mbit/s ohne Overhead? (auf ganze Sekunden runden)
+ 172 | s | 1
= 2 × 1.024³ × 8 = 17.179.869.184 bit. Geteilt durch 100.000.000 bit/s ergibt 171,8 s.
? Eine Firma sichert nachts große Datenmengen in die Cloud. Welcher Wert ist entscheidend?
+ der Upload
- der Download
- die Latenz
- die Zahl der IP-Adressen
= Beim Hochladen zählt der Upload. ADSL ist dafür meist ungeeignet.
?# Zwei unabhängige Leitungen haben je 98 % Verfügbarkeit. Wie viel Prozent erreichen sie zusammen?
+ 99,96 | %
= 1 − 0,02 × 0,02 = 1 − 0,0004 = 0,9996.
? Zwei DSL-Anschlüsse verschiedener Anbieter kommen über dasselbe Kabel ins Haus. Was gilt?
+ Ein Bagger kann beide auf einmal trennen, echte Redundanz fehlt.
- Zwei Anbieter reichen immer für Redundanz.
- Die Verfügbarkeit verdoppelt sich.
- DSL ist grundsätzlich ausfallsicher.
= Unabhängig heißt auch: anderer Weg, besser andere Technik wie Glasfaser plus LTE.
? Welcher Vorgang leidet am stärksten unter hoher Latenz?
+ viele kleine Datenbankabfragen nacheinander
- ein einzelner großer Download
- das Abspielen eines gepufferten Videos
- ein nächtliches Backup in einer Datei
= Jede Abfrage wartet einmal auf Hin- und Rückweg. Bei Tausenden Abfragen summiert sich das.

@thema tcp | TCP, UDP und MQTT | ga2
@radar W22 W23 S25
@kurz Zuverlässig oder schnell, der Handshake und Telemetrie mit MQTT.
@text
| | TCP | UDP |
|---|---|---|
| Verbindung | ja, mit Handshake | nein |
| Sicherheit | bestätigt, wiederholt, sortiert | keine Garantie |
| Tempo | mehr Overhead | schnell, wenig Overhead |
| Für | Web, Mail, Dateien, Datenbank | Telefonie, Video, DNS, DHCP, Spiele |

Bei Sprache ist ein verlorenes Paket egal, ein verspätetes stört. Deshalb UDP.

## Verbindungsaufbau
:::folge Client | Server
> SYN: Ich möchte reden
< SYN, ACK: Gern, ich auch
> ACK: Los geht's
:::

Ein **SYN-Flood** nutzt das aus: Der Angreifer schickt massenhaft SYN und antwortet nie. Der Server hält halb offene Verbindungen, bis nichts mehr geht.

## Ports
Ein Port führt zur richtigen Anwendung auf dem Gerät. **0 bis 1023** sind fest vergeben, **1024 bis 49151** registriert, darüber dynamisch. IP-Adresse, Port und Protokoll zusammen heißen **Socket**.

## MQTT für Sensoren
Leichtgewichtiges Protokoll nach dem Prinzip **Publish/Subscribe**:

:::kette
Sensor | Publisher
Broker | verteilt nach Topic
Anzeige, Regelung | Subscriber
:::

Sensoren und Empfänger kennen sich nicht, nur den **Broker**. MQTT läuft über **TCP** (Port 1883, mit TLS 8883), weil eine dauerhafte, zuverlässige Verbindung zum Broker nötig ist.

**QoS 0:** höchstens einmal, für häufige Messwerte. **QoS 1:** mindestens einmal, für Schaltbefehle. **QoS 2:** genau einmal, am aufwendigsten.
@karten
F: Drei Unterschiede zwischen TCP und UDP?
A: TCP baut eine Verbindung auf, bestätigt den Empfang und hält die Reihenfolge ein. UDP sendet einfach los, ist schneller und hat weniger Overhead.
F: Beschreibe den Drei-Wege-Handshake.
A: Client sendet SYN, Server antwortet SYN-ACK, Client bestätigt mit ACK. Dann steht die Verbindung.
F: Warum nutzt VoIP UDP?
A: Verspätete Pakete sind bei Sprache wertlos. Wiederholungen würden mehr stören als kleine Lücken.
F: Was ist ein SYN-Flood?
A: Ein DoS-Angriff mit massenhaft SYN-Paketen ohne abschließendes ACK. Halb offene Verbindungen verbrauchen die Ressourcen des Servers.
F: Welche Rollen gibt es bei MQTT?
A: Publisher sendet Nachrichten zu einem Topic, Broker nimmt sie an und verteilt sie, Subscriber hat das Topic abonniert.
F: Was bedeuten die QoS-Stufen 0, 1 und 2 bei MQTT?
A: 0: höchstens einmal, keine Bestätigung. 1: mindestens einmal, Duplikate möglich. 2: genau einmal.
@fragen
?> Bringe den TCP-Verbindungsaufbau in die richtige Reihenfolge.
1. SYN vom Client
2. SYN-ACK vom Server
3. ACK vom Client
4. Übertragung der Daten
= Drei Schritte, dann Daten. Beendet wird mit FIN und ACK.
? Welche Anwendungen nutzen typischerweise UDP? (zwei Antworten)
+ DHCP
+ Sprachübertragung mit RTP
- Dateiübertragung mit SFTP
- Webseiten mit HTTP/1.1
- E-Mail mit SMTP
= DHCP braucht Broadcasts, RTP braucht Tempo. Dateien, Web und Mail brauchen Vollständigkeit. HTTP/3 läuft übrigens über QUIC und damit UDP.
? Welche Aussage zu MQTT stimmt?
+ Der Broker entkoppelt Sender und Empfänger.
- Jeder Sensor muss alle Empfänger kennen.
- MQTT nutzt Broadcasts im LAN.
- MQTT ist ein Routingprotokoll.
= Beide Seiten kennen nur den Broker und das Topic.
?# 500 Sensoren senden jede Minute je 66 Byte. Wie viel kbit/s sind das im Schnitt?
+ 4,4 | kbit/s
= 500 × 66 = 33.000 Byte pro Minute, das sind 550 Byte/s × 8 = 4.400 bit/s.

@thema voip | VoIP, Video und QoS | ga2
@radar W21 W22 S24 W25
@kurz Bandbreite berechnen, Sprache bevorzugen, Aussetzer verstehen.
@rechnen voip
@text
Bei **VoIP** baut **SIP** das Gespräch auf (Port 5060, verschlüsselt 5061), **RTP** überträgt die Sprache (UDP, verschlüsselt als SRTP). Der **Codec** wandelt Sprache in Daten: G.711 braucht 64 kbit/s, G.729 nur 8 kbit/s bei etwas schlechterem Klang.

## Bandbreite rechnen
Gespräche × Codec-Rate × Overhead.

15 externe Gespräche mit 64 kbit/s und 10 % Overhead: 15 × 64 × 1,1 = **1.056 kbit/s** je Richtung.

Bei Video immer getrennt nach **Upload und Download** rechnen: Ein Teilnehmer sendet ein Bild, empfängt aber viele.

## Was die Qualität stört
| Wert | Bedeutung | Ziel |
|---|---|---|
| Latenz | Verzögerung | unter 150 ms |
| Jitter | Schwankung der Verzögerung | unter 30 ms |
| Paketverlust | Lücken | unter 1 % |

Ein **Jitter-Buffer** sammelt kurz Pakete und gibt sie gleichmäßig aus.

## Quality of Service
**QoS** bevorzugt Echtzeitdaten, wenn es eng wird. Auf Schicht 2 über die Priorität im VLAN-Tag (802.1p), auf Schicht 3 über **DSCP** im IP-Header. QoS schafft keine Bandbreite, es verteilt nur Vorrang.

## Eigenes Voice-VLAN
- Sprache lässt sich gezielt priorisieren
- Telefone sind vor Angriffen aus dem Datennetz geschützt
- Fehler lassen sich leichter eingrenzen
- Neue Telefone bekommen per DHCP automatisch die richtigen Einstellungen

> Falle: Fax über VoIP ist unzuverlässig. Sprach-Codecs überspielen Verluste, ein Fax bricht bei fehlenden Daten ab. Besser T.38 oder E-Mail.
@karten
F: Aufgaben von SIP und RTP?
A: SIP: Gespräche aufbauen, steuern und beenden. RTP: die Sprachdaten übertragen.
F: Was ist Jitter, und was hilft dagegen?
A: Schwankende Laufzeit der Pakete. Hilfe: Jitter-Buffer und QoS.
F: Was bewirkt QoS?
A: Echtzeitverkehr wie Sprache wird bei Engpässen bevorzugt behandelt. Weniger Aussetzer, aber nicht mehr Bandbreite.
F: Nenne drei Gründe für ein eigenes Voice-VLAN.
A: Gezielte Priorisierung, Schutz vor Angriffen aus dem Datennetz, einfachere Fehlersuche und Erweiterung
F: Wie viel Nutzbandbreite braucht ein Gespräch mit G.711?
A: 64 kbit/s je Richtung, plus Overhead (in der Praxis rund 80 bis 100 kbit/s)
F: Warum funktioniert Fax über VoIP oft nicht?
A: Codecs sind auf Sprache optimiert. Verlorene oder veränderte Daten hört man nicht, beim Fax führen sie zum Abbruch.
@fragen
?# 20 gleichzeitige Gespräche, 80 kbit/s je Richtung, 15 % Overhead. Wie viele kbit/s je Richtung?
+ 1840 | kbit/s
= 20 × 80 = 1.600 kbit/s, × 1,15 = 1.840 kbit/s.
? Die Sprache klingt abgehackt, sobald jemand große Dateien lädt. Was hilft am ehesten?
+ QoS einrichten und Sprachpakete bevorzugen
- den Codec auf eine höhere Datenrate stellen
- TCP statt UDP für die Sprache nutzen
- die Lease-Zeit verkürzen
= Der Download verdrängt die Sprachpakete. QoS gibt ihnen Vorrang.
? Welche Aussage zu QoS stimmt?
+ Es regelt den Vorrang bei Engpässen.
- Es erhöht die Bandbreite der Leitung.
- Es verschlüsselt Gespräche.
- Es wirkt automatisch im gesamten Internet.
= Außerhalb des eigenen Netzes werden Markierungen meist ignoriert.
?~ Ordne die Begriffe zu.
SIP => Gesprächsaufbau
RTP => Transport der Sprache
Codec => Umwandlung in Daten
DSCP => Priorität im IP-Header
= SIP klingelt, RTP spricht.

@thema monitoring | Monitoring und SIEM | ga2
@radar W21 W25 S26
@kurz SNMP, Traps, Schwellwerte und was man aus Logs macht.
@text
Monitoring zeigt Probleme, bevor Nutzer anrufen.

## SNMP
:::folge Manager (Monitoring) | Agent (Switch, Server)
> GET: Wie warm bist du? (UDP 161)
< RESPONSE: 48 Grad
= Schwellwert überschritten
< TRAP: Lüfter ausgefallen! (UDP 162)
:::

- **MIB:** Verzeichnis, was ein Gerät liefern kann. **OID:** Nummer eines einzelnen Werts
- **Polling** (GET) fragt regelmäßig. Zwischen zwei Abfragen bleibt ein Ausfall unbemerkt
- **Trap** meldet das Gerät sofort von sich aus
- **SNMPv3** verschlüsselt und meldet sich an. v1 und v2c schicken den Community-String im Klartext

## Was überwachen?
| Gerät | Werte |
|---|---|
| Server | CPU, RAM, Plattenplatz, Dienste, Temperatur, S.M.A.R.T. |
| Switch | Port up/down, Auslastung, Fehler, PoE-Leistung |
| USV | Ladung, Last, Restlaufzeit |
| Datenbank | Antwortzeiten, Verbindungen, Wachstum, Replikation |

Zu jedem Wert gehört ein **Schwellwert** und eine **Reaktion**: Wer wird wie benachrichtigt? Ohne sinnvolle Schwellen kommen zu viele Meldungen, und niemand liest sie mehr.

## Logs und SIEM
**Syslog** sammelt Meldungen zentral. Ein **SIEM** wertet Logs vieler Systeme gemeinsam aus und erkennt Muster, zum Beispiel 200 fehlgeschlagene Anmeldungen und dann eine erfolgreiche. Voraussetzung: Alle Geräte haben dieselbe Uhrzeit (**NTP**).

## Mitschneiden
Ein **Monitoring-Port** (Port Mirroring, SPAN) kopiert den Verkehr anderer Ports auf einen Port, an dem ein Analysegerät mit Wireshark hängt.

> Merke: Nach dem Alarm kommt das Incident Management: Ticket, Priorität, 1st, 2nd oder 3rd Level, Lösung, Dokumentation.
@karten
F: Unterschied SNMP-GET und Trap?
A: GET: Der Manager fragt aktiv ab. Trap: Das Gerät meldet sich von selbst, sobald etwas passiert.
F: Nachteil von reinem Polling?
A: Man sieht nur den Wert zum Zeitpunkt der Abfrage. Ausfälle dazwischen werden erst bei der nächsten Abfrage bemerkt.
F: Was sind MIB und OID?
A: MIB: Beschreibung aller abfragbaren Werte eines Geräts. OID: eindeutige Nummer eines einzelnen Werts.
F: Warum SNMPv3 statt v2c?
A: v3 bietet Anmeldung und Verschlüsselung. Bei v2c geht der Community-String im Klartext durchs Netz.
F: Was leistet ein SIEM?
A: Es sammelt Logs vieler Systeme, verknüpft sie und schlägt bei verdächtigen Mustern Alarm.
F: Was macht ein Monitoring-Port (SPAN)?
A: Er bekommt eine Kopie des Verkehrs anderer Ports, damit man ihn mit einem Analysewerkzeug untersuchen kann.
F: Warum ist NTP für die Loganalyse wichtig?
A: Nur mit gleicher Uhrzeit lassen sich Ereignisse verschiedener Geräte in die richtige Reihenfolge bringen.
@fragen
? Ein Lüfter fällt um 10:01 Uhr aus. Das Monitoring fragt alle 15 Minuten ab, Meldung um 10:15. Wie geht es schneller?
+ mit SNMP-Traps
- mit einer längeren Lease-Zeit
- mit Port Mirroring
- mit einem größeren Abfrageabstand
= Ein Trap kommt sofort vom Gerät. Oft kombiniert man beides.
? Welcher Datentyp passt zum Monitoringwert „Port ist aktiv“?
+ Boolean
- Integer
- Float
- String
= Es gibt nur ja oder nein. Geschwindigkeit wäre Integer, Systemlast Float, Standort String.
? Das Monitoring schickt täglich 400 Mails, niemand reagiert mehr. Was ist sinnvoll?
+ Schwellwerte anpassen und Meldungen nach Dringlichkeit trennen
- das Monitoring abschalten
- alle Mails an einen Kollegen weiterleiten
- die Abfragen häufiger machen
= Man nennt das Alarmmüdigkeit. Nur was eine Handlung auslöst, soll melden.
? Welche Ports nutzt SNMP?
+ UDP 161 für Abfragen, UDP 162 für Traps
- TCP 161 für Abfragen, TCP 162 für Traps
- TCP 22 für Abfragen, UDP 123 für Traps
- UDP 514 für Abfragen, UDP 161 für Traps
= UDP 514 gehört zu Syslog.

@thema fehlersuche | Fehlersuche im Netz | ga2
@radar W21 W22 W23 S24 W24 S26
@kurz ping, tracert, nslookup, Wireshark und ein Vorgehen, das immer klappt.
@text
Geh die Schichten von unten nach oben durch. Nach jedem Schritt weißt du, wo der Fehler **nicht** liegt.

1. **Link da?** Kabel, LED, WLAN, Port aktiv
2. **Eigene Adresse?** `ipconfig /all` oder `ip a`. 169.254 heißt kein DHCP
3. **Gateway erreichbar?** `ping 192.168.1.1`
4. **Internet per IP?** `ping 1.1.1.1`
5. **Name?** `nslookup www.firma.de`
6. **Dienst?** Port prüfen mit `Test-NetConnection srv -Port 443` oder `nc -zv srv 443`

Klappt 4, aber 5 nicht, ist es DNS. Klappt 3, aber 4 nicht, liegt es an Router, NAT oder Firewall.

## Werkzeuge
| Befehl (Windows / Linux) | Zeigt |
|---|---|
| `ping` | Erreichbarkeit und Laufzeit über ICMP |
| `tracert` / `traceroute` | jeden Router auf dem Weg |
| `nslookup` / `dig` | DNS-Antworten |
| `arp -a` / `ip neigh` | welche MAC zu welcher IP |
| `netstat -an` / `ss -tulpn` | offene Ports und Verbindungen |
| `route print` / `ip r` | Routingtabelle |

**Kein ping heißt nicht: Server aus.** Oft blockt eine Firewall ICMP, der Webdienst läuft trotzdem.

**traceroute** schickt Pakete mit TTL 1, 2, 3 und so weiter. Jeder Router zieht 1 ab und meldet sich, wenn 0 erreicht ist. Sternchen bedeuten: Dieser Router antwortet nicht, leitet aber vielleicht weiter.

## Mitschnitt lesen
- **Zeit:** Was kam zuerst? Eine Antwort nach dem Ping kann nicht seine Grundlage gewesen sein
- **Quelle und Ziel:** Wer ist der Client? Der mit dem hohen Port
- **Info:** DNS-Zeile mit `A` liefert IPv4, mit `AAAA` IPv6
- **TTL oder Hop Limit:** Start meist 64 oder 128. Differenz = Zahl der Router. Hop Limit 118 bei Start 128: **10** Router

## Typische Fälle
| Symptom | Ursache |
|---|---|
| per IP geht, per Name nicht | DNS |
| nur eigenes Netz erreichbar | Gateway fehlt oder falsch |
| nur 100 Mbit/s statt 1 Gbit/s | Port- oder Kartenkonfiguration, defektes Kabel (nur 2 statt 4 Paare) |
| zeitweise weg, Meldung „doppelte Adresse“ | IP-Konflikt |
| Webserver antwortet, aber „403“ oder leere Seite | Webserver-Konfiguration, Startdatei fehlt |
@karten
F: In welcher Reihenfolge suchst du einen Netzwerkfehler?
A: Von unten nach oben: Kabel und Link, eigene IP-Konfiguration, Gateway, Ziel per IP, Namensauflösung, Dienst und Port
F: ping auf eine IP geht, auf den Namen nicht. Wo liegt der Fehler?
A: In der Namensauflösung: falscher oder nicht erreichbarer DNS-Server oder fehlender Eintrag.
F: Ein Server antwortet nicht auf ping, die Webseite lädt aber. Warum?
A: ICMP wird durch eine Firewall oder am Server blockiert.
F: Wie funktioniert traceroute?
A: Es sendet Pakete mit steigender TTL. Jeder Router, bei dem sie 0 erreicht, meldet sich per ICMP. So entsteht die Liste des Wegs.
F: Eine ping-Antwort hat TTL 57. Wie viele Router lagen wahrscheinlich dazwischen?
A: Start war 64, also 64 − 57 = 7
F: Womit prüfst du, ob ein TCP-Port erreichbar ist?
A: Windows: `Test-NetConnection server -Port 443`. Linux: `nc -zv server 443`.
F: Was zeigt `arp -a`?
A: Die bekannten Zuordnungen von IP-Adressen zu MAC-Adressen im lokalen Netz.
F: Ein PC läuft nur mit 100 Mbit/s statt 1 Gbit/s. Nenne drei Ursachen.
A: Netzwerkkarte oder Switchport fest auf 100 Mbit/s, Autonegotiation gescheitert, Kabel mit nur zwei funktionierenden Adernpaaren
@fragen
?> Bringe die Schritte der Fehlersuche in eine sinnvolle Reihenfolge.
1. Kabel und Link-LED prüfen
2. Eigene IP-Konfiguration ansehen
3. Standardgateway anpingen
4. Öffentliche IP-Adresse anpingen
5. Namensauflösung testen
= Von Schicht 1 aufwärts. Jeder Schritt baut auf dem vorigen auf.
? `ping 8.8.8.8` klappt, `ping www.ihk.de` meldet „Host nicht gefunden“. Was prüfst du?
+ den eingetragenen DNS-Server
- das Netzwerkkabel
- die Default-Route
- den Switchport
= Wenn 8.8.8.8 antwortet, funktionieren Kabel, IP und Routing.
? Ein traceroute zeigt an Stelle 5 nur Sternchen, danach geht es normal weiter. Was bedeutet das?
+ Der Router an Stelle 5 beantwortet keine Anfragen, leitet aber weiter.
- Die Verbindung ist an Stelle 5 unterbrochen.
- Das Ziel ist ausgeschaltet.
- Dort sitzt ein Angreifer.
= Kämen dahinter keine Antworten mehr, wäre das etwas anderes.
?# Eine Echo-Antwort zeigt ein Hop Limit von 121. Der Absender startet mit 128. Wie viele Router lagen dazwischen?
+ 7
= Jeder Router zieht 1 ab: 128 − 121 = 7.
? Im Mitschnitt steht als Quelle 192.168.5.20:51544 und als Ziel 192.168.5.250:53. Was siehst du?
+ Ein Client stellt eine DNS-Anfrage.
- Ein DNS-Server antwortet.
- Ein DHCP-Server bietet eine Adresse an.
- Ein Webserver wird aufgerufen.
= Zielport 53 ist DNS, der hohe Quellport gehört dem Client.

@thema netzangriffe | Angriffe im Netzwerk | ga2
@radar S23 W24 W25 S26
@kurz ARP-Spoofing, Man-in-the-Middle, DNS-Spoofing, VLAN-Hopping und Gegenmittel.
@text
## ARP und seine Schwäche
ARP findet zur IP die MAC-Adresse: „Wer hat 192.168.12.254?“ (Broadcast), „Ich, meine MAC ist …“ (Unicast). Es gibt **keine Prüfung**, ob die Antwort stimmt.

## ARP-Spoofing (ARP-Poisoning)
Der Angreifer schickt falsche ARP-Antworten: „Die IP des Gateways gehört zu **meiner** MAC.“ Der PC glaubt es und schickt alles zum Angreifer. Der liest mit und leitet weiter: **Man-in-the-Middle**.

:::kette
PC | glaubt, die MAC des Gateways zu kennen
Angreifer | liest und ändert, leitet weiter
Gateway | merkt nichts
:::

**So erkennst du es im Mitschnitt:**
- Eine MAC-Adresse gehört plötzlich zu **zwei IP-Adressen**
- Wireshark meldet „duplicate use of … detected“
- Dasselbe Paket taucht zweimal auf, beim zweiten Mal mit der MAC des Angreifers als Absender

**Gegenmittel:** Dynamic ARP Inspection am Switch (zusammen mit DHCP Snooping), 802.1X, VLANs, verschlüsselte Protokolle wie TLS.

## Weitere Angriffe
| Angriff | Was passiert | Gegenmittel |
|---|---|---|
| DNS-Spoofing | falsche IP im DNS-Cache, Nutzer landet auf Kopie der Seite | DNSSEC, DoT/DoH, aktueller Server |
| Rogue DHCP | fremder Server verteilt falsches Gateway | DHCP Snooping |
| VLAN-Hopping | Angreifer springt über das native VLAN in ein anderes | natives VLAN ändern, Ports nicht automatisch zum Trunk werden lassen |
| MAC-Flooding | Tabelle des Switches läuft über, er sendet alles an alle | Port Security |
| DDoS | viele Geräte überlasten einen Dienst | Filter beim Provider, CDN, Lastverteilung |

## Hilft Port Security gegen ARP-Spoofing?
**Nicht unbedingt.** Port Security prüft, welche **MAC-Adresse** am Port hängt. Nutzt der Angreifer ein erlaubtes Gerät mit echter MAC, passt alles. Gefälscht ist nur der Inhalt der ARP-Antwort. Fremde Geräte hält Port Security aber ab.
@karten
F: Wie funktioniert ARP-Spoofing?
A: Der Angreifer sendet gefälschte ARP-Antworten und verknüpft seine MAC mit der IP des Gateways. Der Verkehr des Opfers läuft dann über ihn.
F: Woran erkennst du ARP-Spoofing in Wireshark?
A: Eine MAC-Adresse beansprucht mehrere IP-Adressen, es erscheint „duplicate use of IP detected“, Pakete tauchen doppelt mit anderer Absender-MAC auf.
F: Nenne zwei Schutzmaßnahmen gegen ARP-Spoofing.
A: Dynamic ARP Inspection mit DHCP Snooping, 802.1X. Verschlüsselung (TLS, VPN) macht das Mitlesen nutzlos.
F: Was ist ein Man-in-the-Middle-Angriff?
A: Der Angreifer sitzt unbemerkt zwischen zwei Partnern, liest mit und kann Daten verändern.
F: Was passiert bei MAC-Flooding?
A: Die MAC-Tabelle des Switches wird mit gefälschten Adressen gefüllt. Er kennt Ziele nicht mehr und sendet Frames an alle Ports.
F: Unterschied DoS und DDoS?
A: DoS kommt von einer Quelle, DDoS von vielen gleichzeitig (Botnetz). DDoS lässt sich nicht durch Sperren einer IP stoppen.
F: Schützt Port Security sicher vor ARP-Spoofing?
A: Nein. Sie prüft nur die MAC am Port, nicht den Inhalt der ARP-Pakete. Ein erlaubtes Gerät kann trotzdem spoofen.
@fragen
? Im ARP-Cache des PCs haben 192.168.1.1 und 192.168.1.77 dieselbe MAC-Adresse. Was liegt nahe?
+ ARP-Spoofing durch das Gerät 192.168.1.77
- ein defekter DHCP-Server
- eine falsche Subnetzmaske
- ein ausgefallenes Gateway
= 192.168.1.1 ist das Gateway. Das andere Gerät gibt sich als Gateway aus.
? Welche Switch-Funktion verwirft gefälschte ARP-Antworten?
+ Dynamic ARP Inspection
- Spanning Tree
- Link Aggregation
- Port Mirroring
= Sie vergleicht ARP-Pakete mit der Liste aus DHCP Snooping.
?~ Ordne Angriff und Gegenmittel zu.
Rogue DHCP => DHCP Snooping
MAC-Flooding => Port Security
DNS-Spoofing => DNSSEC
ARP-Spoofing => Dynamic ARP Inspection
= Für jeden Angriff auf Schicht 2 gibt es eine passende Switch-Funktion. DNSSEC sichert die Namensauflösung.
? Warum ist VLAN-Hopping möglich, wenn natives VLAN und Standard-VLAN gleich sind?
+ Doppelt getaggte Frames verlieren am ersten Switch den äußeren Tag und landen im anderen VLAN.
- Der Trunk überträgt dann gar keine Tags mehr, alle Frames landen in VLAN 1.
- Alle VLANs teilen sich dann dieselbe IP-Adresse und sehen gegenseitig ihren gesamten Verkehr.
- Spanning Tree fällt in diesem Fall aus, und der Switch leitet jeden Frame an alle Ports weiter.
= Deshalb ein eigenes, sonst unbenutztes VLAN als natives einstellen.
? Eine Webseite ist nicht erreichbar, Tausende IP-Adressen aus aller Welt fragen gleichzeitig an. Was hilft am ehesten?
+ Filterung beim Provider oder über ein CDN
- die angreifende IP sperren
- alle Passwörter ändern
- den Server neu starten
= Bei DDoS ist die eigene Leitung voll, bevor die Firewall etwas tun kann. Der Schutz muss davor sitzen.
