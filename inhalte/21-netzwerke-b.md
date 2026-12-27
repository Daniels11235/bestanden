@thema dns | DNS | ga2
@radar W21 W22 S23 W23 S24 W24 S25 S26
@kurz Namen auflösen, Einträge lesen, Fehler finden.
@text
DNS übersetzt Namen in IP-Adressen und umgekehrt. Es ist eine verteilte Datenbank: Kein Server kennt alles, aber jeder weiß, wen er fragen muss.

## Rekursiv und iterativ
Der **Client** fragt seinen DNS-Server **rekursiv**: „Gib mir die fertige Antwort.“ Der DNS-Server arbeitet sich dann **iterativ** durch:

:::folge Dein DNS-Server | Andere Server
> Root-Server: Wer ist für `.de` zuständig?
< Die Server der DENIC
> `.de`-Server: Wer ist für `ihk.de` zuständig?
< Die Nameserver von ihk.de
> `ihk.de`-Server: Welche IP hat `www.ihk.de`?
< Die Adresse
:::

Das Ergebnis landet im **Cache**, so lange die TTL es erlaubt. Mit einer **Weiterleitung** (Forwarder) gibt der eigene Server die ganze Anfrage an den DNS-Server des Providers. Der hat viele Antworten schon im Cache.

## Eintragsarten
| Typ | Inhalt | Beispiel |
|---|---|---|
| A | IPv4 zu Name | `www A 203.0.113.80` |
| AAAA | IPv6 zu Name | `www AAAA 2001:db8::80` |
| CNAME | Alias auf einen anderen Namen | `ftp CNAME srv1.firma.de.` |
| MX | Mailserver mit Priorität | `MX 10 mail.firma.de.` |
| NS | zuständiger Nameserver | |
| PTR | Name zu IP (Rückwärtsauflösung) | |
| TXT | freier Text, z. B. SPF und DKIM | |
| SOA | Grunddaten der Zone | |

MX und CNAME zeigen immer auf einen **Namen**, nie auf eine IP. Zu diesem Namen muss ein A- oder AAAA-Eintrag existieren.

## nslookup lesen
```
Server:   router.local        <- wer geantwortet hat
Address:  fe80::1
Nicht autorisierende Antwort: <- kommt aus dem Cache
Name:     www.google.de
Addresses: 2a00:1450:4001:815::2003
           216.58.208.35
```
„Nicht autorisierend“ heißt: Der antwortende Server verwaltet die Zone nicht selbst.

## Intern und extern
Trägt ein Client einen **öffentlichen** DNS-Server wie 8.8.8.8 ein, findet er interne Server nicht mehr. Bei **Split-Horizon-DNS** liefert derselbe Name innen die private und außen die öffentliche Adresse.

**DNSSEC** signiert Einträge. Das sichert **Authentizität** und **Integrität**, verschlüsselt aber nichts.

> Falle: DNS nutzt UDP 53, bei großen Antworten und Zonentransfers TCP 53. In Firewallregeln beides beachten.
@karten
F: Unterschied rekursive und iterative Anfrage?
A: Rekursiv: Der gefragte Server liefert die fertige Antwort. Iterativ: Er nennt nur den nächsten zuständigen Server, der Fragende fragt selbst weiter.
F: Beschreibe die Auflösung von www.ihk.de ohne Cache.
A: Root-Server nennt die .de-Server, .de-Server nennt die Nameserver von ihk.de, diese nennen die IP von www.ihk.de.
F: Was machen A, AAAA, CNAME, MX und PTR?
A: A: Name zu IPv4. AAAA: Name zu IPv6. CNAME: Alias. MX: Mailserver der Domain. PTR: IP zu Name.
F: Was heißt „nicht autorisierende Antwort“?
A: Die Antwort kommt aus dem Cache oder von einem Forwarder, nicht vom offiziellen Nameserver der Zone.
F: Warum richtet man eine DNS-Weiterleitung zum Provider ein?
A: Der eigene Server muss nicht selbst iterativ auflösen. Der Provider hat viele Antworten im Cache, das geht schneller und spart Verkehr.
F: Welche Schutzziele erreicht DNSSEC, welches nicht?
A: Authentizität und Integrität durch Signaturen. **Keine** Vertraulichkeit, die Anfragen bleiben lesbar.
F: Was ist Split-Horizon-DNS?
A: Derselbe Name wird je nach Herkunft der Anfrage anders aufgelöst: intern zur privaten, extern zur öffentlichen Adresse.
F: Interne Server sind per Name nicht erreichbar, per IP schon. Was ist die typische Ursache?
A: Am Client ist ein öffentlicher DNS-Server eingetragen, der interne Namen nicht kennt.
@fragen
? In der Zone steht `ftp CNAME firma.de.`, der FTP-Dienst läuft aber auf srv5.firma.de. Was passiert?
+ Der Name ftp löst auf die Adresse von firma.de auf, die Verbindung landet beim falschen Server.
- Der Browser merkt den Fehler und fragt automatisch bei srv5.firma.de nach dem Dienst.
- Nichts, ein CNAME verteilt die Anfragen auf alle Server der Domain.
- Der Eintrag ist ungültig, weil ein CNAME nie auf die Hauptdomain zeigen darf.
= Ein CNAME ist ein Alias. Er muss auf den richtigen Namen zeigen: `ftp CNAME srv5.firma.de.`
? Die Zone enthält `MX 10 mail1.firma.de.`, aber Mails kommen nicht an. Was fehlt am ehesten?
+ ein A-Eintrag für mail1
- ein PTR-Eintrag für firma.de
- ein CNAME für firma.de
- eine höhere MX-Priorität
= Der MX nennt nur einen Namen. Ohne A oder AAAA dazu kennt niemand die Adresse.
?~ Ordne die Eintragsart ihrem Zweck zu.
PTR => IP zu Name
MX => zuständiger Mailserver
AAAA => Name zu IPv6-Adresse
TXT => SPF- und DKIM-Angaben
= PTR wird für die Rückwärtsauflösung gebraucht, z. B. bei der Spam-Prüfung.
? Ein ping auf www.shop.de und ein nslookup direkt danach zeigen verschiedene Adressen. Was ist eine plausible Erklärung?
+ Lastverteilung über DNS mit mehreren Adressen
- Ein ping nutzt kein DNS.
- Der Client hat seine Subnetzmaske geändert.
- nslookup zeigt immer die eigene Adresse.
= Große Anbieter geben wechselnde Adressen zurück. Auch verschiedene DNS-Server mit unterschiedlichem Cache kommen infrage.
? Was sichert DNSSEC?
+ dass eine DNS-Antwort echt und unverändert ist
- dass niemand die Anfrage mitlesen kann
- dass DNS-Server nicht überlastet werden
- dass nur interne Clients fragen dürfen
= Signaturen belegen Herkunft und Unversehrtheit. Vertraulich wird DNS erst mit DoT oder DoH.

@thema firewall | Firewall, DMZ und Proxy | ga2
@radar W21 S22 W22 S23 S24 W24 S25 S26
@kurz Regeln schreiben, Firewall-Arten unterscheiden, Server sicher platzieren.
@text
Eine Firewall lässt nur durch, was erlaubt ist. Die Grundregel lautet **Default Deny**: Alles verbieten, dann gezielt öffnen.

## Arten
| Art | Schicht | Was sie prüft |
|---|---|---|
| Paketfilter | 3 und 4 | IP, Port, Protokoll, jedes Paket für sich |
| Stateful Packet Inspection (SPI) | 3 und 4 | merkt sich Verbindungen, Antworten dürfen automatisch zurück |
| Next Generation Firewall (NGFW) | bis 7 | erkennt Anwendungen und Inhalte, mit IPS, Virenscan, URL-Filter |

Bei einem reinen Paketfilter brauchst du für die Antworten eigene Regeln. SPI führt eine **Zustandstabelle** und spart dir das.

## Regeln schreiben
| Aktion | Protokoll | Quell-IP | Ziel-IP | Quellport | Zielport | Richtung |
|---|---|---|---|---|---|---|
| allow | TCP | any | 203.0.113.10 | any | 443 | in |
| allow | TCP | 192.168.1.0/24 | any | any | 80, 443 | out |
| allow | UDP, TCP | 192.168.1.0/24 | 10.0.4.1 | any | 53 | out |
| deny | any | any | any | any | any | in und out |

1. Regeln gelten **von oben nach unten**, die erste passende zählt
2. Der **Quellport** ist fast immer `any`, der Client wählt ihn zufällig
3. Am Ende steht die Regel, die alles andere verbietet

## DMZ
:::kette
Internet
Firewall außen | nur 80, 443, 25
DMZ | Webserver, Reverse Proxy, Mail-Relay
Firewall innen | nur nötige Verbindungen
LAN | Datenbank, AD, Drucker
:::

Was aus dem Internet erreichbar sein muss, kommt in die DMZ. Wird der Webserver übernommen, steckt der Angreifer noch nicht im LAN.

## Proxy
- **Forward Proxy:** steht vor den Clients. Filtert, protokolliert, cacht Webzugriffe
- **Reverse Proxy:** steht vor den Servern. Versteckt sie, beendet TLS, verteilt Last, cacht

Anders als eine Portweiterleitung nimmt der Reverse Proxy die Verbindung selbst an und kann den Inhalt prüfen.

## TLS-Inspektion
Damit eine NGFW verschlüsselte Seiten scannen kann, bricht sie die Verbindung auf: Sie baut eine TLS-Verbindung zum Webserver und eine zweite zum Client, mit eigenem Zertifikat. Die Clients müssen der **CA der Firewall** vertrauen, sonst kommt eine Warnung. Nachteile: Datenschutz, höhere Last, manche Dienste brechen ab. Mitarbeiter und Betriebsrat müssen informiert sein.

**IDS** erkennt Angriffe und meldet sie, **IPS** blockt sie zusätzlich.

> Falle: Eine Firewall am Rand schützt nicht vor Angriffen von innen, vor infizierten USB-Sticks oder vor Phishing.
@karten
F: Was macht Stateful Packet Inspection?
A: Sie merkt sich erlaubte Verbindungen in einer Zustandstabelle. Antwortpakete dürfen ohne eigene Regel zurück.
F: Was kann eine NGFW mehr als eine SPI-Firewall?
A: Sie wertet bis Schicht 7 aus: erkennt Anwendungen, prüft Inhalte auf Schadsoftware, hat IPS und URL-Filter und kann TLS aufbrechen.
F: Was ist eine DMZ, und was gehört hinein?
A: Ein eigenes Netz zwischen Internet und LAN. Hinein gehören Dienste, die von außen erreichbar sein müssen: Webserver, Reverse Proxy, Mail-Relay.
F: Unterschied Forward Proxy und Reverse Proxy?
A: Forward Proxy vertritt Clients gegenüber dem Internet. Reverse Proxy vertritt Server gegenüber dem Internet.
F: Nenne vier Aufgaben eines Reverse Proxys.
A: Server verbergen, TLS beenden, Last verteilen, Inhalte cachen, Anfragen filtern
F: Wie funktioniert TLS-Inspektion an einer Firewall?
A: Die Firewall baut zwei getrennte TLS-Verbindungen auf, eine zum Server und eine zum Client mit eigenem Zertifikat. Dazwischen prüft sie den Klartext.
F: Unterschied IDS und IPS?
A: IDS erkennt und meldet Angriffe. IPS greift zusätzlich ein und blockt sie.
F: Wogegen schützt eine Firewall am Internetzugang nicht?
A: Gegen Angriffe aus dem eigenen Netz, Schadsoftware per USB, Phishing und Social Engineering, unsichere Passwörter.
F: Warum steht in Firewallregeln der Quellport meist auf „any“?
A: Clients wählen ihren Quellport zufällig aus dem Bereich ab 1024. Nur der Zielport beschreibt den Dienst.
@fragen
? Regel 1 verbietet allen Verkehr, Regel 2 erlaubt HTTPS ausgehend. Was passiert mit HTTPS?
+ Es wird geblockt, weil Regel 1 zuerst passt.
- Es wird erlaubt, weil Regel 2 genauer ist.
- Beide Regeln heben sich auf.
- Die Firewall fragt nach.
= Bei Firewalls zählt die Reihenfolge, nicht die Genauigkeit wie beim Routing. Verbote kommen ans Ende.
? Welche Server gehören in die DMZ? (zwei Antworten)
+ Webserver für Kunden
+ Mail-Relay
- Datenbankserver mit Personaldaten
- Domänencontroller
- Druckserver
= Nur was von außen erreichbar sein muss. Datenbank, AD und Drucker bleiben im LAN.
? Eine reine Paketfilter-Firewall erlaubt TCP 443 ausgehend, sonst nichts. Webseiten laden trotzdem nicht. Warum?
+ Es fehlt eine Regel für die eingehenden Antworten.
- HTTPS braucht UDP 443.
- Paketfilter können keine Ports auswerten.
- Der Client muss einen festen Quellport nutzen.
= Ohne Zustandstabelle sind Antworten einfach eingehende Pakete und werden verworfen. Zusätzlich braucht es DNS.
? Nach Einführung der TLS-Inspektion zeigt der Browser überall Zertifikatswarnungen. Was hilft?
+ das CA-Zertifikat der Firewall per GPO auf den Clients als vertrauenswürdig verteilen
- auf jedem aufgerufenen Webserver ein neues Zertifikat der Firewall installieren lassen
- die Uhrzeit auf allen Clients neu stellen und danach den Browser neu starten
- HTTPS an der Firewall sperren und alle Webseiten nur noch über HTTP aufrufen
= Die Firewall stellt Zertifikate selbst aus. Die Clients kennen ihre CA noch nicht.
? Verwaltungs-PCs sollen E-Mails verschlüsselt abrufen und versenden. Welche Zielports gibst du ausgehend frei? (zwei Antworten)
+ 993
+ 587
- 143
- 110
- 53
= IMAPS läuft auf 993, der Versand über Submission 587 (oder 465). 143 und 110 sind die unverschlüsselten Varianten.
? Was unterscheidet einen Reverse Proxy von einer Portweiterleitung?
+ Er nimmt die Verbindung selbst an und kann auf Anwendungsebene prüfen.
- Er ändert nur Adresse und Portnummer der eingehenden Pakete.
- Er arbeitet nur mit UDP, eine Portweiterleitung nur mit TCP.
- Er steht immer auf dem Client und filtert dessen Zugriffe.
= Portforwarding schreibt nur Adresse und Port um. Der Reverse Proxy baut eine zweite Verbindung zum Server auf.

@thema vpn | VPN | ga2
@radar S22 S23 W23 S25 W25
@kurz Standorte und Mitarbeiter sicher verbinden, IPsec, OpenVPN, WireGuard.
@text
Ein VPN baut durch ein unsicheres Netz einen verschlüsselten Tunnel. Die Pakete werden komplett verpackt und beim Gegenüber wieder ausgepackt.

## Arten
| Art | Verbindet | Eingerichtet auf |
|---|---|---|
| Site-to-Site | Standort mit Standort | VPN-Gateways, Router oder Firewalls beider Seiten |
| End-to-Site (Remote Access) | einzelnen Mitarbeiter mit Firma | Client auf dem Gerät und Gateway in der Firma |
| End-to-End | zwei Geräte direkt | beiden Geräten |

Bei Site-to-Site merken die Nutzer nichts davon, der Tunnel steht dauerhaft.

## Schutzziele
- **Vertraulichkeit:** Verschlüsselung, z. B. AES
- **Integrität:** Prüfwerte (HMAC) erkennen Änderungen
- **Authentizität:** Zertifikate oder Pre-Shared Keys belegen, wer da spricht

## IPsec
- **IKE** handelt Schlüssel und Verfahren aus (UDP 500)
- **ESP** verschlüsselt und schützt die Integrität
- **AH** schützt nur Integrität, verschlüsselt nicht, verträgt sich nicht mit NAT
- **Tunnelmodus:** ganzes IP-Paket wird verpackt (Site-to-Site). **Transportmodus:** nur die Nutzdaten

OpenVPN arbeitet mit TLS, meist UDP 1194. **WireGuard** ist schlank und schnell, nutzt feste Schlüsselpaare ohne CA, UDP 51820. Weniger Verwaltung, dafür müssen Admins die Schlüssel sauber pflegen.

## Wenn es nicht klappt
| Ursache | Lösung |
|---|---|
| falsche Zugangsdaten, abgelaufenes Zertifikat | prüfen, neu ausstellen |
| NAT im Hotspot zerstört IPsec | **NAT-Traversal** (UDP 4500) einschalten |
| Pakete zu groß, werden zerlegt | **MTU** im VPN-Client verkleinern |
| Provider vergibt keine öffentliche IPv4 | IPv6 nutzen oder öffentliche Adresse buchen |
| Nutzer hat kein VPN-Recht | in die Gruppe aufnehmen |

## Split Tunneling
Nur Firmenverkehr läuft durch den Tunnel, der Rest direkt ins Internet. Spart Bandbreite, aber die Firewall der Firma prüft den privaten Verkehr nicht. Mit **Full Tunnel** läuft alles über die Firma.

> Merke: Funktioniert das VPN bei allen anderen, liegt der Fehler beim Client oder bei seinen Rechten, nicht am Gateway.
@karten
F: Unterschied Site-to-Site und End-to-Site?
A: Site-to-Site verbindet ganze Standorte über ihre Gateways. End-to-Site verbindet ein einzelnes Gerät mit dem Firmennetz, der Client läuft auf dem Gerät.
F: Welche drei Schutzziele erfüllt ein VPN, und womit?
A: Vertraulichkeit durch Verschlüsselung, Integrität durch Prüfwerte (HMAC), Authentizität durch Zertifikate oder Pre-Shared Keys
F: Unterschied ESP und AH?
A: ESP verschlüsselt und sichert die Integrität. AH sichert nur Integrität und Herkunft, ohne Verschlüsselung, und scheitert an NAT.
F: Warum scheitert IPsec oft im Hotel-WLAN?
A: NAT verändert IP-Header und kann mit ESP ohne Ports nicht umgehen. NAT-Traversal verpackt ESP in UDP 4500.
F: Was ist Split Tunneling, und was ist der Nachteil?
A: Nur Verkehr zur Firma geht durch den Tunnel. Nachteil: Der übrige Verkehr umgeht die Schutzsysteme der Firma.
F: Vergleiche die Schlüsselverwaltung bei OpenVPN und WireGuard.
A: OpenVPN nutzt meist Zertifikate und braucht eine CA. WireGuard nutzt feste Schlüsselpaare ohne CA: weniger Aufwand, aber die öffentlichen Schlüssel müssen von Hand verteilt und geprüft werden.
F: Warum kann eine zu große MTU ein VPN stören?
A: Der VPN-Header kommt noch dazu. Das Paket wird zu groß, muss zerlegt werden oder wird verworfen. Abhilfe: MTU im VPN-Client verringern.
@fragen
? Eine Firma koppelt Filiale und Zentrale dauerhaft. Wo wird das VPN eingerichtet?
+ auf den Gateways oder Routern beider Standorte
- auf jedem PC der Filiale
- nur auf dem DHCP-Server der Zentrale
- auf den Switches der Filiale
= Site-to-Site: Die Gateways bauen den Tunnel, die Clients merken nichts.
? Welche Aussage zu IPsec stimmt?
+ Im Tunnelmodus wird das ganze ursprüngliche IP-Paket verpackt.
- Im Transportmodus bekommt jedes Paket einen zweiten IP-Header.
- AH verschlüsselt die Nutzdaten, ESP sichert nur die Kopfdaten.
- IKE überträgt die Nutzdaten, sobald der Tunnel aufgebaut ist.
= Tunnelmodus: neuer IP-Header außen, Original innen. IKE handelt nur Schlüssel aus. IPsec sitzt auf Schicht 3.
? Ein Laptop im VPN erreicht manche Webseiten am Tunnel vorbei, obwohl alles hindurch soll. Der Hotspot bietet IPv4 und IPv6. Was ist die Ursache?
+ Das VPN deckt nur IPv4 ab, IPv6-Verkehr läuft direkt ins Internet.
- Seiten mit HTTPS laufen nie durch einen VPN-Tunnel.
- Der Hotspot hat zu wenig Bandbreite für alle Pakete im Tunnel.
- Der VPN-Server verteilt den Verkehr absichtlich auf zwei Wege.
= Man nennt das IPv6-Leak. Lösung: IPv6 in den Tunnel aufnehmen oder am Client abschalten.
?~ Ordne Protokoll und Standardport zu.
IKE => UDP 500
NAT-Traversal => UDP 4500
OpenVPN => UDP 1194
WireGuard => UDP 51820
= ESP selbst hat keinen Port, es ist IP-Protokoll 50.
? Ein neuer Mitarbeiter kommt ins Internet, aber nicht ins VPN. Bei allen anderen läuft es. Was prüfst du zuerst?
+ seine Zugangsdaten und ob er für das VPN berechtigt ist
- ob das VPN-Gateway ausgefallen ist
- ob der Provider der Firma gestört ist
- ob die Firmen-Firewall neu gestartet werden muss
= Nur einer ist betroffen, also liegt es an seinem Konto, Gerät oder Netz.

@thema wlan | WLAN | ga2
@radar W21 S22 W23 S24 S25
@kurz Planen, absichern, Gäste trennen, Kanäle richtig wählen.
@rechnen poe
@text
## Standards
| Name | IEEE | Frequenz |
|---|---|---|
| Wi-Fi 4 | 802.11n | 2,4 und 5 GHz |
| Wi-Fi 5 | 802.11ac | 5 GHz |
| Wi-Fi 6 / 6E | 802.11ax | 2,4 und 5 GHz, 6E auch 6 GHz |
| Wi-Fi 7 | 802.11be | 2,4, 5 und 6 GHz |

**2,4 GHz** reicht weiter und kommt besser durch Wände, ist aber voll und langsam. Überlappungsfrei sind nur die Kanäle **1, 6 und 11** (in Europa mit 20 MHz auch 1, 5, 9, 13). **5 GHz** ist schneller, hat mehr Kanäle, reicht aber weniger weit. WLAN ist ein **Shared Medium**: Alle an einem Access Point teilen sich die Bandbreite.

## Absichern
| | WPA2/WPA3-Personal (PSK) | WPA2/WPA3-Enterprise |
|---|---|---|
| Anmeldung | ein Passwort für alle | jeder mit eigenem Konto oder Zertifikat |
| Technik | Pre-Shared Key, bei WPA3 SAE | 802.1X, EAP, RADIUS-Server |
| Mitarbeiter geht | Passwort überall ändern | nur sein Konto sperren |
| Für | zu Hause, kleine Büros | Firmen |

WPA3 schützt besser gegen Durchprobieren mitgeschnittener Anmeldungen. WEP und WPA mit TKIP sind veraltet. Eine **versteckte SSID** oder ein **MAC-Filter** sind kein echter Schutz.

## Planen
1. Räume ausmessen (**Site Survey**, Ausleuchtung) je Frequenz
2. Zahl und Standort der Access Points festlegen
3. Kanäle so verteilen, dass sich Nachbarn nicht stören
4. SSIDs und VLANs festlegen
5. Strom über PoE: Reicht das Budget des Switches?

Ein **WLAN-Controller** verwaltet viele Access Points zentral: Konfiguration, Updates, Kanäle, Roaming, Überwachung.

## Gäste
Eigene SSID, eigenes VLAN mit eigenem IP-Bereich, nur Internet. Mit einem **Captive Portal** landet der Gast auf einer Anmeldeseite, stimmt den Nutzungsbedingungen zu und gibt einen **Voucher** ein. So lassen sich Zeit und Datenmenge begrenzen.

## Scan lesen
- **SSID:** Name des Netzes, **BSSID:** MAC-Adresse des Access Points
- **Signal:** in dBm, näher an 0 ist besser. −50 ist sehr gut, −80 schwach
- **Kanal** und **Kanalbreite** in MHz

> Merke: Alte Geräte verschwinden nach dem Tausch der Access Points? Oft sendet der neue nur auf 5 GHz, das Gerät kann nur 2,4 GHz.
@karten
F: Vorteil von WPA2-Enterprise gegenüber PSK?
A: Jeder hat eigene Zugangsdaten. Verlässt jemand die Firma, sperrt man nur sein Konto. Zugriffe sind nachvollziehbar, Rechte und VLAN je Nutzer möglich.
F: Welche Komponenten braucht WPA-Enterprise?
A: Client (Supplicant), Access Point (Authenticator) und RADIUS-Server (Authentication Server), dazu 802.1X mit EAP
F: Welche 2,4-GHz-Kanäle überlappen sich nicht?
A: 1, 6 und 11. Bei 20 MHz Breite in Europa auch 1, 5, 9 und 13.
F: Was unterscheidet SSID und BSSID?
A: SSID ist der Name des Netzes. BSSID ist die MAC-Adresse des einzelnen Access Points.
F: Was macht ein Captive Portal?
A: Es leitet neue Geräte auf eine Webseite, auf der sie sich anmelden oder Bedingungen zustimmen, bevor sie ins Internet dürfen.
F: Nenne drei Aufgaben eines WLAN-Controllers.
A: Access Points zentral konfigurieren und aktualisieren, Kanäle und Sendeleistung steuern, Roaming und Überwachung
F: Was gehört zu einem sicheren Gäste-WLAN?
A: Eigene SSID, eigenes VLAN und IP-Netz, kein Zugriff auf das Firmennetz, Captive Portal mit begrenzter Zeit oder Datenmenge
F: Vergleiche 2,4 GHz und 5 GHz.
A: 2,4 GHz: mehr Reichweite, wenige Kanäle, viele Störungen. 5 GHz: schneller, mehr Kanäle, geringere Reichweite.
@fragen
? Ein Mitarbeiter verlässt die Firma. Das WLAN nutzt WPA2-PSK. Was ist zu tun?
+ Das gemeinsame Passwort muss auf allen Geräten geändert werden.
- Nichts, der Schlüssel verfällt automatisch.
- Nur sein Konto im RADIUS-Server sperren.
- Die SSID verstecken.
= Bei PSK kennt er den Schlüssel weiter. Genau das löst die Enterprise-Variante.
? Zwei Access Points in Hörweite nutzen Kanal 1 und Kanal 3. Was ist das Problem?
+ Die Kanäle überlappen sich und stören einander.
- Kanal 3 ist in Deutschland verboten.
- Clients können nur Kanal 1 nutzen.
- Es gibt kein Problem, die Kanäle sind verschieden.
= Ein 20-MHz-Kanal belegt rund vier Kanalnummern. Sauber sind 1, 6 und 11.
? Welche Signalstärke ist am besten?
+ −48 dBm
- −85 dBm
- −70 dBm
- −62 dBm
= Je näher an 0, desto stärker. Unter etwa −75 dBm wird es unzuverlässig.
? Welche Maßnahme schützt ein WLAN wirklich?
+ WPA3 oder WPA2-Enterprise mit AES
- SSID verstecken
- MAC-Filter
- Sendeleistung auf Maximum
= SSID und MAC-Adressen kann jeder mitlesen und fälschen.
? Was trennt Gäste sicher vom Firmennetz? (zwei Antworten)
+ ein eigenes VLAN mit eigenem Adressbereich
+ Firewallregeln, die nur Internet erlauben
- ein besonders langer WLAN-Name
- derselbe PSK mit anderem Kanal
- ein stärkerer Access Point
= Erst Trennung auf Schicht 2 plus Regeln auf Schicht 3 verhindern den Zugriff.

@thema auth | Anmeldung: AAA, 802.1X, MFA, SSO | ga2
@radar W21 S22 W22 S23 W23 S24 W25
@kurz Wer bist du, was darfst du, was hast du getan?
@text
## AAA
| | Frage | Beispiel |
|---|---|---|
| **Authentifizierung** | Wer bist du? | Benutzername und Passwort, Zertifikat |
| **Autorisierung** | Was darfst du? | VLAN 20, nur Lesezugriff |
| **Accounting** | Was hast du getan? | Anmeldezeit, Datenmenge |

Ein **RADIUS**-Server erledigt alle drei zentral für WLAN, VPN und Switches (UDP 1812 und 1813).

## 802.1X: Anmeldung am Port
:::folge Client (Supplicant) | Switch oder AP (Authenticator)
= Port ist gesperrt, nur Anmeldung erlaubt
> Anmeldedaten per EAP
= Switch reicht sie an den RADIUS-Server weiter
< Zugelassen: Port offen, passendes VLAN
:::

So kommt kein fremdes Gerät über eine offene Netzwerkdose ins LAN.

## Mehrere Faktoren
**Wissen** (Passwort, PIN), **Besitz** (Smartphone, Token, Chipkarte), **Biometrie** (Fingerabdruck, Gesicht). MFA heißt: mindestens zwei **verschiedene** Arten.

| Verfahren | Plus | Minus |
|---|---|---|
| Passwort allein | einfach, überall | weitergeben, erraten, Phishing |
| Zertifikat auf dem Gerät | stark, bequem | nur auf diesem Gerät, Verwaltung nötig |
| Hardware-Token (FIDO2) | sehr stark, phishing-sicher | Kosten, kann verloren gehen |
| App mit Einmalcode (TOTP) | günstig, schnell eingeführt | Smartphone nötig, Code abgreifbar |

## Gute Passwortregeln
Mindestlänge (12 oder mehr), keine Namen oder Wörter aus dem Wörterbuch, für jeden Dienst ein eigenes, Wechsel bei Verdacht. Das BSI rät nicht mehr zum regelmäßigen Zwangswechsel ohne Anlass, weil Nutzer dann nur hochzählen.

## Single Sign-on
Einmal anmelden, viele Dienste nutzen. In Windows-Domänen über **Kerberos** mit Tickets, im Web über **SAML** oder **OpenID Connect**. Plus: weniger Passwörter, zentral sperrbar. Minus: Ein gestohlener Zugang öffnet alles, und fällt der Dienst aus, kommt niemand mehr hinein.

> Falle: Passwort plus PIN ist **keine** Zwei-Faktor-Authentifizierung. Beides ist Wissen.
@karten
F: Was bedeuten die drei A in AAA?
A: Authentifizierung: Identität prüfen. Autorisierung: Rechte zuteilen. Accounting: Nutzung protokollieren.
F: Welche drei Rollen gibt es bei 802.1X?
A: Supplicant (Client), Authenticator (Switch oder Access Point), Authentication Server (meist RADIUS)
F: Nenne die drei Faktorarten mit je einem Beispiel.
A: Wissen: Passwort. Besitz: Smartcard oder Smartphone. Biometrie (Sein): Fingerabdruck.
F: Ist Passwort plus Sicherheitsfrage eine 2FA?
A: Nein, beides ist Wissen. Es müssen zwei verschiedene Arten von Faktoren sein.
F: Vor- und Nachteil von Single Sign-on?
A: Vorteil: ein Login für alles, zentral sperrbar. Nachteil: Ein gestohlener Zugang öffnet alle Dienste, der Anmeldedienst ist ein Single Point of Failure.
F: Warum ist eine Anmeldung mit Zertifikat sicherer als mit Passwort?
A: Sie kann nicht erraten oder am Telefon entlockt werden, ist an Gerät oder Person gebunden und nutzt lange kryptografische Schlüssel.
F: Was macht RADIUS?
A: Zentraler Dienst für AAA. Switch, Access Point oder VPN-Gateway fragen ihn, ob ein Nutzer hinein darf und welche Rechte er bekommt.
@fragen
?~ Ordne die Beispiele zu.
Prüfen von Benutzername und Passwort => Authentifizierung
Zuweisen von VLAN 30 => Autorisierung
Speichern der Anmeldezeit => Accounting
= Erst Identität, dann Rechte, dann Protokoll.
? Welche Kombinationen sind echte Zwei-Faktor-Authentifizierung? (zwei Antworten)
+ Passwort und Einmalcode aus einer App
+ Chipkarte und PIN
- Passwort und PIN
- Fingerabdruck und Gesichtsscan
- Benutzername und Passwort
= Es müssen zwei verschiedene Arten sein. Der Benutzername ist gar kein Faktor.
? Ein Besucher steckt seinen Laptop in eine freie Netzwerkdose und kommt nicht ins Netz. Welche Technik wirkt?
+ 802.1X am Switchport
- 802.1Q
- Spanning Tree
- DNSSEC
= Der Port öffnet erst nach erfolgreicher Anmeldung.
? Welche Anmeldung hilft am besten gegen Phishing?
+ FIDO2-Hardwareschlüssel
- ein langes Passwort
- SMS-Code
- Sicherheitsfrage
= FIDO2 bindet die Anmeldung an die echte Domain. Auf einer gefälschten Seite funktioniert der Schlüssel nicht. SMS-Codes kann man weitergeben.

@thema pki | Zertifikate, CA und TLS | ga2
@radar W21 S22 W22 S23 W23 W24 S26
@kurz Wem vertraut der Browser und warum, und was tun bei Warnungen?
@text
Ein **digitales Zertifikat** bestätigt: Dieser öffentliche Schlüssel gehört zu diesem Namen. Eine **Certificate Authority (CA)** prüft das und unterschreibt.

## Was steht drin?
Version, Seriennummer, Inhaber (z. B. Domain), **öffentlicher Schlüssel** des Inhabers, Aussteller, Gültigkeit von und bis, Signaturverfahren, **Signatur der CA**. Der private Schlüssel steht nie darin.

## Vertrauenskette
:::kette
Root-CA | selbst signiert, im Betriebssystem hinterlegt
Zwischen-CA | von der Root signiert
Serverzertifikat | www.firma.de
:::

Der Browser prüft: Kette bis zu einer bekannten Root? Name richtig? Zeitraum gültig? Nicht gesperrt (CRL, OCSP)?

Die CA signiert nicht das ganze Zertifikat, sondern seinen **Hashwert**. Deshalb darf das Hashverfahren keine Kollisionen erlauben. **MD5** und **SHA-1** sind raus: Ein Angreifer könnte ein gefälschtes Zertifikat mit gleichem Hash bauen.

## TLS-Handshake
:::folge Client | Server
> ClientHello: Versionen, Verfahren, Zufallswert, Schlüsselteil
< ServerHello: Auswahl, Schlüsselteil
< Zertifikat und Signatur
= Client prüft das Zertifikat
= Beide berechnen denselben Sitzungsschlüssel (Diffie-Hellman)
> Fertig, ab jetzt symmetrisch verschlüsselt
:::

TLS ist **hybrid**: Asymmetrisch wird der Server geprüft und der Schlüssel vereinbart, die Daten laufen symmetrisch, weil das viel schneller ist.

**TLS 1.3** ist besser als 1.2: Alte unsichere Verfahren sind gestrichen, Perfect Forward Secrecy ist Pflicht, der Handshake ist kürzer und größtenteils verschlüsselt.

## Warnungen verstehen
| Meldung | Ursache | Lösung |
|---|---|---|
| Aussteller unbekannt | CA nicht im Speicher | CA-Zertifikat verteilen (GPO) |
| Abgelaufen | Gültigkeit vorbei **oder** Uhr am PC falsch | erneuern oder Uhrzeit stellen |
| Name passt nicht | anderer Hostname im Zertifikat | passendes Zertifikat (SAN) |
| Protokollfehler | Version oder Verfahren passen nicht | Browser oder Server aktualisieren |

## Eigene oder öffentliche CA?
**Intern:** volle Kontrolle, sofort ausstellbar, kostenlos. Aber eigener Aufwand, und fremde Geräte vertrauen ihr nicht. **Öffentlich:** überall anerkannt, kein eigener Betrieb.

> Falle: Wird der private Schlüssel der CA bekannt, ist **alles** verloren: neue CA aufbauen und jedes ausgestellte Zertifikat ersetzen.
@karten
F: Nenne fünf Angaben in einem X.509-Zertifikat.
A: Inhaber, öffentlicher Schlüssel, Aussteller (CA), Gültigkeitszeitraum, Seriennummer, Signaturverfahren, Signatur der CA
F: Welche zwei Hauptaufgaben hat eine CA?
A: Identität des Antragstellers prüfen und Zertifikate ausstellen, also signieren. Außerdem: Zertifikate sperren (CRL, OCSP).
F: Was bedeutet hybride Verschlüsselung bei TLS?
A: Asymmetrisch werden Server geprüft und Schlüssel vereinbart. Danach wird symmetrisch verschlüsselt, weil das schneller ist.
F: Warum signiert eine CA nur den Hashwert des Zertifikats?
A: Der Hash ist kurz und schnell zu signieren und steht eindeutig für den Inhalt. Jede Änderung am Zertifikat ändert den Hash.
F: Was ist Perfect Forward Secrecy?
A: Für jede Sitzung wird ein eigener Schlüssel vereinbart. Wird später der private Schlüssel des Servers bekannt, bleiben alte Sitzungen trotzdem geheim.
F: Wozu dient Diffie-Hellman?
A: Zwei Seiten berechnen über eine offene Leitung einen gemeinsamen geheimen Schlüssel, ohne ihn zu übertragen.
F: Der Browser meldet „Zertifikat noch nicht gültig“, bei Kollegen klappt die Seite. Woran liegt es?
A: Wahrscheinlich geht die Uhr des PCs falsch.
F: Der private Schlüssel der internen CA wurde per Mail verschickt. Was ist zu tun?
A: Die CA ist kompromittiert: neue Schlüssel und CA erzeugen, alle ausgestellten Zertifikate ersetzen, die alte CA aus den Vertrauenslisten entfernen.
F: Nenne zwei Verbesserungen von TLS 1.3 gegenüber 1.2.
A: Unsichere alte Verfahren entfernt, Forward Secrecy immer aktiv, schnellerer Handshake, mehr davon verschlüsselt
@fragen
?> Bringe den TLS-Handshake in die richtige Reihenfolge.
1. Client sendet unterstützte Versionen und Verfahren
2. Server wählt aus und schickt sein Zertifikat
3. Client prüft das Zertifikat
4. Beide leiten den Sitzungsschlüssel ab
5. Nutzdaten werden symmetrisch verschlüsselt übertragen
= Erst wenn das Zertifikat geprüft und der Schlüssel vereinbart ist, fließen Daten.
? Was gehört nicht in ein Zertifikat?
+ der private Schlüssel des Inhabers
- der öffentliche Schlüssel des Inhabers
- die Gültigkeitsdauer
- die Signatur der CA
= Der private Schlüssel bleibt immer geheim auf dem Server.
? Ein Zertifikat ist gültig und von einer bekannten CA signiert. Was sagt das sicher aus?
+ Der öffentliche Schlüssel gehört zu der genannten Domain.
- Der Betreiber der Seite ist seriös.
- Die Seite enthält keine Schadsoftware.
- Der Server ist gehärtet.
= Auch Phishing-Seiten haben gültige Zertifikate. Bestätigt wird nur die Zuordnung von Name und Schlüssel.
? Warum gilt MD5 für Zertifikate als unsicher?
+ Man kann zwei verschiedene Inhalte mit demselben Hash erzeugen.
- Man kann aus dem Hash den privaten Schlüssel der CA berechnen.
- MD5-Hashes sind zu lang für heutige Zertifikate.
- MD5 lässt sich mit dem öffentlichen Schlüssel entschlüsseln.
= Das ist ein Kollisionsangriff. Hashes kann man nicht „entschlüsseln“, sie sind Einwegfunktionen.
? Warum verschlüsselt TLS die Nutzdaten nicht asymmetrisch?
+ Asymmetrische Verfahren sind für große Datenmengen viel zu langsam.
- Asymmetrische Verfahren sind unsicherer als symmetrische wie AES.
- Der Client hat keinen Zufallsgenerator.
- Der Client besitzt keinen eigenen privaten Schlüssel zum Senden.
= Deshalb hybrid: asymmetrisch für Prüfung und Schlüsseltausch, symmetrisch für den Rest.

@thema mail | E-Mail: Protokolle und Schutz | ga2
@radar W21 S22 W22 S23 S24 W24
@kurz SMTP, IMAP, POP3 und wie SPF, DKIM und DMARC Fälschungen stoppen.
@text
| Protokoll | Zweck | Port offen | Port verschlüsselt |
|---|---|---|---|
| SMTP | senden und weiterleiten | 25 (Server zu Server) | 465 (TLS), 587 (STARTTLS) |
| IMAP | abrufen, Mails bleiben auf dem Server | 143 | 993 |
| POP3 | abholen, meist mit Löschen | 110 | 995 |

**IMAP** nimmst du, wenn mehrere Geräte dasselbe Postfach nutzen. **STARTTLS** beginnt unverschlüsselt auf dem normalen Port und schaltet dann um. Bei 465, 993 und 995 ist die Verbindung von Anfang an verschlüsselt.

## Absender prüfen
Bei SMTP kann jeder einen beliebigen Absender eintragen. Drei DNS-Einträge helfen:

| | Frage | Wie |
|---|---|---|
| **SPF** | Darf dieser Server für die Domain senden? | TXT-Eintrag mit erlaubten Servern |
| **DKIM** | Ist die Mail echt und unverändert? | Server signiert, öffentlicher Schlüssel im DNS |
| **DMARC** | Was tun, wenn SPF oder DKIM scheitern? | Regel: `none`, `quarantine`, `reject` und Berichte |

SPF-Beispiel:
```
firma.de. TXT "v=spf1 mx include:spf.newsletter.example -all"
```
`mx`: die eigenen Mailserver dürfen. `include`: der Dienstleister auch. `-all`: alle anderen nicht.

Verschickt ein Newsletter-Anbieter Mails mit deinem Absender und fehlt er im SPF, landen sie im Spam oder werden abgewiesen.

## Spam und Phishing
**Spam** ist unerwünschte Massenmail. **Phishing** gibt sich als vertrauenswürdig aus, um Daten zu stehlen. Filter arbeiten mit Black- und Whitelists, Begriffen, Anhangtypen und Reputation. Verdächtige Anhänge laufen in einer **Sandbox**, einer abgeschotteten Umgebung, in der ihr Verhalten beobachtet wird.

**Recht:** Ist private Nutzung erlaubt, darf die Firma nicht einfach mitlesen. Beschäftigte müssen über die Kontrolle informiert sein.

**Inhalte schützen:** S/MIME und OpenPGP verschlüsseln Ende zu Ende. TLS schützt nur den Transport zwischen den Servern.
@karten
F: Unterschied IMAP und POP3?
A: IMAP lässt Mails auf dem Server und synchronisiert alle Geräte. POP3 lädt sie herunter, meist werden sie auf dem Server gelöscht.
F: Was prüft SPF?
A: Ob der sendende Server laut DNS-Eintrag der Absenderdomain Mails für diese Domain verschicken darf.
F: Was leistet DKIM?
A: Der Server signiert die Mail. Der Empfänger prüft mit dem öffentlichen Schlüssel aus dem DNS, ob sie echt und unverändert ist.
F: Wozu dient DMARC?
A: Es legt fest, was bei gescheitertem SPF oder DKIM passiert (nichts, Quarantäne, abweisen), und liefert Berichte.
F: Unterschied STARTTLS und implizites TLS?
A: STARTTLS beginnt unverschlüsselt und schaltet um (587, 143). Implizites TLS ist von Anfang an verschlüsselt (465, 993).
F: Welche Ports für verschlüsseltes Senden und Abrufen per IMAP?
A: Senden: 587 oder 465. IMAP: 993.
F: Was macht eine Sandbox in der Mailsicherheit?
A: Sie öffnet Anhänge in einer abgeschotteten virtuellen Umgebung und prüft, ob sie sich schädlich verhalten.
F: Unterschied Spam und Phishing?
A: Spam: unerwünschte Massenmails, meist Werbung. Phishing: gezielte Täuschung, um Zugangsdaten oder Geld zu stehlen.
@fragen
? Der Newsletter-Dienstleister verschickt Mails mit eurem Absender, sie landen im Spam. Was änderst du?
+ den Dienstleister im SPF-Eintrag der Domain aufnehmen
- den MX-Eintrag auf den Dienstleister umstellen
- Port 25 an eurer Firewall öffnen
- den Newsletter als Anhang verschicken
= SPF listet erlaubte Absender. Am besten auch DKIM für den Dienstleister einrichten. Der MX regelt nur den Empfang.
? Meldung im Header: „dkim=fail“. Was kann die Ursache sein? (zwei Antworten)
+ Die Mail wurde nach dem Signieren verändert.
+ Der öffentliche Schlüssel im DNS passt nicht.
- Das Postfach des Empfängers ist voll.
- Der Empfänger nutzt POP3.
- Der Betreff ist zu lang.
= DKIM prüft Signatur und Inhalt. Beides muss passen.
?~ Ordne Port und Dienst zu.
25 => SMTP zwischen Servern
587 => SMTP vom Client mit STARTTLS
993 => IMAP verschlüsselt
995 => POP3 verschlüsselt
= Client-Versand läuft heute über 587 oder 465, nicht über 25.
? Ein Mitarbeiter liest Mails am PC, Handy und Tablet. Welches Protokoll passt?
+ IMAP
- POP3
- SMTP
- SNMP
= IMAP hält alle Geräte synchron. SMTP dient nur dem Versand.
? Was schützt den Mailinhalt auch auf dem Mailserver?
+ S/MIME
- STARTTLS
- SPF
- IMAPS
= STARTTLS und IMAPS schützen nur den Weg. Auf dem Server liegt die Mail offen. S/MIME verschlüsselt Ende zu Ende.
