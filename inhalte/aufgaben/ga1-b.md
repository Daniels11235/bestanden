@aufgabe g1b1 | Umzug in die Cloud | ga1 | cloud datenschutz betrieb | ga1-B: Verlag Papierboot
@lage
Der **Verlag Papierboot** gibt Kinderbücher heraus und betreibt einen Onlineshop auf eigenen Servern. Vor Weihnachten bricht der Shop regelmäßig unter der Last zusammen. Die Geschäftsführung denkt über die Cloud nach.
@teil a | 6 | Erläutern
Erläutere zwei Vorteile und einen Nachteil einer Public Cloud für den Verlag. Beziehe dich auf die Situation.
@loesung
2| Skalierung: Vor Weihnachten lassen sich zusätzliche Webserver kurzfristig buchen und danach wieder abgeben
2| Keine Investition in Hardware, die nur wenige Wochen gebraucht wird, bezahlt wird nach Nutzung
2| Nachteil: Abhängigkeit vom Anbieter und von der Internetanbindung oder Aufwand für Datenschutz
i| „Billiger“ ohne Begründung gibt keine Punkte
@teil b | 6 | Zuordnen und begründen
Ordne IaaS, PaaS oder SaaS zu und begründe kurz: (1) Der Verlag mietet virtuelle Server und installiert den Shop selbst. (2) Die Buchhaltung nutzt ein fertiges Programm im Browser. (3) Die eigene Autoren-App läuft auf einer Plattform, Betriebssystem und Datenbank pflegt der Anbieter.
@loesung
2| (1) IaaS: nur Infrastruktur gemietet, Betriebssystem und Anwendung liegen beim Verlag
2| (2) SaaS: fertige Software, alles betreibt der Anbieter
2| (3) PaaS: Plattform wird gestellt, der Verlag bringt nur seine Anwendung mit
@teil c | 6 | Auswählen
Nenne drei Kriterien für die Auswahl eines Cloud-Anbieters und erläutere jeweils, warum sie wichtig sind.
@loesung
2| Standort der Daten in der EU: Kundendaten fallen unter die DSGVO
2| SLA mit Verfügbarkeit und Reaktionszeit: Ausfälle vor Weihnachten kosten direkt Umsatz
2| Nachweise wie ISO 27001 oder C5: unabhängige Prüfung der Sicherheit
i| Auch richtig: Kostenmodell, Support, Ausstiegsmöglichkeit, Verschlüsselung
@teil d | 3 | Nennen
Nenne drei Voraussetzungen dafür, dass Kundendaten in der Cloud gespeichert werden dürfen.
@loesung
1| Vertrag zur Auftragsverarbeitung mit dem Anbieter
1| Rechtsgrundlage und Zweck für die Verarbeitung
1| Geeignete technische und organisatorische Maßnahmen, z. B. Verschlüsselung und Rechtekonzept
@teil e | 4 | Vergleichen
Der Umzug kann an einem Wochenende (Big Bang) oder mit Parallelbetrieb erfolgen. Empfiehl eine Variante und begründe sie.
@loesung
1| Empfehlung genannt, z. B. Parallelbetrieb
3| Begründung: alter Shop bleibt als Rückfallebene, Fehler fallen vor dem Umschalten auf, dafür doppelter Aufwand für kurze Zeit
i| Big Bang ist ebenso möglich, wenn Test, Rollback-Plan und ruhiger Zeitpunkt genannt werden

@aufgabe g1b2 | Datenbank für Bücher und Autoren | ga1 | datenbanken sql | ga1-B: Verlag Papierboot
@lage
Der **Verlag Papierboot** löst seine Tabellenkalkulation durch eine Datenbank ab. Ein Buch kann mehrere Autoren haben, ein Autor mehrere Bücher schreiben. Jede Bestellung gehört zu einem Kunden und enthält mehrere Bücher.

Auszug aus der alten Tabelle:

| BuchNr | Titel | Autoren | Verlagsort_PLZ | Verlagsort |
|---|---|---|---|---|
| 11 | Mondkatze | Lea Orth, Jan Pohl | 96047 | Bamberg |
@teil a | 4 | Normalform prüfen
Nenne zwei Verstöße gegen die Normalformen und die jeweils verletzte Normalform.
@loesung
2| 1. Normalform: In „Autoren“ stehen mehrere Werte in einem Feld
2| 3. Normalform: Der Ort hängt von der PLZ ab, nicht direkt vom Schlüssel BuchNr
@teil b | 8 | Modell entwerfen
Gib die nötigen Tabellen für Bücher, Autoren und ihre Verbindung an. Kennzeichne Primärschlüssel (PK) und Fremdschlüssel (FK) und nenne die Kardinalität zwischen Buch und Autor.
@loesung
2| Buch (BuchNr PK, Titel, …)
2| Autor (AutorNr PK, Vorname, Nachname, …)
3| Buch_Autor (BuchNr PK/FK, AutorNr PK/FK), zusammengesetzter Schlüssel
1| Kardinalität m:n
@teil c | 6 | Tabelle anlegen
Schreibe den SQL-Befehl, der die Tabelle `Bestellung` anlegt: BestellNr (Schlüssel), Datum, KundenNr (Verweis auf `Kunde`), Gesamtbetrag.
@loesung
1| `CREATE TABLE Bestellung (`
2| Spalten mit passenden Typen: `BestellNr INT NOT NULL, Datum DATE, KundenNr INT, Gesamtbetrag DECIMAL(10,2),`
1| `PRIMARY KEY (BestellNr),`
2| `FOREIGN KEY (KundenNr) REFERENCES Kunde(KundenNr) );`
@teil d | 6 | Abfragen schreiben
Schreibe zwei Abfragen: (1) Anzahl der Bestellungen im Dezember 2026. (2) Name und Summe der Bestellungen je Kunde, nur Kunden mit mehr als 500 €, höchste Summe zuerst. Die Tabelle `Kunde` hat KundenNr und Name.
@loesung
2| (1) `SELECT COUNT(*) FROM Bestellung WHERE Datum BETWEEN '2026-12-01' AND '2026-12-31';`
2| (2) `SELECT k.Name, SUM(b.Gesamtbetrag) FROM Kunde k JOIN Bestellung b ON k.KundenNr = b.KundenNr`
1| `GROUP BY k.KundenNr, k.Name`
1| `HAVING SUM(b.Gesamtbetrag) > 500 ORDER BY SUM(b.Gesamtbetrag) DESC;`
@teil e | 2 | Erläutern
Erläutere, was referenzielle Integrität bei `Bestellung` verhindert.
@loesung
2| Es kann keine Bestellung mit einer KundenNr geben, die in `Kunde` nicht existiert. Kunden mit Bestellungen lassen sich nicht einfach löschen

@aufgabe g1b3 | Ausfallsicher durchs Weihnachtsgeschäft | ga1 | verfuegbarkeit energie | ga1-B: Verlag Papierboot
@lage
Bis zum Umzug in die Cloud läuft der Shop des **Verlags Papierboot** im eigenen Haus. Im letzten Jahr fiel er zweimal aus: einmal wegen eines Netzteils, einmal nach einem Stromausfall.
@teil a | 6 | Maßnahmen
Nenne für drei Komponenten je eine Maßnahme zur Erhöhung der Verfügbarkeit und erläutere die Wirkung.
@loesung
2| Netzteil: zwei Netzteile an getrennten Stromkreisen, eines trägt die Last allein
2| Festplatten: RAID mit Hot-Spare, Betrieb läuft bei einem Defekt weiter
2| Server oder Netzwerkkarte: zweiter Knoten im Cluster oder zwei Karten an verschiedenen Switches
i| Auch richtig: ECC-RAM, USV, zweite Internetleitung
@teil b | 4 | Auswählen
Zur Wahl stehen eine Offline-USV (VFD) und eine Online-USV (VFI). Empfiehl eine für die Shop-Server und nenne einen Nachteil deiner Wahl.
@loesung
1| Online-USV (VFI)
2| Keine Umschaltzeit und Schutz vor Spannungs- und Frequenzschwankungen, weil der Strom immer über den Wechselrichter läuft
1| Nachteil: höherer Preis, geringerer Wirkungsgrad, mehr Abwärme
@teil c | 5 | Berechnen
Der Akku der USV hat 96 V und 9 Ah, der Wirkungsgrad beträgt 90 %. Die Server brauchen 1.200 W. Wie viele Minuten reicht der Akku? Runde auf ganze Minuten ab.
@loesung
2| 96 V × 9 Ah = 864 Wh
1| × 0,9 = 777,6 Wh nutzbar
2| 777,6 Wh / 1.200 W = 0,648 h = 38,88 min, also **38 min**
@teil d | 5 | Berechnen
Webserver und Datenbank haben je 99 % Verfügbarkeit und werden beide gebraucht. Berechne die Verfügbarkeit des Shops. Wie hoch ist sie, wenn der Webserver doppelt vorhanden ist?
@loesung
2| 0,99 × 0,99 = 0,9801 = **98,01 %**
2| Webserver doppelt: 1 − 0,01 × 0,01 = 0,9999
1| 0,9999 × 0,99 = 0,9899 = **98,99 %**
@teil e | 4 | Erläutern
Vor die beiden Webserver kommt ein Load Balancer. Erläutere die Verfahren Round Robin und Least Connections.
@loesung
2| Round Robin: Anfragen werden reihum verteilt, passt bei gleich starken Servern und ähnlichen Anfragen
2| Least Connections: Die nächste Anfrage geht an den Server mit den wenigsten offenen Verbindungen, passt bei unterschiedlich langen Anfragen

@aufgabe g1b4 | Skripte und Tests | ga1 | skripte testen formate algorithmen | ga1-B: Verlag Papierboot
@lage
Beim **Verlag Papierboot** prüft ein Bash-Skript jede Nacht, ob genug Platz auf den Datenträgern ist:
```
#!/bin/bash
GRENZE=90
for part in / /var /daten; do
  belegt=$(df --output=pcent "$part" | tail -1 | tr -dc '0-9')
  if [ "$belegt" -gt "$GRENZE" ]; then
    echo "$(date) $part $belegt %" > /var/log/platz.log
  fi
done
```
@teil a | 5 | Erklären
Beschreibe in eigenen Worten, was das Skript macht.
@loesung
2| Es geht drei Dateisysteme nacheinander durch (`/`, `/var`, `/daten`)
2| Es ermittelt jeweils die Belegung in Prozent und vergleicht sie mit der Grenze 90
1| Liegt sie darüber, schreibt es Datum, Pfad und Belegung in eine Logdatei
@teil b | 4 | Fehler finden
Im Log steht immer höchstens eine Zeile, auch wenn zwei Dateisysteme voll sind. Erläutere die Ursache und korrigiere die Zeile.
@loesung
2| `>` überschreibt die Datei bei jedem Schreiben, nur der letzte Eintrag bleibt
2| `>>` verwenden: `echo "…" >> /var/log/platz.log`
@teil c | 6 | Testfälle
Die Meldung soll nur bei **mehr als** 90 % erscheinen. Nenne drei sinnvolle Testwerte mit erwartetem Ergebnis und begründe die Auswahl.
@loesung
1| 89 %: keine Meldung
1| 90 %: keine Meldung
1| 91 %: Meldung
3| Fehler treten vor allem an Grenzen auf. Der Test zeigt, ob versehentlich „größer gleich“ verwendet wurde
@teil d | 6 | Vergleichen
Das Protokoll soll künftig von einem anderen Programm gelesen werden. Vergleiche CSV und JSON mit je einem Vor- und Nachteil und empfiehl ein Format.
@loesung
2| CSV: sehr klein und in jeder Tabellenkalkulation lesbar, aber ohne Datentypen und Verschachtelung, Trennzeichen uneinheitlich
2| JSON: strukturiert mit Typen und Verschachtelung, von Programmen leicht lesbar, aber etwas mehr Text
2| Empfehlung mit Begründung, z. B. JSON für die Weiterverarbeitung durch ein Programm
@teil e | 4 | Erläutern
Ein Dienst auf dem Server hängt und verbraucht 100 % CPU. Beschreibe, wie du ihn unter Linux findest und beendest.
@loesung
2| Mit `top` oder `ps aux` den Prozess und seine PID ermitteln
2| Mit `kill PID` sauber beenden, erst wenn das nicht wirkt mit `kill -9 PID`. Danach Dienst neu starten und Log prüfen
i| Auch richtig: `systemctl restart dienst`
