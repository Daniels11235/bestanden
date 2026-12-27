@aufgabe g2a1 | Adressplan und Routing für drei Standorte | ga2 | ipv4 routing ipv6 | ga2-A: Stadtwerke Auental
@lage
Du arbeitest im IT-Team der **Stadtwerke Auental**. Neben der Zentrale gibt es ein Wasserwerk und ein Kundenzentrum. Die Zentrale bekommt ein neues Netz: `172.20.8.0/22`. Es soll ohne Lücken aufgeteilt werden, die größte Abteilung zuerst.

| Bereich | Hosts (mit Gateway) |
|---|---|
| Verwaltung | 400 |
| Technik | 200 |
| Leitstelle | 60 |
@teil a | 8 | Netze berechnen
Gib für jeden Bereich Netz-ID und Subnetzmaske (dezimal) an. Nenne zusätzlich die erste freie Adresse nach der Leitstelle.
@loesung
2| Verwaltung: `172.20.8.0`, `255.255.254.0` (/23, 510 Hosts)
2| Technik: `172.20.10.0`, `255.255.255.0` (/24, 254 Hosts)
2| Leitstelle: `172.20.11.0`, `255.255.255.192` (/26, 62 Hosts)
2| Erste freie Adresse: `172.20.11.64`
@teil b | 8 | Routingtabelle ergänzen
Der Router der Zentrale hat diese Anschlüsse:

- eth0: Internet, `198.51.100.2/30`, Gegenstelle `198.51.100.1`
- eth1: LAN der Zentrale `172.20.8.0/22`
- eth2: Transfernetz zum Wasserwerk `10.0.0.0/30`, dortiger Router `10.0.0.2`, Netz dahinter `172.20.16.0/24`
- eth3: Transfernetz zum Kundenzentrum `10.0.0.4/30`, dortiger Router `10.0.0.6`, Netz dahinter `172.20.17.0/24`

Schreib alle Einträge auf, mit denen beide Standorte und das Internet erreichbar sind (Netz, Maske, Next-Hop oder Schnittstelle).
@loesung
1| `172.20.8.0`, `255.255.252.0`, direkt eth1
1| `10.0.0.0`, `255.255.255.252`, direkt eth2
1| `10.0.0.4`, `255.255.255.252`, direkt eth3
1| `198.51.100.0`, `255.255.255.252`, direkt eth0
1| `172.20.16.0`, `255.255.255.0`, Next-Hop `10.0.0.2`
1| `172.20.17.0`, `255.255.255.0`, Next-Hop `10.0.0.6`
2| Default-Route `0.0.0.0`, `0.0.0.0`, Next-Hop `198.51.100.1`
@teil c | 4 | Erläutern
In zwei Jahren kommen acht Außenstellen dazu. Erläutere zwei Gründe, dann auf ein dynamisches Routingprotokoll umzustellen.
@loesung
2| Neue Netze und Änderungen werden automatisch an alle Router verteilt, niemand muss auf jedem Router Einträge pflegen
2| Fällt eine Leitung aus, berechnen die Router selbst einen anderen Weg, die Standorte bleiben erreichbar
i| Auch richtig: weniger Tippfehler, beste Wege nach Bandbreite
@teil d | 6 | IPv6 planen
Der Provider teilt `2001:db8:a7::/56` zu. Intern werden nur /64-Netze benutzt. Gib die Zahl der möglichen Netze mit Rechenweg an sowie das erste und das letzte Netz.
@loesung
2| 64 − 56 = 8 Bit stehen für Subnetze zur Verfügung, 2^8 = **256** Netze
2| Erstes Netz: `2001:db8:a7::/64`
2| Letztes Netz: `2001:db8:a7:ff::/64`

@aufgabe g2a2 | Firewall und DMZ | ga2 | firewall nat | ga2-A: Stadtwerke Auental
@lage
Die **Stadtwerke Auental** betreiben ein Kundenportal (`10.10.10.10`) und ein Mail-Relay (`10.10.10.25`). Beide stehen in einer DMZ. Das LAN hat den Bereich `172.20.8.0/22`. Die Firewall arbeitet mit Stateful Packet Inspection.
@teil a | 4 | Erläutern
Erläutere, warum das Kundenportal in einer DMZ steht und nicht im LAN.
@loesung
2| Das Portal muss aus dem Internet erreichbar sein und ist damit angreifbar
2| Wird es übernommen, ist der Angreifer nur in der DMZ. Eine zweite Regelgrenze verhindert den direkten Zugriff aufs LAN
@teil b | 10 | Regeln aufstellen
Erstelle die Firewallregeln (Aktion, Protokoll, Quell-IP, Ziel-IP, Zielport) für diese Anforderungen:

1. Kunden erreichen das Portal nur verschlüsselt
2. Fremde Mailserver liefern Mails ein
3. LAN-Nutzer surfen verschlüsselt und unverschlüsselt
4. LAN-Nutzer fragen den DNS-Server `10.10.10.53` in der DMZ
5. Alles andere ist verboten
@loesung
2| allow, TCP, any, `10.10.10.10`, 443
2| allow, TCP, any, `10.10.10.25`, 25
2| allow, TCP, `172.20.8.0/22`, any, 80 und 443
2| allow, UDP (und TCP), `172.20.8.0/22`, `10.10.10.53`, 53
2| deny, any, any, any, any, als **letzte** Regel
@teil c | 4 | Vergleichen
Erläutere den Unterschied zwischen einem einfachen Paketfilter und Stateful Packet Inspection.
@loesung
2| Paketfilter prüft jedes Paket einzeln nach IP, Port und Protokoll. Antworten brauchen eigene Regeln
2| SPI merkt sich erlaubte Verbindungen in einer Zustandstabelle und lässt zugehörige Antworten automatisch durch
@teil d | 6 | Erläutern
Statt einer Portweiterleitung soll ein Reverse Proxy vor das Portal. Erläutere drei Vorteile.
@loesung
2| Der Webserver ist von außen nicht direkt sichtbar, der Proxy nimmt die Verbindung selbst an
2| TLS endet am Proxy, Zertifikate liegen zentral, Anfragen lassen sich auf Angriffe prüfen
2| Lastverteilung auf mehrere Server und Caching häufiger Inhalte
i| Auch richtig: Kompression, mehrere Dienste unter einer öffentlichen IP

@aufgabe g2a3 | VLANs im Wasserwerk | ga2 | vlan dhcp | ga2-A: Stadtwerke Auental
@lage
Im Wasserwerk der **Stadtwerke Auental** steht ein Switch mit 24 Ports. Es gibt drei VLANs:

| VLAN | Zweck | Netz |
|---|---|---|
| 10 | Büro-PCs | `172.20.16.0/26` |
| 20 | Steuerung | `172.20.16.64/27` |
| 30 | Telefone | `172.20.16.96/27` |

Der Router ist über Port 24 angebunden und routet zwischen den VLANs (Router-on-a-Stick). An Port 23 hängt ein Access Point mit zwei SSIDs für Büro und Telefone.
@teil a | 4 | Erläutern
Erläutere zwei Gründe, die Steuerung in ein eigenes VLAN zu legen.
@loesung
2| Sicherheit: Büro-PCs erreichen die Steuerung nur über den Router, dort lassen sich Regeln setzen. Schadsoftware breitet sich nicht einfach aus
2| Eigene Broadcast-Domäne: weniger störender Verkehr für zeitkritische Geräte
i| Auch richtig: Priorisierung, einfachere Fehlersuche
@teil b | 6 | Ports einstellen
Gib für die Ports VLAN-Nummern und Modus (tagged oder untagged) an: Port 1 (Büro-PC), Port 12 (Steuerung), Port 18 (Telefon), Port 23 (Access Point), Port 24 (Router).
@loesung
1| Port 1: VLAN 10, untagged
1| Port 12: VLAN 20, untagged
1| Port 18: VLAN 30, untagged
1| Port 23: VLAN 10 und 30, tagged
2| Port 24: VLAN 10, 20 und 30, tagged
@teil c | 6 | Fehler finden
Die Steuerungsgeräte erreichen kein anderes Netz. Auszug vom Router:
```
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 172.20.16.62 255.255.255.192
interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 172.20.16.98 255.255.255.224
```
Beschreibe den Fehler und nenne eine richtige Einstellung.
@loesung
3| Die Adresse `172.20.16.98` liegt nicht im Netz `172.20.16.64/27` (Hosts .65 bis .94), sondern im Netz der Telefone
3| Richtig ist eine Adresse aus dem Bereich, z. B. `172.20.16.94 255.255.255.224`. Sie muss als Gateway bei den Geräten eingetragen sein
@teil d | 5 | Erläutern
Der DHCP-Server steht in der Zentrale. Clients im Wasserwerk bekommen Adressen aus `169.254.0.0/16`. Erläutere die Ursache und die Lösung.
@loesung
1| Die Adresse ist APIPA: Der Client hat keinen DHCP-Server erreicht
2| DHCP Discover ist ein Broadcast und wird vom Router nicht in andere Netze weitergeleitet
2| Auf jedem VLAN-Interface ein DHCP-Relay (ip helper-address) mit der Adresse des DHCP-Servers einrichten
@teil e | 4 | Vergleichen
Zur zweiten Halle sollen zwei Leitungen zwischen den Switches liegen. Vergleiche, was Spanning Tree und Link Aggregation daraus machen.
@loesung
2| Spanning Tree sperrt eine Leitung, um eine Schleife zu verhindern. Sie ist nur Reserve
2| Link Aggregation bündelt beide: höherer Durchsatz, bei Ausfall läuft die andere weiter

@aufgabe g2a4 | Störungen eingrenzen | ga2 | fehlersuche dns internet monitoring | ga2-A: Stadtwerke Auental
@lage
Im Kundenzentrum der **Stadtwerke Auental** häufen sich Störungen. Du nimmst die Tickets auf.
@teil a | 6 | Ausgabe erklären
Du bekommst diese Ausgabe:
```
> nslookup portal.auental.example
Server:   dns1.auental.example
Address:  172.20.8.53

Nicht autorisierende Antwort:
Name:     portal.auental.example
Addresses: 2001:db8:a7:10::10
           198.51.100.80
```
Erkläre die Bedeutung der Angaben „Server/Address“, „Nicht autorisierende Antwort“ und der beiden Adressen am Ende.
@loesung
2| Server/Address: Name und IP des DNS-Servers, der geantwortet hat
2| Nicht autorisierend: Die Antwort stammt aus dem Cache oder von einem Weiterleiter, nicht vom zuständigen Nameserver der Zone
2| Der Name hat eine IPv6-Adresse (AAAA) und eine IPv4-Adresse (A)
@teil b | 6 | Vorgehen
Ein PC erreicht `172.20.17.1` (Gateway) und `198.51.100.80`, aber keine Webseite über ihren Namen. Nenne die Ursache und beschreibe zwei Schritte, mit denen du sie prüfst oder behebst.
@loesung
2| Die Namensauflösung funktioniert nicht, Kabel, IP und Routing sind in Ordnung
2| Mit `ipconfig /all` den eingetragenen DNS-Server prüfen, mit `nslookup` testen
2| Richtigen DNS-Server eintragen oder per DHCP beziehen, danach den Cache mit `ipconfig /flushdns` leeren
@teil c | 5 | Berechnen
Jede Nacht wird eine Sicherung mit 24 GiB über eine Leitung mit 100 Mbit/s übertragen. Rechne mit 10 % Overhead. Wie lange dauert das in Minuten und Sekunden?
@loesung
2| 24 × 1.024³ × 8 = 206.158.430.208 bit
1| × 1,1 = 226.774.273.229 bit (gerundet)
1| ÷ 100.000.000 bit/s = 2.267,7 s
1| **37 min 48 s**
@teil d | 4 | Beurteilen
Ein Kollege sagt: „Der Webserver antwortet nicht auf ping, also ist er aus.“ Beurteile die Aussage und nenne eine bessere Prüfung.
@loesung
2| Die Aussage stimmt so nicht: ICMP kann durch eine Firewall oder am Server gesperrt sein
2| Den Dienst selbst prüfen, z. B. Webseite aufrufen oder Port 443 testen (`Test-NetConnection`, `nc`)
@teil e | 4 | Erläutern
Künftig soll das Monitoring Ausfälle sofort melden. Erläutere, warum SNMP-Traps dafür besser geeignet sind als regelmäßige Abfragen.
@loesung
2| Bei Abfragen (Polling) fällt ein Ausfall erst beim nächsten Durchlauf auf
2| Ein Trap wird vom Gerät selbst gesendet, sobald ein Ereignis oder Schwellwert eintritt
