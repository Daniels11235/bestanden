@aufgabe g1c1 | Server und Geräte härten | ga1 | haertung lizenzen | ga1-C: Molkerei Alpenblick
@lage
Die **Molkerei Alpenblick** bekommt nach einem Audit eine Mängelliste: Server sind nicht gehärtet, Updates werden zufällig eingespielt, und Fahrer nutzen Firmen-Tablets ohne zentrale Verwaltung.
@teil a | 6 | Erläutern
Nenne drei Einstellungen im UEFI/BIOS eines Servers und erläutere jeweils, wovor sie schützen.
@loesung
2| Secure Boot: Es starten nur signierte Bootloader, Schadsoftware kann sich nicht vor das Betriebssystem setzen
2| Boot-Reihenfolge festlegen und USB-Boot sperren: Niemand startet ein fremdes System und umgeht so die Rechte
2| Administrator-Passwort: Unbefugte können diese Einstellungen nicht ändern
i| Auch richtig: TPM aktivieren, ungenutzte Schnittstellen abschalten, Firmware aktualisieren
@teil b | 6 | Beschreiben
Beschreibe einen geregelten Ablauf für Updates in vier Schritten und nenne einen Vorteil eines eigenen Updateservers.
@loesung
1| Meldungen verfolgen und prüfen, welche Systeme betroffen sind
1| Risiko bewerten und Reihenfolge festlegen
1| Auf Testsystemen installieren
1| Im Wartungsfenster verteilen, prüfen und dokumentieren
2| Updateserver: Freigabe selbst steuern oder Internetbandbreite sparen, weil jedes Update nur einmal geladen wird
@teil c | 5 | Mobile Geräte
Ein Tablet mit Kundendaten wird im Lkw vergessen. Erläutere zwei Funktionen eines MDM, die jetzt helfen, und eine, die schon vorher geschützt hätte.
@loesung
2| Gerät aus der Ferne sperren oder orten
2| Daten aus der Ferne löschen (Wipe)
1| Vorher: Verschlüsselung und PIN-Pflicht per Richtlinie erzwingen
@teil d | 5 | Lizenzen berechnen
Auf den Dateiserver greifen 48 Beschäftigte zu. In der Produktion teilen sich 36 davon in drei Schichten 12 Terminals, die übrigen 12 haben je einen PC und ein Tablet. Eine User-CAL kostet 38 €, eine Device-CAL 32 €. Ermittle die günstigste Kombination.
@loesung
2| Produktion: 12 Device-CALs × 32 € = 384 € (statt 36 User-CALs)
2| Büro: 12 User-CALs × 38 € = 456 € (statt 24 Device-CALs für 768 €)
1| Zusammen **840 €**
@teil e | 3 | Unterscheiden
Erkläre den Unterschied zwischen Update und Upgrade.
@loesung
3| Update: behebt Fehler und Sicherheitslücken in derselben Hauptversion, meist kostenlos. Upgrade: Wechsel auf eine neue Hauptversion mit neuen Funktionen, oft kostenpflichtig

@aufgabe g1c2 | Speicher wächst, Archiv fehlt | ga1 | speicher backup raid | ga1-C: Molkerei Alpenblick
@lage
Die **Molkerei Alpenblick** speichert Laborwerte, Kamerabilder und Rechnungen auf einem SAN mit 32 TiB. Es ist zu 65 % belegt. Pro Jahr kommen 1.200 GiB hinzu. Ab 90 % Belegung muss erweitert werden.
@teil a | 5 | Berechnen
Wie viele volle Jahre reicht der Speicher noch?
@loesung
1| Belegt: 32 × 1.024 × 0,65 = 21.299,2 GiB
1| Grenze: 32 × 1.024 × 0,9 = 29.491,2 GiB
1| Frei bis zur Grenze: 8.192 GiB
2| 8.192 / 1.200 = 6,83, also **6 volle Jahre**
@teil b | 6 | Erläutern
Erläutere Deduplizierung und verlustfreie Kompression und nenne je eine Datenart der Molkerei, für die sich das Verfahren eignet oder nicht eignet.
@loesung
2| Deduplizierung: Gleiche Blöcke werden nur einmal gespeichert, sonst wird darauf verwiesen
2| Verlustfreie Kompression: Wiederholungen werden kürzer kodiert, das Original ist exakt wiederherstellbar
2| Beispiele: Backups und Rechnungsvorlagen gut, bereits komprimierte Kamerabilder kaum
@teil c | 4 | Erläutern
Beim Formatieren kannst du die Größe der Zuordnungseinheit wählen. Erläutere, was du für die vielen kleinen Laborwert-Dateien einstellst.
@loesung
2| Eine kleine Zuordnungseinheit wählen, z. B. 4 KiB
2| Jede Datei belegt mindestens eine Einheit. Bei großen Einheiten bliebe viel Platz ungenutzt
@teil d | 5 | Unterscheiden
Rechnungen müssen mehrere Jahre aufbewahrt werden. Erläutere den Unterschied zwischen Backup und Archiv und nenne zwei Anforderungen an ein revisionssicheres Archiv.
@loesung
3| Backup: Kopie aktueller Daten zum Wiederherstellen, wird regelmäßig überschrieben. Archiv: langfristige Ablage selten gebrauchter Originale
2| Unveränderbar (z. B. WORM) und vollständig, nachvollziehbar oder jederzeit auffindbar
@teil e | 4 | Definieren
Für die Laborwerte gilt ein RPO von 1 Stunde und ein RTO von 4 Stunden. Erläutere beide Werte für diesen Fall.
@loesung
2| RPO: Höchstens die Daten der letzten Stunde dürfen verloren gehen, also mindestens stündlich sichern
2| RTO: Nach einem Ausfall muss das System spätestens nach 4 Stunden wieder laufen

@aufgabe g1c3 | Rechte und Verschlüsselung | ga1 | rechte krypto | ga1-C: Molkerei Alpenblick
@lage
Auf einem Linux-Server der **Molkerei Alpenblick** liegen Rezepturen. Der Auszug zeigt:
```
-rw-r--r-- 1 kmaier labor   20480 Dez 12 09:14 joghurt.xml
-rwxrwxrwx 1 root   root     1310 Dez 02 22:01 sicherung.sh
d--------- 2 kmaier labor    4096 Dez 11 16:40 geheim
```
@teil a | 6 | Rechte lesen
Erkläre die Rechte der Datei `joghurt.xml` für alle drei Gruppen und gib die Oktalzahl an.
@loesung
1| Eigentümer kmaier: lesen und schreiben
1| Gruppe labor: lesen
1| Alle anderen: lesen
3| Oktal: **644**
@teil b | 6 | Rechte ändern
Rezepturen darf künftig nur die Gruppe `labor` lesen, Frau Maier darf auch schreiben. Gib den Befehl an. Beurteile außerdem die Rechte von `sicherung.sh` und nenne eine bessere Einstellung.
@loesung
2| `chmod 640 joghurt.xml`
2| 777 ist gefährlich: Jeder kann das Skript ändern, und es läuft mit Rechten von root
2| Besser `chmod 700 sicherung.sh` (oder 750)
@teil c | 6 | Verfahren bewerten
Der Datenträger soll verschlüsselt werden. Im Gespräch sind DES, AES-256 und RSA. Bewerte jedes Verfahren und empfiehl eines.
@loesung
1| DES: veraltet, 56-Bit-Schlüssel durch Ausprobieren zu knacken
1| AES-256: sicher und schnell, von Prozessoren direkt unterstützt
2| RSA: asymmetrisch, viel zu langsam für große Datenmengen, gedacht für Schlüsseltausch und Signaturen
2| Empfehlung: AES-256
@teil d | 5 | Signatur erläutern
Rezepturen gehen per Mail an ein Partnerlabor. Erläutere, wie eine digitale Signatur zeigt, dass die Datei echt und unverändert ist.
@loesung
2| Absender bildet einen Hashwert der Datei und signiert ihn mit seinem privaten Schlüssel
2| Empfänger prüft die Signatur mit dem öffentlichen Schlüssel und bildet den Hash selbst
1| Stimmen beide überein, ist die Datei unverändert und stammt vom Absender
@teil e | 2 | Beurteilen
Ist die Datei damit auch geheim? Begründe.
@loesung
2| Nein, eine Signatur verschlüsselt nicht. Dafür muss die Datei zusätzlich mit dem öffentlichen Schlüssel des Empfängers verschlüsselt werden

@aufgabe g1c4 | Messwerte sortieren und Klassen entwerfen | ga1 | algorithmen oop | ga1-C: Molkerei Alpenblick
@lage
Die Tanks der **Molkerei Alpenblick** haben Sensoren. Ein Programm sortiert die Füllstände und verwaltet die Geräte.
```
int[] stand = {40, 15, 70, 25};
for (int p = 0; p < 3; p++) {
  for (int i = 0; i < 3 - p; i++) {
    if (stand[i] > stand[i + 1]) {
      stand[i] = stand[i + 1];
      stand[i + 1] = stand[i];
    }
  }
}
```
@teil a | 6 | Fehler finden
Nach dem Lauf stehen Werte doppelt im Array, andere fehlen. Erläutere den Fehler und gib den richtigen Code für den Tausch an.
@loesung
3| Die erste Zuweisung überschreibt `stand[i]`. Der alte Wert ist verloren, beide Felder haben danach denselben Inhalt
3| Hilfsvariable verwenden: `temp = stand[i]; stand[i] = stand[i + 1]; stand[i + 1] = temp;`
@teil b | 7 | Schreibtischtest
Führe mit dem **korrigierten** Code den ersten äußeren Durchlauf (p = 0) durch. Gib das Array nach jedem inneren Schritt an und beschreibe, was nach dem Durchlauf sicher ist.
@loesung
2| i = 0: 40 > 15, tauschen: 15, 40, 70, 25
1| i = 1: 40 > 70 stimmt nicht, bleibt: 15, 40, 70, 25
2| i = 2: 70 > 25, tauschen: 15, 40, 25, 70
2| Der größte Wert (70) steht jetzt sicher ganz rechts
@teil c | 3 | Benennen
Nenne den Namen des Verfahrens und erkläre, warum die innere Schleife nur bis `3 - p` läuft.
@loesung
1| Bubble Sort
2| Nach jedem Durchlauf ist ein weiterer Wert am Ende richtig, er muss nicht mehr verglichen werden
@teil d | 7 | Klassen entwerfen
Alle Sensoren haben eine Nummer und einen Standort und können ausgelesen werden. Temperatursensoren haben zusätzlich einen Grenzwert, Füllstandssensoren die Höhe des Tanks. Entwirf ein passendes Klassenmodell mit Vererbung (Klassen, Attribute, Methoden).
@loesung
3| Oberklasse `Sensor` mit `nummer`, `standort` und Methode `auslesen()`
2| Unterklasse `Temperatursensor` erbt von `Sensor`, Attribut `grenzwert`
2| Unterklasse `Fuellstandssensor` erbt von `Sensor`, Attribut `tankhoehe`
i| Pfeil mit leerer Spitze zeigt zur Oberklasse
@teil e | 3 | Erläutern
Erläutere den Begriff Datenkapselung und den Nutzen am Beispiel des Attributs `grenzwert`.
@loesung
1| Attribute sind privat, Zugriff nur über Methoden der Klasse
2| Eine Methode `setGrenzwert()` kann unsinnige Werte ablehnen, z. B. 500 Grad
