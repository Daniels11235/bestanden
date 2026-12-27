@thema sql | SQL | ga1
@radar W21 S22 W22
@kurz SELECT, JOIN, GROUP BY und Tabellen anlegen, wie es die Prüfung verlangt.
@text
## Abfragen
Die Reihenfolge der Wörter ist fest:

```
SELECT Ort, COUNT(*) AS Anzahl
FROM Kunde
WHERE Aktiv = TRUE
GROUP BY Ort
HAVING COUNT(*) > 10
ORDER BY Anzahl DESC;
```

- **WHERE** filtert Zeilen **vor** dem Gruppieren, **HAVING** filtert Gruppen **danach**
- Jede Spalte im SELECT steht entweder im GROUP BY oder in einer Funktion wie COUNT, SUM, AVG, MIN, MAX
- `LIKE '8%'` heißt: beginnt mit 8. `%` steht für beliebig viele Zeichen, `_` für genau eins
- `IS NULL` statt `= NULL`
- `BETWEEN a AND b` schließt beide Grenzen ein

## Tabellen verbinden
```
SELECT k.Name, w.Partner
FROM Kunde k
INNER JOIN Werbung w ON k.KundenNr = w.KundenNr
WHERE k.PLZ LIKE '96%';
```

| JOIN | Ergebnis |
|---|---|
| INNER | nur Zeilen mit Partner auf beiden Seiten |
| LEFT | alle links, rechts notfalls NULL |
| RIGHT | alle rechts, links notfalls NULL |

Kunden **ohne** Bestellung: `LEFT JOIN Bestellung b ON … WHERE b.BestellNr IS NULL`

## Ändern
```
INSERT INTO Kunde (KundenNr, Name) VALUES (7, 'Meier');
UPDATE Kunde SET Ort = 'Bamberg' WHERE KundenNr = 7;
DELETE FROM Kunde WHERE KundenNr = 7;
```

> Falle: UPDATE und DELETE **ohne WHERE** treffen die ganze Tabelle.

## Tabelle anlegen
```
CREATE TABLE Bestellung (
  BestellNr INT NOT NULL,
  Datum     DATE,
  KundenNr  INT,
  PRIMARY KEY (BestellNr),
  FOREIGN KEY (KundenNr) REFERENCES Kunde(KundenNr)
);
```

| Inhalt | Datentyp |
|---|---|
| PLZ, IBAN (feste Länge, führende Null) | CHAR(5), CHAR(22) |
| Name, Telefon | VARCHAR(50) |
| Geldbetrag | DECIMAL(10,2), nie FLOAT |
| ja oder nein | BOOLEAN |

**DDL** baut Strukturen (CREATE, ALTER, DROP), **DML** ändert Daten (INSERT, UPDATE, DELETE), **DCL** vergibt Rechte (GRANT, REVOKE).
@karten
F: Unterschied WHERE und HAVING?
A: WHERE filtert einzelne Zeilen vor dem Gruppieren. HAVING filtert die fertigen Gruppen und darf Funktionen wie COUNT enthalten.
F: Unterschied INNER JOIN und LEFT JOIN?
A: INNER: nur Zeilen mit passendem Partner. LEFT: alle Zeilen der linken Tabelle, fehlende Partner werden NULL.
F: Warum speichert man eine Postleitzahl als CHAR(5) und nicht als INT?
A: Führende Nullen (01234) gingen verloren. Außerdem rechnet man nicht mit ihr.
F: Wie zählst du alle aktiven Kunden in Augsburg?
A: `SELECT COUNT(*) FROM Kunde WHERE Ort = 'Augsburg' AND Aktiv = TRUE;`
F: Wie findest du Kunden ohne Bestellung?
A: LEFT JOIN auf Bestellung und dann `WHERE Bestellung.BestellNr IS NULL`
F: In welcher Reihenfolge stehen die Teile einer SELECT-Abfrage?
A: SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY
F: Was bewirkt `ORDER BY Preis DESC`?
A: Sortiert nach Preis absteigend, der höchste zuerst. Ohne Angabe gilt ASC, aufsteigend.
F: Welche SQL-Befehle gehören zu DDL, welche zu DML?
A: DDL: CREATE, ALTER, DROP. DML: INSERT, UPDATE, DELETE (oft auch SELECT).
@fragen
? Welche Abfrage liefert Orte mit mehr als fünf Kunden?
+ SELECT Ort, COUNT(*) FROM Kunde GROUP BY Ort HAVING COUNT(*) > 5
- SELECT Ort, COUNT(*) FROM Kunde WHERE COUNT(*) > 5 GROUP BY Ort
- SELECT Ort FROM Kunde ORDER BY COUNT(*) > 5
- SELECT COUNT(Ort > 5) FROM Kunde
= COUNT wird erst nach dem Gruppieren berechnet, darum HAVING.
? Tabelle Kunde hat 100 Zeilen, 70 davon haben Bestellungen. Wie viele Kunden erscheinen mindestens einmal bei `Kunde LEFT JOIN Bestellung`?
+ 100
- 70
- 30
- 170
= LEFT JOIN behält alle Zeilen der linken Tabelle. Kunden mit mehreren Bestellungen tauchen sogar mehrfach auf.
? Was macht `DELETE FROM Protokoll;`?
+ löscht alle Zeilen, die Tabelle bleibt
- löscht die ganze Tabelle samt Struktur
- löscht die letzte Zeile
- liefert einen Fehler, weil WHERE fehlt
= Die Struktur entfernt nur DROP TABLE.
?> Bringe die Teile der Abfrage in die richtige Reihenfolge.
1. SELECT Abteilung, AVG(Gehalt)
2. FROM Mitarbeiter
3. WHERE Aktiv = TRUE
4. GROUP BY Abteilung
5. ORDER BY Abteilung
= Erst Quelle, dann Zeilen filtern, gruppieren, zuletzt sortieren.
? Welcher Datentyp passt für einen Rechnungsbetrag?
+ DECIMAL(10,2)
- FLOAT
- INT
- VARCHAR(10)
= FLOAT rundet binär, 0,10 € lässt sich dort nicht genau darstellen. DECIMAL rechnet exakt.

@thema datenbanken | Datenbanken: Modell, Normalform, Betrieb | ga1
@radar S22 W22 W25
@kurz ER-Modell, Kardinalitäten, Normalisierung, Transaktionen, Backup und Replikation.
@text
## Beziehungen
- **1:1** Mitarbeiter und Dienstausweis
- **1:n** Ein Kunde hat viele Bestellungen. Fremdschlüssel auf der **n-Seite**
- **m:n** Bestellungen und Artikel. Braucht eine **Zwischentabelle** mit beiden Fremdschlüsseln, dort steht auch die Menge

**Primärschlüssel:** eindeutig, nie leer, ändert sich nicht. **Fremdschlüssel:** verweist auf einen Primärschlüssel.

**Referenzielle Integrität:** Zu jedem Fremdschlüssel muss es den Datensatz geben. Verhindert Bestellungen ohne Kunden. Beim Löschen: verbieten (RESTRICT), mitlöschen (CASCADE) oder leeren (SET NULL).

## Normalformen
| | Regel | Verstoß |
|---|---|---|
| 1. NF | nur ein Wert pro Feld | „Hammer, Zange“ in einer Zelle |
| 2. NF | 1. NF, und alles hängt am **ganzen** Schlüssel | Artikelname in Tabelle mit Schlüssel (BestellNr, ArtikelNr) |
| 3. NF | 2. NF, und nichts hängt an einem **Nicht-Schlüssel** | PLZ und Ort beim Kunden |

Ziel: keine Redundanz. Sonst drohen **Einfüge-, Änderungs- und Löschanomalien**.

## Transaktionen: ACID
**Atomar** (ganz oder gar nicht), **Konsistent**, **Isoliert**, **Dauerhaft**. Beispiel Überweisung: Abbuchen und Gutschreiben gehören zusammen. `COMMIT` bestätigt, `ROLLBACK` macht rückgängig.

**Locking** verhindert, dass zwei Nutzer gleichzeitig denselben Datensatz ändern. Zeilensperren behindern weniger als Tabellensperren. Warten zwei Transaktionen gegenseitig aufeinander, ist das ein **Deadlock**.

## Betrieb
- **Index:** beschleunigt Suchen wie ein Stichwortverzeichnis. Kostet Platz und bremst Schreiben
- **Replikation:** Kopie auf einem zweiten Server, für Ausfallschutz und Lesezugriffe
- **Sicherung:** logisch (Export, `pg_dump`) oder physisch (Dateien). Mit **Transaktionslogs** kommst du auf jeden Zeitpunkt zurück (Point-in-Time-Recovery)
- **Überwachen:** Antwortzeiten, Verbindungen, Wachstum, Sperren, Logs

## Relational oder NoSQL?
| Art | Beispiel | Gut für |
|---|---|---|
| Dokument | MongoDB | flexible Datensätze |
| Key-Value | Redis | Cache, Sitzungen |
| Graph | Neo4j | Beziehungen, Netzwerke |
| Spalten | Cassandra | riesige Datenmengen |

Relational bei festen Strukturen und wichtigen Regeln wie in der Buchhaltung.
@karten
F: Wo steht bei einer 1:n-Beziehung der Fremdschlüssel?
A: Auf der n-Seite. Beispiel: KundenNr in der Tabelle Bestellung.
F: Wie löst man eine m:n-Beziehung auf?
A: Mit einer Zwischentabelle, die beide Primärschlüssel als Fremdschlüssel enthält.
F: Was verlangt die 1. Normalform?
A: Atomare Werte: In jedem Feld steht genau ein Wert, keine Listen.
F: Was verlangt die 3. Normalform?
A: 2. NF und keine transitiven Abhängigkeiten: Kein Feld hängt von einem anderen Nicht-Schlüssel ab.
F: Was ist referenzielle Integrität?
A: Jeder Fremdschlüssel verweist auf einen vorhandenen Datensatz. Verwaiste Einträge sind unmöglich.
F: Wofür steht ACID?
A: Atomicity, Consistency, Isolation, Durability: ganz oder gar nicht, konsistent, voneinander getrennt, dauerhaft gespeichert
F: Vor- und Nachteil eines Index?
A: Vorteil: schnelleres Suchen und Sortieren. Nachteil: braucht Platz, und Einfügen und Ändern werden langsamer.
F: Nenne vier Arten von NoSQL-Datenbanken.
A: Dokumentenorientiert, Key-Value, Graph, spaltenorientiert
F: Was ist ein Deadlock?
A: Zwei Transaktionen halten je eine Sperre, auf die die andere wartet. Die Datenbank bricht eine davon ab.
@fragen
? Eine Schule: Schüler besuchen mehrere Kurse, Kurse haben mehrere Schüler. Was brauchst du?
+ eine Zwischentabelle mit SchülerID und KursID
- ein Feld „Kurse“ mit Komma getrennt beim Schüler
- KursID als Fremdschlüssel beim Schüler
- nur eine gemeinsame Tabelle
= m:n löst man immer über eine Zwischentabelle. Die Kommaliste verletzt die 1. Normalform.
? Tabelle Bestellung(BestellNr, KundenNr, Kundenname, Datum). Welche Normalform ist verletzt?
+ die 3., weil Kundenname an KundenNr hängt
- die 1., weil es vier Spalten gibt
- die 2., weil der Schlüssel zusammengesetzt ist
- keine
= Kundenname hängt vom Nicht-Schlüssel KundenNr ab. Er gehört in die Tabelle Kunde. Der Schlüssel besteht nur aus einem Feld, die 2. NF ist also erfüllt.
? Bei einer Überweisung stürzt der Server nach dem Abbuchen ab. Was sorgt dafür, dass kein Geld verschwindet?
+ Die Transaktion wird komplett zurückgerollt.
- Der Index korrigiert den Betrag.
- Die Replikation bucht nach.
- Das RAID stellt den Betrag wieder her.
= Atomarität: Entweder beide Buchungen oder keine.
? Suchen nach Kundennamen dauern lange. Was hilft am schnellsten?
+ ein Index auf der Spalte Name
- mehr Fremdschlüssel
- die Tabelle in 1. Normalform bringen
- ein COMMIT nach jeder Abfrage
= Ohne Index liest die Datenbank jede Zeile.
? Welche Datenbank passt für Sitzungsdaten, die in Millisekunden da sein müssen?
+ Key-Value-Datenbank
- relationale Datenbank mit zehn Joins
- Graphdatenbank
- CSV-Datei
= Schlüssel rein, Wert raus, meist komplett im RAM, z. B. Redis.

@thema algorithmen | Algorithmen, Arrays und Schreibtischtest | ga1
@radar S22 W22 S23 W23 S24 W24 S25 W25 S26
@kurz Kommt fast immer: Schleifen lesen, Fehler finden, Pseudocode schreiben.
@rechnen schreibtisch
@text
Eine der vier Aufgaben in GA1 dreht sich fast immer um Code. Gefragt sind **Verständnis** und **sauberes Vorgehen**, nicht perfekte Syntax.

## Array
Speichert mehrere Werte **gleichen Typs**, Zugriff über den Index. **Der erste Index ist 0.** Ein Array mit 7 Werten hat die Indizes 0 bis 6.

- Plus: schneller Zugriff, mit Schleifen bequem zu verarbeiten
- Minus: feste Größe, nur ein Datentyp, Einfügen in der Mitte ist aufwendig

## Muster, die du auswendig können solltest
Höchster Wert und sein Index:
```
max = werte[0]
index = 0
FÜR i = 1 BIS 6
  WENN werte[i] > max DANN
    max = werte[i]
    index = i
  ENDE WENN
ENDE FÜR
```

Mittelwert:
```
summe = 0
FÜR i = 0 BIS anzahl - 1
  summe = summe + werte[i]
ENDE FÜR
mittel = summe / anzahl
```

Tauschen braucht eine Hilfsvariable:
```
temp = a[i]
a[i] = a[i+1]
a[i+1] = temp
```

**Bubble Sort:** Zwei verschachtelte Schleifen vergleichen Nachbarn und tauschen. Nach jedem Durchlauf steht der größte Rest-Wert richtig.

## Schreibtischtest
Eine Tabelle mit einer Spalte je Variable und einer Zeile je Durchlauf. Trag **stur** ein, was der Code tut, nicht was er tun sollte.

## Typische Fehler im Code
| Fehler | Beispiel | Folge |
|---|---|---|
| Grenze falsch | `i <= 50` bei 50 Werten | Zugriff außerhalb des Arrays |
| Startwert falsch | `max = 0` bei negativen Werten | falsches Ergebnis |
| Teilen durch 0 | `summe / anzahl` bei leerer Liste | Absturz |
| Tausch ohne Hilfsvariable | `a = b; b = a` | ein Wert geht verloren |
| Ganzzahl-Division | `7 / 2` ergibt 3 | Nachkommastellen weg |

**Modulo (%)** ist der Rest: `17 % 5 = 2`. Eine einzelne Ziffer holst du mit Division und Modulo: Die Tausenderstelle von 48.215 ist `(48215 / 1000) % 10 = 8`.

**Fehlerarten:** **Syntaxfehler** meldet der Compiler. **Laufzeitfehler** treten beim Ausführen auf. **Logische (semantische) Fehler** laufen durch und liefern Falsches.

> Prüfung: Schreib auch bei Lücken weiter. Für Schleifenkopf, Bedingung und Zuweisung gibt es einzeln Punkte.
@karten
F: Welche Indizes hat ein Array mit 50 Elementen?
A: 0 bis 49
F: Warum steht vor einer Maximumsuche oft max = werte[0] statt max = 0?
A: Bei nur negativen Werten wäre 0 größer als alle, und das Ergebnis wäre falsch.
F: Wie vertauschst du zwei Variablen?
A: Mit einer Hilfsvariable: temp = a, a = b, b = temp
F: Was ergibt 23 % 5?
A: 3, der Rest der Ganzzahldivision (23 = 4 × 5 + 3)
F: Unterschied Syntaxfehler und logischer Fehler?
A: Syntaxfehler: Regeln der Sprache verletzt, das Programm startet nicht. Logischer Fehler: Es läuft, liefert aber falsche Ergebnisse.
F: Nenne drei Vorteile von Pseudocode.
A: Unabhängig von einer Programmiersprache, leicht verständlich, man konzentriert sich auf den Ablauf statt auf die Syntax
F: Vor- und Nachteile von Arrays?
A: Vorteile: schneller Zugriff über den Index, gut mit Schleifen. Nachteile: feste Größe, nur ein Datentyp, Einfügen ist aufwendig.
F: Wie funktioniert Bubble Sort?
A: Benachbarte Werte vergleichen und bei falscher Reihenfolge tauschen. Mehrere Durchläufe, bis nichts mehr getauscht wird.
F: Unterschied kopfgesteuerte und fußgesteuerte Schleife?
A: Kopfgesteuert (while): Bedingung zuerst, vielleicht kein Durchlauf. Fußgesteuert (do-while): mindestens ein Durchlauf.
@fragen
? `for (int i = 0; i <= 10; i++)` läuft über ein Array mit 10 Elementen. Was passiert?
+ Beim letzten Durchlauf wird auf Index 10 zugegriffen, den es nicht gibt.
- Nichts, zu 10 Elementen gehören die Indizes 0 bis 10.
- Das erste Element wird übersprungen, weil Arrays bei 1 beginnen.
- Die Schleife läuft nur neunmal und lässt das letzte Element aus.
= Gültig sind 0 bis 9. Richtig: `i < 10`.
?# Was ergibt (7352 / 100) % 10 bei Ganzzahldivision?
+ 3
= 7352 / 100 = 73, 73 % 10 = 3. Das ist die Hunderterstelle.
? Was gibt der Code aus: summe = 0; für i = 1 bis 4: summe = summe + i * 2?
+ 20
- 10
- 16
- 8
= 2 + 4 + 6 + 8 = 20.
? Ein Programm findet den kleinsten Wert und startet mit `min = 0`. Die Messwerte liegen zwischen 20 und 80. Was kommt heraus?
+ 0, weil kein Wert kleiner ist
- 20, der kleinste Messwert
- 80, der größte Messwert
- ein Fehler
= Der Startwert muss ein echter Messwert sein: `min = werte[0]`.
? Welche Fehlerart liegt vor, wenn der Mittelwert durch 23 statt durch 24 geteilt wird?
+ logischer Fehler
- Syntaxfehler
- Laufzeitfehler
- Compilerfehler
= Das Programm läuft ohne Meldung, nur das Ergebnis ist falsch.
?> Bringe die Schritte zum Finden des größten Werts in die richtige Reihenfolge.
1. max mit dem ersten Wert belegen
2. Schleife ab dem zweiten Wert starten
3. Aktuellen Wert mit max vergleichen
4. Falls größer, max überschreiben
5. Nach der Schleife max ausgeben
= Dieses Muster kommt in vielen Prüfungen in leichten Abwandlungen vor.

@thema oop | Objektorientierung und UML | ga1
@radar W21 S22 W22 S23
@kurz Klasse, Vererbung, Kapselung und Diagramme lesen und zeichnen.
@text
Eine **Klasse** ist der Bauplan, ein **Objekt** das fertige Stück. Die Klasse `Server` legt fest, dass jeder Server einen Namen hat und starten kann. `srv01` ist ein Objekt davon.

- **Attribute:** Eigenschaften (name, ram)
- **Methoden:** was es kann (starten())
- **Konstruktor:** legt ein Objekt mit Startwerten an

## Prinzipien
- **Kapselung:** Attribute sind geschützt (private), Zugriff nur über Methoden. So kann niemand ungültige Werte setzen
- **Vererbung:** `Webserver` erbt alles von `Server` und ergänzt Eigenes. Spart doppelten Code
- **Polymorphie:** Gleicher Methodenname, andere Ausführung je Klasse
- **Abstraktion:** Nur zeigen, was wichtig ist

## Klassendiagramm
```
+----------------------+
| Server               |
+----------------------+
| - name: String       |
| - ram: int           |
+----------------------+
| + starten(): void    |
| + getRam(): int      |
+----------------------+
```
`-` private, `+` public, `#` protected.

| Beziehung | Zeichen | Bedeutung |
|---|---|---|
| Vererbung | leerer Pfeil zur Oberklasse | „ist ein“ |
| Aggregation | leere Raute am Ganzen | Teil kann allein bestehen (Team und Person) |
| Komposition | gefüllte Raute am Ganzen | Teil stirbt mit dem Ganzen (Gebäude und Raum) |
| Assoziation | Linie | kennt, nutzt |

## Welche Diagramme gibt es?
- **Struktur (statisch):** Klassen-, Objekt-, Komponenten-, Paketdiagramm
- **Verhalten (dynamisch):** Aktivitäts-, Anwendungsfall-, Sequenz-, Zustandsdiagramm

**Aktivitätsdiagramm:** Startpunkt (gefüllter Kreis), Aktionen (abgerundet), Entscheidung (Raute mit Bedingungen in eckigen Klammern), Endpunkt (Kreis mit Punkt). Jede Entscheidung braucht **alle** Ausgänge beschriftet.
@karten
F: Unterschied Klasse und Objekt?
A: Die Klasse ist der Bauplan mit Attributen und Methoden. Ein Objekt ist eine konkrete Ausprägung mit eigenen Werten.
F: Was ist Datenkapselung, und wozu dient sie?
A: Attribute sind von außen nicht direkt zugänglich, nur über Methoden. Das schützt vor ungültigen Werten und erleichtert Änderungen.
F: Was bedeutet Vererbung?
A: Eine Klasse übernimmt Attribute und Methoden einer Oberklasse und kann sie erweitern oder überschreiben.
F: Unterschied Aggregation und Komposition?
A: Beides Teil-Ganzes. Aggregation: Teil existiert auch allein. Komposition: Teil existiert nur mit dem Ganzen.
F: Was bedeuten +, - und # im Klassendiagramm?
A: + public, - private, # protected
F: Nenne zwei statische und zwei dynamische UML-Diagramme.
A: Statisch: Klassendiagramm, Objektdiagramm. Dynamisch: Aktivitätsdiagramm, Sequenzdiagramm, Zustandsdiagramm.
F: Was ist Polymorphie?
A: Verschiedene Klassen haben dieselbe Methode, führen sie aber unterschiedlich aus. Beispiel: berechneFlaeche() bei Kreis und Rechteck.
@fragen
? Ein Raum kann ohne sein Gebäude nicht existieren. Wie modellierst du das?
+ Komposition
- Aggregation
- Vererbung
- Polymorphie
= Gefüllte Raute am Gebäude. „Raum ist ein Gebäude“ wäre Vererbung und falsch.
? Warum sind Attribute meist private?
+ Damit Werte nur geprüft über Methoden geändert werden.
- Damit das Programm schneller läuft.
- Weil public verboten ist.
- Damit Objekte weniger Speicher brauchen.
= Der Setter kann zum Beispiel negative RAM-Werte ablehnen.
?~ Ordne die Beispiele zu.
Drucker ist ein Netzwerkgerät => Vererbung
Bestellung besteht aus Positionen => Komposition
Abteilung hat Mitarbeiter => Aggregation
= Mitarbeiter bleiben, wenn die Abteilung aufgelöst wird. Positionen ohne Bestellung ergeben keinen Sinn.
? Welches Diagramm zeigt den Ablauf einer Benutzeranlage mit Entscheidungen?
+ Aktivitätsdiagramm
- Klassendiagramm
- Objektdiagramm
- Paketdiagramm
= Abläufe sind Verhalten, die anderen drei zeigen Struktur.

@thema testen | Testen und Ausrollen | ga1
@radar S23 S25 W25 S26
@kurz Black Box, White Box, Teststufen, Blue-Green und Versionsverwaltung.
@text
## Verfahren
| | Black Box | White Box |
|---|---|---|
| Kennt den Code | nein | ja |
| Grundlage | Anforderungen | Quelltext |
| Prüft | Eingabe und erwartete Ausgabe | Zweige, Pfade, Schleifen |
| Grenze | Fehler im Code bleiben evtl. verborgen | fehlende Funktionen fallen nicht auf |

**Statisch:** ohne Ausführen, z. B. Code-Review. **Dynamisch:** Programm läuft.

**Gute Testdaten:** gültige Werte, ungültige Werte und **Grenzwerte**. Erlaubt sind 1 bis 100? Dann teste 0, 1, 100, 101.

## Teststufen
:::kette
Komponente | einzelne Funktion
Integration | Zusammenspiel
System | alles, wie im Betrieb
Abnahme | durch den Kunden
:::

Dazu **Regressionstest:** Geht nach der Änderung noch alles, was vorher ging? **Last- und Stresstest:** Wie viel hält es aus?

Ein **Testprotokoll** enthält: Nummer, Ziel, Voraussetzung, Schritte, erwartetes und tatsächliches Ergebnis, Datum, Tester, bestanden ja oder nein.

## Ausrollen
- **Blue-Green:** Zwei gleiche Umgebungen. Neue Version in die inaktive, testen, umschalten. Bei Problemen sofort zurück
- **Canary:** erst wenige Nutzer, dann alle
- **Rolling:** ein Server nach dem anderen
- **Big Bang:** alles auf einmal, riskant

**Umgebungen:** Entwicklung, Test, **Staging** (Kopie der Produktion), Produktion.

## Versionsverwaltung mit Git
`git commit` speichert einen Stand, `git push` lädt ihn hoch, ein **Branch** trennt neue Arbeit vom Hauptstand, `git merge` führt zusammen. Nutzen: Jede Änderung ist nachvollziehbar und umkehrbar, mehrere arbeiten gleichzeitig.

**CI/CD:** Nach jedem Push laufen Tests automatisch, bei Erfolg wird ausgeliefert.

**Debugger:** An einem **Breakpoint** hält das Programm an, du siehst alle Variablen und gehst Schritt für Schritt weiter.
@karten
F: Unterschied Black-Box- und White-Box-Test?
A: Black Box: ohne Kenntnis des Codes, nur Ein- und Ausgaben nach Anforderung. White Box: mit Kenntnis des Codes, prüft Zweige und Pfade.
F: Nenne die vier Teststufen.
A: Komponententest, Integrationstest, Systemtest, Abnahmetest
F: Welche Testdaten nimmst du für ein Feld, das 1 bis 100 erlaubt?
A: Grenzwerte 0, 1, 100, 101, dazu ein normaler Wert und Ungültiges wie Buchstaben oder leer
F: Was ist ein Regressionstest?
A: Bereits bestandene Tests laufen nach einer Änderung noch einmal, um neue Fehler in alten Funktionen zu finden.
F: Erkläre Blue-Green-Deployment.
A: Zwei gleiche Umgebungen, eine ist live. Die neue Version kommt in die andere, wird getestet, dann wird umgeschaltet. Zurück geht es genauso schnell.
F: Was ist eine Staging-Umgebung?
A: Eine möglichst genaue Kopie der Produktion, in der die neue Version vor der Freigabe geprüft wird.
F: Vorteile von Versionsverwaltung?
A: Änderungen sind nachvollziehbar und rückgängig zu machen, mehrere arbeiten parallel, verschiedene Stände bleiben erhalten
@fragen
? Ein externer Tester bekommt nur Programm und Anforderungen, keinen Quelltext. Welches Verfahren?
+ Black Box
- White Box
- Code-Review
- Komponententest durch den Entwickler
= Ohne Quelltext bleibt nur der Blick von außen.
? Ein Feld erlaubt Port-Nummern von 1 bis 65535. Welche Testwerte sind am sinnvollsten?
+ 0, 1, 65535, 65536
- 80, 443, 8080
- 100, 200, 300
- 1, 2, 3, 4
= Fehler sitzen meist an den Grenzen.
? Nach dem Umschalten auf „Green“ häufen sich Fehler. Was ist der Vorteil dieses Verfahrens?
+ Man schaltet einfach wieder auf „Blue“ zurück.
- Fehler sind bei Blue-Green unmöglich.
- Die Datenbank repariert sich selbst.
- Die Nutzer merken Fehler erst später.
= Die alte Umgebung läuft unverändert weiter. Aufpassen muss man bei Änderungen an der Datenbank.
?> Bringe die Teststufen in die übliche Reihenfolge.
1. Komponententest
2. Integrationstest
3. Systemtest
4. Abnahmetest
= Vom Kleinen zum Großen, zuletzt der Kunde.

@thema skripte | Linux, Kommandozeile und Automatisierung | ga1
@radar S22 S23 W23 S26
@kurz Befehle, Prozesse, Bootloader, Zeitpläne, Bash, PowerShell und Ansible.
@text
## Befehle im Vergleich
| Aufgabe | Linux | PowerShell / cmd |
|---|---|---|
| Inhalt anzeigen | `ls -l` | `Get-ChildItem`, `dir` |
| kopieren | `cp a b` | `Copy-Item`, `copy` |
| Text suchen | `grep fehler log.txt` | `Select-String` |
| Prozesse | `ps aux`, `top` | `Get-Process`, `tasklist` |
| Prozess beenden | `kill 4711`, `kill -9 4711` | `Stop-Process -Id 4711`, `taskkill /PID 4711 /F` |
| Dienst steuern | `systemctl restart nginx` | `Restart-Service` |
| Plattenplatz | `df -h`, `du -sh` | `Get-Volume` |
| Logs | `journalctl -u nginx` | Ereignisanzeige |

`kill` bittet den Prozess, sich zu beenden (SIGTERM). `kill -9` erzwingt es (SIGKILL), Daten können verloren gehen.

**Platzhalter:** `*` beliebig viele Zeichen, `?` genau eins. `log2026?.txt` passt auf `log20261.txt`, nicht auf `log202612.txt`.

**„Befehl nicht gefunden“**, obwohl das Programm da ist? Der Ordner fehlt in der Variable **PATH**. Vollen Pfad angeben oder PATH ergänzen.

## Zeitpläne
Linux **cron**: Minute, Stunde, Tag, Monat, Wochentag

`30 2 * * 1-5 /opt/backup.sh` läuft Montag bis Freitag um 02:30 Uhr.

Windows: `schtasks /Create /tn Backup /tr D:\backup.cmd /sc DAILY /st 02:30`

## Linux startet nicht
**GRUB** ist der Bootloader. Er zeigt das Menü und lädt den Kernel, auch mehrere Systeme nebeneinander. Meldung `error: file not found` und `grub rescue>`: GRUB findet seine Dateien oder den Kernel nicht. Ursache: Partition geändert, gelöscht oder falsche Bootplatte. Lösung: vom Rettungsmedium starten, System einhängen, `grub-install` und `update-grub` ausführen.

## Bash-Skript lesen
```
#!/bin/bash
for srv in web1 web2 db1; do
  if ping -c 1 "$srv" > /dev/null; then
    echo "$srv ok"
  else
    echo "$srv FEHLER" >> /var/log/check.log
  fi
done
```
`>` überschreibt, `>>` hängt an, `|` reicht die Ausgabe weiter, `$?` ist der Rückgabewert (0 = Erfolg).

## Automatisieren mit Ansible
Ein **Playbook** in YAML beschreibt den gewünschten Zustand, das **Inventory** die Server. Ansible braucht keinen Agenten, nur SSH und Python auf dem Ziel. **Idempotent** heißt: Mehrfach ausführen ändert nichts, wenn schon alles stimmt.

**Warum automatisieren?** Weniger Fehler, gleicher Stand überall, schneller, dokumentiert und wiederholbar.
@karten
F: Wann läuft der Cronjob 0 6 1 * *?
A: Am ersten Tag jedes Monats um 06:00 Uhr
F: Unterschied kill und kill -9?
A: kill (SIGTERM) bittet den Prozess, sich sauber zu beenden. kill -9 (SIGKILL) beendet ihn sofort, ohne aufzuräumen.
F: Was ist GRUB?
A: Ein Bootloader und Bootmanager. Er zeigt die Auswahl der Betriebssysteme und lädt den Linux-Kernel in den Speicher.
F: Unterschied > und >> in der Shell?
A: > schreibt in eine Datei und überschreibt sie. >> hängt an.
F: Was bedeutet idempotent?
A: Ein Vorgang führt bei Wiederholung zum gleichen Zustand. Ist schon alles richtig, wird nichts geändert.
F: Warum braucht Ansible keinen Agenten?
A: Es verbindet sich per SSH (bei Windows WinRM) und führt dort kleine Module aus.
F: „qbackup“ wird nicht gefunden, liegt aber in C:\Backup. Zwei Lösungen?
A: Vollen Pfad angeben: C:\Backup\qbackup. Oder C:\Backup in die Umgebungsvariable PATH aufnehmen.
F: Ein Programm reagiert nicht und blockiert Ressourcen. Wie beendest du es?
A: Windows: Task-Manager oder `taskkill /PID … /F`. Linux: PID mit ps suchen, erst `kill`, notfalls `kill -9`.
@fragen
? Wann läuft `15 22 * * 0 /opt/check.sh`?
+ sonntags um 22:15 Uhr
- täglich um 15:22 Uhr
- am 22. jedes Monats um 15 Uhr
- montags um 22:15 Uhr
= Minute 15, Stunde 22, Wochentag 0 = Sonntag.
?: Welcher Linux-Befehl zeigt den freien Platz aller Dateisysteme gut lesbar an?
+ df -h | df -hT | df -Th
= `df` zeigt Dateisysteme, `du` die Größe von Ordnern. `-h` steht für lesbare Einheiten.
? Welche Dateien trifft `backup202?.log`?
+ backup2026.log
- backup20261.log
- backup202.log
- backup2026.txt
= Das Fragezeichen steht für genau ein Zeichen.
? Nach dem Umbau der Partitionen erscheint `grub rescue>`. Was ist die Ursache?
+ GRUB findet seine Dateien nicht mehr am erwarteten Ort.
- Der Arbeitsspeicher ist defekt und wird nicht erkannt.
- Der Linux-Kernel ist zu alt für die neue Partition.
- Das Root-Passwort ist beim Umbau verloren gegangen.
= Vom Live-System starten und GRUB neu installieren.
? Du musst auf 80 Servern dieselbe Einstellung setzen. Was ist am besten?
+ ein Ansible-Playbook
- 80-mal per SSH anmelden
- eine Anleitung an alle Nutzer schicken
- ein Screenshot der richtigen Einstellung
= Einmal schreiben, überall gleich, jederzeit wiederholbar und dokumentiert.

@thema formate | Datenformate und Schnittstellen | ga1
@radar W24
@kurz CSV, JSON, XML, YAML, Zeichensätze und REST.
@text
| | Plus | Minus |
|---|---|---|
| **CSV** | winzig, jede Tabelle kann es | keine Typen, keine Verschachtelung, Trennzeichen nicht genormt |
| **JSON** | kompakt, lesbar, Standard im Web | keine Kommentare |
| **XML** | strenge Prüfung mit Schema, Attribute | viel Text |
| **YAML** | gut lesbar, für Konfiguration | Einrückung entscheidet, Fehler schwer zu sehen |

Dieselben Daten:
```
CSV:  name;ram
      srv01;64

JSON: {"name": "srv01", "ram": 64}

XML:  <server name="srv01"><ram>64</ram></server>

YAML: name: srv01
      ram: 64
```

**Wohlgeformtes XML:** ein Wurzelelement, jedes Tag geschlossen, richtig verschachtelt. **Gültig** ist es, wenn es zusätzlich zum Schema passt.

## Zeichensätze
**ASCII** kennt 128 Zeichen, keine Umlaute. **UTF-8** kennt alle, ein Zeichen braucht 1 bis 4 Byte. Aus „für“ wird „fÃ¼r“, wenn UTF-8 als ISO-8859-1 gelesen wird. Lösung: auf beiden Seiten UTF-8 einstellen.

## REST-API
Programme sprechen über HTTP miteinander, meist mit JSON:

| Methode | Zweck |
|---|---|
| GET | lesen |
| POST | anlegen |
| PUT / PATCH | ändern |
| DELETE | löschen |

**Statuscodes:** 200 ok, 201 angelegt, 400 Anfrage falsch, 401 nicht angemeldet, 403 verboten, 404 nicht gefunden, 500 Fehler im Server, 503 überlastet.

Vorteil einer API: Systeme sind entkoppelt. Der Zugriff wird mit Token oder Schlüssel geschützt und läuft über HTTPS.
@karten
F: Zwei Vorteile und ein Nachteil von CSV?
A: Einfache Textdatei, von fast jedem Programm lesbar. Nachteil: Trennzeichen und Zeichensatz sind nicht einheitlich, keine Verschachtelung.
F: Unterschied JSON und XML?
A: JSON ist kompakter und leichter zu verarbeiten. XML ist ausführlicher, kennt Attribute und strenge Prüfung mit Schema.
F: Wodurch entsteht „fÃ¼r“ statt „für“?
A: Eine UTF-8-Datei wird mit einem anderen Zeichensatz (ISO-8859-1) gelesen.
F: Was bedeuten HTTP-Status 401 und 403?
A: 401: nicht angemeldet. 403: angemeldet, aber nicht erlaubt.
F: Welche HTTP-Methoden liest, legt an, ändert und löscht?
A: GET, POST, PUT oder PATCH, DELETE
F: Wann ist ein XML-Dokument wohlgeformt?
A: Genau ein Wurzelelement, alle Tags geschlossen und richtig verschachtelt, Attribute in Anführungszeichen
@fragen
? Eine Konfigurationsdatei soll Listen und Verschachtelung enthalten und von Menschen gepflegt werden. Was passt am besten?
+ YAML
- CSV
- JPEG
- ASCII-Tabelle
= Ansible, Docker Compose und Kubernetes nutzen genau deshalb YAML.
?~ Ordne die Statuscodes zu.
200 => Erfolg
404 => nicht gefunden
403 => Zugriff verboten
500 => Fehler im Server
= 2xx Erfolg, 3xx Umleitung, 4xx Fehler beim Client, 5xx Fehler beim Server.
? Eine CSV aus Deutschland zeigt in einem US-System alle Werte in einer Spalte. Warum?
+ Deutsche Dateien trennen oft mit Semikolon statt Komma.
- CSV erlaubt höchstens zehn Spalten in einer Datei.
- Die Datei wurde beim Export verschlüsselt gespeichert.
- CSV funktioniert nur mit JSON.
= In Deutschland ist das Komma das Dezimalzeichen, darum das Semikolon.
? Welche Zeile ist gültiges JSON?
+ {"port": 443, "aktiv": true}
- {port: 443; aktiv: ja}
- <port>443</port>
- port = 443
= Schlüssel in doppelten Anführungszeichen, Komma als Trenner, true ohne Anführungszeichen.

@thema lizenzen | Lizenzen | ga1
@radar W23 S24 S25
@kurz User- oder Device-CAL, Open Source, Abo oder Kauf, Audit.
@text
## Modelle
| Modell | Bezahlt wird |
|---|---|
| Pro Gerät | jede Installation |
| Pro Benutzer | jede Person, egal auf wie vielen Geräten |
| Concurrent | Zahl der gleichzeitigen Nutzer |
| Pro Kern / CPU | Rechenleistung des Servers |
| Abo (Subscription) | monatlich oder jährlich |
| Pay-per-Use | tatsächliche Nutzung |

## CAL: Zugriffslizenz für Server
Zusätzlich zur Serverlizenz braucht jeder Zugriff eine **Client Access License**.

- **User-CAL:** eine Person, beliebig viele Geräte. Gut für Außendienst mit Laptop, Handy, Tablet
- **Device-CAL:** ein Gerät, beliebig viele Personen. Gut für Schichtbetrieb

**Rechnen:** 30 Mitarbeiter teilen sich in drei Schichten 10 PCs. User-CAL: 30, Device-CAL: 10. Also Device.

## Kauf oder Abo?
| | Kauf | Abo |
|---|---|---|
| Kosten | einmal hoch | laufend, planbar |
| Version | bleibt, Upgrade kostet | immer aktuell |
| Ende | weiter nutzbar | Kündigung: Zugriff weg |

## Open Source
- **Copyleft (GPL):** Wer das Programm verändert weitergibt, muss den Quelltext ebenfalls unter GPL offenlegen
- **Permissiv (MIT, Apache, BSD):** darf auch in geschlossene Software, Hinweis auf die Autoren muss bleiben
- **Freeware:** kostenlos, aber Quelltext geschlossen. Nicht dasselbe wie Open Source

**OEM:** mit Hardware verkauft. **EULA:** Vertrag mit dem Endnutzer. **SA (Software Assurance):** Wartung mit Upgrade-Recht.

## Lizenzmanagement
Inventar aller Installationen, Abgleich mit Verträgen, Ablaufdaten im Blick. Schutz vor **Unterlizenzierung** (Nachzahlung beim Audit, Rechtsfolgen) und **Überlizenzierung** (Geld verschenkt).
@karten
F: Unterschied User-CAL und Device-CAL?
A: User-CAL: pro Person, beliebig viele Geräte. Device-CAL: pro Gerät, beliebig viele Personen.
F: Wann lohnen sich Device-CALs?
A: Wenn mehrere Personen ein Gerät nutzen, z. B. im Schichtbetrieb
F: Was verlangt die GPL bei Weitergabe geänderter Software?
A: Der Quelltext muss ebenfalls unter der GPL weitergegeben werden (Copyleft).
F: Unterschied Freeware und Open Source?
A: Freeware kostet nichts, der Quelltext bleibt geschlossen. Open Source legt den Quelltext offen und erlaubt Ändern und Weitergeben.
F: Was ist Unterlizenzierung?
A: Mehr Installationen oder Nutzer als gekaufte Lizenzen. Folge: Nachzahlungen und rechtliche Risiken.
F: Vor- und Nachteil eines Software-Abos?
A: Vorteil: immer aktuell, planbare Kosten, leicht anpassbar. Nachteil: laufende Kosten, nach der Kündigung nicht mehr nutzbar.
@fragen
?# 45 Mitarbeiter arbeiten in drei Schichten an 15 PCs. Wie viele Device-CALs brauchst du?
+ 15
= Device-CALs zählen Geräte. Mit User-CALs wären es 45.
? 20 Außendienstler nutzen je Laptop, Tablet und Smartphone. Welche CAL?
+ 20 User-CALs
- 60 Device-CALs
- 20 Device-CALs
- keine, mobile Geräte sind frei
= Mehr Geräte als Personen: User-CAL.
? Du baust eine MIT-lizenzierte Bibliothek in ein kommerzielles Produkt ein. Was musst du tun?
+ den Lizenz- und Copyright-Hinweis mitliefern
- den ganzen Quelltext veröffentlichen
- eine Gebühr zahlen
- das Produkt kostenlos anbieten
= MIT ist permissiv. Offenlegen müsstest du bei der GPL.
? Ein Hersteller kündigt ein Lizenz-Audit an. Was hilft?
+ ein gepflegtes Inventar mit Zuordnung zu den Verträgen
- alle Programme vorher deinstallieren
- den Zutritt verweigern
- nur die Rechnungen des letzten Monats
= Wer Installationen und Verträge jederzeit abgleichen kann, hat nichts zu befürchten.

@thema betrieb | Migration, Changes und Support | ga1
@radar W21 S23 W24
@kurz Umstellen ohne Chaos: Wartungsfenster, Rollback, Tickets und SLA.
@text
## Migration planen
1. **Ist aufnehmen:** Systeme, Datenmengen, Abhängigkeiten, Ansprechpartner
2. **Soll festlegen**, Methode wählen, Risiken bewerten
3. **Testmigration** mit Kopien
4. **Backup**, das du auch wiederherstellen kannst
5. **Wartungsfenster** abstimmen, Nutzer informieren
6. **Umstellen**, prüfen, abnehmen lassen
7. **Rollback-Plan** bereithalten: Bis wann entscheiden wir, zurückzugehen?
8. Altsystem erst nach einer Übergangszeit abschalten, Datenträger sicher löschen

| Methode | Plus | Minus |
|---|---|---|
| **Big Bang** | schnell, klarer Schnitt | hohes Risiko |
| **Parallelbetrieb** | Rückweg jederzeit | doppelter Aufwand |
| **Schrittweise** | Fehler bleiben klein | dauert, Übergangslösungen nötig |

## Lifecycle
Jede Software hat ein Ende des Supports. Danach gibt es keine Sicherheitsupdates mehr. **Extended Support** kostet extra. Rechtzeitig planen, sonst läuft ein unsicheres System.

## Service nach ITIL
- **Incident:** Störung, schnell wieder arbeitsfähig machen
- **Problem:** die Ursache hinter mehreren Störungen finden
- **Change:** geplante Änderung, bewertet und genehmigt
- **Service Request:** Wunsch, z. B. neues Notebook

**Support-Stufen:** 1st Level nimmt an und löst Bekanntes, 2nd Level hat Fachwissen, 3rd Level sind Spezialisten oder der Hersteller. **Eskalieren** heißt weiterreichen, wenn Zeit oder Wissen fehlt.

**Priorität = Auswirkung × Dringlichkeit.** Ein Ausfall der Produktion geht vor einem defekten Drucker.

## Verträge
**SLA:** Vereinbarung mit dem Kunden über messbare Leistung: Verfügbarkeit, Reaktions- und Lösungszeit, Folgen bei Verstoß. **OLA:** intern zwischen Abteilungen. **Reaktionszeit** ist nicht **Lösungszeit**.

**Knowledge Base und FAQ** entlasten den Support, weil Nutzer sich selbst helfen können.
@karten
F: Vergleiche Big Bang und Parallelbetrieb.
A: Big Bang: alles auf einmal, schnell, aber riskant. Parallelbetrieb: alt und neu laufen nebeneinander, sicherer Rückweg, aber doppelter Aufwand.
F: Was gehört in einen Rollback-Plan?
A: Auslöser und Zeitpunkt der Entscheidung, Schritte zurück, benötigte Backups, Verantwortliche, Dauer
F: Unterschied Incident und Problem?
A: Incident: einzelne Störung, Ziel ist schnelle Hilfe. Problem: die unbekannte Ursache dahinter, Ziel ist dauerhafte Lösung.
F: Was regelt ein SLA?
A: Messbare Leistungen: Verfügbarkeit, Reaktions- und Lösungszeiten, Servicezeiten, Folgen bei Nichteinhaltung
F: Welche Aufgaben haben 1st, 2nd und 3rd Level?
A: 1st: annehmen, erfassen, einfache Fälle lösen. 2nd: Fachwissen, schwierigere Fälle. 3rd: Spezialisten, Entwickler, Hersteller.
F: Was ist ein Wartungsfenster?
A: Ein abgestimmter Zeitraum für Arbeiten mit möglichem Ausfall, meist nachts oder am Wochenende
F: Warum ist End of Life kritisch?
A: Es gibt keine Sicherheitsupdates mehr. Neue Lücken bleiben offen, auch Compliance und Versicherungsschutz sind gefährdet.
@fragen
?> Bringe die Migration in eine sinnvolle Reihenfolge.
1. Bestand aufnehmen
2. Testmigration durchführen
3. Vollständiges Backup erstellen
4. Im Wartungsfenster umstellen
5. Funktion prüfen und abnehmen lassen
6. Altsystem abschalten
= Das Altsystem bleibt, bis die Abnahme durch ist.
? Dieselbe Störung kommt jede Woche wieder. Welcher Prozess ist gefragt?
+ Problem Management
- Incident Management
- Service Request
- Release Management
= Die einzelnen Vorfälle werden zwar behoben, aber die Ursache fehlt noch.
? Das SLA nennt 2 Stunden Reaktionszeit. Was ist zugesichert?
+ Innerhalb von 2 Stunden beginnt die Bearbeitung.
- Nach 2 Stunden ist der Fehler behoben.
- Der Dienst fällt nie länger als 2 Stunden aus.
- Der Techniker ist 2 Stunden vor Ort.
= Die Lösungszeit wäre eine eigene Zusage.
? Welches Ticket hat die höchste Priorität?
+ Die Warenannahme eines Werks steht still.
- Ein Drucker im Besprechungsraum zieht kein Papier ein.
- Eine Mitarbeiterin wünscht einen zweiten Monitor.
- Ein Icon hat die falsche Farbe.
= Große Auswirkung und hohe Dringlichkeit.
