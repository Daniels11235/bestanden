@aufgabe g1a1 | Server für die Virtualisierung | ga1 | hardware virtualisierung energie | ga1-A: Möbelhaus Lindner
@lage
Du arbeitest beim Systemhaus und betreust das **Möbelhaus Lindner**. Acht alte Einzelserver sollen durch virtuelle Maschinen auf neuer Hardware ersetzt werden. Zur Wahl stehen:

| | Server 1 | Server 2 | Server 3 |
|---|---|---|---|
| CPU | 8 Kerne, 4,8 GHz | 32 Kerne, 2,8 GHz | 16 Kerne, 3,2 GHz |
| RAM | 64 GiB | 512 GiB | 128 GiB |
| Datenträger | 2 × 2 TB NVMe | 4 × 4 TB NVMe | 12 × 16 TB HDD |
| Netzwerk | 2 × 1 GbE | 2 × 25 GbE | 2 × 10 GbE |
@teil a | 6 | Auswählen
Wähle je einen Server für die Virtualisierung und für die Datensicherung. Begründe beide Entscheidungen mit technischen Werten.
@loesung
1| Virtualisierung: Server 2
2| Begründung: 512 GiB RAM und 32 Kerne reichen für viele gleichzeitige VMs, NVMe und 25 GbE verhindern Engpässe
1| Datensicherung: Server 3
2| Begründung: 12 × 16 TB liefern viel Platz, hohe Zugriffszahlen sind bei Backups nicht nötig, 10 GbE genügt
@teil b | 6 | Vergleichen
Vergleiche Hypervisor Typ 1 und Typ 2: Aufbau, typischer Einsatz und je ein Produkt.
@loesung
2| Typ 1 läuft direkt auf der Hardware, Typ 2 als Programm auf einem Betriebssystem
2| Typ 1: Server im Rechenzentrum. Typ 2: Test und Entwicklung am Arbeitsplatz
2| Typ 1: ESXi, Hyper-V, KVM oder Proxmox. Typ 2: VirtualBox, VMware Workstation oder Parallels
@teil c | 7 | Berechnen
Die acht alten Server brauchen im Schnitt je 350 W. Der neue Verbund aus zwei Servern braucht zusammen 1.100 W. Eine Kilowattstunde kostet 0,32 €. Berechne die jährliche Ersparnis bei den Stromkosten (365 Tage, Dauerbetrieb).
@loesung
2| Alt: 8 × 0,35 kW = 2,8 kW, × 8.760 h = 24.528 kWh
2| Neu: 1,1 kW × 8.760 h = 9.636 kWh
1| Differenz: 14.892 kWh
2| × 0,32 € = **4.765,44 €** pro Jahr
@teil d | 6 | Erläutern
Der Kunde fragt, warum zwei Server nötig sind, wenn einer die Last tragen kann. Erläutere das Risiko und beschreibe zwei Voraussetzungen für einen Cluster.
@loesung
2| Fällt der einzige Host aus, stehen alle VMs gleichzeitig (Single Point of Failure)
2| Gemeinsamer Speicher, damit der zweite Host die VMs starten kann
2| Gleiche oder zertifizierte Hardware mit gleichem Software- und Firmwarestand, eigenes Netz für den Heartbeat
i| Zwei verschiedene Voraussetzungen mit je 2 Punkten

@aufgabe g1a2 | Speicher und Sicherung | ga1 | raid backup speicher | ga1-A: Möbelhaus Lindner
@lage
Das **Möbelhaus Lindner** speichert Küchenplanungen, Fotos und die Warenwirtschaft. Der Datenbestand beträgt heute 14 TiB und wächst jedes Jahr um 1.800 GiB. Geplant wird für fünf Jahre.
@teil a | 4 | Berechnen
Berechne den Speicherbedarf nach fünf Jahren in TiB (zwei Nachkommastellen).
@loesung
1| Zuwachs: 5 × 1.800 GiB = 9.000 GiB
1| In TiB: 9.000 / 1.024 = 8,79 TiB
2| Zusammen: 14 + 8,79 = **22,79 TiB**
@teil b | 6 | Berechnen
Es werden Platten mit 4 TiB verwendet. Berechne die Zahl der Platten für RAID 6 mit einer Hot-Spare und für RAID 10 ohne Hot-Spare.
@loesung
1| 22,79 / 4 = 5,7, also 6 Platten für Daten
3| RAID 6: 6 + 2 Parität + 1 Hot-Spare = **9 Platten**
2| RAID 10: 6 × 2 = **12 Platten**
@teil c | 4 | Erläutern
Erläutere, warum RAID 6 bei großen Platten sicherer ist als RAID 5, und erkläre den Nutzen der Hot-Spare.
@loesung
2| Der Rebuild dauert bei großen Platten lange. RAID 6 verkraftet währenddessen einen zweiten Ausfall
2| Die Hot-Spare springt automatisch ein, der Rebuild beginnt sofort, auch nachts
@teil d | 6 | Bänder bestimmen
Gesichert wird so: Sonntag voll (V), Montag bis Mittwoch differenziell (D1, D2, D3), Donnerstag bis Samstag inkrementell (I4, I5, I6). Am Samstagmittag, vor der Sicherung I6, fällt der Speicher aus. Welche Bänder brauchst du in welcher Reihenfolge? Begründe.
@loesung
1| V, die letzte Vollsicherung
2| D3, enthält alle Änderungen seit Sonntag. D1 und D2 sind überflüssig
3| I4 und I5 in dieser Reihenfolge, jedes enthält nur die Änderungen seit der jeweils vorigen Sicherung
@teil e | 6 | Erläutern
Das Möbelhaus hat bisher eine einzige Sicherung auf einem NAS im selben Serverraum. Erläutere anhand der 3-2-1-Regel, was fehlt, und nenne eine Maßnahme gegen Ransomware.
@loesung
2| Drei Exemplare: Es gibt nur zwei (Original und NAS), eine weitere Kopie ist nötig
2| Zwei Medien und ein anderer Ort: Bei Brand oder Diebstahl ist alles weg, also z. B. Band oder Cloud außer Haus
2| Eine Kopie offline oder unveränderlich aufbewahren, damit Schadsoftware sie nicht verschlüsseln kann

@aufgabe g1a3 | Datenpanne im Verkauf | ga1 | datenschutz schutzziele malware | ga1-A: Möbelhaus Lindner
@lage
Eine Verkäuferin im **Möbelhaus Lindner** öffnet den Anhang einer angeblichen Bewerbung. Kurz darauf sind Dateien auf ihrem PC und auf dem Netzlaufwerk mit Kundendaten verschlüsselt. Es erscheint eine Lösegeldforderung.
@teil a | 6 | Beschreiben
Beschreibe drei Sofortmaßnahmen in sinnvoller Reihenfolge und begründe jede kurz.
@loesung
2| PC vom Netz trennen, damit sich die Schadsoftware nicht weiter ausbreitet
2| IT-Leitung und Datenschutzbeauftragten informieren, weil Fristen laufen und Entscheidungen nötig sind
2| Umfang feststellen und Spuren sichern (Logs, betroffene Systeme), bevor neu aufgesetzt wird
i| Auch richtig: Freigabe sperren, Kennwörter ändern, Backups vom Netz nehmen
@teil b | 5 | Erläutern
Muss der Vorfall gemeldet werden? Nenne Stelle und Frist und erläutere, wann auch die Kunden zu informieren sind.
@loesung
1| Meldung an die zuständige Datenschutz-Aufsichtsbehörde
2| Unverzüglich, möglichst innerhalb von 72 Stunden nach Bekanntwerden, wenn ein Risiko für Betroffene besteht
2| Die Kunden selbst, wenn für sie ein hohes Risiko besteht, z. B. weil Bankdaten kopiert wurden
@teil c | 6 | Zuordnen
Ordne die folgenden Maßnahmen der Zutritts-, Zugangs- oder Zugriffskontrolle zu: Chipkarte am Serverraum, Bildschirmsperre mit Kennwort, Leserechte nur für den Verkauf, Alarmanlage, Anmeldung mit Einmalcode, verschlüsselte Kundendatenbank mit Rollen.
@loesung
1| Chipkarte am Serverraum: Zutritt
1| Bildschirmsperre: Zugang
1| Leserechte nur für den Verkauf: Zugriff
1| Alarmanlage: Zutritt
1| Einmalcode: Zugang
1| Datenbank mit Rollen: Zugriff
@teil d | 3 | Nennen
Nenne drei Merkmale, an denen Mitarbeiter eine betrügerische Mail erkennen können.
@loesung
1| Absenderadresse passt nicht zum Namen oder zur Firma
1| Zeitdruck, Drohung oder ungewöhnliche Bitte
1| Link zeigt auf eine andere Adresse, unerwarteter Anhang mit Makros
@teil e | 4 | Erläutern
Das Netzlaufwerk war betroffen, weil die Verkäuferin dort überall schreiben durfte. Erläutere das Least-Privilege-Prinzip und wende es auf den Fall an.
@loesung
2| Jeder bekommt nur die Rechte, die er für seine Aufgabe braucht
2| Schreibrechte nur auf den eigenen Bereich, Kundendaten nur lesend. Der Schaden wäre auf wenige Ordner begrenzt geblieben

@aufgabe g1a4 | Auswertung der Temperaturwerte | ga1 | algorithmen skripte testen | ga1-A: Möbelhaus Lindner
@lage
Im Serverraum des **Möbelhauses Lindner** liefert ein Sensor jede Stunde einen Temperaturwert. Ein Programm wertet die 24 Werte eines Tages aus. Zum Testen dient ein kurzes Array mit sechs Werten:
```
int[] temp = {21, 24, 29, 23, 29, 22};
int max = 0;
int stunde = 0;
for (int i = 0; i < 6; i++) {
  if (temp[i] > max) {
    max = temp[i];
    stunde = i;
  }
}
```
@teil a | 9 | Schreibtischtest
Führe einen Schreibtischtest durch. Gib für i = 0 bis 5 jeweils `max` und `stunde` nach dem Durchlauf an.
@loesung
1| i = 0: max 21, stunde 0
1| i = 1: max 24, stunde 1
2| i = 2: max 29, stunde 2
1| i = 3: max 29, stunde 2
2| i = 4: max 29, stunde 2, weil 29 nicht **größer** als 29 ist
2| i = 5: max 29, stunde 2
@teil b | 4 | Erläutern
Der Sensor hängt jetzt in einem Kühlraum und meldet nur Werte zwischen −25 und −15. Erläutere, was das Programm ausgibt, und korrigiere es.
@loesung
2| Es bleibt bei max = 0, weil kein Wert größer als 0 ist. Das Ergebnis ist falsch
2| Startwert ändern: `max = temp[0]` (die Schleife kann dann bei i = 1 beginnen)
@teil c | 8 | Algorithmus schreiben
Schreibe in Pseudocode einen Algorithmus, der zählt, wie viele der 24 Werte über 27 Grad liegen, und bei mehr als drei solchen Werten „Alarm“ ausgibt.
@loesung
1| Zähler anlegen und auf 0 setzen
2| Schleife von 0 bis 23 (oder „für jeden Wert“)
2| Bedingung `temp[i] > 27`
1| Zähler um 1 erhöhen
2| Nach der Schleife: wenn Zähler > 3, dann „Alarm“ ausgeben
@teil d | 4 | Erklären
Das Programm soll jeden Tag um 23:55 Uhr automatisch auf einem Linux-Server laufen. Gib den Eintrag für cron an (`/opt/temp/auswertung.sh`) und nenne einen Vorteil der Automatisierung.
@loesung
2| `55 23 * * * /opt/temp/auswertung.sh`
2| Läuft zuverlässig ohne Personal, wird nicht vergessen, immer gleicher Ablauf
