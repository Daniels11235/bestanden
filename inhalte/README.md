# Format der Lerninhalte
Reiner Text, eine Marke pro Zeile beginnt mit `@`. Nach Änderungen `node tools/bauen.mjs` ausführen, das prüft alles mit.

```
@thema raid | RAID und Festplatten | ga1        Kennung | Titel | Bereich (ga1, ga2, wiso, projekt)
@radar S22 W22 S23                              Prüfungen, in denen es drankam
@kurz Ein Satz.
@rechnen raid raidzahl                          Vorlagen aus js/rechnen.js
@text                                           Erklärung in Markdown
@karten
F: Frage
A: Antwort
@fragen
? Auswahl, richtige Antworten mit +, falsche mit -
+ richtig
- falsch
- falsch
= Erklärung
?# Zahl            + 24 | TiB | 0.1             Wert | Einheit | erlaubte Abweichung
?: Text            + df -h | df -hT             erlaubte Antworten
?> Reihenfolge     1. erster  2. zweiter        in der richtigen Reihenfolge
?~ Zuordnung       links => rechts
```

Kästen: `> Merke:`, `> Falle:`, `> Prüfung:`, `> Eselsbrücke:`. Schaubilder: `:::folge A | B`, `:::stapel`, `:::kette`, `:::platten`, jeweils mit `:::` beenden.

Prüfungsaufgaben in `aufgaben/`: Ein Satz besteht aus vier Aufgaben mit zusammen 100 Punkten.

```
@aufgabe g1a1 | Titel | ga1 | hardware energie | ga1-A: Firma
@lage                                           Situation
@teil a | 6 | Erläutern                         Buchstabe | Punkte | Art
@loesung
2| Kriterium mit Punkten
i| Hinweis ohne Punkte
```

Der Lernstand einer Karte hängt am Text der Frage. Wird die Frage geändert, beginnt die Karte neu. Die Antwort darf man jederzeit ändern.
