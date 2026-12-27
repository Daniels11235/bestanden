@thema projektmanagement | Projektmanagement | projekt
@kurz Phasen, Netzplan, Vorgehensmodelle, Lastenheft und Risiken.
@rechnen netzplan nutzwert
@text
Ein **Projekt** ist einmalig, zeitlich begrenzt, hat ein klares Ziel und eigene Mittel. Alltagsaufgaben sind keine Projekte.

**Magisches Dreieck:** Zeit, Kosten, Qualität (Umfang). Drehst du an einem, ändern sich die anderen.

## Phasen
:::kette
Definition | Ziel, Auftrag, Machbarkeit
Planung | Arbeitspakete, Zeit, Kosten, Risiken
Durchführung | umsetzen, steuern
Abschluss | testen, abnehmen, Rückblick
:::

## Werkzeuge
| Werkzeug | Zeigt |
|---|---|
| **Projektstrukturplan (PSP)** | alle Arbeitspakete, gegliedert |
| **Netzplan** | Abhängigkeiten, kritischer Weg, Puffer |
| **Gantt-Diagramm** | Zeitbalken auf dem Kalender |
| **Meilenstein** | wichtiger Zwischenstand ohne eigene Dauer |
| **Stakeholderanalyse** | wer hat Einfluss, wer ist betroffen |
| **Risikomatrix** | Wahrscheinlichkeit × Schaden |

## Netzplan
- Vorwärts: **FAZ** (frühester Anfang), **FEZ** = FAZ + Dauer. Mehrere Vorgänger: der **größte** FEZ zählt
- Rückwärts: **SEZ**, **SAZ** = SEZ − Dauer. Mehrere Nachfolger: der **kleinste** SAZ zählt
- **Gesamtpuffer** = SAZ − FAZ. **Freier Puffer** = kleinster FAZ der Nachfolger − FEZ
- **Kritischer Weg:** Gesamtpuffer 0. Jede Verzögerung verschiebt das Ende

## Lastenheft und Pflichtenheft
**Lastenheft:** Der **Auftraggeber** sagt, **was** er braucht. **Pflichtenheft:** Der **Auftragnehmer** beschreibt, **wie** und **womit** er es umsetzt.

## Vorgehensmodelle
| Modell | Plus | Minus |
|---|---|---|
| **Wasserfall** | klar, planbar, gut dokumentiert | Änderungen teuer, Ergebnis erst am Ende |
| **V-Modell** | zu jeder Phase ein Test | aufwendig |
| **Scrum** | früh Ergebnisse, flexibel | braucht erfahrenes Team, Umfang offen |
| **Kanban** | sichtbar, begrenzt gleichzeitige Arbeit | keine festen Termine |

**Scrum:** **Product Owner** ordnet das Backlog, **Scrum Master** räumt Hindernisse weg, **Entwickler** liefern. Im **Sprint** (1 bis 4 Wochen): Planning, Daily (15 min), Review, Retrospektive.

**Teamphasen nach Tuckman:** Forming, Storming, Norming, Performing, Adjourning.
@karten
F: Nenne vier Merkmale eines Projekts.
A: Einmalig, klares Ziel, zeitlich begrenzt, begrenzte Mittel, eigene Organisation
F: Unterschied Lastenheft und Pflichtenheft?
A: Lastenheft: Anforderungen des Auftraggebers (was). Pflichtenheft: Umsetzung durch den Auftragnehmer (wie und womit).
F: Was ist der kritische Weg?
A: Die Kette der Vorgänge ohne Puffer. Verzögert sich einer, verschiebt sich das Projektende.
F: Wie berechnest du den Gesamtpuffer?
A: SAZ − FAZ (oder SEZ − FEZ)
F: Was ist ein Meilenstein?
A: Ein wichtiges Zwischenergebnis mit festem Termin, ohne eigene Dauer
F: Welche Rollen gibt es in Scrum?
A: Product Owner, Scrum Master, Entwickler
F: Wann passt Wasserfall besser als Scrum?
A: Bei klaren, stabilen Anforderungen und festem Umfang, zum Beispiel einem Serverumzug mit Wartungsfenster
F: Was bildet das magische Dreieck?
A: Zeit, Kosten und Qualität beziehungsweise Umfang
F: Was zeigt ein Gantt-Diagramm?
A: Vorgänge als Balken auf einer Zeitachse, mit Dauer, Überschneidungen und Abhängigkeiten
@fragen
? Vorgang C hat FAZ 8, Dauer 3 und SAZ 12. Wie groß ist der Gesamtpuffer?
+ 4 Tage
- 1 Tag
- 3 Tage
- 11 Tage
= 12 − 8 = 4.
? D hat die Vorgänger B (FEZ 7) und C (FEZ 10). Wann kann D frühestens beginnen?
+ 10
- 7
- 17
- 3
= Beide müssen fertig sein, also zählt der größere Wert.
? Wer schreibt das Lastenheft?
+ der Auftraggeber
- der Auftragnehmer
- die IHK
- der Scrum Master
= Last = was der Kunde auferlegt. Pflicht = wozu sich der Dienstleister verpflichtet.
? Die Anforderungen ändern sich ständig, der Kunde will früh etwas sehen. Welches Modell?
+ Scrum
- Wasserfall
- V-Modell
- gar keines
= Kurze Sprints, nach jedem ein vorführbares Ergebnis.
?~ Ordne die Rollen und Termine zu.
Product Owner => Reihenfolge im Backlog
Scrum Master => Hindernisse beseitigen
Review => Ergebnis vorführen
Retrospektive => Zusammenarbeit verbessern
= Review schaut auf das Produkt, Retrospektive auf das Team.

@thema antrag | Projektantrag und Dokumentation | projekt
@kurz Was in den Antrag gehört und worauf Prüfer in der Doku achten.
@text
Das Projekt zählt **50 %** der Gesamtnote: die Hälfte davon die Dokumentation, die andere Präsentation und Fachgespräch. Für Systemintegration sind höchstens **40 Stunden** erlaubt.

## Antrag
Ohne Genehmigung darfst du **nicht anfangen**. Hinein gehören:

1. **Thema** in einem Satz
2. **Ist-Zustand:** Was läuft heute, was stört?
3. **Soll und Nutzen:** Was ist danach messbar besser?
4. **Eigene Entscheidungen:** mindestens zwei Alternativen vergleichen
5. **Zeitplan** nach Phasen in Stunden
6. **Umfeld, Hilfsmittel, Präsentationsmittel**
7. Bei Teilprojekten: Was machst **du**, was machen andere?

| Oft abgelehnt | Besser |
|---|---|
| reine Installation nach Anleitung | Auswahl begründen, planen, testen |
| nur ein Konzept | Umsetzung gehört dazu |
| Programmieren als Schwerpunkt | Systeme integrieren, Skripte als Mittel |
| „Einführung von Windows 11 im Konzern“ | abgegrenzter Teil, der in 40 h passt |

**Beispiel Zeitplan (40 h):** Analyse 5, Planung und Vergleich 8, Umsetzung 13, Test 5, Übergabe 2, Dokumentation 7

## Dokumentation
Roter Faden: Problem, Möglichkeiten, Entscheidung, Umsetzung, Ergebnis.

- **Begründe jede Entscheidung.** Nicht „Es wurde X genommen“, sondern „X, weil …“
- **Wirtschaftlichkeit:** Was kostet es, wann lohnt es sich?
- **Tests** mit Protokoll, auch das, was schiefging
- **Soll-Ist-Vergleich** der Stunden und Ziele, Abweichungen erklären
- **Fazit:** Was würdest du anders machen?
- **Anhang:** Netzplan, Protokolle, Kundendoku. Im Text darauf verweisen
- **Quellen und KI-Nutzung** offenlegen, wie es deine IHK verlangt
- **Vertraulich:** Namen, IP-Adressen und Kundendaten schwärzen oder ersetzen

> Merke: Lies das Merkblatt **deiner** IHK. Seitenzahl, Schrift, Ränder und Abgabeform sind überall anders, und Fristen gelten auf den Tag.

> Falle: Rechtschreibfehler auf Seite 1 kosten mehr Wohlwollen als Punkte. Lass zwei Leute lesen: einen vom Fach und einen, der nichts davon versteht.
@karten
F: Darfst du vor der Genehmigung mit dem Projekt beginnen?
A: Nein. Erst nach der schriftlichen Genehmigung durch den Prüfungsausschuss.
F: Wie viele Stunden umfasst das Projekt in Systemintegration höchstens?
A: 40 Stunden, einschließlich Dokumentation
F: Was gehört in den Projektantrag?
A: Thema, Ist-Zustand, Ziel und Nutzen, Vorgehen mit Alternativen, Zeitplan in Stunden, Umfeld und Hilfsmittel
F: Warum werden Anträge oft abgelehnt?
A: Kein Entscheidungsspielraum, passt nicht zur Fachrichtung, zu groß oder zu klein, eigener Anteil unklar
F: Was zeigt ein Soll-Ist-Vergleich in der Doku?
A: Geplante und tatsächliche Zeiten, Kosten und Ziele, mit Begründung der Abweichungen
F: Wie zählt das Projekt für die Gesamtnote?
A: 50 %: davon je die Hälfte Dokumentation sowie Präsentation mit Fachgespräch
F: Was gehört in den Anhang und was nicht?
A: Hinein: Netzplan, Testprotokolle, Konfigurationsauszüge, Kundendokumentation. Nicht: wichtige Begründungen, die gehören in den Text.
@fragen
? Welches Thema passt am besten für Systemintegration?
+ Auswahl und Einführung einer zentralen Backup-Lösung für eine Filiale
- Entwicklung einer Smartphone-App
- Austausch von zwölf Tastaturen
- Theoretischer Vergleich von Cloud-Anbietern ohne Umsetzung
= Analyse, Vergleich, Umsetzung und Test in einem abgegrenzten Rahmen.
? Du brauchst für die Umsetzung 6 Stunden länger als geplant. Was machst du in der Doku?
+ die Abweichung zeigen und begründen
- die Zahlen an den Plan anpassen
- die Phase weglassen
- die Stunden der Freizeit zurechnen
= Abweichungen sind normal. Prüfer wollen sehen, dass du sie erkennst und erklärst.
? Welche Formulierung überzeugt Prüfer?
+ „Gewählt wurde Lösung B, weil sie als einzige offline arbeitet und 30 % weniger kostet.“
- „Lösung B ist die beste auf dem Markt und wird von sehr vielen Unternehmen eingesetzt.“
- „Lösung B hat mir persönlich im Test am besten gefallen.“
- „Lösung B wurde installiert, weil der Betrieb sie schon immer so verwendet hat.“
= Entscheidung plus nachprüfbarer Grund.
?> Bringe die Abschnitte der Doku in eine sinnvolle Reihenfolge.
1. Ausgangslage und Ziel
2. Planung und Vergleich der Möglichkeiten
3. Umsetzung
4. Test und Abnahme
5. Soll-Ist-Vergleich und Fazit
= So kann auch jemand folgen, der die Firma nicht kennt.

@thema wirtschaftlich | Wirtschaftlichkeit im Projekt | projekt
@kurz Projektkosten, Amortisation, TCO und Angebote vergleichen.
@rechnen nutzwert strom
@text
Fast jeder Ausschuss fragt: **„Lohnt sich das?“** Mit drei Rechnungen bist du sicher.

## 1. Projektkosten
| Posten | Rechnung |
|---|---|
| Azubi | 40 h × 12 € = 480 € |
| Fachkraft (Beratung, Abnahme) | 4 h × 60 € = 240 € |
| Hardware, Lizenzen | laut Angebot |

Nimm einen Stundensatz mit Nebenkosten, nicht nur dein Gehalt. Frag im Betrieb nach dem internen Satz.

## 2. Amortisation
**Amortisationszeit = Investition ÷ jährliche Ersparnis**

Bisher 3 h Handarbeit pro Monat zu 60 €: 3 × 12 × 60 = 2.160 € im Jahr. Das Projekt kostet 1.800 €: 1.800 ÷ 2.160 = 0,83 Jahre, also rund **10 Monate**.

Laufende Kosten der neuen Lösung ziehst du von der Ersparnis ab.

## 3. TCO: alle Kosten über die Laufzeit
Anschaffung + Einrichtung + Strom + Wartung + Lizenzen + Schulung + Entsorgung. Das günstigste Angebot ist über fünf Jahre oft nicht das billigste.

## Nicht alles ist Geld
Auch das zählt: weniger Fehler, weniger Ausfall, mehr Sicherheit, erfüllte Vorschriften. Eine **Nutzwertanalyse** macht solche Punkte vergleichbar: Kriterien gewichten, Punkte vergeben, multiplizieren, addieren.

**Make or Buy:** selbst machen oder einkaufen? **Kauf, Miete, Leasing:** Kauf bindet Geld, Leasing kostet insgesamt mehr, bleibt aber planbar und steht nicht als Investition an.

> Merke: Schätzwerte sind erlaubt, wenn du sie als Schätzung kennzeichnest und sagst, woher sie kommen.
@karten
F: Formel für die Amortisationszeit?
A: Investitionskosten ÷ jährliche Einsparung (nach Abzug laufender Kosten)
F: Was bedeutet TCO?
A: Total Cost of Ownership: alle Kosten über die gesamte Nutzungsdauer, nicht nur der Kaufpreis
F: Welche Kosten gehören zur TCO eines Servers?
A: Anschaffung, Einrichtung, Strom und Kühlung, Wartung, Lizenzen, Administration, Schulung, Entsorgung
F: Wie läuft eine Nutzwertanalyse ab?
A: Kriterien festlegen, gewichten (zusammen 100 %), Alternativen bewerten, Gewicht × Punkte, addieren, vergleichen
F: Nenne drei Vorteile, die sich schwer in Euro messen lassen.
A: Höhere Sicherheit, weniger Fehler durch Automatisierung, zufriedenere Nutzer, erfüllte Vorschriften
F: Vor- und Nachteil von Leasing?
A: Vorteil: keine hohe Anfangsinvestition, planbare Raten, aktuelle Technik. Nachteil: insgesamt teurer, man wird nicht Eigentümer.
@fragen
?# Ein Projekt kostet 3.600 € und spart im Jahr 2.400 €. Nach wie vielen Monaten hat es sich bezahlt gemacht?
+ 18 | Monate
= 3.600 ÷ 2.400 = 1,5 Jahre = 18 Monate.
?# Eine Aufgabe dauert bisher 2 h pro Woche zu 55 €. Automatisiert entfällt sie, die Software kostet 720 € im Jahr. Wie viel spart ihr in einem Jahr mit 52 Wochen?
+ 5000 | €
= 2 × 52 × 55 = 5.720 €, minus 720 € = 5.000 €.
? Angebot A kostet 900 € plus 40 € im Monat, B einmalig 2.500 €. Was ist über vier Jahre günstiger?
+ B, denn A kostet 2.820 €
- A, denn der Kaufpreis ist kleiner
- beide sind gleich teuer
- das lässt sich nicht berechnen
= 900 + 48 × 40 = 2.820 €.
? Warum reicht der Kaufpreis für eine Entscheidung nicht aus?
+ Betrieb und Wartung können über die Jahre mehr kosten als der Kauf.
- Kaufpreise dürfen in der Projektdokumentation nicht genannt werden.
- Die IHK verbietet Preisvergleiche.
- Nur Leasing gilt bei der IHK als wirtschaftliche Form der Beschaffung.
= Genau das zeigt die TCO.

@thema praesentation | Präsentation und Fachgespräch | projekt
@kurz 15 Minuten, die sitzen, und souverän antworten, auch wenn du etwas nicht weißt.
@text
Zusammen höchstens **30 Minuten**: bis zu **15 Minuten Präsentation**, dann das **Fachgespräch**.

## Präsentation
| Teil | Zeit |
|---|---|
| Wer bin ich, worum geht es? | 1 min |
| Ausgangslage und Ziel | 2 min |
| Möglichkeiten und Entscheidung | 3 min |
| Umsetzung, mit einem Bild oder einer Demo | 5 min |
| Test, Wirtschaftlichkeit, Ergebnis | 2 min |
| Fazit und Ausblick | 1 min |

- **10 bis 12 Folien**, wenig Text, große Schrift, ein Gedanke pro Folie
- **Nicht vorlesen**, die Doku kennen die Prüfer schon. Setz einen Schwerpunkt
- **Laut üben**, mindestens fünfmal, mit Stoppuhr und vor Leuten
- **Plan B:** Folien als PDF auf USB-Stick und als Ausdruck, eigener Adapter, Screenshots statt Live-Demo
- Blick zu den Prüfern, frei stehen, langsam sprechen

## Fachgespräch
Es geht um **dein** Projekt und die Grundlagen dahinter. Typisch sind vier Arten von Fragen:

1. **Warum?** „Warum dieses Produkt und nicht jenes?“
2. **Was wäre, wenn?** „Was tun Sie, wenn der Server jetzt ausfällt?“
3. **Grundlagen:** „Sie haben RAID 5 gewählt. Wie funktioniert die Parität?“
4. **Rückblick:** „Was würden Sie heute anders machen?“

**So antwortest du:** kurz die Kernaussage, dann Begründung, dann ein Beispiel aus dem Projekt.

**Wenn du etwas nicht weißt:** nicht raten. „Das weiß ich nicht sicher. Ich würde so herangehen: …“ Dein Lösungsweg zählt mit.

**Bereite zu jedem Wort auf deinen Folien** drei Sätze vor. Schreibst du „TLS“ auf eine Folie, darf man dich nach TLS fragen.

> Merke: Die Prüfer suchen, was du kannst. Fragen werden schwerer, wenn es gut läuft.
@karten
F: Wie lange dauern Präsentation und Fachgespräch höchstens?
A: Zusammen 30 Minuten, davon höchstens 15 Minuten Präsentation
F: Was tust du, wenn du eine Frage im Fachgespräch nicht beantworten kannst?
A: Ehrlich sagen, dann den Lösungsweg beschreiben: wo du nachschauen, was du testen und wen du fragen würdest
F: Nenne vier typische Fragearten im Fachgespräch.
A: Begründung („Warum?“), Störfall („Was wäre, wenn?“), Grundlagen hinter der Technik, Rückblick („Was würden Sie anders machen?“)
F: Wie bereitest du dich auf Technikausfall in der Präsentation vor?
A: PDF auf USB-Stick, Ausdruck, eigener Adapter, Ersatzgerät, Screenshots statt Live-Demo
F: Warum haben Sie sich für diese Lösung entschieden?
A: Nenn zwei bis drei Kriterien aus deiner Nutzwertanalyse, den Abstand zur zweitbesten Lösung und einen Nachteil, den du bewusst in Kauf nimmst.
F: Wie haben Sie geprüft, dass Ihre Lösung funktioniert?
A: Testplan mit erwartetem Ergebnis, Gut- und Fehlerfall, Protokoll, Abnahme durch den Auftraggeber
F: Was würden Sie heute anders machen?
A: Einen echten Punkt nennen, die Folge beschreiben und sagen, wie du es künftig löst. Nicht: „Nichts“.
F: Welchen Nutzen hat Ihr Projekt für den Betrieb?
A: Zahlen nennen: gesparte Stunden, Amortisation, weniger Ausfälle. Danach den Gewinn an Sicherheit oder Qualität.
F: Wie stellen Sie den Betrieb nach dem Projekt sicher?
A: Dokumentation, Einweisung, Monitoring, Backup mit getestetem Restore, Verantwortliche und Updateplan
F: Wie haben Sie Datenschutz und Sicherheit berücksichtigt?
A: Welche Daten betroffen sind, Rechte nach Least Privilege, Verschlüsselung, Protokollierung, Löschkonzept, Rücksprache mit Datenschutz oder Betriebsrat
F: Was passiert, wenn Ihr System morgen ausfällt?
A: Erkennung durch Monitoring, Ersatz oder Restore, geschätzte Dauer (RTO), möglicher Datenverlust (RPO), wer informiert wird
@fragen
? Was ist die beste Antwort auf eine Frage, die du nicht sicher weißt?
+ „Das weiß ich nicht sicher. Ich würde zuerst das Log prüfen und dann …“
- „Können wir bitte zur nächsten Frage gehen?“
- „Das kam in der Berufsschule nicht dran, und im Betrieb auch nicht.“
- schnell eine Vermutung als sichere Tatsache hinstellen und weiterreden
= Der Lösungsweg zeigt, wie du arbeitest. Geratenes fällt bei der Nachfrage auf.
? Deine Generalprobe dauert 19 Minuten. Was tust du?
+ Inhalte streichen und einen Schwerpunkt setzen
- schneller sprechen
- darauf hoffen, dass niemand auf die Uhr schaut
- die Folien kleiner schreiben
= Überziehen kostet Punkte, der Ausschuss darf abbrechen.
? Wie viele Folien passen für 15 Minuten?
+ 10 bis 12
- 3
- 25
- 40
= Gut eine Minute je Folie, Titel und Schluss gehen schneller.
? Du erwähnst auf einer Folie „hochverfügbar“. Womit musst du rechnen?
+ mit Fragen nach Verfügbarkeit, Cluster und Single Points of Failure
- mit nichts, Fachbegriffe werden nicht hinterfragt
- mit Punktabzug für Fremdwörter
- mit einer Frage zur Rechtsform
= Schreib nur auf Folien, was du erklären kannst.
