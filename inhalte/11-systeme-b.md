@thema haertung | Härtung, Updates und mobile Geräte | ga1
@radar S22 S23 W23 S24 S25 W25 S26
@kurz Angriffsfläche verkleinern: UEFI, Dienste, Rechte, Patches, MDM.
@text
**Härten** heißt: alles entfernen oder abschalten, was ein System für seine Aufgabe nicht braucht. Was nicht läuft, kann niemand angreifen.

## Wo du ansetzt
| Bereich | Maßnahmen |
|---|---|
| UEFI/BIOS | Admin-Passwort, Secure Boot, Boot-Reihenfolge festlegen, TPM aktivieren, unnötige Schnittstellen aus, Firmware aktuell |
| Betriebssystem | unnötige Dienste und Programme entfernen, Updates, Host-Firewall, Festplatte verschlüsseln |
| Konten | Standardkonten umbenennen oder sperren, starke Kennwörter, MFA, Anmeldeversuche begrenzen |
| Dienste | eigenes Konto mit wenig Rechten, alte Protokolle aus (Telnet, SMBv1, TLS 1.0) |
| Kontrolle | Protokollierung, Virenschutz, regelmäßige Prüfung |

**Secure Boot** startet nur signierte Bootloader. **TPM** speichert Schlüssel in einem eigenen Chip, zum Beispiel für BitLocker.

## Prinzipien
- **Least Privilege:** Jeder bekommt nur die Rechte, die er für seine Aufgabe braucht
- **Zero Trust:** Niemandem wird vertraut, nur weil er im Firmennetz ist. Jeder Zugriff wird geprüft
- **Defense in Depth:** mehrere Schutzschichten hintereinander

## Patchmanagement
:::kette
Melden | Hersteller-Infos, CVE
Bewerten | Risiko, betroffen?
Testen | Testsystem
Verteilen | gestaffelt, Wartungsfenster
Prüfen | Protokoll, Rollback bereit
:::

Ein eigener Updateserver (WSUS, Intune, APT-Mirror) spart Internetbandbreite, und du bestimmst, wann was installiert wird. Kritische Sicherheitslücken gehen vor.

- **Patch / Update:** behebt Fehler und Lücken, meist kostenlos (1.0 auf 1.1)
- **Upgrade:** neue Hauptversion mit neuen Funktionen, oft kostenpflichtig (1 auf 2)

## Mobile Geräte
**MDM** verwaltet Smartphones und Laptops zentral: Apps verteilen, Richtlinien erzwingen, bei Verlust **sperren und löschen**. Bei **BYOD** (privates Gerät) trennt ein **Container** Firmendaten von privaten Daten. Die Firma kann nur ihren Teil löschen.

Ob die Härtung wirkt, zeigen Schwachstellenscan und **Penetrationstest**.
@karten
F: Was bedeutet Härtung eines Servers?
A: Die Angriffsfläche verkleinern: unnötige Dienste, Programme, Konten und Schnittstellen entfernen oder abschalten, den Rest sicher einstellen.
F: Nenne vier Einstellungen, mit denen du im UEFI härtest.
A: Admin-Passwort setzen, Secure Boot aktivieren, Boot-Reihenfolge festlegen (kein USB), TPM aktivieren, ungenutzte Schnittstellen abschalten
F: Was macht Secure Boot?
A: Es startet nur Bootloader und Treiber mit gültiger Signatur. Schadsoftware kann sich so nicht vor das Betriebssystem setzen.
F: Unterschied Least Privilege und Zero Trust?
A: Least Privilege: nur die nötigsten Rechte vergeben. Zero Trust: jeden Zugriff prüfen, auch aus dem eigenen Netz.
F: Unterschied Update und Upgrade?
A: Update: Fehler und Lücken beheben, gleiche Hauptversion, meist kostenlos. Upgrade: neue Hauptversion mit neuen Funktionen, oft kostenpflichtig.
F: Nenne drei Vorteile eines zentralen Patchmanagements.
A: Patches vorher testen und freigeben, Zeitpunkt selbst bestimmen, weniger Internetverkehr, Überblick über den Stand aller Systeme
F: Was kann ein MDM bei einem verlorenen Smartphone?
A: Gerät orten, sperren und aus der Ferne löschen, bei BYOD nur den Firmencontainer
F: Was macht ein Penetrationstest?
A: Beauftragte Fachleute greifen das System kontrolliert an, um Schwachstellen zu finden, bevor es andere tun.
@fragen
? Welche Maßnahme gehört zur Härtung im UEFI?
+ Booten von USB-Geräten abschalten
- NTFS-Rechte setzen
- Gruppenrichtlinien verteilen
- Virenscanner installieren
= Die anderen drei greifen erst im laufenden Betriebssystem.
? Der Dienst „Druckwarteschlange“ läuft auf einem Webserver. Was tust du?
+ deaktivieren, weil er dort nicht gebraucht wird
- laufen lassen, Standarddienste sind sicher
- nur das Protokoll abschalten
- ihm Administratorrechte geben
= Jeder unnötige Dienst ist eine mögliche Lücke. Die Druckwarteschlange war schon mehrfach ein Einfallstor.
?> Bringe das Patchmanagement in die richtige Reihenfolge.
1. Neue Schwachstelle oder neuen Patch erkennen
2. Risiko und Betroffenheit bewerten
3. Auf einem Testsystem installieren
4. Im Wartungsfenster verteilen
5. Erfolg prüfen und dokumentieren
= Ohne Test kann ein Patch mehr Schaden anrichten als die Lücke.
? Ein Dienstkonto soll nur Sicherungen lesen, hat aber Domänen-Admin-Rechte. Welches Prinzip ist verletzt?
+ Least Privilege
- Vier-Augen-Prinzip
- 3-2-1-Regel
- Single Sign-on
= Wird das Konto gestohlen, gehört dem Angreifer die ganze Domäne.
? Mitarbeiter nutzen private Handys für Firmenmails. Was schützt beide Seiten?
+ ein verwalteter Container für die Firmendaten
- das komplette Handy aus der Ferne löschen zu dürfen
- Mails unverschlüsselt weiterleiten
- den Sperrbildschirm abschalten
= Firmendaten bleiben getrennt und löschbar, Privates bleibt privat.

@thema rechte | Berechtigungen, AD und Linux-Rechte | ga1
@radar S22 W23 S24
@kurz chmod lesen und setzen, NTFS und Freigaben, Gruppen nach AGDLP.
@rechnen chmod
@text
## Linux
`ls -l` zeigt: `-rw-r----- 1 hmeyer alster 512 bericht.txt`

| Teil | Bedeutung |
|---|---|
| `-` | Datei (`d` wäre Verzeichnis) |
| `rw-` | Eigentümer hmeyer: lesen, schreiben |
| `r--` | Gruppe alster: lesen |
| `---` | alle anderen: nichts |

**r = 4, w = 2, x = 1**, je Gruppe addieren: `rw-r-----` = 640.

- `chmod 640 bericht.txt` setzt Rechte, `chmod g+w` ergänzt Schreiben für die Gruppe
- `chown hmeyer:alster datei` ändert Eigentümer und Gruppe
- Bei Verzeichnissen bedeutet **x**: hineinwechseln dürfen

Es gilt immer die **erste passende** Zeile: Bist du Eigentümer, zählen nur die Eigentümerrechte, auch wenn die Gruppe mehr darf.

## Windows
**NTFS-Rechte** gelten immer, lokal und übers Netz. **Freigaberechte** gelten nur beim Zugriff übers Netz. Zusammen zählt das **strengere**. Üblich: Freigabe „Jeder: Vollzugriff“ oder „Ändern“, die Feinheiten über NTFS.

- Rechte aus mehreren Gruppen **addieren** sich
- **Verweigern** schlägt Erlauben (ein direktes Erlauben geht aber vor geerbtem Verweigern)
- Rechte **vererben** sich nach unten, das lässt sich unterbrechen

## AGDLP
:::kette
**A**ccount | Benutzer
**G**lobale Gruppe | nach Abteilung
**D**omänen**l**okale Gruppe | nach Ressource und Recht
**P**ermission | Recht am Ordner
:::

Benutzer nie direkt berechtigen. Wechselt jemand die Abteilung, änderst du nur seine globale Gruppe.

## Active Directory
**Domäne** ist der Verwaltungsbereich, **OUs** gliedern Objekte und tragen Gruppenrichtlinien (**GPO**). **LDAP** (389, 636 mit TLS) fragt das Verzeichnis ab, **Kerberos** (88) meldet mit Tickets an. Reihenfolge der GPOs: Lokal, Standort, Domäne, OU. Die letzte gewinnt.

**RBAC:** Rechte hängen an Rollen, nicht an Personen.
@karten
F: Was bedeutet chmod 750?
A: Eigentümer: lesen, schreiben, ausführen. Gruppe: lesen, ausführen. Andere: nichts.
F: Wie lautet die Oktalzahl zu rw-r--r--?
A: 644
F: Der Eigentümer einer Datei hat ---, die Gruppe rw-. Der Eigentümer ist in der Gruppe. Darf er lesen?
A: Nein. Linux nimmt die erste passende Klasse, und das ist der Eigentümer. Er kann sich das Recht aber mit chmod selbst geben.
F: Was gilt, wenn Freigabe- und NTFS-Rechte verschieden sind?
A: Beim Zugriff übers Netz das strengere von beiden. Lokal zählen nur die NTFS-Rechte.
F: Wofür steht AGDLP?
A: Accounts kommen in globale Gruppen, diese in domänenlokale Gruppen, und nur die bekommen Berechtigungen (Permissions).
F: Warum vergibt man Rechte an Gruppen statt an Benutzer?
A: Weniger Aufwand, weniger Fehler, übersichtlich. Bei Abteilungswechsel ändert man nur die Gruppenmitgliedschaft.
F: In welcher Reihenfolge wirken Gruppenrichtlinien?
A: Lokal, Standort, Domäne, Organisationseinheit. Die zuletzt angewendete überschreibt.
F: Was macht x bei einem Linux-Verzeichnis?
A: Es erlaubt, in das Verzeichnis zu wechseln und auf Dateien darin zuzugreifen.
@fragen
?: Welche Oktalzahl gehört zu rwxr-x---?
+ 750
= rwx = 7, r-x = 5, --- = 0.
? Freigabe: Lesen. NTFS: Ändern. Was darf der Nutzer übers Netzwerk?
+ nur lesen
- ändern
- Vollzugriff
- nichts
= Das strengere Recht zählt. Lokal am Server dürfte er ändern.
? Eine Kollegin wechselt vom Vertrieb in den Einkauf. Was tust du nach AGDLP?
+ sie aus der globalen Gruppe Vertrieb nehmen und in Einkauf aufnehmen
- sie zusätzlich in die Gruppe Einkauf aufnehmen, sonst nichts
- alle Ordnerrechte für sie persönlich einzeln neu setzen
- ein neues Benutzerkonto anlegen und das alte löschen
= Die Rechte hängen an den Gruppen. Vergisst man das Entfernen, sammeln sich Rechte an.
? `-rw-r----- 1 anna technik plan.txt`. Ben ist in der Gruppe technik. Was darf er?
+ lesen
- lesen und schreiben
- nichts
- ausführen
= Ben ist nicht Eigentümer, für ihn gilt der mittlere Block `r--`.
?~ Ordne Befehl und Zweck zu.
chmod => Rechte ändern
chown => Eigentümer ändern
ls -l => Rechte anzeigen
usermod -aG => Benutzer in eine Gruppe aufnehmen
= Bei `usermod` das `-a` nicht vergessen, sonst fliegt der Nutzer aus allen anderen Zusatzgruppen.

@thema krypto | Verschlüsselung, Hash und Signatur | ga1
@radar W21 S23 W23
@kurz Symmetrisch oder asymmetrisch, was ein Hash kann und wie Signaturen beweisen.
@text
| | Symmetrisch | Asymmetrisch |
|---|---|---|
| Schlüssel | einer für beide | Paar: öffentlich und privat |
| Tempo | schnell | langsam |
| Problem | Schlüssel sicher übergeben | aufwendig, Echtheit des öffentlichen Schlüssels |
| Verfahren | **AES**, ChaCha20 | **RSA**, ECC, Diffie-Hellman (Schlüsseltausch) |
| Einsatz | Festplatten, Datenverkehr | Schlüsseltausch, Signatur, Anmeldung |

**Hybrid** nutzt beides: Asymmetrisch wird der Schlüssel übertragen, symmetrisch die Daten. So arbeiten TLS, S/MIME und VPNs.

## Wer nimmt welchen Schlüssel?
- **Verschlüsseln:** mit dem **öffentlichen** Schlüssel des **Empfängers**. Nur er hat den privaten zum Öffnen
- **Signieren:** mit dem **privaten** Schlüssel des **Absenders**. Jeder kann mit dem öffentlichen prüfen

## Hash
Macht aus beliebigen Daten einen kurzen Fingerabdruck fester Länge. **Einweg:** Zurückrechnen geht nicht. Kleinste Änderung, völlig anderer Hash. SHA-256 ist sicher, MD5 und SHA-1 nicht mehr.

**Passwörter** werden gehasht gespeichert, mit **Salt** (Zufallswert je Nutzer) und einem absichtlich langsamen Verfahren wie Argon2 oder bcrypt. Der Salt sorgt dafür, dass gleiche Passwörter verschiedene Hashes haben und fertige Tabellen nichts nützen.

## Digitale Signatur
:::folge Absender | Empfänger
= Hash der Nachricht bilden, mit privatem Schlüssel signieren
> Nachricht + Signatur
= Signatur mit öffentlichem Schlüssel prüfen, eigenen Hash bilden
= Beide gleich: echt und unverändert
:::

Sie sichert **Authentizität**, **Integrität** und **Nichtabstreitbarkeit**, aber keine Vertraulichkeit.

## Bewertung heute
| Verfahren | Urteil |
|---|---|
| AES-128, AES-256 | sicher |
| 3DES, DES, RC4 | veraltet (DES hat nur 56 Bit) |
| RSA | ab 3.000 Bit empfohlen |
| MD5, SHA-1 | nicht mehr verwenden |

> Falle: RSA ist nicht für Festplatten gedacht, es ist dafür viel zu langsam. Antwort auf „Datenträger verschlüsseln“ ist AES.
@karten
F: Vorteil und Nachteil symmetrischer Verschlüsselung?
A: Vorteil: sehr schnell, auch für große Datenmengen. Nachteil: Beide brauchen denselben Schlüssel, der sicher übergeben werden muss.
F: Mit welchem Schlüssel verschlüsselst du eine Mail an Anna?
A: Mit Annas öffentlichem Schlüssel. Nur sie kann mit ihrem privaten entschlüsseln.
F: Mit welchem Schlüssel signierst du eine Nachricht?
A: Mit deinem eigenen privaten Schlüssel. Geprüft wird mit deinem öffentlichen.
F: Welche Schutzziele erfüllt eine digitale Signatur?
A: Authentizität, Integrität und Nichtabstreitbarkeit. Nicht die Vertraulichkeit.
F: Unterschied Verschlüsselung und Hash?
A: Verschlüsseltes lässt sich mit dem Schlüssel zurückholen. Ein Hash ist eine Einwegfunktion, die Daten sind nicht wiederherstellbar.
F: Wozu dient ein Salt?
A: Ein Zufallswert je Passwort vor dem Hashen. Gleiche Passwörter ergeben verschiedene Hashes, vorberechnete Tabellen (Rainbow Tables) helfen nicht.
F: Warum ist DES unsicher?
A: Der Schlüssel hat nur 56 Bit und lässt sich heute durch Ausprobieren (Brute Force) finden.
F: Was bedeutet hybride Verschlüsselung?
A: Ein zufälliger symmetrischer Schlüssel verschlüsselt die Daten. Dieser Schlüssel wird asymmetrisch geschützt übertragen.
@fragen
? Laptops sollen vollständig verschlüsselt werden. Welches Verfahren empfiehlst du?
+ AES-256
- RSA-4096
- DES
- SHA-256
= AES ist schnell und sicher. RSA ist zu langsam, DES veraltet, SHA-256 ist ein Hash.
? Ben schickt Anna eine signierte, aber nicht verschlüsselte Mail. Was stimmt?
+ Jeder kann sie lesen, aber Änderungen fallen auf.
- Nur Anna kann sie lesen.
- Niemand kann feststellen, von wem sie ist.
- Anna braucht Bens privaten Schlüssel zum Prüfen.
= Signieren ist kein Verschlüsseln. Geprüft wird mit Bens öffentlichem Schlüssel.
? Auf einer Downloadseite steht ein SHA-256-Wert. Wozu?
+ um zu prüfen, ob die Datei unverändert angekommen ist
- um die Datei nach dem Herunterladen zu entschlüsseln
- um die Datei vor dem Übertragen zu verkleinern
- um den Download zu beschleunigen
= Du bildest den Hash selbst und vergleichst. Er schützt vor Übertragungsfehlern und Manipulation der Datei.
?~ Ordne die Verfahren zu.
AES => symmetrisch
RSA => asymmetrisch
SHA-256 => Hashfunktion
bcrypt => Passwörter speichern
= bcrypt ist absichtlich langsam, damit Ausprobieren teuer wird.
? Warum speichert man Passwörter nicht verschlüsselt, sondern gehasht?
+ Wer den Schlüssel stiehlt, könnte verschlüsselte Passwörter alle zurückrechnen.
- Verschlüsselung ist für kurze Texte verboten.
- Hashes sind kürzer als Passwörter.
- Verschlüsselte Passwörter funktionieren nicht mit Linux.
= Beim Hash gibt es keinen Schlüssel und keinen Rückweg. Beim Login wird neu gehasht und verglichen.

@thema schutzziele | Schutzziele, TOM und IT-Grundschutz | ga1
@radar W22 W23 S24 W25 S26
@kurz CIA, Zutritt, Zugang, Zugriff und der Schutzbedarf nach BSI.
@text
## Schutzziele
| Ziel | Bedeutung | Verletzt, wenn |
|---|---|---|
| **Vertraulichkeit** (Confidentiality) | nur Befugte lesen mit | Kundenliste im Netz steht |
| **Integrität** (Integrity) | Daten sind korrekt und unverändert | jemand Beträge ändert |
| **Verfügbarkeit** (Availability) | Dienst ist da, wenn man ihn braucht | der Server ausfällt |
| **Authentizität** | Absender ist echt | die Mail vom „Chef“ gefälscht ist |

## Technische und organisatorische Maßnahmen (TOM)
| Kontrolle | Frage | Beispiele |
|---|---|---|
| **Zutritt** | Wer kommt ins Gebäude, in den Raum? | Schlüssel, Chipkarte, Alarmanlage, Empfang |
| **Zugang** | Wer kommt ins System? | Passwort, MFA, Biometrie am PC, Bildschirmsperre |
| **Zugriff** | Wer darf welche Daten? | Rechtekonzept, Rollen, Verschlüsselung |

Dazu kommen Weitergabe-, Eingabe- (Protokollierung), Auftrags- und Verfügbarkeitskontrolle.

> Eselsbrücke: Zu**tritt** mit den Füßen, Zu**gang** am Login, Zu**griff** mit der Hand auf die Datei.

## Schutzbedarf feststellen
Für Anwendungen, Systeme, Räume und Verbindungen fragst du: Was passiert, wenn Vertraulichkeit, Integrität oder Verfügbarkeit verletzt werden?

- **normal:** Schaden begrenzt und überschaubar
- **hoch:** Schaden beträchtlich
- **sehr hoch:** existenzbedrohend, Gefahr für Leben

**Maximumprinzip:** Laufen mehrere Anwendungen auf einem Server, zählt der höchste Bedarf. **Kumulation:** Viele kleine Schäden zusammen können einen höheren ergeben. **Verteilung:** Redundanz kann den Bedarf senken.

## Rahmenwerke
- **BSI IT-Grundschutz:** Bausteine mit fertigen Maßnahmen, deutsch
- **ISO 27001:** internationaler Standard für ein **ISMS**, zertifizierbar
- **NIS-2:** EU-Richtlinie, verpflichtet viele Unternehmen zu Risikomanagement und Meldung von Vorfällen
- **KRITIS:** kritische Infrastruktur wie Strom, Wasser, Krankenhäuser

Sicherheit ist ein Kreislauf: **PDCA** (Plan, Do, Check, Act).
@karten
F: Erkläre die drei klassischen Schutzziele.
A: Vertraulichkeit: nur Befugte haben Einblick. Integrität: Daten sind vollständig und unverändert. Verfügbarkeit: Systeme und Daten sind bei Bedarf nutzbar.
F: Unterschied Zutritts-, Zugangs- und Zugriffskontrolle?
A: Zutritt: physisch in Räume. Zugang: Anmeldung am System. Zugriff: Rechte auf einzelne Daten.
F: Ordne zu: RFID-Karte an der Tür, Fingerabdruck am Laptop, NTFS-Rechte.
A: Zutritt, Zugang, Zugriff
F: Welche Schutzbedarfskategorien kennt das BSI?
A: Normal, hoch, sehr hoch
F: Was besagt das Maximumprinzip?
A: Der höchste Schutzbedarf der Anwendungen auf einem System bestimmt den Schutzbedarf des ganzen Systems.
F: Unterschied ISO 27001 und IT-Grundschutz?
A: ISO 27001 beschreibt allgemein, was ein ISMS leisten muss. Der Grundschutz gibt konkrete Bausteine und Maßnahmen vor.
F: Wofür steht PDCA?
A: Plan, Do, Check, Act: planen, umsetzen, prüfen, verbessern. Danach von vorn.
@fragen
?~ Ordne die Maßnahme der Kontrolle zu.
Alarmanlage am Serverraum => Zutrittskontrolle
Passwort mit MFA => Zugangskontrolle
Rollenkonzept im Dateisystem => Zugriffskontrolle
Protokoll, wer Daten geändert hat => Eingabekontrolle
= Tür, Login, Datei, Nachweis.
? Ein Angreifer verschlüsselt alle Dateien der Firma. Welches Schutzziel ist zuerst verletzt?
+ Verfügbarkeit
- Nichtabstreitbarkeit
- Authentizität
- keines, die Daten sind ja noch da
= Niemand kann mehr arbeiten. Wurden Daten vorher kopiert, ist auch die Vertraulichkeit verletzt.
? Auf einem Server laufen das Kantinenmenü (normal) und die Lohnabrechnung (hoch). Welchen Schutzbedarf hat er?
+ hoch
- normal
- sehr hoch
- den Durchschnitt
= Maximumprinzip.
? Welche Maßnahme dient der Integrität?
+ Prüfsummen vergleichen
- eine USV einbauen
- Sichtschutzfolie am Laptop
- ein zweites Netzteil
= USV und Netzteil sichern die Verfügbarkeit, die Folie die Vertraulichkeit.
? Was ist ein ISMS?
+ ein geregeltes System aus Regeln und Abläufen für Informationssicherheit
- ein Programm, das Server regelmäßig auf Viren und Schadsoftware prüft
- ein Gesetz, das Firmen zur Meldung von Angriffen verpflichtet
- eine Firewall, die Protokolle sammelt und Angriffe automatisch meldet
= Informationssicherheits-Managementsystem. Es geht um Organisation, nicht um ein Produkt.

@thema datenschutz | Datenschutz: DSGVO in der Praxis | ga1
@radar W21 S22 W22 S24 W25 S26
@kurz Grundsätze, Rechte, Meldepflicht in 72 Stunden, Löschen und Cloud.
@text
**Datenschutz** schützt Menschen, **Datensicherheit** schützt Daten. Personenbezogen ist alles, was sich einer Person zuordnen lässt: Name, IP-Adresse, Kennzeichen, Foto. **Besondere Kategorien** wie Gesundheit, Religion oder Biometrie sind noch strenger geschützt.

## Grundsätze (Art. 5)
- **Rechtmäßigkeit:** nur mit Grundlage, z. B. Einwilligung, Vertrag, Gesetz, berechtigtes Interesse
- **Zweckbindung:** nur für den genannten Zweck
- **Datenminimierung:** nur was nötig ist
- **Richtigkeit**
- **Speicherbegrenzung:** löschen, wenn der Zweck entfällt
- **Integrität und Vertraulichkeit**
- **Rechenschaftspflicht:** Du musst es nachweisen können

## Rechte der Betroffenen
Auskunft, Berichtigung, Löschung („Vergessenwerden“), Einschränkung, Datenübertragbarkeit, Widerspruch. Eine Einwilligung kann man jederzeit widerrufen. Die Antwort muss innerhalb **eines Monats** kommen.

## Datenpanne
1. Vorfall eindämmen, Beweise sichern
2. Datenschutzbeauftragten informieren
3. **Aufsichtsbehörde binnen 72 Stunden** informieren, außer es besteht voraussichtlich kein Risiko
4. Bei **hohem** Risiko auch die Betroffenen
5. Alles dokumentieren, Ursache beheben, schulen

Vorher klären: Welche Daten? Wie viele Personen? Waren sie verschlüsselt? Wurden sie verändert oder missbraucht?

## Pflichten im Betrieb
- **Verzeichnis der Verarbeitungstätigkeiten**
- **Datenschutzbeauftragter:** in Deutschland in der Regel ab 20 Personen, die ständig automatisiert mit personenbezogenen Daten arbeiten (§ 38 BDSG). Die Streichung dieser Grenze ist geplant, aber noch nicht Gesetz (Stand Dezember 2026)
- **Auftragsverarbeitungsvertrag (AVV)** mit jedem Dienstleister, der Daten in deinem Auftrag verarbeitet, auch mit dem Cloud-Anbieter
- **Privacy by Design und by Default**
- **Bußgeld** bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes

## Datenträger sicher löschen
Löschen oder Formatieren entfernt nur den Verweis. Sicher ist: mehrfach **überschreiben** (HDD), **Secure Erase** oder Schlüssel vernichten (SSD), **schreddern** nach DIN 66399 durch einen zertifizierten Dienstleister mit Protokoll. Entmagnetisieren wirkt nur bei Magnetplatten und Bändern, nicht bei SSDs.

> Falle: Videoüberwachung braucht einen Zweck, ein Hinweisschild und kurze Löschfristen. Dauerhafte Überwachung von Arbeitsplätzen ist in der Regel verboten, der Betriebsrat bestimmt mit.
@karten
F: In welcher Frist meldest du eine Datenpanne an die Aufsichtsbehörde?
A: Unverzüglich, möglichst innerhalb von **72 Stunden** nach Bekanntwerden, wenn ein Risiko für Betroffene besteht
F: Nenne vier Grundsätze der DSGVO.
A: Rechtmäßigkeit, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit
F: Welche Rechte haben Betroffene?
A: Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerspruch
F: Unterschied Datenschutz und Datensicherheit?
A: Datenschutz schützt Personen vor Missbrauch ihrer Daten. Datensicherheit schützt alle Daten vor Verlust, Änderung und unbefugtem Zugriff.
F: Wann brauchst du einen Auftragsverarbeitungsvertrag?
A: Wenn ein Dienstleister personenbezogene Daten im Auftrag und nach Weisung verarbeitet, z. B. Cloud-Hoster oder externe Lohnabrechnung
F: Wie vernichtest du Festplatten mit Kundendaten richtig?
A: Mechanisch zerstören nach DIN 66399 durch einen zertifizierten Dienstleister mit Vernichtungsprotokoll, oder vorher sicher überschreiben
F: Was bedeutet Zweckbindung?
A: Daten dürfen nur für den Zweck genutzt werden, für den sie erhoben wurden. Ist er erfüllt, müssen sie gelöscht werden, wenn keine Aufbewahrungspflicht besteht.
F: Warum genügt Formatieren vor dem Verkauf einer Festplatte nicht?
A: Die übliche Schnellformatierung löscht nur die Verwaltungsinformationen. Die Daten liegen noch da und lassen sich mit einfachen Werkzeugen wiederherstellen.
@fragen
? Eine Mitarbeiterin schickt eine Kundenliste mit Kontodaten an einen falschen Empfänger. Was ist richtig? (zwei Antworten)
+ den Datenschutzbeauftragten informieren
+ die Meldung an die Aufsichtsbehörde innerhalb von 72 Stunden prüfen und veranlassen
- abwarten, ob sich jemand beschwert
- die Mail löschen, damit der Vorfall verschwindet
- nur den Betriebsrat informieren
= Dazu den Empfänger zum Löschen auffordern, die Kunden bei hohem Risiko informieren und alles dokumentieren.
? Welche Angabe ist personenbezogen?
+ das Autokennzeichen eines Kunden
- der Umsatz einer Aktiengesellschaft
- die Zahl der Besucher einer Webseite pro Tag
- die Temperatur im Serverraum
= Über das Kennzeichen lässt sich eine Person bestimmen.
? Ein Kunde widerruft seine Einwilligung zum Newsletter. Was gilt?
+ Ab sofort dürfen keine Mails mehr kommen, die Daten dafür sind zu löschen.
- Der Widerruf wirkt erst zum Jahresende, bis dahin sind Mails erlaubt.
- Er muss den Widerruf schriftlich begründen, sonst ist er unwirksam.
- Eine Einwilligung kann man nicht widerrufen.
= Der Widerruf geht jederzeit und so einfach wie die Einwilligung. Rechnungen müssen wegen gesetzlicher Fristen trotzdem bleiben.
? Welche Methode löscht eine SSD zuverlässig?
+ Secure Erase oder physisch zerstören
- Schnellformatierung
- Entmagnetisieren
- Papierkorb leeren
= SSDs speichern elektrisch, nicht magnetisch. Wegen der Verteilung der Schreibzugriffe erwischt auch Überschreiben nicht alle Zellen.
? Was muss vor der Nutzung eines Cloud-Dienstes für Kundendaten geklärt sein? (zwei Antworten)
+ Auftragsverarbeitungsvertrag
+ Ort der Verarbeitung und Schutzniveau
- Farbe des Firmenlogos
- Zahl der Mitarbeiter des Anbieters
- Zustimmung der IHK
= Verantwortlich bleibt immer die eigene Firma.

@thema malware | Schadsoftware und Social Engineering | ga1
@radar S23 S24 W24 W25 S26
@kurz Virus, Wurm, Trojaner, Ransomware, Phishing erkennen und richtig reagieren.
@text
| Art | Merkmal |
|---|---|
| **Virus** | hängt sich an Dateien, braucht jemanden, der sie öffnet |
| **Wurm** | verbreitet sich selbst über das Netz |
| **Trojaner** | tarnt sich als nützliches Programm, öffnet im Hintergrund die Tür |
| **Ransomware** | verschlüsselt Daten und fordert Lösegeld |
| **Spyware, Keylogger** | späht aus, zeichnet Tastatur auf |
| **Rootkit** | versteckt sich tief im System |
| **Botnetz** | viele befallene Rechner unter fremder Kontrolle, z. B. für DDoS |

## Social Engineering
Angegriffen wird der Mensch, nicht die Technik.
- **Phishing:** gefälschte Mail oder Seite. **Spear-Phishing:** gezielt auf eine Person. **Vishing:** am Telefon. **Smishing:** per SMS
- **CEO-Fraud:** „Hier ist der Chef, überweise sofort“
- **Baiting:** USB-Stick auf dem Parkplatz

## Phishing erkennen
Unpersönliche Anrede, Zeitdruck und Drohung, Absenderadresse passt nicht, Link zeigt woanders hin als der Text, Rechtschreibfehler, unerwarteter Anhang. Gute Fälschungen haben heute **keine** Fehler mehr. Im Zweifel über einen bekannten Weg nachfragen.

## Anzeichen für Befall
Rechner langsam oder CPU ständig ausgelastet, Abstürze, unbekannte Prozesse, veränderte Startseite, Virenschutz aus, Mails, die niemand geschrieben hat, ungewöhnlicher Netzwerkverkehr.

## Richtig reagieren
1. Gerät **vom Netz trennen**, nicht ausschalten (Spuren im RAM)
2. IT und Sicherheitsbeauftragten melden
3. Umfang feststellen, Zugangsdaten ändern
4. System neu aufsetzen, sauberes Backup einspielen
5. Ursache schließen, dokumentieren, Meldepflichten prüfen

Lösegeld zahlen: Das BSI rät ab. Es gibt keine Garantie, und es finanziert die nächsten Angriffe.

## Hacker
**White Hat:** testet im Auftrag und meldet Lücken. **Black Hat:** kriminell, eigener Vorteil. **Grey Hat:** ohne Auftrag, aber ohne böse Absicht, trotzdem oft strafbar.

**DDoS:** Viele Geräte überlasten einen Dienst mit Anfragen, bis echte Nutzer nicht mehr durchkommen.
@karten
F: Unterschied Virus und Wurm?
A: Ein Virus braucht eine Wirtsdatei und jemanden, der sie öffnet. Ein Wurm verbreitet sich selbstständig über das Netzwerk.
F: Was ist ein Trojaner?
A: Schadsoftware, die sich als nützliches Programm tarnt und im Hintergrund z. B. eine Hintertür öffnet.
F: Nenne vier Merkmale einer Phishing-Mail.
A: Zeitdruck oder Drohung, unpersönliche Anrede, fremde Absenderdomain, Link mit anderem Ziel als angezeigt, unerwarteter Anhang
F: Was tust du zuerst, wenn ein PC Dateien verschlüsselt?
A: Vom Netz trennen (Kabel ziehen, WLAN aus), damit sich nichts ausbreitet. Dann melden.
F: Unterschied White Hat und Black Hat?
A: White Hat dringt mit Auftrag ein und hilft, Lücken zu schließen. Black Hat nutzt Lücken kriminell aus.
F: Was ist CEO-Fraud?
A: Der Angreifer gibt sich als Führungskraft aus und verlangt dringend eine Überweisung oder vertrauliche Daten.
F: Was ist ein Botnetz?
A: Viele mit Schadsoftware befallene Geräte, die ein Angreifer fernsteuert, z. B. für DDoS oder Spam.
F: Beste Vorsorge gegen Ransomware?
A: Offline- oder unveränderliche Backups mit getesteter Wiederherstellung, Updates, wenig Rechte, geschulte Mitarbeiter, Netzsegmente
@fragen
?~ Ordne die Beschreibung zu.
Verbreitet sich ohne Zutun über das Netz => Wurm
Spiel, das heimlich eine Hintertür öffnet => Trojaner
Verschlüsselt Dateien und fordert Geld => Ransomware
Zeichnet Tastatureingaben auf => Keylogger
= Entscheidend ist das Verhalten, nicht der Schaden.
? Ein Mitarbeiter hat auf einen Phishing-Link geklickt und sein Passwort eingegeben. Was zuerst?
+ Passwort sofort ändern und den Vorfall melden
- den Browserverlauf löschen
- abwarten, ob etwas passiert
- den Absender per Mail zur Rede stellen
= Danach aktive Sitzungen beenden und Anmeldungen im Log prüfen. Schuldzuweisungen führen nur dazu, dass niemand mehr meldet.
? Warum schaltet man einen befallenen PC nicht sofort aus?
+ Spuren im Arbeitsspeicher gehen sonst verloren.
- Das Netzteil könnte kaputtgehen.
- Der Virus löscht sich beim Ausschalten.
- Das ist gesetzlich verboten.
= Netz trennen reicht, um die Ausbreitung zu stoppen. Der RAM hilft bei der Analyse.
? Jemand ruft an, gibt sich als IT-Support aus und will dein Passwort „zum Testen“. Was ist das?
+ Vishing
- Smishing
- ein Brute-Force-Angriff
- DNS-Spoofing
= Voice Phishing. Der echte Support braucht dein Passwort nie.
? Welche Maßnahme hilft am besten, wenn Ransomware schon zugeschlagen hat?
+ sauberes Offline-Backup einspielen
- Lösegeld zahlen
- Virenscanner nachträglich installieren
- Dateien umbenennen
= Die Systeme vorher neu aufsetzen, sonst geht es von vorn los.
