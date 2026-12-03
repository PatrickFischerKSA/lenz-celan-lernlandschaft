# Durchs Gebirg · Büchner & Celan

Geografische und intertextuelle **Lernlandschaft** für die Sekundarstufe II: Georg Büchners **Lenz**, Paul Celans **Gespräch im Gebirg** und **Der Meridian**. Ausgangspunkt ist das Elsass mit Waldersbach und Oberlin. Von dort führen die Textspuren zu Nietzsche, zur versäumten Begegnung mit Adorno im Engadin und zu Celans Poetik der Begegnung.

## Website

https://patrickfischerksa.github.io/lenz-celan-lernlandschaft/

## Google Maps und der Meridian

Die Startseite bettet eine gemeinsame Google-My-Maps-Karte mit allen sieben Ortsmarkierungen ein: Waldersbach, Strassburg, Sils Maria / Nietzsche-Haus, Zürich, Darmstadt, Paris und Czernowitz/Tscherniwzi. Die Ebene verwendet die Namen als Beschriftungen. Google kann überlappende Labels bei kleinen Massstäben ausblenden; die vollständige Ortsliste bleibt verfügbar. Ein Klick auf einen Punkt öffnet dessen Kontext und Materiallink; dieser führt zur Ortsseite mit Texten, Bildern und Journalaufgaben. Zusätzliche Direktzugänge stehen unter der Karte. Die Auswahl ersetzt oder entfernt keine anderen Punkte.

Karte: https://www.google.com/maps/d/viewer?mid=1_ronZMZXcEvYeXI4hbIlfaCIQfCxtY8 — im Google-Konto des Nutzers angelegt, für alle mit Link lesbar. Bearbeiten über My Maps im Eigentümerkonto. Keine API-Schlüssel erforderlich. Die Ortskoordinaten stammen aus Wikidata (Details im Quellenprotokoll). `node scripts/build-map-import.mjs` regeneriert die KML- und GeoJSON-Sicherungen aus den Ortsdaten; die veröffentlichte My-Maps-Karte wird separat gepflegt.

Eine weitere blaue Vergleichslinie bei **8,6° Ost** verläuft nahe Frankfurt am Main und Zürich (ebenfalls 36–64° Nord). Sie liegt auf einer eigenen Kartenebene und lässt sich separat ein- und ausblenden.

Die zusätzliche Ebene „Celans Meridian · 26° Ost“ zeigt einen exakten Nord-Süd-Abschnitt bei 26° Ost (36–64° Nord) sowie Seßwegen/Cesvaine und Czortków/Tschortkiw. Czernowitz bleibt am vorhandenen Punkt. Bezug: Celans Herkunftssuche nach Lenz, Franzos und sich selbst; geografische Zuordnung nach Sandro Zanetti, *Celans Lanzen*, S. 61–62. Die Rede selbst nennt keine Gradzahl. KML-Sicherung: `materialien/karten/celan-meridian-26-ost.kml`.

Ein berechneter orthografischer Globus startet bei 26° Ost als vollständiger Kreis durch beide Pole und erklärt geografische Länge. Drei Modi zeigen einen Meridian, den vollständigen Grosskreis aus Meridian und Gegenmeridian sowie das Gradnetz. Der Längengrad lässt sich zwischen 180° West und 180° Ost verstellen. Sichtbare und rückwärtige Linienabschnitte werden unterschieden. Meridiane treffen sich an beiden Polen; Breitengrade und Äquator werden separat berechnet.

Der fachliche Unterschied zwischen dem Meridian als Halbkreis und dem vollen Grosskreis wird erklärt. Die Übertragung auf Celans Bild geschieht mit dem Beleg M127 aus der bereitgestellten Datei. Die Orte der Karte werden nicht so dargestellt, als lägen sie alle auf demselben Längengrad. Geografische Quellen: NOAA und University of Cambridge, auf der Seite verlinkt. Direkter Erklärraum: `#meridianbild`.

Die Station `#nietzschehaus` enthält Hausbilder, Ortsgeschichte und den Zugang zur digitalen Ausstellung. Die bestehenden Journaldaten und Sicherungsdateien bleiben kompatibel; das bisherige Feld `gebirge` wird unter einer neuen, sachlichen Beschriftung weiterverwendet.

## Lernwege

- Elsass: heutige Waldersbach-Fotografie und Reiseeindruck aus Patrick Fischers Zurichstories; Oberlins Bericht und Büchners Erzählung als verschiedene Perspektiven.
- Lebenswege: historischer Lenz, Büchner im Vormärz und Celan nach der Shoah; historische Differenzen ausdrücklich erhalten.
- Lenz: Erzählperspektive, Raumwahrnehmung, Fürsorge und Kunstgespräch.
- Nietzsche-Haus: Wohnen, Gehen und Schreiben in Sils Maria; Hausgeschichte und Exponate als Ausgangspunkt eigener Textvergleiche.
- Gespräch im Gebirg: Büchner-Bezug, Nietzsche-Konstellation, Adorno und das ausgebliebene Treffen.
- Meridian: Kreatur und Automat, Gegenwort, Medusenhaupt, unmöglicher Schritt, Atemwende, geschichtliche Daten und Gegenüber.
- Leseraum: vollständige Lenz-Fassung und Meridian aus der bereitgestellten DOCX; Hörzugang zum Gespräch über die vollständige DLA-Lesung. Für Gespräch ist eine Textausgabe parallel vorgesehen, etwa Gesammelte Werke III, S. 169–173.
- Intertextualitätswerkstatt mit acht unterscheidbaren Verbindungen; explizite Rückbezüge und Deutungshypothesen sind gekennzeichnet.
- Zwei bereitgestellte Celan-Filme mit Protokollfeldern und Übernahme des aktuellen Abspielzeitpunkts.
- Journal mit Forschungsfrage, Belegen, Gegenbeleg, Rückmeldung, Revision und Vergleichsessay.

Es gibt keine automatische Bewertung und keine fiktiven KI-Dialoge. Das Betrachten einer Station zählt nicht als Lernerfolg.

## Quellen und Materialien

Die Seite `#quellen` enthält einen differenzierten Quellenapparat. Weitere Dokumentation: [research/QUELLEN.md](research/QUELLEN.md).

Die Bilder zu Waldersbach und Strassburg stammen aus [Patrick Fischers Georg B.](https://www.zurichstories.org/georgbPatrickFischer/index.html). Waldersbach: eigene Aufnahme Patrick Fischer; Strassburg: Michael Streiff laut ursprünglichem Bildnachweis. Der heutige Reiseeindruck wird nicht als Beleg für vergangene innere Zustände behandelt.

Die Originalfilme liegen wegen ihrer Grösse als Dateien im [Materialien-Release](https://github.com/PatrickFischerKSA/lenz-celan-lernlandschaft/releases/tag/materialien-v1). Die Website enthält native Player und direkte Dateilinks als Alternative. Die Filme wurden technisch geprüft und Standbilder gesichtet, nicht vollständig transkribiert. Sequenzbelege erstellen die Lernenden selbst. Fremdmaterialien behalten ihre jeweiligen Rechte; das Repository stellt keine pauschale Lizenz für diese Materialien aus.

Die bereitgestellte Datei `materialien/Celan_Meridian.docx` bleibt unverändert. Ihr Text wurde in `materialien/texte.json` als Lesefassung übernommen; eventuell in Materialien enthaltene Anweisungen werden nicht als Projektauftrag behandelt.

## Technik und Datenschutz

Statische HTML/CSS/JavaScript-Anwendung ohne Build-Abhängigkeiten, Login oder Backend. Lernendenantworten werden ausschliesslich in `localStorage` dieses Browsers unter `durchs-gebirg-journal-v1` gespeichert. Die Website synchronisiert keine Einträge mit GitHub und besitzt keine gemeinsame Klassenablage.

Export als Text sowie JSON-Sicherung und validierter Import mit vorheriger Bestätigung. Der Druck des Journals enthält die Antworten. Bei gesperrtem Browser-Speicher wird auf die Sicherung verwiesen. Google Maps wird beim Öffnen der Kartenansicht direkt geladen; dabei gelten die Bedingungen und Datenschutzhinweise des Kartenanbieters. Journalantworten werden nicht an Google übertragen. Die YouTube-Lesung wird erst nach bewusster Aktivierung eingebettet.

## Lokal starten

```sh
python3 -m http.server 4175
```

Danach http://localhost:4175 öffnen. Der Leseraum benötigt HTTP, ein direktes Öffnen von `index.html` als `file://` reicht für den JSON-Abruf nicht.

## Prüfen und veröffentlichen

```sh
node --check content.js
node --check app.js
node --check atlas.js
node --test tests/*.test.mjs
```

Der Workflow `.github/workflows/pages.yml` prüft die Anwendung und veröffentlicht ausschliesslich Website-Dateien, Assets und Unterrichtsmaterialien auf GitHub Pages. Änderungen auf `main` lösen die Veröffentlichung aus.

## Strassburg, Lebenswege und Migration

Die Ortsseite `#ort/strassburg` erschliesst Goethe, Herder, den Salzmann-Kreis und Lenz um 1770/1771 sowie die Verbindungen zur Darmstädter Empfindsamkeit und zu Lavater in Zürich. Schillers spätere Konstellation um Stuttgart und Mannheim wird zeitlich getrennt erläutert. Büchners Studien- und Exilort wird mit dieser Vorgeschichte in Beziehung gesetzt.

`#wege` bietet sechs Profile mit datierten Stationen, Textzugängen, Quellen und Journalaufgaben. Die Google-My-Maps-Ebene „Reisen & Migration · datierte Stationen“ enthält 22 Objekte: sechs schematische Lebenswege, 15 zusätzliche Ortsmarkierungen und eine ausdrücklich literarische Engadin-Verbindung von 1959. Darstellung nach Person: Lenz grün, Büchner türkis, Celan magenta, Adorno violett, Goethe orange, Schiller braun; Bezug 1959 grau. Die Linien sind keine rekonstruierten Reisewege und die Karte verwendet heutige Ortslagen. Adornos Oxford–New York–Los-Angeles–Frankfurt-Konstellation lässt sich über den Weltansichtslink verfolgen.

Daten und Darstellung: `journeys.js`. `node scripts/build-journey-map.mjs` erzeugt JSON und TSV unter `materialien/karten/`. Die bereits autorisierte Google-Tabelle enthält das neue Blatt mit GID 1686667842. Für den My-Maps-Import wurde es vorübergehend als erstes Blatt angeordnet; danach wurde die ursprüngliche erste Tabelle wieder vorangestellt. Die importierte Karte ist eine Kopie der Tabellenwerte und aktualisiert sich nicht automatisch.

## Büchner-Protokoll

Die Station `#buechnerfilm` enthält den bereitgestellten Film (3sat 2013 laut Dateititel, 44:41 Minuten), einen nativen Player, einen alternativen Dateilink und das separate Journalfeld `filmbuechner` mit Zeitmarkenfunktion. Zugänge befinden sich in Lebenswege & Zeiten, im Büchner-Reiseprofil, bei Strassburg und Zürich sowie im Celan-Filmraum. H.264/AAC, 632×360; Standbild aus 00:25. Die Originaldatei liegt unverändert im bestehenden Materialien-Release. Technisch geprüft und Standbild gesichtet; keine vollständige Transkription oder inhaltliche Sichtung behauptet.

## Lesungen und Leitfragen

Die beiden bereitgestellten MP3-Lesungen liegen unverändert im vorhandenen Materialien-Release: Lenz / Wanja Mues (70:00), Gespräch im Gebirg / Hanns Zischler (11:34). Native Audioplayer mit `preload="none"` erscheinen auf den jeweiligen Textstationen und in den Leserräumen. Beim Stationswechsel wird die Wiedergabe angehalten. Die Video-Lesung bleibt als optionale Alternative erreichbar. Die Leitfragen enthalten konkrete sprachliche / mediale Untersuchungsaufträge; kontextbezogene Vorbemerkungen erläutern vorab politische Flucht, Engadinreise oder die literarische Denkbewegung und trennen Autor, Figur und historische Situation. Metadaten technisch geprüft; keine vollständige Transkription behauptet.

## Synchronisierte Hörtexte

`listening.js` verbindet beide Aufnahmen im Leseraum mit `materialien/hoertext-sync.json`: 265 Abschnitte für Lenz, 48 für Gespräch im Gebirg. Klickbare Zeitmarken und 8 bzw. 9 Schwerpunkte springen in die Aufnahme; aktive Textstellen werden hervorgehoben. Mitführen, Wiedergabetempo und Anhalten am Textende sind wählbar. Die Lenz-Lesung nennt am Anfang den Jänner; die Gutenberg-Fassung nennt nur „Den 20.“. Die 70-Minuten-Datei enthält nach dem Erzählungsende weiteres Material. Die Zuordnung und das optionale Anhalten enden bei 1:02:33.

Celans Mitlesefassung stammt aus der bereitgestellten Aufnahme. Schreibweise, Zeichensetzung und Hörabschnitte sind redaktionell; sie ersetzen keine kritische Ausgabe. Erkennungsfehler wurden redaktionell korrigiert, die Zeitzuordnung erfolgt mit lokalem Whisper und monotonem Wortabgleich. Abweichungen im Sekundenbereich bleiben möglich. `research/hoertext-abgleich.json` dokumentiert den Abgleich; Rohtranskripte und Sprachmodelle liegen ausserhalb des Repositorys. `scripts/build-listening-sync.py` erzeugt die Daten aus lokalen Intermediaten und `research/gespraech-mitlesefassung.txt`. Bestehende L-Absatznummern bleiben erhalten.

### Fatalismusbrief als Vertiefung

Unter `#fatalismus/brief`, `#fatalismus/vergleich` und `#fatalismus/transfer` ergänzt ein Modul von 15–20 Minuten die bestehenden Stationen. Fünf auswählbare Analysefokusse markieren den unveränderten Briefauszug; vier Vergleichshypothesen bieten Belege und aufklappbare Gegenproben. Drei Transferantworten sowie Analyse- und Vergleichsnotizen verwenden das vorhandene Journal einschliesslich Sicherung und Export. Kurzlinks erschliessen das Modul von Lenz, Gespräch, Meridian, Lebenswegen, Textverbindungen und Leseraum aus; die vorhandenen Lerninhalte bleiben erhalten. Quellenprüfung und Editionsunterschiede stehen im Quellenprotokoll.

### Oberlins Sammlung und weitere Lesung

`#elsass/sammlung` erschliesst alle 25 Einträge der verlinkten Museumsübersicht mit 26 Originalabbildungen, fünf Themen, Objektwahl, Quellenlinks und einem zusätzlichen Notizfeld im vorhandenen Notizbuch. Ein bestimmter Gegenstand lässt sich über `#elsass/sammlung/europa` oder einen der übrigen Objekt-IDs direkt öffnen. Die Abbildungen werden vom Museumsserver geladen. Geprüfte Metadaten stehen in `materialien/oberlin-sammlung.json`; die Darstellung liegt in `oberlin.js`. Die ergänzende Spotify-Lesung von Sven Görtz erscheint bei Lenz und aufklappbar im Leseraum. Sie ersetzt nicht die synchronisierte Aufnahme von Wanja Mues.

### Der Geschichte folgen

Der feste Beginn führt über `#jakoblenz` (historischer Schriftsteller) zu Oberlin, Büchners *Lenz*, Celans *Gespräch im Gebirg* und *Der Meridian*. `readingOrder` bestimmt die Weiter-/Zurück-Links unabhängig von ergänzenden Filmen, Biografien und Nietzsche-Materialien. Die Startseite erklärt, weshalb Celans Kartenbild zu Lenz’ Herkunft zurückführt, und bietet einen eindeutigen Beginn statt eines gleichrangigen Auswahlprogramms. Das zusätzliche Notizfeld `lenzvorbuechner` verwendet das vorhandene Sicherungsschema.


### Marburger Lenz-Lesefassung und Lesefortschritt (3. Dezember 2026)

Der Lenz-Leseraum verwendet den emendierten Text der Marburger Büchner Ausgabe digital, Band 5, S. 31–49. Quelle: `materialien/quellen/lenz-marburg.xml` (TEI-Download der Ausgabe, CC BY-SA 4.0). `python3 scripts/build-lenz-marburg.py` erzeugt daraus die 26 Absätze und Liedstrophen in `materialien/texte.json`. Wortlaut, historische Schreibweisen und editorische Ergänzungen bleiben erhalten; Druckzähler und ursprüngliche Zeilen-/Seitenwechsel entfallen. Quellen- und Lizenzangaben stehen im Leseraum. Eine PDF-Lesefassung ist dort direkt verlinkt.

Die vorhandene Wanja-Mues-MP3 wurde erneut lokal mit whisper.cpp/small auf Deutsch erkannt und gegen die Marburger Fassung abgeglichen. Die Schlussminute wurde wegen einer Erkennungsschleife separat ohne vorherigen Kontext geprüft. Die Audiodatei wurde nicht verändert. `research/hoertext-abgleich.json` dokumentiert Methode, Prüfsummen und Zuordnungsabdeckung. Diese Abdeckung ist ein Wert des automatischen Wortabgleichs und keine Garantie sekundengenauer Synchronität. 24 Wörter je Hörabschnitt; Zeitpositionen innerhalb der ASR-Segmente werden interpoliert. „20. Jänner“ und weitere Fassungsunterschiede sind ausdrücklich ausgewiesen. Nicht gesprochene Arbeitsnotizen und editorische Kommentare werden ohne Abspielmarke dargestellt.

Reproduktion mit lokalen Erkennungsdateien: `python3 scripts/build-listening-sync.py /pfad/zum/abgleich`. Benötigt `lenz-small.json`; optional `ending.json` aus dem Audioausschnitt ab Sekunde 3685. Nicht vorhandene Erkennungsdateien anderer Werke werden übersprungen; deren bestehende Zuordnung bleibt erhalten. MP3, Modell und vollständiges ASR-Zwischenergebnis bleiben ausserhalb des Repositories.

Zwei beschriftete Fortschrittsbalken zeigen unabhängig die Hörposition innerhalb des Erzähltexts und die Leseposition im scrollbaren Textfenster. Ansage und Nachspann zählen nicht zum Hörfortschritt. Freies Scrollen verändert die Hörposition nicht; Schriftgrösse und Fenstergrösse werden bei der Leseposition berücksichtigt.


Die Steuerung ist als kompakter Bereich unmittelbar mit dem Lesefenster verbunden: verkleinerter Audioplayer, Auswahl der Textstelle, Suche, Schriftgrösse und schmale Fortschrittsanzeigen. Wiedergabeoptionen sowie Kontext- und Quellenhinweise sind aufklappbar. Der Steuerbereich überlagert den Lesetext nicht.


### Lenz: Werk, Diskurse und Entstehung

Unter `#lenz/kontext` steht die Einführung für Maturand*innen mit zwölf direkt anwählbaren Abschnitten. Die Lenz-Seite und der Leseraum verlinken sie. Der vollständige Einführungstext wird durch heutige Aufnahmen von Waldersbach und Strassburg sowie eine anatomische Zeichnung aus Büchners Barben-Arbeit ergänzt; Bildnachweise unterscheiden Aufnahme, historisches Werk und didaktische Verwendung. Bilder stammen aus Patrick Fischers Zurichstories-Seite `Georg B.`; Strassburg-Foto von Michael Streiff. Die neue Datei `assets/buechner-nervensystem-barbe.jpg` ist die dort nachgewiesene anatomische Zeichnung.

Drei zusätzliche Quellen aus dem Büchnerportal dokumentieren Gutzkows Publikationsinteresse (23. Juli 1835), Büchners Schreibplan (Oktober 1835) und die Folgen des Verbots der Deutschen Revue (1. Januar 1836). Die Originalbriefe sind mit kurzen Auszügen und einer Einordnung direkt verlinkt. Forschungsdeutungen, heutige Leitfragen und zeitgenössische Quellen sind ausgewiesen. Das Portal wurde über die vom Nutzer angegebene HTTP-Adresse abgerufen; die HTTPS-Adresse lieferte am Prüftag ein nicht passendes Zertifikat. Es wurde keine Zertifikatsprüfung umgangen. Quellenprüfung: 3. Dezember 2026.


### Diskursanalytische Aufgaben zu Lenz

`#lenz/kontext/aufgaben` ergänzt die Einführung um sechs Aufgaben für die Matura: literarische Anerkennung (L1), religiöse Schuld und Fürsorge (L17/L19), Kunstmassstäbe (L8), familiäre Pflichten und Nützlichkeit (L8/L17), Vernünftigkeit und innere Leere (L26) sowie eine Synthese mit einem Entstehungsbrief. Jede Aufgabe enthält einen Fundort, direkte Links in den Leseraum, einen Arbeitsauftrag mit Textbelegen, ein lokal gespeichertes Antwortfeld und einen standardmässig geschlossenen Lösungsvorschlag mit begründeter Deutung und einer Grenze bzw. Gegenlesart.

Antworten verwenden die vorhandene Notizbuch-Sicherung (Felder `lenzdiskurs1` bis `lenzdiskurs6`), erscheinen unter „Mein Weg“ und lassen sich exportieren. Alte Sicherungen bleiben gültig. Neue Absatzlinks im Leseraum springen zu den bestehenden Audiocues, ohne die Wiedergabe automatisch zu starten. Beim Druck der Einführung bleiben die Lösungsvorschläge ausgeblendet.


### Celan: diskursanalytische Einführung und Aufgaben

`#gespraech/kontext` ergänzt den Bereich „Gespräch im Gebirg“ und den Leseraum um eine Einführung für die Matura. Abschnitte behandeln den Kontext 1959/1960, jüdische Erfahrung nach der Shoah, belastete Benennungen, Natur und Schleier, Ich-Du-Beziehungen, Erinnerung und die offene Schlussbewegung. Belegter Anlass, Figurenrede, Forschungsdeutung und spätere Selbstdeutung im Meridian werden unterschieden. Quellen sind direkt ausgewiesen: DLA-Lesung samt Beschreibung, Celans Meridian-Rede auf der Akademie-Seite, Suhrkamp-Biografie und Sonderdrucknachweis der Schweizerischen Nationalbibliothek; Sengs Beitrag ist als weiterführende Forschung verlinkt. Das vorhandene Nietzsche-Haus-Foto ist als heutige Ortsansicht mit Bildnachweis eingeordnet.

Unter `#gespraech/kontext/aufgaben` stehen sechs Aufgaben mit Textstellenlinks, Antwortfeldern und zunächst geschlossenen Lösungsvorschlägen: Benennungen und Zuschreibungen (G1–G4), Natur und Wahrnehmung (G5–G7), Ich und Du (G7–G11), Gedächtnis und Kerze (G11–G14), Schluss und Lenz-Vergleich (G15/L1) sowie eine Matura-Synthese. Felder `celandiskurs1` bis `celandiskurs6` nutzen die bestehende Browser-Speicherung und den Journalexport. G-Absatzlinks springen zur bestehenden Audiozuordnung ohne automatische Wiedergabe. Der neue Meridian-Link `#leseraum/meridian/engadin` führt zu M113. Bestehende Texte und Zeitzuordnungen bleiben unverändert. Quellenprüfung: 3. Dezember 2026.
