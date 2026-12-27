# Konzept

## Für wen und wozu
Azubis zum Fachinformatiker Systemintegration, die sich neben Arbeit und Berufsschule auf Teil 2 der Abschlussprüfung vorbereiten. Sie haben wenig Zeit am Stück, viel Stoff und wissen oft nicht, womit sie anfangen sollen.

Die App beantwortet deshalb jeden Tag eine Frage: **Was mache ich heute?** Ein kurzer Plan, ein Knopf, fertig in rund 30 Minuten.

## Name und Bild
**Bestanden** ist das Ziel, schon beim Öffnen. Das Motto dazu versteht, wer Systeme integriert: `sudo bestehen`.

Das Design kommt vom Prüfungsbogen: Blatt, Tinte für eigene Eingaben, rechts der Korrekturrand. Dort stehen überall die Zahlen: Minuten im Tagesplan, Punkte bei Aufgaben, Prozent bei Themen. Rot ist der Korrektur vorbehalten. Erledigtes bekommt einen Haken mit dem Rotstift.

Farbe hat eine Aufgabe: Jeder Bereich hat seine eigene, wie Register in einem Ordner. Netzwerke blau, Systeme petrol, WiSo orange, Projekt violett. So sieht man auf einen Blick, wo man ist.

Motivation kommt aus sichtbarem Fortschritt: Tagesziel mit Etappen, eine Serie, Ringe je Thema und ein Stempelheft. Gesammelte Stempel kann man nicht verlieren, niemand wird für eine Pause bestraft.

Drei Ausführungen zur Wahl, jede hell und dunkel: **Bogen** (Standard), **Heft** (warmes Papier, Buchschrift), **Konsole** (Festbreite). Dazu vier App-Icons: Rand, Tinte, Eins, Rack.

## Woher die Themen kommen
1. Der Prüfungskatalog der Fachrichtung gibt den Rahmen vor.
2. Zehn Prüfungen von Winter 2021/22 bis Sommer 2026 zeigen, was wirklich drankam. Daraus entstehen das Themenradar und das Gewicht jedes Themas im Tagesplan.
3. Alle Texte und Aufgaben sind neu geschrieben. Aus den Originalen stammen nur Beobachtungen: Themen, Häufigkeit, Aufbau, Punkteverteilung.

## Wie gelernt wird
| Technik | In der App |
|---|---|
| Abrufen statt nochmal lesen | Karten, Fragen nach jedem Thema |
| Verteilt wiederholen | Wiederholungsplan nach FSRS-6, Ziel 90 % Erinnerung |
| Durcheinander üben | gemischte Fragen, höchstens zwei pro Thema |
| Ehrliche Rückmeldung | „Ich habe geraten“, Fehlerheft bis zur zweiten richtigen Antwort an einem anderen Tag |
| Selbst erklären | Notiz in eigenen Worten |
| Unter Prüfungsbedingungen | Simulation mit Uhr, danach selbst korrigieren |

Neue Karten werden so verteilt, dass drei Wochen vor der Prüfung alles einmal dran war. In den letzten drei Wochen zeigt der Endspurt Karten, die am Prüfungstag sonst vergessen wären.

Der Tagesplan wechselt bei 30 Minuten: zwei Tage ein neues Thema, am dritten eine ganze Prüfungsaufgabe. Die Bereiche rotieren, häufige und schwache Themen kommen zuerst.

## Wie sie technisch arbeitet
- **Ohne Framework und Server.** Eine Web-App, die offline läuft. Weniger Teile, die kaputtgehen.
- **Lernstand als Liste von Ereignissen.** „Karte X mit Gewusst bewertet“ wird angehängt, nie überschrieben. Alles andere wird daraus berechnet. Zwei Geräte lassen sich so durch Vereinigen beider Listen zusammenführen, ohne Konflikte.
- **Abgleich über ein privates GitHub-Repo.** Kein eigener Server, keine Kosten, alte Fassungen bleiben automatisch erhalten. Der Lernstand wird vorher gepackt und mit AES-256-GCM verschlüsselt, der Schlüssel verlässt die eigenen Geräte nicht. Das Token darf nur dieses eine Repo ändern und läuft ab.
- **Zweites Gerät per Kopplungscode.** Kopieren am Mac, einfügen am iPhone, die gemeinsame Zwischenablage genügt.

### Abgewogen und verworfen
| Weg | Warum nicht |
|---|---|
| iCloud | nur mit nativer App und kostenpflichtigem Entwicklerkonto |
| Eigener Server | muss laufen, gepflegt und erreichbar sein |
| Nur Sicherungsdatei | geht, wird aber vergessen. Bleibt als Zusatz |

### Bekannte Grenzen
- Das Token liegt auf dem Gerät. Wer das entsperrte Gerät hat, kommt an den Lernstand. Bei Verlust das Token bei GitHub löschen.
- Offene Antworten bewertet man selbst nach Kriterien. Wer eine zweite Meinung will, kopiert die Aufgabe für Claude.
- „So sicher sitzt der Stoff“ ist keine Notenprognose.

## Qualität
Die Tests prüfen unter anderem: 8.700 zufällig erzeugte Rechenaufgaben, jede Frage auf Lösbarkeit, dass sich die richtige Antwort nicht durch ihre Länge verrät, jeden Prüfungssatz auf genau 100 Punkte, das Zusammenführen zweier Geräte bei gleichzeitigem Schreiben und die Bestehensregeln aus der Verordnung.
