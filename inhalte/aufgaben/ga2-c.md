@aufgabe g2c1 | Internetanschluss mit Reserve | ga2 | internet kabel | ga2-C: Spedition Nordlicht
@lage
Die **Spedition Nordlicht** steuert ihre 60 Lkw über eine Webanwendung in der Cloud. Ohne Internet steht der Betrieb. Bisher gibt es einen Anschluss, der laut SLA 99,5 % Verfügbarkeit bietet. Diese Angebote liegen für eine zweite Leitung vor:

| Anbieter | Technik | Verfügbarkeit | Down/Up in Mbit/s | im Monat |
|---|---|---|---|---|
| A | VDSL, dasselbe Kabel wie bisher | 99,0 % | 100 / 40 | 49 € |
| B | Glasfaser, eigene Trasse | 99,5 % | 500 / 500 | 189 € |
| C | 5G-Mobilfunk | 98,0 % | 200 / 50 | 69 € |
@teil a | 4 | Berechnen
Wie viele Stunden darf der bisherige Anschluss im Jahr (365 Tage) ausfallen, ohne dass das SLA verletzt ist?
@loesung
2| 365 × 24 h = 8.760 h
2| 0,5 % davon = **43,8 h**
@teil b | 5 | Berechnen
Gefordert ist eine Gesamtverfügbarkeit von mindestens 99,99 %. Prüfe rechnerisch, ob B und C zusammen mit dem bisherigen Anschluss das Ziel erreichen.
@loesung
2| Mit B: 1 − 0,005 × 0,005 = 0,999975 = **99,9975 %**, erreicht
2| Mit C: 1 − 0,005 × 0,02 = 0,9999 = **99,99 %**, gerade erreicht
1| Rechenweg erkennbar: Ausfallwahrscheinlichkeiten multiplizieren und von 1 abziehen
@teil c | 6 | Entscheiden
Empfiehl eines der drei Angebote und begründe mit zwei Argumenten. Erkläre außerdem, warum A ausscheidet.
@loesung
2| A nutzt dasselbe Kabel. Ein Schaden an der Trasse trennt beide Leitungen, echte Redundanz fehlt
2| Erstes Argument, z. B. B: eigene Trasse und höchste Verfügbarkeit. Oder C: ganz andere Technik, unabhängig von Kabeln
2| Zweites Argument, z. B. B: hoher Upload für Cloud und Backup. Oder C: günstiger und als Reserve ausreichend
@teil d | 5 | Berechnen
Telematikdaten mit 6 GiB sollen in höchstens 20 Minuten in die Cloud. Reicht der Upload von C (50 Mbit/s) bei 5 % Overhead?
@loesung
2| 6 × 1.024³ × 8 = 51.539.607.552 bit, × 1,05 = 54.116.587.930 bit
2| ÷ 50.000.000 bit/s = 1.082 s, also rund 18 min 2 s
1| Ja, die Übertragung dauert weniger als 20 Minuten
@teil e | 5 | Begründen
Das neue Lager liegt 180 m vom Büro entfernt. Begründe mit zwei Argumenten, warum du Glasfaser verlegst, und nenne das Bauteil, mit dem sie an den Switch angeschlossen wird.
@loesung
2| Kupfer ist auf 100 m begrenzt, Glasfaser überbrückt die Strecke problemlos
2| Galvanische Trennung der Gebäude: kein Potenzialausgleich über das Kabel, Schutz bei Blitzschlag
1| SFP- oder SFP+-Modul
i| Auch richtig: unempfindlich gegen elektromagnetische Störungen, Reserve für höhere Bandbreiten

@aufgabe g2c2 | NAT und der Weg zu IPv6 | ga2 | nat ipv6 osi | ga2-C: Spedition Nordlicht
@lage
Die **Spedition Nordlicht** nutzt intern `10.40.0.0/16`. Der Router hat die öffentliche Adresse `203.0.113.77`. Zwei Disponenten (`10.40.1.11` und `10.40.1.12`) öffnen gleichzeitig dieselbe Seite auf dem Server `198.51.100.20`, Port 443. Beide PCs verwenden zufällig den Quellport 51000.
@teil a | 3 | Erläutern
Erläutere, warum die Pakete ohne NAT keine Antwort bekämen.
@loesung
3| Private Adressen (RFC 1918) werden im Internet nicht geroutet. Der Server könnte die Antwort nicht an `10.40.1.11` zurückschicken
@teil b | 8 | Pakete ergänzen
Gib Quell- und Zieladresse mit Port für diese vier Pakete an:

1. PC 1 zum Router
2. Router zum Server (für PC 1)
3. Router zum Server (für PC 2)
4. Router zu PC 2 (Antwort)
@loesung
2| 1: `10.40.1.11:51000` an `198.51.100.20:443`
2| 2: `203.0.113.77:Port A` an `198.51.100.20:443`
2| 3: `203.0.113.77:Port B` an `198.51.100.20:443`, Port B ist **anders** als Port A
2| 4: `198.51.100.20:443` an `10.40.1.12:51000`
i| Port A und B sind frei gewählt zwischen 1024 und 65535
@teil c | 3 | Erläutern
Die Verbindung ist mit TLS verschlüsselt. Erläutere, warum der Router trotzdem Adresse und Port ändern kann.
@loesung
3| TLS schützt nur die Nutzdaten oberhalb von TCP. IP- und TCP-Header stehen unverschlüsselt davor
@teil d | 4 | Erläutern
Ein Lkw-Terminal hängt über Mobilfunk mit Carrier-Grade NAT am Netz. Erläutere, warum die Zentrale keine Verbindung zum Terminal aufbauen kann, und nenne eine Abhilfe.
@loesung
2| Das Terminal hat keine eigene öffentliche Adresse. Sie gehört dem Provider und wird von vielen Kunden geteilt, Anfragen von außen haben kein Ziel
2| Das Terminal baut selbst einen VPN-Tunnel zur Zentrale auf (oder IPv6, oder feste öffentliche IP buchen)
@teil e | 7 | IPv6 beurteilen
Künftig soll Dual Stack eingesetzt werden.

1. Erkläre den Begriff.
2. Ordne ein: `fe80::1a2b:3c4d` und `2001:db8:77:1::20`.
3. Nenne einen Grund, warum die Firma DHCPv6 statt SLAAC nutzen will.
@loesung
2| Dual Stack: Geräte haben gleichzeitig IPv4- und IPv6-Adressen und nutzen, was die Gegenstelle anbietet
1| `fe80…` ist eine Link-Local-Adresse, nur im eigenen Segment gültig
2| `2001:db8…` ist eine Global-Unicast-Adresse, wird geroutet
2| DHCPv6 vergibt Adressen zentral und protokolliert, welches Gerät welche hatte

@aufgabe g2c3 | Verdächtiger Verkehr im LAN | ga2 | netzangriffe monitoring vlan | ga2-C: Spedition Nordlicht
@lage
Das Überwachungssystem der **Spedition Nordlicht** meldet auffälligen ARP-Verkehr im Netz `10.40.1.0/24`. Das Gateway hat die Adresse `10.40.1.1`. Du richtest einen Monitoring-Port ein und siehst:
```
Nr  Quelle (MAC)        Ziel (MAC)          Info
1   aa:aa:aa:00:00:01   11:22:33:00:00:15   10.40.1.1  is at aa:aa:aa:00:00:01
2   de:ad:be:ef:00:42   11:22:33:00:00:15   10.40.1.1  is at de:ad:be:ef:00:42
3   de:ad:be:ef:00:42   aa:aa:aa:00:00:01   10.40.1.15 is at de:ad:be:ef:00:42
```
@teil a | 3 | Beschreiben
Beschreibe, was ein Monitoring-Port (Port Mirroring) macht.
@loesung
3| Der Switch kopiert den Verkehr eines oder mehrerer Ports zusätzlich auf diesen Port, dort zeichnet ein Analysegerät mit. Der normale Betrieb läuft weiter
@teil b | 7 | Auswerten
Erläutere anhand des Mitschnitts, welcher Angriff stattfindet und wie du ihn erkennst. Gehe auf die Zeilen 2 und 3 ein.
@loesung
2| ARP-Spoofing (ARP-Poisoning) mit dem Ziel Man-in-the-Middle
2| Zeile 2: Eine fremde MAC behauptet gegenüber dem PC, das Gateway `10.40.1.1` zu sein. Zeile 1 zeigt die echte MAC
2| Zeile 3: Dieselbe MAC gibt sich gegenüber dem Gateway als PC `10.40.1.15` aus
1| Beide schicken ihren Verkehr dadurch über den Angreifer
@teil c | 4 | Folgen
Beschreibe zwei Schäden, die der Spedition dadurch entstehen können.
@loesung
2| Zugangsdaten oder Kundendaten werden mitgelesen (Verlust der Vertraulichkeit)
2| Daten werden unterwegs verändert, z. B. Lieferadressen oder Bankverbindungen (Verlust der Integrität)
@teil d | 6 | Port Security
Auf den Switchports wird Port Security eingerichtet: höchstens eine MAC-Adresse, Modus „shutdown“.

1. Erläutere, was passiert, wenn ein fremdes Notebook angesteckt wird.
2. Beurteile, ob Port Security den gezeigten Angriff verhindert hätte.
@loesung
3| 1: Der Port erkennt die unbekannte MAC und wird sofort abgeschaltet. Er bleibt zu, bis ein Administrator ihn wieder freigibt
3| 2: Nur, wenn der Angreifer ein fremdes Gerät nutzt. Kommt der Angriff von einem erlaubten PC mit gültiger MAC, greift die Funktion nicht, weil sie den Inhalt der ARP-Pakete nicht prüft
@teil e | 6 | Schutz
Nenne drei weitere Maßnahmen gegen solche Angriffe und erläutere jeweils kurz die Wirkung.
@loesung
2| Dynamic ARP Inspection: Der Switch verwirft ARP-Pakete, die nicht zur Liste aus DHCP Snooping passen
2| 802.1X: Nur angemeldete Geräte kommen überhaupt ins Netz
2| Verschlüsselte Protokolle (TLS, VPN): Mitgelesenes ist wertlos, falsche Gegenstellen fallen durch das Zertifikat auf
i| Auch richtig: kleinere VLANs, SIEM mit Alarm

@aufgabe g2c4 | Telefonie über das Netzwerk | ga2 | voip monitoring tcp | ga2-C: Spedition Nordlicht
@lage
Die **Spedition Nordlicht** stellt auf VoIP um. In Spitzenzeiten laufen 18 externe Gespräche gleichzeitig. Der Codec braucht 80 kbit/s je Richtung, dazu kommen 20 % Overhead.
@teil a | 5 | Berechnen
Berechne die nötige Bandbreite je Richtung in Mbit/s. Reicht ein Anschluss mit 50 Mbit/s Download und 2 Mbit/s Upload?
@loesung
2| 18 × 80 kbit/s = 1.440 kbit/s
1| × 1,2 = 1.728 kbit/s = **1,728 Mbit/s**
2| Rechnerisch ja, aber der Upload ist zu 86 % belegt. Schon ein Mailanhang stört die Gespräche, deshalb mehr Upload oder mindestens QoS
@teil b | 4 | Erläutern
Erläutere die Begriffe Jitter und Latenz und ihre Auswirkung auf ein Telefonat.
@loesung
2| Latenz: Verzögerung zwischen Senden und Empfangen. Man fällt sich ins Wort
2| Jitter: Schwankung dieser Verzögerung. Die Sprache klingt abgehackt
@teil c | 6 | Begründen
Begründe mit drei Argumenten, warum die Telefone ein eigenes VLAN bekommen.
@loesung
2| Sprachverkehr lässt sich gezielt priorisieren (QoS)
2| Telefone sind vor Angriffen und Schadsoftware aus dem Datennetz geschützt
2| Fehler lassen sich leichter eingrenzen, neue Telefone einfacher einbinden
@teil d | 4 | Begründen
Sprachdaten werden mit UDP und nicht mit TCP übertragen. Begründe das.
@loesung
2| UDP baut keine Verbindung auf und wartet nicht auf Bestätigungen, das spart Zeit
2| Verspätet wiederholte Pakete wären bei Sprache nutzlos, kleine Lücken gleicht der Codec aus
@teil e | 5 | Überwachen
Nenne drei Werte, die du an Switch und Telefonanlage überwachst, und gib zu einem davon einen sinnvollen Schwellwert mit Reaktion an.
@loesung
3| Drei Werte, z. B. Auslastung des Uplinks, Paketverlust, PoE-Leistung, Zahl der Gespräche, Portstatus
2| Beispiel: Uplink über 80 % für 5 Minuten, dann Meldung per Mail an das Netzwerkteam
