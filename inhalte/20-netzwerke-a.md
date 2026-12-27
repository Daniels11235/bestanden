@thema osi | Schichtenmodelle: OSI und TCP/IP | ga2
@radar W23 S26
@kurz Sieben Schichten, vier Schichten, und wo welches Gerät arbeitet.
@text
Ein Schichtenmodell teilt die Kommunikation in Aufgaben auf. Jede Schicht erledigt eine Sache und nutzt nur die Schicht darunter. Deshalb kannst du WLAN gegen Kabel tauschen, ohne dass der Browser etwas merkt.

:::stapel
7 Anwendung | HTTP, DNS, SMTP, DHCP
6 Darstellung | Zeichensatz, Kompression, Verschlüsselung (TLS)
5 Sitzung | Auf- und Abbau von Sitzungen
4 Transport | TCP, UDP, Ports · Segment, Datagramm
3 Vermittlung | IP, ICMP, Routing · Paket
2 Sicherung | Ethernet, MAC, VLAN · Frame
1 Bitübertragung | Kabel, Stecker, Funk · Bit
:::

## Welches Gerät arbeitet wo?
| Schicht | Gerät | schaut auf |
|---|---|---|
| 1 | Hub, Repeater, Medienkonverter | nichts, nur Signale |
| 2 | Switch, Bridge, Access Point | MAC-Adresse |
| 3 | Router, Layer-3-Switch | IP-Adresse |
| 3 bis 4 | Paketfilter, SPI-Firewall | IP, Port, Verbindungszustand |
| 7 | Proxy, NGFW, Load Balancer | Inhalt der Anwendung |

## Kapselung
Beim Senden packt jede Schicht ihren Header davor. Aus Daten wird ein Segment, dann ein Paket, dann ein Frame. Beim Empfänger wird in umgekehrter Reihenfolge ausgepackt.

Auf dem Weg durch das Internet bleiben die **IP-Adressen gleich** (außer bei NAT). Die **MAC-Adressen wechseln** an jedem Router, weil sie nur im lokalen Netz gelten.

## TCP/IP-Modell
Das Praxismodell kennt vier Schichten: Netzzugang (OSI 1 und 2), Internet (3), Transport (4), Anwendung (5 bis 7).

> Prüfung: Oft sollst du eine Firewall-Art oder ein Gerät „anhand des OSI-Modells“ erläutern. Nenn die Schicht **und** was dort ausgewertet wird.

> Eselsbrücke: Von unten: **P**lease **D**o **N**ot **T**hrow **S**alami **P**izza **A**way (Physical, Data Link, Network, Transport, Session, Presentation, Application).
@karten
F: Nenne die sieben OSI-Schichten von unten nach oben.
A: 1 Bitübertragung, 2 Sicherung, 3 Vermittlung, 4 Transport, 5 Sitzung, 6 Darstellung, 7 Anwendung
F: Wie heißen die Dateneinheiten auf Schicht 2, 3 und 4?
A: 2: **Frame**, 3: **Paket**, 4: **Segment** (TCP) oder **Datagramm** (UDP)
F: Auf welcher Schicht arbeitet ein Switch, und welche Adresse wertet er aus?
A: Schicht 2, er wertet die **MAC-Adresse** aus. Ein Layer-3-Switch kann zusätzlich routen.
F: Was passiert mit MAC- und IP-Adressen, wenn ein Paket über einen Router geht?
A: Die IP-Adressen bleiben gleich (ohne NAT). Quell- und Ziel-MAC werden für jeden Abschnitt neu gesetzt.
F: Was bedeutet Kapselung?
A: Jede Schicht stellt den Daten der höheren Schicht ihren eigenen Header voran, Schicht 2 hängt zusätzlich eine Prüfsumme an. Der Empfänger entfernt sie in umgekehrter Reihenfolge.
F: Welche OSI-Schichten fasst das TCP/IP-Modell jeweils zusammen?
A: Netzzugang = 1 und 2, Internet = 3, Transport = 4, Anwendung = 5 bis 7
F: Auf welcher Schicht arbeitet ICMP, und wofür ist es da?
A: Schicht 3. Es meldet Fehler und Diagnosen, zum Beispiel bei `ping` und `traceroute`.
@fragen
? Ein Gerät leitet Frames anhand der MAC-Adresse weiter. Auf welcher OSI-Schicht arbeitet es?
+ Schicht 2
- Schicht 1
- Schicht 3
- Schicht 4
= MAC-Adressen gehören zur Sicherungsschicht (2). Ein Hub (1) verteilt nur Signale, ein Router (3) schaut auf IP-Adressen.
?~ Ordne die Protokolle der OSI-Schicht zu.
IP => Schicht 3
TCP => Schicht 4
HTTP => Schicht 7
Ethernet => Schicht 2
= IP vermittelt zwischen Netzen, TCP sichert den Transport, HTTP ist eine Anwendung, Ethernet überträgt Frames im lokalen Netz.
?> Bringe die Dateneinheiten beim Senden in die richtige Reihenfolge.
1. Daten der Anwendung
2. Segment
3. Paket
4. Frame
5. Bits auf dem Medium
= Von Schicht 7 nach unten kommt jeweils ein Header dazu: Transport, Vermittlung, Sicherung. Zuletzt werden Bits übertragen.
? Ein PC ruft eine Webseite im Internet auf. Welche Ziel-MAC-Adresse steht im Frame, den er abschickt?
+ die seines Standardgateways
- die des Webservers
- die des DNS-Servers
- FF:FF:FF:FF:FF:FF
= Der Webserver liegt in einem anderen Netz. MAC-Adressen gelten nur lokal, also geht der Frame an den Router. Die Ziel-IP ist trotzdem die des Webservers.
? Welche Aussage zum TCP/IP-Modell stimmt?
+ Es fasst die OSI-Schichten 5 bis 7 zur Anwendungsschicht zusammen.
- Es hat sieben Schichten wie das OSI-Modell.
- Es kennt keine Transportschicht.
- Die Internetschicht entspricht der OSI-Schicht 4.
= TCP/IP hat vier Schichten. Sitzung, Darstellung und Anwendung sind dort eine einzige.

@thema ipv4 | IPv4 und Subnetting | ga2
@radar W21 S22 W22 S24 W24 S25 W25 S26
@kurz Netz-ID, Broadcast, Hosts und passende Masken, sicher und schnell.
@rechnen subnetz praefix teilen vlsm
@text
Eine IPv4-Adresse hat 32 Bit. Die **Subnetzmaske** sagt, welcher Teil das Netz beschreibt und welcher den Host. `/26` heißt: Die ersten 26 Bits sind Netz, die übrigen 6 gehören den Geräten.

## Die vier Werte, die immer gefragt sind
| Wert | So kommst du hin |
|---|---|
| Netz-ID | alle Hostbits auf 0 |
| Broadcast | alle Hostbits auf 1, also nächste Netz-ID minus 1 |
| Nutzbare Hosts | 2^Hostbits − 2 |
| Erster und letzter Host | Netz-ID + 1 und Broadcast − 1 |

Minus 2, weil Netz-ID und Broadcast kein Gerät bekommen darf.

## Mit der Blockgröße rechnen
Beispiel `172.16.102.200/27`:

1. Maske im letzten Oktett: 224. Blockgröße: 256 − 224 = **32**
2. Netze beginnen bei 0, 32, 64, 96, 128, 160, **192**, 224
3. 200 liegt zwischen 192 und 223. Netz-ID: `172.16.102.192`
4. Broadcast: `172.16.102.223`, Hosts: 2^5 − 2 = 30

| Präfix | Maske (letztes Oktett) | Blockgröße | Hosts |
|---|---|---|---|
| /25 | 128 | 128 | 126 |
| /26 | 192 | 64 | 62 |
| /27 | 224 | 32 | 30 |
| /28 | 240 | 16 | 14 |
| /29 | 248 | 8 | 6 |
| /30 | 252 | 4 | 2 |

## Netze unterschiedlich groß teilen (VLSM)
Immer mit der **größten** Abteilung anfangen und die Netze lückenlos aneinanderlegen. Sonst passen die Grenzen nicht.

## Besondere Bereiche
- **Privat (RFC 1918):** `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Werden im Internet nicht geroutet.
- **APIPA:** `169.254.0.0/16`. Gibt sich ein Client selbst, wenn kein DHCP-Server antwortet.
- **Loopback:** `127.0.0.0/8`
- **Multicast:** `224.0.0.0` bis `239.255.255.255`
- **CGNAT:** `100.64.0.0/10`, beim Provider

> Falle: `172.16.0.0/12` reicht bis `172.31.255.255`. `172.32.x.x` ist schon öffentlich.

> Merke: Für Punkt-zu-Punkt-Strecken reicht /30. Nach RFC 3021 geht sogar /31, dort gibt es keine Netz-ID und keinen Broadcast.
@karten
F: Nenne die drei privaten IPv4-Bereiche.
A: `10.0.0.0/8`, `172.16.0.0/12` (bis 172.31.255.255), `192.168.0.0/16`
F: Wie viele nutzbare Hosts hat ein /27-Netz?
A: 2^5 − 2 = **30**
F: Welche Maske gehört zu /22, und wie viele Hosts passen hinein?
A: `255.255.252.0`, 2^10 − 2 = **1.022** Hosts
F: Warum zieht man bei der Hostzahl 2 ab?
A: Weil die Netz-ID (alle Hostbits 0) und die Broadcast-Adresse (alle Hostbits 1) nicht an Geräte vergeben werden dürfen.
F: Ein Client hat die Adresse 169.254.80.12. Was sagt dir das?
A: APIPA: Der Client ist auf DHCP eingestellt, hat aber keinen DHCP-Server erreicht und sich selbst eine Adresse gegeben. Damit kommt er nicht ins Internet.
F: Wie findest du die Netz-ID schnell ohne Binärrechnung?
A: Blockgröße = 256 minus Maskenwert im entscheidenden Oktett. Das größte Vielfache davon, das in die Adresse passt, ist die Netz-ID.
F: Unterschied Unicast, Multicast, Broadcast?
A: Unicast: an genau einen Empfänger. Multicast: an eine Gruppe, die sich angemeldet hat (z. B. IPTV). Broadcast: an alle im lokalen Netz (z. B. ARP-Anfrage).
F: Was ist VLSM?
A: Variable Length Subnet Mask: Ein Netz wird in unterschiedlich große Subnetze geteilt, passend zur Zahl der Geräte. Man beginnt mit dem größten.
@fragen
? Welche Adresse ist ein gültiger Host im Netz 192.168.10.64/26?
+ 192.168.10.100
- 192.168.10.64
- 192.168.10.127
- 192.168.10.130
= Das Netz reicht von .64 (Netz-ID) bis .127 (Broadcast). Hosts sind .65 bis .126. Die .130 liegt schon im nächsten Netz.
?# Wie viele nutzbare Hosts passen in ein /29-Netz?
+ 6
= 32 − 29 = 3 Hostbits. 2^3 − 2 = 6.
? Welche Adressen sind privat nach RFC 1918? (zwei Antworten)
+ 172.20.5.9
+ 10.200.1.1
- 172.33.0.10
- 169.254.3.7
- 100.64.1.1
= 172.16.0.0/12 endet bei 172.31.255.255. 169.254 ist APIPA, 100.64.0.0/10 ist der CGNAT-Bereich der Provider.
?: Wie lautet die Broadcast-Adresse von 10.20.48.0/20?
+ 10.20.63.255
= /20: Das dritte Oktett hat die Maske 240, Blockgröße 16. Das nächste Netz beginnt bei 10.20.64.0, minus 1 ergibt 10.20.63.255.
? Eine Abteilung hat 62 Geräte und bekommt zusätzlich ein Gateway. Welches ist das kleinste passende Netz?
+ /25
- /26
- /27
- /24
= 62 Geräte plus Gateway sind 63 Adressen. /26 bietet nur 62. Also /25 mit 126 Hosts. Das Gateway wird gern vergessen.
? Zwei PCs hängen am selben Switch: 192.168.1.10/25 und 192.168.1.200/25. Was gilt?
+ Sie liegen in verschiedenen Subnetzen und brauchen einen Router.
- Sie erreichen sich direkt, weil die ersten drei Oktette gleich sind.
- Sie erreichen sich direkt, weil sie am selben Switch hängen.
- Die Adresse .200 ist bei /25 ungültig.
= /25 teilt das Netz in .0 bis .127 und .128 bis .255. Der PC vergleicht die Netz-ID und schickt das Paket ans Gateway.

@thema ipv6 | IPv6 | ga2
@radar S22 W22 S23 S24 W24 S25 S26
@kurz Aufbau, Adressarten, SLAAC, DHCPv6 und Subnetze mit /64.
@rechnen v6netze v6kurz
@text
IPv6 hat 128 Bit statt 32. Damit sind Adressen kein Mangel mehr, und NAT wird überflüssig.

## Schreibweise
Acht Blöcke zu je 16 Bit, hexadezimal. Zwei Regeln zum Kürzen:

1. Führende Nullen in jedem Block weglassen
2. **Eine** längste Folge von Null-Blöcken durch `::` ersetzen

`2001:0db8:0000:0000:0000:0000:0000:0001` wird zu `2001:db8::1`

Zweimal `::` geht nicht, weil dann niemand weiß, wie viele Nullen wohin gehören.

## Aufbau
Die letzten **64 Bit** sind die Interface-ID, die ersten 64 Bit das Netz. Bekommst du vom Provider ein `/56`, bleiben 64 − 56 = 8 Bit für eigene Subnetze, also **256** Netze.

## Adressarten
| Art | Beginn | Bedeutung |
|---|---|---|
| Global Unicast | `2000::/3` | weltweit gültig, wie öffentliche IPv4 |
| Link-Local | `fe80::/10` | nur im eigenen Netzsegment, hat jedes Gerät immer |
| Unique Local | `fc00::/7`, praktisch `fd…` | wie private IPv4, nicht im Internet |
| Multicast | `ff00::/8` | Gruppe. Broadcast gibt es nicht mehr |
| Loopback | `::1` | das eigene Gerät |

## Wie kommt der Client an seine Adresse?
:::folge Client | Router
= Client bildet sich eine Link-Local-Adresse
> Router Solicitation
< Router Advertisement: Präfix, Gateway
= Client baut Präfix + Interface-ID zusammen
:::

Das ist **SLAAC**: ohne Server, ohne Liste, wer welche Adresse hat. **DHCPv6** vergibt Adressen zentral und protokolliert sie. Firmen nehmen es, weil sie nachvollziehen wollen, welches Gerät wann welche Adresse hatte, und weil sich weitere Optionen verteilen lassen.

Statt ARP nutzt IPv6 das **Neighbor Discovery Protocol** über ICMPv6. ICMPv6 darfst du an der Firewall deshalb nicht komplett sperren.

## IPv4 und IPv6 nebeneinander
- **Dual Stack:** Gerät hat beide Adressen und nutzt, was passt
- **DS-Lite:** nur IPv6 echt, IPv4 läuft im Tunnel zum Provider. Der Anschluss ist per IPv4 von außen nicht erreichbar
- **Tunnel / NAT64:** Übergangstechniken

> Falle: Ein VPN nur für IPv4 kann bei Dual Stack umgangen werden: IPv6-Verkehr läuft am Tunnel vorbei. Lösung: IPv6 in den Tunnel aufnehmen oder am Client abschalten.
@karten
F: Wie viele Bit hat eine IPv6-Adresse, und wie viele davon sind normalerweise Interface-ID?
A: 128 Bit, die letzten **64 Bit** sind die Interface-ID.
F: Woran erkennst du eine Link-Local-Adresse, und wofür ist sie da?
A: Sie beginnt mit `fe80`. Jedes Gerät bildet sie selbst. Sie gilt nur im eigenen Segment und wird nicht geroutet.
F: Was macht SLAAC?
A: Stateless Address Autoconfiguration: Der Router schickt per Router Advertisement das Präfix, der Client ergänzt selbst die Interface-ID. Kein Server nötig.
F: Nenne zwei Gründe für DHCPv6 statt SLAAC in Firmen.
A: Zentrale Verwaltung und Protokoll, welches Gerät welche Adresse hatte. Weitere Optionen verteilbar, z. B. DNS, NTP, TFTP.
F: Wie viele /64-Netze stecken in einem /56-Präfix?
A: 64 − 56 = 8 Bit, also 2^8 = **256** Netze
F: Was bedeutet Dual Stack?
A: Ein Gerät oder Anschluss nutzt IPv4 und IPv6 gleichzeitig und hat für beide eigene Adressen.
F: Welches Problem hat man bei DS-Lite oder CGNAT mit einem VPN-Server zu Hause?
A: Man hat keine eigene öffentliche IPv4-Adresse, Verbindungen von außen kommen nicht an. Abhilfe: IPv6 nutzen oder eine öffentliche IPv4 buchen.
F: Was ersetzt bei IPv6 das ARP?
A: Neighbor Discovery (NDP) über ICMPv6 mit Neighbor Solicitation und Neighbor Advertisement.
@fragen
? Welche Kurzform von 2001:0db8:0000:0a00:0000:0000:0000:0001 ist richtig?
+ 2001:db8:0:a00::1
- 2001:db8::a00::1
- 2001:db8:0:a::1
- 2001:db8::a:0:0:1
= Führende Nullen weg (0a00 wird a00, nicht a), und nur die längste Nullfolge wird zu `::`.
?~ Ordne die Adressen ihrer Art zu.
fe80::1c2b => Link-Local
2a02:8071::5 => Global Unicast
fd12:3456::1 => Unique Local
ff02::1 => Multicast
= fe80 = Link-Local, 2000::/3 (beginnt mit 2 oder 3) = global, fd = privat, ff = Multicast an eine Gruppe.
?# Ein Provider teilt ein /60 zu. Wie viele /64-Netze sind möglich?
+ 16
= 64 − 60 = 4 Bit, 2^4 = 16.
? Warum ist ein Broadcast bei IPv6 nicht nötig?
+ Multicast übernimmt die Aufgabe, z. B. an alle Router.
- IPv6 verwendet weiterhin 255.255.255.255.
- Alle Geräte kennen sich durch DHCPv6.
- Der Switch filtert Broadcasts automatisch.
= IPv6 nutzt Multicast-Gruppen wie ff02::1 (alle Knoten) und ff02::2 (alle Router). So werden nur betroffene Geräte gestört.
? Ein Admin sperrt an der Firewall ICMPv6 vollständig. Was ist die Folge?
+ Adressfindung und Pfad-MTU funktionieren nicht mehr richtig.
- Nur die Namensauflösung fällt aus, weil DNS über ICMPv6 läuft.
- Nichts, ICMPv6 dient wie früher nur zum Pingen von Geräten.
- IPv6 wechselt automatisch auf ARP und läuft langsamer weiter.
= Neighbor Discovery, Router Advertisements und „Packet Too Big“ laufen über ICMPv6. Bei IPv6 zerlegen Router keine Pakete mehr.

@thema routing | Routing | ga2
@radar W21 W22 S23 W23 S24 W24 S25 W25 S26
@kurz Routingtabellen lesen und ausfüllen, statisch oder dynamisch, Ausfallsicherheit.
@rechnen route
@text
Ein Router verbindet Netze. Für jedes Paket sucht er in seiner **Routingtabelle** den Eintrag, der am genauesten passt, und schickt es dorthin weiter.

## So entscheidet er
1. Welche Einträge passen zur Zieladresse?
2. Der mit dem **längsten Präfix** gewinnt (`/24` vor `/16`)
3. Passt nichts, gilt die **Default-Route** `0.0.0.0/0`
4. Gibt es keine, wird das Paket verworfen

Auch ein PC entscheidet so: Liegt das Ziel im eigenen Netz, geht es direkt dorthin. Sonst ans Standardgateway.

## Eine Tabelle ausfüllen
| Netz | Maske | Next-Hop / Schnittstelle |
|---|---|---|
| 10.1.0.0 | 255.255.0.0 | direkt, eth1 |
| 192.168.0.0 | 255.255.255.252 | direkt, eth2 |
| 10.2.0.0 | 255.255.0.0 | 192.168.0.2 |
| 0.0.0.0 | 0.0.0.0 | 203.0.113.1 |

- Netze am eigenen Anschluss: **direkt verbunden**, kein Next-Hop
- Entfernte Netze: Next-Hop ist die Adresse des **Nachbarrouters** in einem gemeinsamen Netz
- In die Spalte Netz gehört die **Netz-ID**, nie eine Hostadresse

## Statisch oder dynamisch?
| | Statisch | Dynamisch |
|---|---|---|
| Eintrag | von Hand | Router tauschen sich aus |
| Ausfall | bleibt falsch, bis jemand eingreift | sucht selbst einen anderen Weg |
| Aufwand | klein bei wenigen Netzen | lohnt sich bei vielen Netzen |
| Last | keine | etwas CPU und Bandbreite |

**Distance-Vector** (RIP) zählt nur Hops. **Link-State** (OSPF) kennt die ganze Karte und rechnet mit Kosten aus der Bandbreite. Zwischen Providern läuft **BGP**. Die **Metrik** bewertet einen Weg: kleiner ist besser.

## Gateway doppelt auslegen
Fällt das Standardgateway aus, steht das Netz. Mit einem **First Hop Redundancy Protocol** (VRRP, HSRP) teilen sich zwei Router eine **virtuelle IP**. Einer ist aktiv, der andere übernimmt beim Ausfall. Die Clients tragen nur die virtuelle IP ein und merken nichts.

> Falle: Beim Next-Hop gehört die Adresse des Nachbarn hinein, nicht die eigene. Und der Rückweg braucht auch eine Route.
@karten
F: Nach welcher Regel wählt ein Router zwischen mehreren passenden Einträgen?
A: Longest Prefix Match: Der Eintrag mit dem längsten Präfix, also das genaueste Netz, gewinnt.
F: Wie lautet die Default-Route, und wann greift sie?
A: `0.0.0.0/0` (Maske 0.0.0.0). Sie greift, wenn kein genauerer Eintrag passt, meist Richtung Internet.
F: Nenne zwei Vorteile von dynamischem Routing.
A: Reagiert selbst auf Ausfälle und sucht Alternativwege. Neue Netze werden automatisch bekannt, weniger Pflege bei vielen Standorten.
F: Nenne zwei Nachteile von dynamischem Routing.
A: Mehr Last durch Berechnung und Austausch. Mehr Wissen für Einrichtung nötig, mögliche Angriffsfläche durch falsche Routing-Informationen.
F: Unterschied Distance-Vector und Link-State?
A: Distance-Vector (RIP) kennt nur Entfernung (Hops) und Richtung. Link-State (OSPF) kennt die ganze Topologie und berechnet den günstigsten Weg nach Kosten.
F: Was ist eine Metrik?
A: Ein Zahlenwert, der einen Weg bewertet (Hops, Bandbreite, Verzögerung). Der Weg mit der kleinsten Metrik wird genommen.
F: Wie funktioniert VRRP?
A: Mehrere Router teilen sich eine virtuelle IP als Standardgateway. Der Master antwortet und meldet sich regelmäßig. Bleiben die Meldungen aus, übernimmt ein Backup.
F: Wie erkennt ein PC, ob er ein Paket ans Gateway schickt?
A: Er berechnet mit seiner Maske die Netz-ID des Ziels und vergleicht sie mit seiner eigenen. Ungleich heißt: ans Standardgateway.
@fragen
? Ein Router kennt 10.0.0.0/8, 10.5.0.0/16 und 0.0.0.0/0. Welche Route gilt für 10.5.9.1?
+ 10.5.0.0/16
- 10.0.0.0/8
- 0.0.0.0/0
- Er teilt die Pakete auf alle drei auf.
= Alle drei passen, aber /16 ist am genauesten. Longest Prefix Match.
? Welche Angabe gehört als Next-Hop in die Tabelle von Router A?
+ die Adresse von Router B im gemeinsamen Transfernetz
- die eigene Adresse von Router A im Transfernetz
- die LAN-Adresse von Router B hinter dem Transfernetz
- die Netz-ID des Zielnetzes
= Router A muss den Next-Hop direkt erreichen können. Das geht nur über das gemeinsame Netz.
? Welche Aussagen zu OSPF treffen zu? (zwei Antworten)
+ Es ist ein Link-State-Protokoll.
+ Die Kosten richten sich nach der Bandbreite.
- Es erlaubt höchstens 15 Hops.
- Es verbindet vor allem Provider untereinander.
- Es braucht keine Rechenleistung.
= Die Grenze von 15 Hops gehört zu RIP. Zwischen Providern (autonomen Systemen) läuft BGP.
? Zwei Router teilen sich per VRRP die virtuelle IP 10.0.0.99. Was tragen die Server als Gateway ein?
+ 10.0.0.99
- die Adresse des aktiven Routers
- die Adressen beider Router
- 0.0.0.0
= Nur die virtuelle IP bleibt beim Ausfall erreichbar. Sie wandert zum Backup-Router.
? Filiale A erreicht Server B, Antworten kommen aber nie an. Die Route von A nach B stimmt. Was prüfst du zuerst?
+ ob der Router bei B eine Route zurück nach A hat
- ob A eine längere Subnetzmaske braucht
- ob der Server B einen DNS-Eintrag hat
- ob A dynamisches Routing nutzt
= Routing gilt pro Richtung. Fehlt die Rückroute, schickt B die Antwort an sein Default-Gateway, und sie geht verloren.

@thema vlan | VLAN, Trunk und Switches | ga2
@radar S22 S23 W23 W24 S25 W25 S26
@kurz Netze trennen, Ports richtig einstellen, Schleifen vermeiden.
@text
Ein VLAN teilt einen Switch in mehrere getrennte Netze. Geräte in verschiedenen VLANs sehen sich nicht, obwohl sie am selben Switch hängen. Jedes VLAN ist eine eigene **Broadcast-Domäne** und bekommt ein eigenes Subnetz.

## Warum VLANs?
- **Sicherheit:** Gäste, Telefone und Verwaltung sind getrennt
- **Weniger Broadcasts** pro Netz
- **Flexibel:** Zuordnung per Konfiguration, nicht per Kabel
- **Weniger Hardware:** ein Switch statt drei
- **Priorisierung** möglich, z. B. für Telefonie

## Access und Trunk
| | Access (untagged) | Trunk (tagged) |
|---|---|---|
| Wofür | Endgerät: PC, Drucker | Switch zu Switch, Switch zu Router, AP mit mehreren SSIDs |
| VLANs | genau eins | mehrere |
| Tag im Frame | nein | ja (IEEE 802.1Q, 4 Byte mit VLAN-ID) |

Warum ein Tag? Über eine Leitung laufen Frames mehrerer VLANs. Ohne Kennzeichnung wüsste der andere Switch nicht, wohin sie gehören.

Das **native VLAN** läuft auf dem Trunk ohne Tag. Lässt man es auf dem Standard-VLAN 1, sind Angriffe per **VLAN-Hopping** möglich. Also ein eigenes, unbenutztes VLAN dafür nehmen.

## Zwischen VLANs routen
VLANs erreichen sich nur über Schicht 3: mit einem Layer-3-Switch oder als **Router-on-a-Stick**. Dabei führt ein Trunk zum Router, und eine Schnittstelle wird in Subinterfaces geteilt, eins je VLAN mit eigener Gateway-Adresse:

```
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
```

## Zwei Leitungen zwischen zwei Switches
- **Spanning Tree (STP):** sperrt eine Leitung, damit keine Schleife entsteht. Sonst kreisen Broadcasts endlos (Broadcast-Sturm). Fällt die aktive aus, wird die gesperrte frei.
- **Link Aggregation (LACP):** bündelt beide zu einer logischen Leitung. Mehr Bandbreite **und** Ausfallschutz.

## Zuordnung und Portschutz
**Portbasiert:** fest am Port. **Dynamisch:** über 802.1X nach Anmeldung, egal an welcher Dose. **Port Security** begrenzt, welche und wie viele MAC-Adressen an einem Port erlaubt sind. Bei Verstoß schaltet der Port ab (shutdown), bis ein Admin ihn freigibt.

> Prüfung: Portlisten ausfüllen kommt immer wieder. PC, Drucker, Telefon: untagged, ein VLAN. Uplink und Router: tagged, alle VLANs, die drüben gebraucht werden.
@karten
F: Nenne drei Vorteile von VLANs.
A: Logische Trennung erhöht die Sicherheit. Kleinere Broadcast-Domänen. Flexible Zuordnung ohne Umstecken und weniger Hardware.
F: Wann stellst du einen Port auf tagged?
A: Wenn über ihn mehrere VLANs laufen: zwischen Switches, zum Router (Router-on-a-Stick), zum Access Point mit mehreren SSIDs, zum Virtualisierungshost.
F: Was steht im VLAN-Tag, und nach welchem Standard?
A: IEEE 802.1Q: unter anderem die VLAN-ID (12 Bit, nutzbar 1 bis 4094) und die Priorität. Der Tag ist 4 Byte lang.
F: Was ist Router-on-a-Stick?
A: Ein Router routet zwischen VLANs über einen einzigen Trunk-Port. Für jedes VLAN gibt es ein Subinterface mit eigener IP als Gateway und dot1Q-Kapselung.
F: Wozu dient das Spanning Tree Protocol?
A: Es verhindert Schleifen in redundanten Switch-Netzen, indem es überzählige Verbindungen sperrt. Bei Ausfall schaltet es sie frei.
F: Unterschied STP und Link Aggregation bei zwei Leitungen?
A: STP nutzt nur eine und hält die andere als Reserve. Link Aggregation nutzt beide gleichzeitig: mehr Durchsatz, bei Ausfall läuft es langsamer weiter.
F: Was ist das native VLAN, und warum ändert man es?
A: Seine Frames laufen auf dem Trunk ohne Tag. Bleibt es das Standard-VLAN 1, ist VLAN-Hopping möglich.
F: Was macht Port Security im Modus „shutdown“?
A: Taucht eine nicht erlaubte MAC-Adresse auf, wird der Port sofort deaktiviert. Er bleibt zu, bis ein Administrator ihn wieder einschaltet.
F: Unterschied portbasierte und dynamische VLANs?
A: Portbasiert: Der Port ist fest einem VLAN zugeordnet. Dynamisch: Das VLAN hängt vom Benutzer oder Gerät ab, z. B. nach Anmeldung über 802.1X und RADIUS.
@fragen
? Ein Drucker im VLAN 30 hängt an Port 5. Wie wird Port 5 eingestellt?
+ untagged, VLAN 30
- tagged, VLAN 30
- tagged, alle VLANs
- untagged, VLAN 1 und 30
= Endgeräte kennen keine Tags. Sie brauchen einen Access-Port in genau einem VLAN.
? PCs aus VLAN 10 und VLAN 20 sollen sich erreichen. Was ist nötig?
+ Routing auf Schicht 3 zwischen den VLANs
- ein Trunk zwischen den beiden PCs
- dieselbe VLAN-ID auf dem Trunk
- ein größerer Switch
= VLANs sind getrennte Netze. Nur ein Router oder Layer-3-Switch verbindet sie.
? Zwei Switches sind mit zwei Kabeln verbunden, eine Leitung bleibt dunkel. Was ist die wahrscheinliche Ursache?
+ Spanning Tree hat den Port gesperrt, um eine Schleife zu vermeiden.
- Das Kabel ist immer defekt, wenn die LED aus ist.
- Switches dürfen nur eine Verbindung haben.
- Der Port hat keine IP-Adresse.
= STP sperrt eine der Verbindungen. Willst du beide nutzen, richte Link Aggregation (LACP) ein.
?~ Ordne Technik und Zweck zu.
802.1Q => VLAN-Kennzeichnung im Frame
802.1X => Anmeldung am Netzwerkport
STP => Schleifen verhindern
LACP => Leitungen bündeln
= Q und X werden gern verwechselt: 802.1**Q** ist der VLAN-Tag, 802.1**X** die Anmeldung.
? Ein Router hat das Subinterface G0/0.20 mit der IP 192.168.20.1, aber ohne `encapsulation dot1Q 20`. Was passiert?
+ Der Router kann die Frames nicht dem VLAN 20 zuordnen.
- Nichts, die Zahl im Namen reicht.
- Das VLAN 20 wird automatisch nativ.
- Der Switch entfernt alle Tags.
= Die Nummer .20 ist nur ein Name. Erst die Kapselung sagt dem Router, welche VLAN-ID er liest und setzt.
? Wie viele Broadcast-Domänen entstehen auf einem Switch mit vier VLANs?
+ vier
- eine
- so viele wie Ports
- keine
= Jedes VLAN ist eine eigene Broadcast-Domäne.

@thema nat | NAT, PAT und Portweiterleitung | ga2
@radar S23 W23 S24 W24 S25 W25
@kurz Wie private Adressen ins Internet kommen und Server von außen erreichbar werden.
@text
Private Adressen werden im Internet nicht geroutet. Käme ein Paket mit Absender `10.0.0.5` beim Webserver an, wüsste er nicht, wohin die Antwort soll. Der Router tauscht deshalb beim Verlassen des Netzes den Absender gegen seine öffentliche Adresse.

- **NAT** ersetzt die IP-Adresse
- **PAT** ersetzt zusätzlich den **Port**, damit sich viele Geräte eine öffentliche Adresse teilen können. In der Praxis läuft fast immer beides zusammen.

## Ablauf mit Beispiel
Öffentliche Adresse des Routers: `203.0.113.10`

| Schritt | Quelle | Ziel |
|---|---|---|
| 1 PC sendet | `10.0.0.5:45123` | `198.51.100.7:443` |
| 2 Router sendet | `203.0.113.10:50001` | `198.51.100.7:443` |
| 3 Server antwortet | `198.51.100.7:443` | `203.0.113.10:50001` |
| 4 Router leitet weiter | `198.51.100.7:443` | `10.0.0.5:45123` |

Der Router merkt sich die Zuordnung in der **NAT-Tabelle**. Ein neuer Port ist nötig, weil zwei PCs zufällig denselben Quellport nutzen könnten.

## Stört Verschlüsselung?
Nein. TLS schützt nur die Nutzdaten. IP- und Port-Angaben stehen in den Headern davor und bleiben lesbar. Bei **IPsec** ist das anders: ESP hat keine Ports, AH schützt sogar den IP-Header. Darum gibt es **NAT-Traversal**, das ESP in UDP 4500 verpackt.

## Von außen nach innen
**Portforwarding** (Destination NAT): Pakete an einen bestimmten Port der öffentlichen Adresse gehen an einen internen Server, z. B. `203.0.113.10:443` an `10.10.10.2:443`. Besser steht so ein Server in einer DMZ. Ein **Reverse Proxy** ist die gründlichere Lösung: Er nimmt die Verbindung selbst an und prüft sie.

## Vor- und Nachteile
- Viele Geräte teilen sich eine Adresse, interne Struktur bleibt verborgen
- Geräte sind von außen nicht direkt erreichbar, keine echte Ende-zu-Ende-Verbindung

**CGNAT:** Der Provider macht selbst noch einmal NAT, oft im Mobilfunk. Der Kunde hat keine eigene öffentliche IPv4, Portforwarding und eingehende VPNs gehen nicht.

> Merke: NAT ist keine Firewall. Es verbirgt Adressen, entscheidet aber nicht, was erlaubt ist.
@karten
F: Warum braucht man NAT bei IPv4?
A: Private Adressen werden im Internet nicht geroutet, eine Antwort käme nie an. Der Router ersetzt sie durch seine öffentliche Adresse.
F: Unterschied NAT und PAT?
A: NAT ändert die IP-Adresse. PAT ändert zusätzlich den Port, so teilen sich viele Geräte eine öffentliche Adresse.
F: Warum vergibt der Router beim PAT neue Quellports?
A: Mehrere interne Geräte könnten denselben Quellport nutzen. Über den eindeutigen neuen Port ordnet er Antworten dem richtigen Gerät zu.
F: Was ist Portforwarding, und wofür braucht man es?
A: Destination NAT: Anfragen an einen Port der öffentlichen Adresse gehen an einen festen internen Server. Beispiel: Webserver von außen erreichbar machen.
F: Warum funktioniert NAT trotz TLS?
A: TLS verschlüsselt nur die Nutzdaten. IP- und TCP-Header bleiben lesbar und können geändert werden.
F: Welchen Nachteil hat CGNAT für Kunden?
A: Keine eigene öffentliche IPv4-Adresse. Geräte und VPN-Gateways sind von außen nicht erreichbar, es kann doppeltes NAT entstehen.
F: Was macht NAT-Traversal bei IPsec?
A: Es verpackt ESP-Pakete in UDP (Port 4500), damit NAT-Router Ports ändern können, ohne die Integrität zu verletzen.
@fragen
? Zwei PCs öffnen gleichzeitig dieselbe Webseite, beide mit Quellport 45123. Woran unterscheidet der Router die Antworten?
+ an den verschiedenen Ports, die er nach außen vergeben hat
- an der MAC-Adresse der PCs, die im Antwortpaket steht
- an der Sitzungs-ID, die im HTTPS-Inhalt mitgeschickt wird
- gar nicht, die zweite Verbindung wird abgelehnt
= Der Router setzt für jede Verbindung einen eigenen Quellport und schlägt ihn bei der Antwort in der NAT-Tabelle nach.
? Welche Felder ändert ein PAT-Router bei einem Paket vom LAN ins Internet?
+ Quell-IP und Quellport
- Ziel-IP und Zielport
- nur die Quell-IP
- Quell-IP und Ziel-IP
= Der Absender wird ersetzt, das Ziel bleibt. Zusätzlich sinkt die TTL um 1, und die Prüfsummen werden neu berechnet.
? Ein Webserver im LAN soll von außen erreichbar sein. Was richtest du am Router ein?
+ Portforwarding (Destination NAT) auf Port 443
- eine Default-Route zum Server
- einen DHCP-Bereich
- Source NAT für den Server
= Destination NAT schreibt die Ziel-IP eingehender Pakete auf die interne Adresse um.
? Ein Außendienstler nutzt LTE mit CGNAT und will zu Hause einen VPN-Server betreiben. Warum klappt das über IPv4 nicht?
+ Er hat keine eigene öffentliche IPv4-Adresse, Anfragen von außen kommen nicht an.
- LTE unterstützt keine verschlüsselten Verbindungen, ein VPN braucht aber welche.
- CGNAT sperrt grundsätzlich Port 443 für alle ausgehenden Verbindungen des Kunden.
- Der VPN-Server müsste im selben Subnetz stehen wie sein Handy.
= Die öffentliche Adresse gehört dem Provider und wird mit anderen Kunden geteilt. Ausweg: IPv6 oder eine gebuchte öffentliche IPv4.
? Was trifft auf NAT zu? (zwei Antworten)
+ Interne Adressen sind von außen nicht sichtbar.
+ Die Ende-zu-Ende-Verbindung wird unterbrochen.
- NAT prüft Inhalte auf Schadsoftware.
- NAT ist bei IPv6 zwingend nötig.
- NAT ersetzt eine Firewall.
= NAT verbirgt die Struktur und spart Adressen. Schutzregeln macht die Firewall, Inhalte prüft eine NGFW.

@thema dhcp | DHCP | ga2
@radar S23 S24 W24 S25 S26
@kurz Vier Schritte zur Adresse, und was schiefgeht, wenn sie ausbleibt.
@text
DHCP verteilt automatisch IP-Adresse, Maske, Gateway, DNS-Server und mehr. Das spart Arbeit und verhindert doppelte Adressen.

## DORA: der Ablauf
:::folge Client | DHCP-Server
> **D**iscover: Ist da ein DHCP-Server? (Broadcast)
< **O**ffer: Ich biete dir 192.168.5.101 an
> **R**equest: Die nehme ich (Broadcast)
< **A**ck: Bestätigt, gilt für die Lease-Zeit
:::

Discover ist ein **Broadcast**, weil der Client weder eine eigene Adresse hat noch die des Servers kennt. Auch der Request geht an alle, damit andere DHCP-Server ihr Angebot zurückziehen.

Danach prüft der Client per ARP, ob die Adresse wirklich frei ist.

**Ports:** Server UDP 67, Client UDP 68. **Lease:** Nach der halben Lease-Zeit fragt der Client nach Verlängerung.

## Mehrere Netze, ein Server
Broadcasts enden am Router oder Layer-3-Switch. Steht der DHCP-Server in einem anderen VLAN, braucht jedes VLAN-Interface ein **DHCP-Relay** (bei Cisco `ip helper-address`). Es reicht die Anfrage gezielt an den Server weiter.

## Fehlerbilder
| Symptom | Ursache | Lösung |
|---|---|---|
| `169.254.x.x` | kein DHCP-Server erreichbar | Dienst, Kabel, VLAN, Relay prüfen |
| falsches Gateway oder DNS | falsche Option oder **zweiter DHCP-Server** im Netz | Server-Adresse in `ipconfig /all` vergleichen |
| Adresskonflikt | feste Adresse im DHCP-Bereich | Bereich ausschließen oder reservieren |
| keine freien Adressen | Bereich zu klein, Lease zu lang | Bereich vergrößern, Lease verkürzen |

Neu anfordern unter Windows: `ipconfig /release`, dann `ipconfig /renew`.

Eine **Reservierung** bindet eine Adresse an die MAC, zum Beispiel für Drucker. Server bekommen besser eine feste Adresse außerhalb des Bereichs.

> Merke: Gegen fremde DHCP-Server hilft **DHCP Snooping** am Switch: Nur Ports, die als vertrauenswürdig markiert sind, dürfen Angebote senden.
@karten
F: Nenne die vier Schritte bei DHCP in der richtigen Reihenfolge.
A: Discover, Offer, Request, Acknowledge (DORA)
F: Warum ist DHCP Discover ein Broadcast?
A: Der Client hat noch keine IP-Adresse und kennt die Adresse des DHCP-Servers nicht. Also fragt er alle im lokalen Netz.
F: Wozu braucht man ein DHCP-Relay?
A: Broadcasts werden nicht geroutet. Das Relay nimmt sie im VLAN auf und leitet sie als Unicast an den DHCP-Server in einem anderen Netz weiter.
F: Welche Angaben verteilt DHCP typischerweise?
A: IP-Adresse, Subnetzmaske, Standardgateway, DNS-Server, Domänenname, Lease-Zeit, dazu Optionen wie NTP oder TFTP.
F: Warum prüft der Client nach dem Ack per ARP seine neue Adresse?
A: Um sicher zu sein, dass sie nicht schon jemand benutzt, etwa ein Gerät mit fest eingetragener Adresse.
F: Was macht DHCP Snooping?
A: Der Switch lässt DHCP-Angebote nur an vertrauenswürdigen Ports zu und blockt so fremde DHCP-Server.
F: Welche Befehle fordern unter Windows eine neue Adresse an?
A: `ipconfig /release` und `ipconfig /renew`
@fragen
?> Bringe den DHCP-Ablauf in die richtige Reihenfolge.
1. Client sendet Discover als Broadcast
2. Server antwortet mit Offer
3. Client sendet Request
4. Server bestätigt mit Acknowledge
5. Client prüft per ARP, ob die Adresse frei ist
= DORA, danach die Prüfung per ARP. Der Request geht als Broadcast, damit auch andere Server ihn sehen.
? In VLAN 20 bekommen alle Clients 169.254-Adressen, in VLAN 10 mit dem DHCP-Server klappt alles. Was fehlt?
+ ein DHCP-Relay auf dem Interface von VLAN 20
- ein zweites Standardgateway in VLAN 10
- ein DNS-Eintrag für den DHCP-Server
- Portforwarding für UDP 53
= Broadcasts bleiben im VLAN. Ohne Relay erreicht die Anfrage den Server in VLAN 10 nie.
? Ein PC hat eine passende IP, aber einen falschen DNS-Server. Laut DHCP-Konfiguration müsste er stimmen. Was ist wahrscheinlich?
+ Der DNS-Server ist am Client von Hand eingetragen oder ein fremder DHCP-Server hat geantwortet.
- Die Lease-Zeit ist zu kurz, deshalb wechselt der DNS-Server bei jeder Verlängerung.
- Der Switch hat die DNS-Adresse beim Weiterleiten der DHCP-Antwort verändert.
- Die Subnetzmaske passt nicht zur Adresse.
= Feste Einträge am Client gehen vor. Mit `ipconfig /all` siehst du auch, welcher DHCP-Server geantwortet hat.
? Welche Ports und welches Protokoll nutzt DHCP?
+ UDP 67 und 68
- TCP 67 und 68
- UDP 53
- TCP 389
= UDP, weil Broadcasts mit TCP nicht möglich sind: Ohne eigene Adresse gibt es keinen Verbindungsaufbau.
? Ein Drucker soll immer dieselbe Adresse haben, aber zentral verwaltet werden. Was nimmst du?
+ eine DHCP-Reservierung auf seine MAC-Adresse
- eine unendliche Lease für alle Geräte
- APIPA
- eine feste Adresse mitten im DHCP-Bereich
= Die Reservierung hält die Verwaltung an einer Stelle. Eine feste Adresse im Bereich führt früher oder später zum Konflikt.
