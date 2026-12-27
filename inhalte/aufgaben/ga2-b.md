@aufgabe g2b1 | WLAN für Personal und Gäste | ga2 | wlan auth kabel | ga2-B: Reha-Klinik Sonnenberg
@lage
Die **Reha-Klinik Sonnenberg** hat 120 Zimmer auf drei Etagen und erneuert ihr WLAN. Genutzt wird es vom Personal (Tablets mit Patientendaten) und von Gästen. Bisher gibt es ein einziges WLAN mit WPA2-PSK für alle.
@teil a | 6 | Beurteilen
Beschreibe drei Probleme der bisherigen Lösung.
@loesung
2| Gäste und Personal sind im selben Netz, Gäste könnten auf interne Geräte zugreifen
2| Alle kennen denselben Schlüssel. Verlässt jemand die Klinik, müsste er auf allen Geräten geändert werden
2| Zugriffe lassen sich keiner Person zuordnen, der Schlüssel kann weitergegeben oder durch Ausprobieren gefunden werden
@teil b | 6 | Erläutern
Für das Personal wird WPA2-Enterprise eingeführt. Nenne die drei beteiligten Komponenten nach 802.1X und beschreibe jeweils ihre Aufgabe.
@loesung
2| Supplicant: Endgerät, das sich mit eigenen Zugangsdaten oder Zertifikat anmeldet
2| Authenticator: Access Point, sperrt den Zugang und reicht die Anmeldung weiter
2| Authentication Server: RADIUS-Server, prüft die Daten und teilt Rechte oder VLAN zu
@teil c | 5 | Planen
Beschreibe zwei technische Maßnahmen für das Gäste-WLAN und erläutere den Nutzen eines Captive Portals mit Voucher.
@loesung
1| Eigene SSID
2| Eigenes VLAN mit eigenem IP-Bereich, Firewall erlaubt nur Internet
2| Captive Portal: Zustimmung zu Nutzungsbedingungen, Zugang zeitlich oder nach Datenmenge begrenzt, Codes je Gast sperrbar
@teil d | 5 | Berechnen
Pro Etage werden 7 Access Points mit je 19,5 W und 6 Telefone mit je 6 W über PoE versorgt. Zur Wahl stehen Switch A (24 Ports, 185 W PoE) und Switch B (16 Ports, 250 W PoE). Der Uplink nutzt einen der Ports. Welche Wahl triffst du? Begründe mit Rechnung.
@loesung
2| 7 × 19,5 W + 6 × 6 W = 136,5 W + 36 W = **172,5 W**
1| Benötigte Ports: 7 + 6 + 1 = 14
2| Beide reichen für heute. Switch A: 24 Ports, aber nur 12,5 W Reserve. Switch B: 77,5 W Reserve, 2 Ports frei. Eine der beiden Wahlen schlüssig begründet
i| Entscheidend ist die Begründung, z. B. A bei vielen weiteren Geräten ohne PoE, B bei geplanten weiteren Access Points
@teil e | 3 | Erklären
Nach dem Umbau finden ältere Messgeräte das WLAN nicht mehr. Nenne eine wahrscheinliche Ursache und eine Lösung.
@loesung
2| Die neuen Access Points senden nur auf 5 GHz, die Geräte beherrschen nur 2,4 GHz
1| 2,4 GHz für diese SSID einschalten oder Geräte ersetzen
i| Auch richtig: Die Geräte kennen das neue Sicherheitsverfahren (WPA3) nicht

@aufgabe g2b2 | Sicherer Zugriff von außen | ga2 | vpn auth | ga2-B: Reha-Klinik Sonnenberg
@lage
Die **Reha-Klinik Sonnenberg** verbindet sich mit einer Tagesklinik in der Nachbarstadt. Außerdem arbeiten Therapeutinnen zeitweise zu Hause und greifen auf das Klinikprogramm zu.
@teil a | 6 | Zuordnen und begründen
Welche VPN-Art eignet sich für die Tagesklinik, welche für die Therapeutinnen? Gib jeweils an, auf welchen Geräten das VPN eingerichtet wird.
@loesung
1| Tagesklinik: Site-to-Site-VPN
2| Eingerichtet auf Router, Firewall oder VPN-Gateway an beiden Standorten, die Clients brauchen nichts
1| Therapeutinnen: End-to-Site (Remote Access)
2| VPN-Client auf dem Notebook und VPN-Gateway in der Klinik
@teil b | 6 | Erläutern
Erläutere drei Schutzziele, die ein VPN mit IPsec erreicht, und womit es sie erreicht.
@loesung
2| Vertraulichkeit: Verschlüsselung der Pakete, z. B. AES mit ESP
2| Integrität: Prüfwerte (HMAC) zeigen jede Veränderung
2| Authentizität: Zertifikate oder Pre-Shared Keys belegen die Gegenstelle
@teil c | 5 | Fehler beheben
Eine Therapeutin kommt aus dem Hotel-WLAN nicht ins VPN, zu Hause klappt es. Erläutere eine technische Ursache und die passende Lösung.
@loesung
3| Das Hotel nutzt NAT. ESP hat keine Ports, deshalb kann der Router die Antworten keinem Gerät zuordnen. Mit AH schlägt außerdem die Integritätsprüfung fehl, weil NAT die Adresse ändert
2| NAT-Traversal aktivieren (IPsec in UDP 4500)
i| Ebenso richtig: Hotel sperrt die Ports, Lösung TLS-VPN über TCP 443. Oder: MTU zu groß, Lösung MTU verkleinern
@teil d | 8 | Vergleichen
Bisher reicht für die Anmeldung ein Passwort. Bewerte die folgenden Verfahren mit je einem Vor- und einem Nachteil: Einmalcode per App, Hardware-Schlüssel (FIDO2).
@loesung
2| App, Vorteil: kaum Kosten, schnell eingeführt, zweiter Faktor (Besitz)
2| App, Nachteil: Smartphone nötig, Code kann auf einer gefälschten Seite abgegriffen werden
2| FIDO2, Vorteil: an die echte Webadresse gebunden, dadurch sicher gegen Phishing
2| FIDO2, Nachteil: Anschaffungskosten, Verlust möglich, Ersatzverfahren nötig

@aufgabe g2b3 | Zertifikate und TLS | ga2 | pki krypto | ga2-B: Reha-Klinik Sonnenberg
@lage
Das Klinikprogramm der **Reha-Klinik Sonnenberg** läuft im Browser über HTTPS. Bisher nutzt es ein selbst signiertes Zertifikat.
@teil a | 4 | Nennen
Nenne vier Angaben, die in einem X.509-Zertifikat stehen.
@loesung
1| Inhaber (z. B. Domainname)
1| Öffentlicher Schlüssel des Inhabers
1| Ausstellende Zertifizierungsstelle
1| Gültigkeitszeitraum
i| Auch richtig: Seriennummer, Version, Signaturverfahren, Signatur der CA
@teil b | 6 | Beschreiben
Beschreibe den Ablauf des TLS-Verbindungsaufbaus in vier Schritten.
@loesung
2| Client schickt ClientHello mit TLS-Versionen, Verfahren und Zufallswert, Server wählt aus (ServerHello)
2| Server sendet sein Zertifikat, der Client prüft Aussteller, Name, Gültigkeit und Sperrung
1| Beide vereinbaren einen Sitzungsschlüssel, z. B. mit Diffie-Hellman
1| Danach werden die Daten symmetrisch verschlüsselt
@teil c | 4 | Erläutern
Erläutere, warum TLS asymmetrische und symmetrische Verfahren kombiniert.
@loesung
2| Asymmetrisch: Es ist kein vorher ausgetauschtes Geheimnis nötig, der Server lässt sich prüfen
2| Symmetrisch: viel schneller, deshalb für die eigentlichen Daten
@teil d | 6 | Fehler deuten
Nach der Umstellung auf eine interne CA melden sich Nutzer. Nenne zu jeder Meldung Ursache und Lösung.

1. „Der Aussteller des Zertifikats ist unbekannt.“ (alle PCs)
2. „Das Zertifikat ist noch nicht gültig.“ (nur ein PC)
@loesung
1| 1: Die interne CA ist auf den PCs nicht als vertrauenswürdig hinterlegt
2| 1: Root-Zertifikat verteilen, z. B. per Gruppenrichtlinie
1| 2: Datum oder Uhrzeit des PCs geht falsch
2| 2: Uhrzeit korrigieren, Abgleich per NTP einrichten
@teil e | 6 | Englischer Text
> "If the private key of a certificate authority is exposed, an attacker can issue certificates for any domain. All certificates signed by this authority must be considered untrustworthy, regardless of when they were issued."

Der private Schlüssel der internen CA lag versehentlich auf einer Netzwerkfreigabe. Erläutere anhand des Textes die Gefahr und beschreibe, was zu tun ist.
@loesung
2| Ein Angreifer kann für beliebige Namen gültig wirkende Zertifikate ausstellen und sich z. B. als Klinikserver ausgeben
2| Neue CA mit neuem Schlüsselpaar aufbauen, die alte aus den Vertrauenslisten entfernen
2| Alle bisher ausgestellten Zertifikate ersetzen, weil man keinem mehr trauen kann

@aufgabe g2b4 | DNS-Zone und E-Mail | ga2 | dns mail | ga2-B: Reha-Klinik Sonnenberg
@lage
Die **Reha-Klinik Sonnenberg** verwaltet ihre Zone `sonnenberg.example` selbst:
```
sonnenberg.example.       A      203.0.113.10
www.sonnenberg.example.   CNAME  sonnenberg.example.
buchung.sonnenberg.example. CNAME sonnenberg.example.
sonnenberg.example.       MX 10  mail1.sonnenberg.example.
sonnenberg.example.       MX 20  mail2.sonnenberg.example.
mail1.sonnenberg.example. A      203.0.113.25
sonnenberg.example.       TXT    "v=spf1 mx -all"
```
Die Terminbuchung läuft auf einem eigenen Server mit der Adresse `203.0.113.40`.
@teil a | 6 | Fehler finden
In der Zone stecken zwei Fehler. Beschreibe sie und gib die richtigen Einträge an.
@loesung
1| `buchung` zeigt per CNAME auf den Webserver statt auf den Buchungsserver
2| Richtig: `buchung.sonnenberg.example. A 203.0.113.40`
1| Für `mail2` fehlt die Adresse, der Name lässt sich nicht auflösen
2| Ergänzen: `mail2.sonnenberg.example. A` mit der IP des zweiten Mailservers
@teil b | 4 | Beschreiben
Ein Client in Hamburg ruft `www.sonnenberg.example` auf. Kein Server hat etwas im Cache. Beschreibe, wie der DNS-Server des Clients die Adresse ermittelt.
@loesung
1| Er fragt einen Root-Server, der nennt die Server für die Top-Level-Domain
1| Diese nennen die Nameserver der Zone `sonnenberg.example`
1| Der zuständige Nameserver liefert CNAME und A-Eintrag
1| Der DNS-Server speichert die Antwort im Cache und gibt sie an den Client
@teil c | 5 | Erläutern
Ein Dienstleister verschickt den Newsletter mit dem Absender `info@sonnenberg.example`. Viele Mails landen im Spam. Erläutere die Ursache anhand der Zone und beschreibe die Lösung.
@loesung
3| Der SPF-Eintrag erlaubt nur die eigenen Mailserver (`mx`), `-all` verbietet alle anderen. Der Dienstleister gehört nicht dazu
2| Den Dienstleister aufnehmen, z. B. `v=spf1 mx include:spf.dienstleister.example -all`
@teil d | 4 | Erläutern
Nenne zwei Schutzziele, die DNSSEC erreicht, und erläutere, wie.
@loesung
2| Authentizität: Die Einträge sind signiert, die Antwort stammt nachweislich vom Inhaber der Zone
2| Integrität: Die Signatur passt nur zum unveränderten Eintrag
@teil e | 5 | Einstellungen angeben
Ein Mailprogramm soll das Postfach auf mehreren Geräten synchron halten. Nenne Protokoll und Port für den verschlüsselten Abruf sowie Port und Verfahren für den Versand. Begründe die Wahl des Abrufprotokolls.
@loesung
2| IMAP über TLS, Port 993
1| SMTP über Port 587 mit STARTTLS (oder 465 mit TLS)
2| Bei IMAP bleiben die Mails auf dem Server, alle Geräte zeigen denselben Stand. POP3 lädt sie herunter
