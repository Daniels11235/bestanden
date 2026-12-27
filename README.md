![Bestanden: Lern-App für die Abschlussprüfung Teil 2, Fachinformatiker Systemintegration](icons/cover.png)

# Bestanden

`sudo bestehen` · Lern-App für die IHK-Abschlussprüfung Teil 2, Fachinformatiker Systemintegration. Läuft auf iPhone, iPad und Mac, auch ohne Internet.

**App öffnen: https://daniels11235.github.io/bestanden/**

## Installieren
- **iPhone, iPad:** Seite in Safari öffnen, Teilen, „Zum Home-Bildschirm“
- **Mac:** Seite in Safari öffnen, Ablage, „Zum Dock hinzufügen“

## Was drin ist
| | |
|---|---|
| **61 Themen** | Netzwerke, Systeme, WiSo und Projekt, mit Schaubildern, Merksätzen und typischen Fallen |
| **472 Karten** | mit Wiederholungsplan nach FSRS, dazu eigene Karten und Import aus Anki |
| **336 Fragen** | Auswahl, Zuordnung, Reihenfolge, Rechnen, immer mit Erklärung |
| **29 Rechentrainer** | Subnetting, RAID, Übertragungsdauer, USV, Netzplan und mehr, jedes Mal neue Zahlen mit Rechenweg |
| **6 ganze Prüfungen** | je 4 Aufgaben, 100 Punkte, 90 Minuten, mit Punkten im Korrekturrand. Dazu WiSo mit 30 Fragen |
| **Themenradar** | was in zehn alten Prüfungen wie oft drankam |
| **Mehr** | Tagesplan, Fehlerheft, Fachgespräch mit Vorlesen, Notenrechner, Port-Sprint, Kalenderexport |

Alle Aufgaben sind selbst geschrieben. Originalaufgaben der IHK sind urheberrechtlich geschützt und nicht enthalten. Wer sie hat, kann sie mit dem Timer schreiben und die Punkte eintragen.

Private Lernhilfe, kein Angebot der IHK. Inhalte ohne Gewähr, Rechtsstand der WiSo-Themen: Dezember 2026.

## Abgleich zwischen Geräten
Der Lernstand liegt auf dem Gerät. Wer mehrere Geräte nutzt, kann ihn über ein **eigenes, privates** GitHub-Repo abgleichen (Stand, Abgleich). Er wird vorher auf dem Gerät mit AES-256 verschlüsselt. Zwei Geräte können gleichzeitig lernen, beim Zusammenführen geht nichts verloren.

## Aufbau
HTML, CSS und JavaScript ohne Framework. Wie und warum, steht im [Konzept](KONZEPT.md).

| Ordner | Inhalt |
|---|---|
| `inhalte/` | Lerninhalte als Text, [so ist das Format](inhalte/README.md) |
| `data/` | daraus gebaute Datei für die App |
| `js/` | App: Lernstand, Wiederholungsplan, Tagesplan, Seiten, Abgleich |
| `tests/` | automatische Tests |

```bash
node tools/bauen.mjs
```
```bash
node --test tests/
```
```bash
python3 -m http.server 8140
```

Vor jeder Veröffentlichung die Version in `sw.js` und `js/app.js` hochzählen, sonst laden die Geräte die alte Fassung.

## Quellen
- Wiederholungsplan: [FSRS-6](https://github.com/open-spaced-repetition/py-fsrs), MIT-Lizenz, Copyright (c) 2022 Open Spaced Repetition
- Prüfungsregeln: [Ausbildungsverordnung Fachinformatiker](https://www.gesetze-im-internet.de/fiausbv/)
