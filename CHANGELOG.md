# Änderungen

Die Versionsnummer steht in `js/core.js` (`APP_VERSION`) und unten in den Einstellungen. In `index.html` muss bei jedem Update auch `?v=` an CSS/JS-Dateien erhöht werden.

## 4.36.8 – 31.12.2026
- Herkunftsland, Band/Solo und Sänger/in kommen zuerst von Wikidata und sofort (vorher warteten sie hinter der überlasteten Jahres-Suche)
- „Unbekannt“ aus einem früheren Ausfall wird neu nachgeschlagen

## 4.36.7 – 31.12.2026
- Herkunftsland, Band/Solo und Sänger/in: Ist MusicBrainz überlastet, kommt die Antwort jetzt von Wikidata (vorher blieb es bei „wird nachgeschlagen“ bzw. „unbekannt“)
- Eine überlastete Suche hält die nächste Runde nicht mehr lange auf

## 4.36.6 – 03.12.2026
- Tipps einer Runde bleiben fest, sobald der erste gezeigt wurde (ein später gefundenes Land oder Jahr verschiebt sie nicht mehr)
- Interpret-Fragen: nach mehreren vergeblichen Suchen „unbekannt“ statt endlos „wird nachgeschlagen“
- Neues Spiel ohne Lobby: eigene Karte des Spielleiters startet ohne alte Markierungen

## 4.36.5 – 03.12.2026
- Tipp ändern nimmt den abgegebenen nicht mehr zurück: Er gilt, bis der neue mit „Fertig“ kommt (auch wenn Countdown oder Auflösung mitten im Tippen kommen)
- Nach der Auflösung steht „nicht abgegeben“, wenn ein getippter Tipp nie mit „Fertig“ abgeschickt wurde
- Spotify: Pause während eines Wiederholungsversuchs zeigt danach nicht fälschlich „spielt“
- Beitritts-Hinweise während eines BINGO-Rufs werden nachgeholt; „Lobby geschlossen/offen“ erst nach Bestätigung des Servers
- Beitreten nach einem Fehler: Name ohne doppeltes „ 2“, geschlossene Lobby führt zurück zur Namenseingabe

## 4.36.4 – 02.12.2026
- Dein Tipp zählt erst, wenn du auf der Tastatur „Fertig“ tippst (oder „Groß zeigen“) – nicht mehr schon beim Wegtippen aus dem Feld

## 4.36.3 – 02.12.2026
- Zum Ausprobieren: „Diesen Browser“ als Wiedergabe geht jetzt auch auf iPhone und iPad (Spotify Premium). Dann spielt die Webseite selbst – ohne Titel und Cover auf dem Sperrbildschirm und in der Dynamic Island

## 4.36.2 – 02.12.2026
- Spotify: Eine noch laufende Wiederholung spielt nach „Nächster Song“ oder Pause nicht mehr den alten Song ab
- Beitritts-Hinweis verdrängt keinen BINGO-Ruf mehr; mehrere neue Mitspieler auf einmal in einem Hinweis
- Geschlossene Lobby: Neue erfahren es gleich nach dem Namen (nicht erst bei der Kartenwahl), und „Diese Karte nehmen“ hängt danach nicht mehr

## 4.36.1 – 01.12.2026
- Spotify über die Spotify-App: Schläft die App kurz (z. B. nach einer Pause), versucht es das Bingo jetzt mehrmals mit kurzer Wartezeit, statt gleich „nicht erreichbar“ oder „Bad Gateway“ zu melden

## 4.36.0 – 01.12.2026
- Spielleiter sieht sofort, wer neu in die Lobby kommt („… ist beigetreten“) – mit „Entfernen“ gleich im Hinweis
- Neu: „Keine neuen Mitspieler“ – sind alle da, kommt niemand mehr dazu, auch nicht mit Code oder Link. Wer schon mitspielt, bleibt drin

## 4.35.1 – 30.11.2026
- Ist eine Lobby beendet, fragen offene Handys und der Fernseher nur noch immer seltener nach, ob sie wieder da ist (statt jede Minute)

## 4.35.0 – 30.11.2026
- Kategorie „Herkunftsland“ (Aus welchem Land kommt der Künstler?) ist jetzt von Haus aus dabei – einmalig auch bei allen eingeschaltet, die sie bisher aus hatten. Ausschalten geht wie immer unter Einstellungen → Kategorien

## 4.34.4 – 30.11.2026
- Lobby: Auf einer Party im selben WLAN können jetzt alle beitreten (vorher war nach 10 Spielern aus einem Netz Schluss)
- „Neue Partie“ löscht die Markierungen auch bei mehr als 15 Mitspielern
- Beim Beitreten wird die Lobby nicht mehr fälschlich als „gibt es nicht“ gemeldet, wenn gerade andere markieren
- Wer nach Standby oder Netzwechsel wieder da ist, steht nicht mehr als „offline“ in der Liste
- Fernseher-Ansicht: Öffnet der Spielleiter die Lobby neu, verbindet sie sich von selbst wieder

## 4.34.3 – 29.11.2026
- Originaljahr: wenn MusicBrainz sehr langsam antwortet, wird erneut gefragt statt aufzugeben (z. B. „Just A Girl“ von einem Best-of-Album: 1995 statt 2003)

## 4.34.2 – 29.11.2026
- Aufgeräumt: letzte Reste der alten Firebase-Lobbys entfernt (Lobbys laufen nur noch über den Jukebox-Server)

## 4.34.1 – 29.11.2026
- Lobby-Server gegen Missbrauch geschützt: Nachrichten-Bremse je Verbindung, höchstens 200 Verbindungen je Lobby, höchstens 10 neue Mitspieler je Internetanschluss und Lobby, Bremse bei sehr vielen falschen Codes (ab 30 pro Stunde)
- Normales Spielen merkt davon nichts: die App schickt höchstens 30 Nachrichten in 10 Sekunden, fasst Wartendes zusammen und schickt nach einem Verbindungsabbruch Unbestätigtes nochmal

## 4.34.0 – 29.11.2026
- Lobbys laufen jetzt über den eigenen Jukebox-Server statt über Firebase – keine Obergrenze von 100 gleichzeitigen Verbindungen mehr
- Kein Passwort mehr: Wer eine Lobby anlegt, leitet sie (das Gerät bekommt dafür einen geheimen Schlüssel)
- Nach Funkloch oder Standby verbindet sich die Lobby von selbst wieder; Lobbys ohne Änderung seit 24 Stunden löscht der Server

## 4.33.0 – 29.11.2026
- Heißt jetzt einfach „Bingo“
- Mitspielen braucht kein Passwort mehr – Lobby-Code oder QR-Code reichen. Nur wer eine Lobby leitet, braucht es (einmal pro Gerät).
- Das Passwort steht nicht mehr in QR-Codes und Einladungs-Links

## 4.32.1 – 29.11.2026
- Sicherheit: Symbol und Farbe aus geteilten Karten-Links werden geprüft und maskiert (kein fremder Code über präparierte Links)

## 4.32.0 – 29.11.2026
- Ohne Spotify spielen: Einstellungen → Wiedergabe → „Musik von: Deezer“ (oder „Ohne Spotify spielen“ beim Anmelden). Keine Anmeldung nötig, es laufen 30-Sekunden-Ausschnitte in diesem Browser. Playlists suchen, per Link laden oder aus den Empfehlungen
- „Spotify-Bibliothek übernehmen“: sucht jeden Song deiner Spotify-Playlists bei Deezer – nimmt die Original-Fassung (kein Remix/Live), die Jahre bleiben
- Die Deezer-Playlists sind dieselben wie in der iOS-App

## 4.31.2 – 28.11.2026
- Vibrieren stellst du jetzt einmal in der Jukebox ein – für alle Spiele. „Töne beim Countdown“ und der Buzzer-Ton bleiben hier

## 4.31.1 – 28.11.2026
- Bingo-Karte: Hast du in einer Runde schon ein Feld markiert, leuchtet kein weiteres mehr – der Hinweis darunter sagt, wie du es änderst

## 4.31.0 – 28.11.2026
- Während ein Bingo läuft, bleiben die Kategorien gleich: Die Seite „Kategorien“ zeigt dann nur die Kategorien auf den Karten. Ändern geht vor dem nächsten Bingo
- Markierte Felder auf der Bingo-Karte ohne zusätzlichen Haken – die Farbe zeigt, was markiert ist

## 4.30.3 – 28.11.2026
- Vorbereitung für die Jukebox-App fürs iPhone: Dort fällt „Als App installieren“ weg

## 4.30.2 – 24.11.2026
- Läuft jetzt unter der eigenen Adresse jukeboxquiz.de (alte Links leiten automatisch weiter)

## 4.30.1 – 24.11.2026
- Vorbereitung für die eigene Adresse jukeboxquiz.de: Beim Umzug nimmt das Spiel Profil, Rekorde und Einstellungen von der alten Adresse automatisch mit

## 4.30.0 – 24.11.2026
- Die laufende Runde übersteht jetzt das Neuladen der Seite (z. B. wenn das Handy kurz im Hintergrund war): Kategorie, Tipps und Buzzer bleiben, ein laufender Countdown zählt mit der restlichen Zeit weiter, und auch die Handys der Mitspieler bekommen die Runde zurück. Die Musik startet nach dem Neuladen per Tipp auf die Platte

## 4.29.1 – 24.11.2026
- Die empfohlene Playlist heißt jetzt **All-in** – „Über 1.000 Hits quer durch alle Jahrzehnte“ (schon geladene heißen automatisch mit)

## 4.29.0 – 24.11.2026
- Neu unter Einstellungen → Wiedergabe: **Musik testen** – spielt ein paar Sekunden eines Songs über die eingestellte Wiedergabe und sagt, wo die Musik läuft (z. B. „auf iPhone von …“). Klappt es nicht, steht direkt da, warum, und was zu tun ist. So fällt ein Problem vor dem Spieleabend auf

## 4.28.0 – 24.11.2026
- Neu in den Einstellungen: **So geht’s** – kurze Anleitung für den ersten Spieleabend (Vorbereitung, einfach raten, Bingo mit Handys, Tipps/Buzzer/Fernseher)
- „Spiel starten“ ohne Bingo fragt jetzt klarer: **Wie wollt ihr spielen?** – „Einfach raten“ oder „Bingo mit Handys“, je mit einem Satz Erklärung
- Mitspieler: kurze Erklärung unter „Beitreten“ und ein **?** oben auf der Karte, das die Regeln jederzeit zeigt
- Unter „Bingo“ steht „Neues Spiel“ nur noch, wenn schon gespielt wurde

## 4.27.21 – 24.11.2026
- Behoben: Bei langsamer Verbindung (z. B. neues Handy im mobilen Netz) meldete die Passwort-Seite nach 10 Sekunden einen Fehler, obwohl das richtige Passwort kurz danach doch angenommen wurde – beim nächsten Öffnen ging es dann plötzlich ohne Passwort. Jetzt wartet sie bis zu 90 Sekunden und zeigt solange „Die Verbindung ist langsam – einen Moment …“

## 4.27.20 – 24.11.2026
- Passwort-Freischaltung robuster auf neuen Handys: Lehnt der Server direkt nach der allerersten Anmeldung ein Passwort ab, fragt das Spiel einmal mit frischer Anmeldung nach. Bei langsamer Verbindung wird das Passwort aus dem QR-Code nicht mehr verworfen, sondern nochmal versucht

## 4.27.19 – 24.11.2026
- Behoben: Mit Passwortschutz fehlte das Passwort im QR-Code und im Einladungs-Link, sobald das Gerät des Spielleiters schon einmal freigeschaltet war – Mitspieler mussten es dann nach dem Scannen eintippen. Jetzt ist es wieder enthalten (nur wenn es noch aktuell ist)

## 4.27.18 – 24.11.2026
- Neu bei „Playlist hinzufügen“: **Empfohlen – Party-Mix** (Hits aus allen Jahrzehnten). Ein Tipp lädt die Playlist direkt von Spotify – praktisch, wenn man selbst keine passende Playlist hat. Kommen dort neue Songs dazu, reicht erneutes Antippen

## 4.27.17 – 09.11.2026
- Neues Spiel in der Jukebox: Piano Rain (Klavier lernen mit fallenden Noten) – im Spiele-Menü (Logo lange drücken) und im Abgleich

## 4.27.16 – 08.11.2026
- Fenster: Ein Doppeltipp auf „Fertig“ tippt nicht mehr versehentlich, was darunter liegt

## 4.27.15 – 08.11.2026
- Behoben: Direkt nach dem Schließen eines Fensters ging der nächste Tipp verloren, solange das Fenster noch wegglitt

## 4.27.14 – 08.11.2026
- Spiele-Menü (Logo lange drücken): neues Spiel On Tour – eine Reise durch die Musikgeschichte

## 4.27.13 – 07.11.2026
- Knöpfe reagieren schneller beim Drücken, Hover-Effekte nur noch mit Maus
- „Bewegung reduzieren“ und „Transparenz reduzieren“ (iPhone-Bedienungshilfen) werden beachtet
- Kleine iPhones: Auswahlknöpfe mit langen Wörtern passen

## 4.27.12 – 07.11.2026
- Gemeinsame Dateien aktualisiert

## 4.27.11 – 07.11.2026
- Gemeinsame Dateien aktualisiert

## 4.27.10 – 07.11.2026
- Fenster wie auf dem iPhone: am Kopf (oder oben im Inhalt) nach unten wegwischen; beim Schließen gleiten sie nach unten weg

## 4.27.9 – 07.11.2026
- Spiele-Menü: Ist es offen, schließt ein Tipp aufs Logo nur das Menü (statt zur Startseite zu springen)

## 4.27.8 – 07.11.2026
- Nach einem Update kommt die neue Version jetzt sofort – vorher konnte der Browser bis zu 10 Minuten lang noch die alte Seite zeigen

## 4.27.7 – 07.11.2026
- Spiele-Menü: neues Spiel **Hit or Miss** – Stimmt’s oder stimmt’s nicht? Musik-Quiz zum Wischen

## 4.27.6 – 07.11.2026
- Spiele-Menü: Logo oben lange gedrückt halten (am Computer Rechtsklick) – zurück zur Jukebox oder direkt in ein anderes Spiel

## 4.27.5 – 07.11.2026
- Ruhigerer Hintergrund: die großen farbigen Kreise hinter der Seite sind weg

## 4.27.4 – 07.11.2026
- iPhone/Handy: Ist ein Fenster offen (z. B. Einstellungen), scrollt die Seite dahinter nicht mehr mit; nach dem Schließen steht sie wieder an derselben Stelle

## 4.27.3 – 07.11.2026
- Die Sprache gilt jetzt für alle Jukebox-Spiele: hier umgestellt, sprechen auch Needle Drop, Older or Newer, Gold Record und die Jukebox die neue Sprache (und umgekehrt)

## 4.27.2 – 07.11.2026
- Als App am iPhone: Kopfzeile rutscht nicht mehr unter die Statusleiste, der Wechsel zur Jukebox und zu Needle Drop bleibt in der App
- Kein versehentliches Hineinzoomen mehr (Doppeltippen, Spreizen mit zwei Fingern) – fühlt sich an wie eine App

## 4.27.0 – 07.11.2026
- **Als App installieren** (Einstellungen): Musik-Bingo lässt sich als App auf den Home-Bildschirm legen – am Android-Handy und am PC per Knopf, am iPhone/iPad mit kurzer Anleitung (Teilen → „Zum Home-Bildschirm“). Der Knopf erscheint nur, wo es geht, und verschwindet in der installierten App
- Schnellerer Start: Dateien bleiben auf dem Gerät gespeichert. Die Seite selbst kommt immer frisch aus dem Netz, Updates sind also sofort da. Ohne Netz öffnet sich die App trotzdem (Lobby und Spotify brauchen natürlich Internet)

## 4.26.0 – 07.11.2026
- Einstellungen aufgeräumt (wie bei Needle Drop): Die Hauptseite ist jetzt eine kurze Liste – Spotify-Konto, Wiedergabe, **Spielregeln**, Kategorien, **Töne**, **Design**, Alle Spiele. Unter jedem Eintrag steht, was gerade eingestellt ist (z. B. „Countdown 30 s · Am Anfang“). „Erweitert“ gibt es nicht mehr – „Bei Auflösung pausieren“ und „Originaljahr nachschlagen“ stehen jetzt bei den Spielregeln

## 4.25.0 – 07.11.2026
- Gemeinsames Spielerprofil: Beim Beitreten steht dein Name aus der Jukebox bzw. aus Needle Drop schon drin – und ein hier eingegebener Name gilt auch dort

## 4.24.0 – 07.11.2026
- Neu: „Alle Spiele“ in den Einstellungen führt zur **Jukebox** (ku3rb1s.github.io/jukebox) – Übersicht aller Spiele mit Needle Drop, dem Song-Quiz im selben Stil

## 4.23.4 – 07.11.2026
- Schriften (Outfit, Caveat) liegen jetzt in der App selbst statt bei Google Fonts – beim Öffnen gibt es keine Verbindung mehr zu Google Fonts

## 4.23.3 – 31.10.2026
- Bingo prüfen: Haben mehrere gleichzeitig Bingo, steht nach dem letzten Bestätigen jetzt immer „Nächste Partie starten“ da – auch wenn man eine schon bestätigte Karte (z. B. über den Namen unten) nochmal öffnet. Der veraltete Hinweis „Noch 1 weiterer Bingo-Ruf offen“ verschwindet dabei

## 4.23.2 – 31.10.2026
- Passwort-Seite: Hinweis „Privates Spiel“ entfernt – das Schloss am Logo sagt es schon

## 4.23.1 – 31.10.2026
- Passwort-Seite: klarere Texte – „Gib das Passwort ein, um mitzuspielen.“, Knopf „Weiter“ statt „Freischalten“, Hinweis auf den QR-Code als kleine Zeile darunter

## 4.23.0 – 31.10.2026
- Neue Passwort-Seite statt des einfachen Frage-Fensters: Logo mit Schloss, „Privates Spiel“, Passwortfeld mit Auge zum Anzeigen, Fehler direkt unter dem Feld (die Karte wackelt kurz), Ladeanzeige beim Prüfen, eigene Meldung ohne Verbindung, Sprachwahl oben rechts. Kein „Abbrechen“ mehr, Esc schließt nicht. Beim Öffnen nur ein Ladekreis statt des Schloss-Symbols

## 4.22.1 – 25.10.2026
- Passwortschutz schon beim Öffnen: Die Seite bleibt verborgen, bis das Gerät freigeschaltet ist (gilt für Spielleiter, Mitspieler und Fernseher). Wer schon freigeschaltet ist oder über QR-Code/Einladungslink kommt, merkt davon nichts

## 4.22.0 – 25.10.2026
- Neu: optionaler Passwortschutz. Ist in der Firebase-Konsole unter cfg/pw ein Passwort eingetragen, kommen nur freigeschaltete Geräte in die Lobbys – geprüft vom Server, nicht nur auf der Seite. Jedes Gerät gibt es einmal ein (danach gespeichert). QR-Code, Einladungslink und Fernseher-Link enthalten das Passwort, Mitspieler merken davon also nichts. Ohne Passwort in der Datenbank bleibt alles wie bisher

## 4.21.0 – 24.10.2026
- Sicherheit: strengere Datenbank-Regeln – in einer Lobby sind nur noch die bekannten Bereiche erlaubt, Texte begrenzt (Kategorien 40, Runden-/Partie-Texte 500 Zeichen), Kartengröße 3–5, Markierungen nur 0–24. Am Spiel ändert sich nichts
- Neu: Norwegisch (Bokmål) als fünfte Sprache – auch automatisch für Geräte mit „no“/„nn“
- CSS aufgeräumt: 67 wirkungslose Angaben entfernt (von späteren Regeln mit demselben Selektor überschrieben). Geprüft durch Vergleich aller berechneten Darstellungen in 23 Zuständen (Spielleiter, Menüs, Designs inkl. OLED, Handy, Fernseher) – keine einzige Abweichung

## 4.20.1 – 23.10.2026
- Fehler behoben: Originaljahr bei Stücken mit mehreren Künstlern und Titel-Varianten (z. B. „Magnum“ von Mike Post & Pete Carpenter: 1982 statt 2015). Die App erkennt jetzt Varianten wie „Magnum, P.I.“, „Theme From Magnum P.I.“ oder „Magnum (Theme From …)“ als denselben Titel – „Hello“ und „Hello Again“ bleiben verschieden. Aufnahmen mit mehreren Künstlern fallen nicht mehr durch die Trefferschwelle. Gespeicherte Jahre und Filme werden einmal neu nachgeschlagen

## 4.20.0 – 23.10.2026
- Neu: Bei jeder Auflösung steht der Film bzw. die Serie unter dem Song, wenn einer bekannt ist („🎬 Top Gun“) – auch ohne die Film-Kategorie. Beim Spielleiter, auf den Handys und am Fernseher; kommt die Info erst nach der Auflösung, wird sie nachgereicht
- Tipps pro Spieler lassen sich jetzt auch beim Bingo-Einrichten wählen (∞/1/2/3/5 je Partie) – weiterhin jederzeit änderbar in den Einstellungen und unter „Regeln & Karten“

## 4.19.1 – 23.10.2026
- Fehler behoben: Namensvettern bei Künstlern (z. B. „BUNT.“ aus Deutschland und „Bunt“ aus Australien) – bei „Clouds“ stand Australien statt Deutschland, weil eine Aufnahme in MusicBrainz der falschen Band zugeordnet ist. Jetzt gewinnt der Künstler, der bei den meisten passenden Aufnahmen genannt ist, und ein exakt gleich geschriebener Name zählt extra. Alle Künstler werden einmal neu nachgeschlagen

## 4.19.0 – 23.10.2026
- Neu (experimentell): Kategorie „Aus welchem Film / welcher Serie?“ – standardmäßig aus. Sie kommt nur bei Songs, für die ein Film oder eine Serie bekannt ist; sonst wird eine andere Kategorie gezogen. Quellen: Spotify-Titel („- From "Top Gun"“), Spotify-Album („… (Original Motion Picture Soundtrack)“) und Soundtrack-Alben bei MusicBrainz (Musicals, Feiern u. Ä. werden aussortiert). Bis zu drei Filme gelten als richtig (z. B. „Reservoir Dogs · Guardians of the Galaxy“). Ist die Kategorie aktiv, werden die Songs im Hintergrund vorab geprüft – mit einer Filmsong-Playlist kommt sie entsprechend oft

## 4.18.2 – 23.10.2026
- Fehler behoben: Originaljahr zu früh durch Live-Mitschnitte bzw. reine Bootlegs mit falschem Datum (Adele „When We Were Young“: SNL-Mitschnitt von 2015 als 2005 eingetragen). Live-Aufnahmen und Aufnahmen, die nur als Bootleg erschienen sind, zählen für das Originaljahr nicht mehr; gespeicherte Jahre werden einmal neu nachgeschlagen

## 4.18.1 – 21.10.2026
- Tipps pro Spieler gelten auch für den Spielleiter, wenn er in der Lobby mitspielt: Sein Tipp-Knopf zeigt die eigenen übrigen Tipps und ist gesperrt, wenn sie aufgebraucht sind

## 4.18.0 – 21.10.2026
- Neu: Tipps pro Spieler – jeder Mitspieler darf pro Partie eine feste Zahl Tipps holen (Einstellungen → Schwierigkeit: Unbegrenzt/1/2/3/5). Holt einer einen Tipp, sehen ihn alle. Am Handy zeigt die Glühbirne die eigenen übrigen Tipps; sind sie aufgebraucht, ist der Knopf gesperrt. Mit jeder neuen Partie gibt es wieder alle Tipps
- Fehler behoben: Originaljahr konnte durch falsch datierte Zusammenstellungen zu früh sein (Dido „White Flag“ 1999 statt 2003). Für das Originaljahr zählen jetzt nur Album-, Single- und EP-Veröffentlichungen – keine Compilations und Bootlegs. Alle gespeicherten Jahre werden einmal neu nachgeschlagen (eigene Korrekturen bleiben)

## 4.17.11 – 15.10.2026
- Neu: Neuerungen in der App – unten in den Einstellungen auf die Versionsnummer tippen, dann erscheinen die Änderungen der letzten Versionen (ältere per Knopf)
- Buzzer-Ton lauter (etwa doppelt so laut in jeder Stufe)

## 4.17.10 – 15.10.2026
- Fehler behoben: Künstler, die eine ältere Version als „nicht gefunden“ gespeichert hatte (z. B. Dido), zeigten beim Herkunftsland „Unbekannt – ihr entscheidet selbst“, bis das neue Nachschlagen geklappt hatte. Solche Einträge gelten jetzt als „wird nachgeschlagen“, und scheitert das Nachschlagen für die laufende Runde (MusicBrainz kurz beschäftigt), versucht es die App nach ein paar Sekunden erneut

## 4.17.9 – 15.10.2026
- Originaljahr noch zuverlässiger: weitere Spotify-Zusätze werden vor der Suche entfernt („- 2004 Digital Remaster“, „- 40th Anniversary Version / 2010 Remastered“, „- Acoustic“, „- Demo“, „- Unplugged“, „- Single Edit“, „- Club Mix“, „- Neue Version“ …); nur ganze Wörter zählen, damit z. B. „(Alive)“ oder „Mixed Emotions“ unverändert bleiben; „&“ und „and“ gelten als gleich
- Fehler behoben: Bei Songs mit sehr vielen Aufnahmen (z. B. „Purple Rain“ mit vielen Live-Mitschnitten) lag die Original-Aufnahme nicht auf der ersten Ergebnisseite – es wird jetzt gezielt nach früheren gesucht (Purple Rain 1984 statt 1987)
- Antwort bei „Titel des Songs“ ohne Spotify-Zusätze („Danger Zone“ statt „Danger Zone - From "Top Gun" Original Soundtrack“; der vollständige Titel steht darunter)
- Songs ohne gefundenes Originaljahr werden einmalig neu nachgeschlagen

## 4.17.8 – 15.10.2026
- Fehler behoben: Filmsongs bekamen kein Originaljahr (z. B. „Danger Zone“ 1997 statt 1986, „Eye of the Tiger“ 2006 statt 1982) – Spotify-Zusätze wie „- From "Top Gun" Original Soundtrack“ oder „- Love Theme from "Titanic"“ werden vor der Suche jetzt entfernt. Songs, für die früher kein Originaljahr gefunden wurde, werden einmalig neu nachgeschlagen

## 4.17.7 – 15.10.2026
- Fehler behoben: Herkunftsland bei Solo-Künstlern war oft der Wohnort statt der Herkunft (Rihanna: USA statt Barbados, Tina Turner: Schweiz statt USA). Jetzt zählt bei Personen der Geburtsort (über Stadt → Region bestimmt, Orte werden zwischengespeichert), bei Bands das Gründungsland. Bereits gespeicherte Künstler werden einmal neu nachgeschlagen
- Sind Künstler-Kategorien aktiv (Land, Band/Solo, Sänger/in), werden die Künstler im Hintergrund vorab nachgeschlagen – das Ergebnis steht meist schon bei der Auflösung fest

## 4.17.6 – 15.10.2026
- Fehler behoben: Bands mit Komma im Namen (z. B. „Earth, Wind & Fire“, „Crosby, Stills, Nash & Young“) wurden auf den Teil vor dem Komma gekürzt – Herkunftsland, Band/Solo, Originaljahr und Interpret-Tipp konnten falsch sein, dazu fälschlich „mit Gast“. Gilt für neu geladene bzw. aktualisierte Playlists (Playlist unter „Playlists“ einmal antippen)
- Fehler behoben: Nach dem Spielende startete „Automatisch weiter“ nach dem Schließen des Endbildschirms noch einen Song

## 4.17.5 – 15.10.2026
- „Originaljahr nachschlagen“ (MusicBrainz) ist Standard und wird einmalig auch auf Geräten eingeschaltet, auf denen es aus war (lässt sich unter Einstellungen weiterhin abschalten)

## 4.17.4 – 15.10.2026
- Fehler behoben: Originaljahr oft falsch (z. B. „Hold the Line“ 2014 statt 1978, „Funkytown“ 2004 statt 1979). MusicBrainz antwortet bei vielen Anfragen kurz mit „beschäftigt“ – die App gab nach einem zweiten Versuch auf. Jetzt bis zu drei weitere Versuche mit wachsender Pause (2, 4, 8 s), die Vorab-Suche im Hintergrund fragt seltener an (löst das Ratenlimit nicht mehr selbst aus), und bei der Auflösung wird ein gescheitertes Nachschlagen erneut versucht

## 4.17.3 – 13.10.2026
- Fehler behoben: Künstler, die Spotify mit Zusatz in Klammern führt (z. B. „Olly Alexander (Years & Years)“), fand MusicBrainz nicht – Herkunftsland, Band/Solo und Originaljahr blieben „unbekannt“. Jetzt wird nach allen Namensvarianten gesucht; früher als „unbekannt“ gespeicherte Künstler werden erneut nachgeschlagen

## 4.17.2 – 13.10.2026
- Handys: Das Kategorie-Kästchen links in der Runden-Zeile leuchtet in der Farbe der Kategorie (im OLED-Design nur mit „Leuchteffekte“)

## 4.17.1 – 13.10.2026
- Handys: Der gemeinsame Rahmen ist wieder neutral – die Kategorie-Farbe steckt nur noch im getönten Kästchen hinter dem Symbol
- Regeln & Karten aufgeräumt: zwei Gruppen „Dieses Bingo“ (fest) und „Jederzeit änderbar“ (antippen → Einstellungen), keine Untertitel mehr, Werte schlicht grau statt grün und fett; die Markier-Regel steht einmal als kurzer Satz darunter

## 4.17.0 – 13.10.2026
- Handys: Runde, Tipp und Bingo-Karte stehen in einem gemeinsamen Rahmen (in der Farbe der Kategorie) mit dünnen Trennlinien statt in drei einzelnen Kästen – ruhiger, und die Karte rückt nach oben
- Einheitliche Linien-Symbole statt Emojis: Handy-Einstellungen (Zahnrad, Sprache, Bildschirm, OLED, Leuchteffekte, Vibrieren), Sprach-Knöpfe, Regeln & Karten, Wiedergabe-Hilfe, „gebuzzert von“, „Fertig: 2 / 5“, Tipps und „haben getippt“ am Fernseher; in den Einstellungen des Spielleiters stehen die Zeilen ohne Emoji

## 4.16.1 – 13.10.2026
- Spielleiter: Einstellungen „Spiel“ aufgeteilt in „Ablauf“ (Countdown, Automatisch auflösen, Automatisch weiter) und „Schwierigkeit“ (Startpunkt, Song-Länge, Tipps pro Runde)
- Handys: Sprachauswahl unter ⚙️ Einstellungen schlicht wie die übrigen Auswahlfelder (grau, rechtsbündig, ohne Flagge – Windows zeigte nur „DE“)

## 4.16.0 – 13.10.2026
- Neu: Automatisch weiter – nach der Auflösung startet der nächste Song nach 5/10/15/20/30 Sekunden (Einstellungen → Spiel, auch unter Regeln & Karten). Der Knopf zählt herunter („Nächster Song · 8“), daneben „Warten“ hält an; bei offenem Menü, ungeprüftem Bingo-Ruf oder Spielende bleibt die Zeit stehen
- Handys: „Bildschirm bleibt an“ (Schalter unter ⚙️ Einstellungen, standardmäßig an) – kein Entsperren und neu Verbinden zwischen den Runden
- Handys: Sprache unter ⚙️ Einstellungen unter der Karte; oben nur noch vor dem Beitreten

## 4.15.5 – 13.10.2026
- Handys froren teils ein: deutlich weniger Last für den Grafikchip – Farbflächen im Hintergrund als weicher Verlauf statt mit Unschärfe-Filter (sieht gleich aus), auf Handys und Fernseher stehen sie still, Bingo-/Spielende-Einblendungen ohne Unschärfe dahinter, leuchtende Felder pausieren während Einblendungen, 60 statt 90 Konfetti-Schnipsel
- Handys und Fernseher: Nach Standby oder Hintergrund wird die Live-Verbindung frisch aufgebaut (iOS ließ sie sonst manchmal hängen – keine Updates mehr)
- Originaljahr (MusicBrainz): Abfragen brechen nach 12 s ab – vorher konnte eine hängende Verbindung die Warteschlange für den Rest des Abends blockieren; der laufende Song kommt zuerst dran, und im Hintergrund werden die übrigen Songs vorab nachgeschlagen
- Handys: Einstellungen unter der Karte (OLED, Leuchteffekte, Vibrieren) zum Aufklappen mit Pfeil

## 4.15.4 – 11.10.2026
- Fehler behoben: Kam am Handy genau beim Antippen des Buzzers ein Update (z. B. ein Tipp), konnte der Druck verloren gehen; die Runden-Box wird jetzt nur bei sichtbaren Änderungen neu aufgebaut – auch der laufende Countdown-Ring startet dadurch nicht mehr neu
- Fehler behoben: Beim Spielleiter konnte ein Tipp auf „Nächste Partie starten“ oder auf einen Spieler-Chip beim Prüfen verloren gehen, wenn gerade ein Mitspieler markierte – beides wird nur noch bei Änderungen neu gezeichnet
- Tipp-Feld: Schriftgröße wird per Textmessung angepasst (zuverlässig auch in Safari, eine Messung statt vieler)
- Aufgeräumt: nicht mehr genutzte Bild-Funktion der Hinweise entfernt

## 4.15.3 – 11.10.2026
- OLED: Der Schalter „Leuchteffekte“ bringt jetzt auch Lichtkanten, Glanz und Leucht-Schatten der Knöpfe, der Kategorie und der Felder zurück – wie bei den anderen Designs (Hintergrund bleibt schwarz). Gilt beim Spielleiter und bei den Mitspielern

## 4.15.2 – 11.10.2026
- OLED: Die Platte dreht sich wieder; Pulsieren der Felder und Leuchtring am Countdown sind optional (Schalter „Leuchteffekte“, erscheint beim OLED-Design – Spielleiter unter Design, Mitspieler unten unter der Karte)
- iPhone: Statt Vibrieren ein kurzes haptisches Klicken (seit iOS 18 möglich) – der Schalter „Vibrieren“ gibt es jetzt auch dort
- Leistung: Handys laden das Cover in Handy-Größe (ca. 300 statt 640 Pixel; der Fernseher weiterhin groß), Mitspieler-Liste und Tipp-Liste werden nur bei Änderungen neu gezeichnet, der Fernseher rechnet beim Größenändern erst, wenn die Größe steht

## 4.15.1 – 11.10.2026
- OLED stärker: Karten, Menüs und Kopfzeilen komplett schwarz (nur feine Ränder), keine Leucht-Schatten und Glanzeffekte, keine Dauer-Animationen (Platte dreht sich nicht, Felder pulsieren nicht, kein Leuchtschein am Countdown-Ring), Tipp-Zettel dunkel statt weiß, Bingo-Felder dunkler getönt (markierte bleiben voll farbig), „Groß zeigen“ als Umriss, Schrift minimal gedimmt

## 4.15.0 – 11.10.2026
- Neues Design „OLED“: echtes Schwarz (auf OLED-Bildschirmen sind die Pixel dann aus), keine Farbflächen im Hintergrund und keine Unschärfe-Effekte – spart Akku und entlastet den Grafikchip. Beim Spielleiter unter Einstellungen → Design, bei den Mitspielern als Schalter „OLED-Modus“ ganz unten unter der Karte (beim Ausschalten kommt das vorherige Design zurück)

## 4.14.4 – 11.10.2026
- Handys: Auge („Groß zeigen“) genauso breit wie der Tipp-Knopf, bündig darüber, gleiche Ecken; Buzzer-Glocke mit etwas Abstand zur Schrift

## 4.14.3 – 11.10.2026
- Handys: Kein Hinweis oben mehr bei einem neuen Tipp – stattdessen leuchtet die Tipp-Zeile unter der Frage kurz auf

## 4.14.2 – 11.10.2026
- Tipps noch knapper: In der Zeile unter der Frage (Handys, Fernseher) stehen Kurzformen wie „Titel: Q… · 80er · 3 Wörter“ – der Hinweis oben zeigt weiterhin den ganzen Satz
- Spielleiter spielt mit: Die Tipps der Runde stehen jetzt auch auf „Meine Karte“
- Spielleiter: Vibrieren in den Einstellungen unter Töne abschaltbar (nur Android)

## 4.14.1 – 11.10.2026
- Tipps ruhiger: Der Tipp-Knopf am Handy ist nur noch eine kleine Glühbirne mit der Anzahl im Eck; die aufgedeckten Tipps stehen als eine schlichte Zeile unter der Frage statt als Kästchen
- Tipp-Feld wieder einzeilig mit fester Höhe: Bei langem Text wird die Schrift kleiner, danach scrollt der Text zur Seite (statt dass das Feld wächst)

## 4.14.0 – 11.10.2026
- Tipps für alle: Mitspieler holen am Handy einen Tipp (Knopf neben dem Tipp-Feld, zeigt wie viele noch übrig sind). Jeder neue Tipp – auch vom Spielleiter – kommt bei allen oben als Hinweis an (das Cover unscharf als Bild), steht unter der Frage in der Runden-Box und auf dem Fernseher
- Tipps pro Runde einstellbar (0–3): in den Einstellungen, beim Bingo-Einrichten und als Zeile unter „Regeln & Karten“ – gilt sofort, auch mitten im Spiel. Ersetzt den Schalter „Tipps erlauben“
- Lobby: „Groß zeigen“ ist nur noch ein kleines Auge oben rechts neben „Dein Tipp“
- Tipp-Feld wächst mit dem Text (mehrere Zeilen) – am iPhone rutscht nichts mehr aus dem Bild und der Cursor lässt sich wieder überall hinsetzen
- Buzzer: weißes Glocken-Symbol statt Emoji; neuer Ton (helles „Ding-Dong“), Lautstärke in den Einstellungen wählbar (Aus/Leise/Mittel/Laut)
- Ruft ein anderer Mitspieler Bingo oder gewinnt er, sehen alle einen großen Bingo-Bildschirm (schließt sich von selbst); Vibrieren dazu, am Handy einzeln abschaltbar (iPhones erlauben Websites kein Vibrieren)
- iPad: Beim Öffnen der Einstellungen klappt die Sprachauswahl nicht mehr von selbst auf

## 4.13.6 – 11.10.2026
- Spielleiter: Der Knopf „Countdown · 30 s“ ist jetzt auch auf Englisch, Französisch und Spanisch übersetzt
- Tipps bei „Aus welchem Album?“: Fehlt das Album (z. B. CSV-Import ohne Album-Spalte), kommt kein sinnloser Tipp „beginnt mit ?“ mehr
- Handys: Macht der Spielleiter einen gebuzzerten Countdown rückgängig, ist der Buzzer sofort wieder frei (vorher erst nach ein paar Sekunden)

## 4.13.5 – 11.10.2026
- Fehler behoben: „Vorige Runde nachtragen“ kam seit 4.10.0 nicht mehr auf den Handys an (die Angabe wurde nicht mehr mitgeschickt) – wer das Markieren vergessen hat, kann jetzt wieder nachtragen, bis die nächste Runde aufgelöst ist
- Handys: Wer die Lobby später wieder öffnet, sieht nicht mehr den abgegebenen Tipp einer früheren Runde im Tipp-Feld

## 4.13.4 – 11.10.2026
- Handys, Runden-Box nach der Auflösung: Cover rechts (wo vorher der Countdown lief) statt des Kategorie-Symbols links; „(richtig: 1970–1976)“ klein direkt neben der Jahreszahl
- Spielleiter: Mit Lobby steht oben rechts die laufende Partie („Partie 1/3“, „🏁 Spiel vorbei“) statt „Songs übrig“ (die Song-Anzahl steht unter Playlists)

## 4.13.3 – 11.10.2026
- Hauptbildschirm: Knopf mit QR-Symbol und Lobby-Code oben neben „Runde …“ – öffnet direkt „Einladen“ (für alle, die später dazukommen). Auf sehr schmalen Handys weicht dafür „Songs übrig“.
- Handys: „Partie 1/3 · 🏆 1“ steht klein unter der Kartennummer oben – die eigene Partie-Zeile fällt weg (erscheint nur noch am Spielende mit Sieger und Tabelle)
- Wiedergabe-Fehler: Hinweis mit Knopf „Wiedergabe einstellen“; kein Gerät gefunden → am PC „Gerät wählen“ (öffnet die Wiedergabe-Seite), am Handy weiterhin „Spotify öffnen“

## 4.13.2 – 11.10.2026
- Checkliste vor dem ersten Spiel wieder entfernt – Startseite wie vorher (der leere Verlauf bleibt ausgeblendet, bis eine Runde gespielt wurde)
- Rückfragen (z. B. „Ohne Bingo spielen?“): Tippen neben das Fenster bricht ab und führt zurück zur Startseite

## 4.13.1 – 11.10.2026
- Einstellungen: „Wiedergabe“ wieder weit oben (direkt unter Spotify-Konto), mit Anzeige, worüber die Musik gerade läuft, und eigener Seite: Auswahl, Gerät und „So klappt’s“ für PC, iPhone/iPad/Android (Spotify-App einmal öffnen und kurz einen Song anspielen), Box/Alexa/Sonos/Fernseher und ohne Premium
- „Eigene Spotify-App verwenden“ verständlich erklärt: wozu (Spotify erlaubt im Entwicklermodus höchstens 5 Spielleiter pro App), was man braucht (Premium) und Schritt für Schritt bis zum Freischalten weiterer Spielleiter
- Hinweis beim Anmelden nennt das 5-Personen-Limit

## 4.13.0 – 11.10.2026
- Neu: Checkliste vor dem ersten Spiel statt leerer Platte – 1. Mit Spotify verbinden, 2. Playlist hinzufügen, 3. Bingo einrichten (optional). Erledigtes bekommt ein ✓, jeder Schritt führt direkt an die richtige Stelle. Oben „Willkommen!“ bzw. „Los geht’s!“; „Runde –“, „Keine Songs“ und der leere Verlauf sind bis dahin ausgeblendet.
- Einstellungen aufgeräumt: Hauptseite mit Spotify, Design, Spiel (Countdown, Startpunkt, Song-Länge, Tipps, Automatisch auflösen), Töne, Kategorien. Selten Gebrauchtes unter „Erweitert“: Abspielen über/Gerät, Bei Auflösung pausieren, Originaljahr (MusicBrainz).
- Lobby: Die Kategorien-Liste unter der Bingo-Karte ist weg (doppelt – die Felder zeigen sie schon); Karte und Tipp rücken näher zusammen

## 4.12.9 – 11.10.2026
- Alle Songs gespielt → neu gemischt: Der Song, der gerade lief, kam manchmal sofort nochmal – jetzt nicht mehr
- Speicher des Browsers voll (sehr große Bibliotheken): einmaliger Hinweis statt stillem Scheitern (sonst wären nach dem Neuladen z. B. Songs weg)
- Karten früherer Bingos werden aus dem Speicher entfernt (sammelten sich über viele Spielabende an)

## 4.12.8 – 11.10.2026
- Neue Standard-Kategorie „Aus welchem Album?“ (standardmäßig aus) – Antwort ist das Album laut Spotify; Beispiel bei eigenen Kategorien jetzt „Aus welchem Film?“
- Kategorien: Beim Darüberfahren mit der Maus leuchtete der Papierkorb mit – die Zeile gehört jetzt zum Schalter
- Tipp „Erschienen in den 70ern“ (vorher „70er“)

## 4.12.7 – 11.10.2026
- Mitspieler-Liste: Markierungs-Zahlen stehen untereinander, auch wenn der Spielleiter mitspielt (leerer Platz statt fehlendem Knopf); „Entfernen“ zeigt eine Tür mit Pfeil nach draußen statt eines Papierkorbs

## 4.12.6 – 11.10.2026
- Handy: Countdown-Ring leuchtete in „Tipp“/„Überspringen“ hinein – mehr Abstand
- Handy: „Jahr korrigieren“ unter dem Cover kleiner
- Einstellungen: Untertitel „Wo die Musik einsetzt“ entfernt
- „Jahr ± 3“: „(richtig: 1987–1993)“ steht jetzt in einer eigenen Zeile unter der Jahreszahl (Spielleiter, Handys, Fernseher)

## 4.12.5 – 11.10.2026
- Countdown-Ring: Leuchten wieder weich (weichgezeichnete Kopie direkt in der Grafik) statt eines harten, breiten Streifens, der zudem am Rand abgeschnitten wurde – ohne das dunkle Quadrat von früher

## 4.12.4 – 11.10.2026
- Hinweise blieben manchmal für immer stehen: Lief die App beim Erscheinen im Hintergrund (z. B. kurz zu Spotify gewechselt), wurde der Hinweis erst nach dem Ausblenden eingeblendet
- Countdown-Ring (Spielleiter): dunkles Quadrat hinter dem Ring entfernt – der Leuchteffekt ist jetzt ein zweiter, weicher Ring statt eines Filters (auch sparsamer)
- Bingo prüfen: „Trotzdem bestätigen“ erschien auch ohne volle Linie – jetzt nur bei voller Linie mit Bedenken; bei „mehr markiert als gespielt“ kommt jetzt auch die Rückfrage statt des normalen Bestätigens
- Untertitel in Listen bis zu 2 Zeilen statt abgeschnitten (z. B. „Bingo beenden“, „Regeln & Karten“, andere Sprachen)
- Mitspieler-Liste: grüner Online-Punkt statt „·“; Papierkörbe dezent grau (rot erst beim Antippen)
- „Wer hat schon getippt“ (Handys, Meine Karte): während der Runde eine Zeile zum Wischen statt mehrerer Zeilen voller Chips – Fertige zuerst und grün, Wartende blass; nach der Auflösung stehen echte Tipps vorne
- Fernseher: bei der Auflösung stehen Spieler mit Tipp oben, ihr Tipp ist grün
- Einladen: „Fernseher-Ansicht öffnen“ auch hier (vorher nur unter Regeln & Karten)

## 4.12.3 – 11.10.2026
- Countdown auf Handys/Fernseher: Verband sich der Spielleiter mitten im Countdown neu, konnte der Countdown dort von vorn beginnen – ein Countdown wird jetzt am Wechsel der Runde in die Countdown-Phase erkannt, nicht an der (leicht schwankenden) Endzeit
- Fernseher mit „Bewegung reduzieren“ (Bedienungshilfen): Die Mitspieler-Liste stand doppelt da – läuft dann nicht durch und zeigt jeden Namen einmal
- Darstellungs-Prüfung aller Menüseiten in 4 Sprachen auf dem kleinsten Handy: ohne Befund

## 4.12.2 – 11.10.2026
- Akku/Flüssigkeit (ohne sichtbare Änderung):
  - Ist ein Menü oder Fenster offen, stehen Hintergrund und Platte dahinter still – vorher musste die Milchglas-Unschärfe des Menüs bei laufender Musik 60× pro Sekunde neu berechnet werden
  - „Songs übrig“ und Song-Auswahl rechnen per Nachschlagen statt Doppelschleife (bei 3000 Songs: von Hunderttausenden Vergleichen auf wenige Tausend)
  - Vorschaubilder in passender Größe (300 statt 640 px) für Playlist-Listen, Suche, Verlauf und das unscharfe Tipp-Cover
  - Verlauf wird erst beim Aufklappen aufgebaut; Mitspieler-Leiste nur bei Änderung neu
  - Countdown (Spielleiter, Handys, Fernseher): Zahl nur bei neuer Sekunde neu gesetzt
  - Nachgeladene Cover: Bibliothek gesammelt speichern statt jedes Mal die ganze Song-Liste

## 4.12.1 – 11.10.2026
- Playlist-Suche: „Suche fehlgeschlagen: Invalid limit“ behoben – Spotify erlaubt Entwickler-Apps nur wenige Treffer pro Anfrage. Jetzt 2 × 10 Treffer (notfalls 2 × 5).
- Hinweise wieder oben – auf allen Geräten – und nur nach oben wegwischbar wie beim iPhone (nach unten federn sie zurück)

## 4.12.0 – 11.10.2026
- Neu: Playlist suchen (Playlists → Hinzufügen, ganz oben) – findet alle öffentlichen Playlists auf Spotify, nicht nur die eigenen. Antippen lädt sie ins Spiel. Playlists von Spotify selbst stehen hinten und sind gekennzeichnet (lassen sich mit Entwickler-Apps meist nicht laden).
- Sprache in den Einstellungen (Handy): Die Auswahlliste öffnete sich nicht immer – am iPhone zoomte die Seite beim Antippen (zu kleine Schrift der unsichtbaren Liste), und ein gerade sichtbarer Hinweis lag oben über der Kopfzeile. Jetzt: 16-px-Liste, größere Tippfläche, und bei offenem Menü erscheinen Hinweise auf dem Handy unten.

## 4.11.3 – 11.10.2026
- Countdown auf Handys und Fernseher unabhängig von der Uhr des Geräts: Bisher rechnete jedes Gerät mit seiner eigenen Uhr – ging ein Handy z. B. 10 s falsch, zeigte es einen ganz anderen Countdown. Jetzt zählt der Moment, in dem der Start ankommt; nur wer mitten im Countdown dazukommt, rechnet über die Server-Zeit. Sendet der Spielleiter die Runde während des Countdowns nochmal (z. B. Jahr nachgeschlagen), startet nichts neu.
- Gemeinsamer Countdown-Ring für Handys und Fernseher (vorher doppelter Code)
- Aufgeräumt: ungenutzte Übersetzungen und CSS-Regeln entfernt; „Startposition“ im Vorschau-Hinweis heißt jetzt auch „Startpunkt im Song“
- scripts/check-lang.js meldet jetzt auch Übersetzungen, die nicht mehr benutzt werden

## 4.11.2 – 11.10.2026
- Sprung aus „Regeln & Karten“: Eine früher angesprungene Zeile (z. B. Countdown) leuchtete beim nächsten Öffnen der Einstellungen erneut auf – jetzt leuchtet nur die gerade gewählte
- „Song startet“ heißt jetzt „Startpunkt im Song“
- Startbildschirm: kurz „Los geht’s!“ (passt auf jedem Handy in eine Zeile)

## 4.11.1 – 11.10.2026
- Buzzer-Ton standardmäßig aus (einmalig auch bei allen, bei denen er seit 4.10.1 automatisch an war) – einschalten unter Einstellungen
- Bingo einrichten: Countdown (15/20/30/45/60 s, Standard 30 s) und „Song startet“ (am Anfang / ab 0:30 / zufällig, Standard am Anfang) direkt einstellbar – dieselben Einstellungen wie unter Einstellungen, dort jederzeit änderbar
- Regeln & Karten: Countdown und „Song startet“ antippen → springt in die Einstellungen zur passenden Zeile (leuchtet kurz auf)
- „Startposition“ heißt jetzt „Song startet“ (Am Anfang / Ab 0:30 / Zufällige Stelle), mit kurzer Erklärung
- Startbildschirm: „Alles bereit – los geht’s!“ statt „Bereit für das Spiel?“

## 4.11.0 – 11.10.2026
- „Bingo-Einstellungen“ heißt jetzt „Regeln & Karten“ und zeigt, was in diesem Bingo gilt: Karten (Größe, Joker, Felder), Lobby, Partien (z. B. 2 von 3), Markier-Regel, Buzzer, Countdown, Spielleiter. Die Regeln stehen fest, solange das Bingo läuft – zum Ändern Bingo beenden und neu einrichten. Neue Karten und Fernseher-Ansicht bleiben dort.
- Spielleiter: Aussteigen mitten im Bingo geht nicht mehr (Karte, Markierungen und Siege gingen verloren) – der Schalter ist weg, und beim eigenen Eintrag in der Mitspieler-Liste gibt es keinen Papierkorb mehr. Wer nicht mitspielt, kann aber jederzeit noch einsteigen („Mitspielen“ → direkt zur Kartenwahl), wie jeder andere auch.

## 4.10.2 – 11.10.2026
- Buzzer-Ton viel leiser und weicher (ca. −20 dB, etwa so laut wie die Countdown-Töne): gedämpfter Klang statt harter Rechteck-Töne, knapp eine halbe Sekunde
- Mitspieler-Leiste: Endete das Ziehen außerhalb der Leiste, wurde der nächste Klick auf einen Namen verschluckt

## 4.10.1 – 11.10.2026
- 🔔 Buzzer-Ton (Einstellungen, abschaltbar): Buzzert ein Mitspieler, kommt beim Spielleiter ein Quizshow-Buzzer statt eines Pieps; beim Einschalten zum Probehören
- Fernseher überarbeitet:
  - Passt immer auf den Bildschirm (Größen richten sich nach Breite und Höhe) – vorher wurde bei der Auflösung der Song unten abgeschnitten
  - Auflösung: Cover links, Lösung groß rechts, darunter Titel, Interpret und Jahr (lange Titel werden gekürzt)
  - Countdown als großer Ring wie auf den Handys, die letzten 5 Sekunden rot; wer gebuzzert hat, steht groß darunter
  - „💬 3 / 8 haben getippt“ während der Song läuft
  - Große Einblendungen: „🎉 BINGO! – Name ruft Bingo“, „🏆 Name gewinnt die Partie!“ (mit Konfetti), „Partie 2 von 3 – neue Partie“
  - Während des Spiels ist der QR-Code kleiner – mehr Platz für Mitspieler und Tipps

## 4.10.0 – 11.10.2026
- Neu: 🔔 Buzzer für Mitspieler (Bingo einrichten → Lobby, vor dem Erstellen der Karten einstellen). Solange der Song läuft, hat jedes Handy oben in der Runden-Box einen Buzzer-Knopf – wer die Antwort weiß, drückt ihn und startet den Countdown für alle. Es zählt der Erste. Der Spielleiter sieht „🔔 Name“ oben und einen Hinweis, Handys und Fernseher zeigen den Namen ebenfalls. Nach „Rückgängig“ kann erneut gebuzzert werden. Reagiert der Spielleiter nicht (App zu), wird der Knopf nach 6 s wieder frei.
- Countdown bei den Mitspielern gut sichtbar: großer Ring mit Sekunden rechts in der Runden-Box (am selben Platz wie der Buzzer – nichts Zusätzliches auf dem Bildschirm), die letzten 5 Sekunden rot, kurzes Vibrieren beim Start
- Datenbank-Regeln: Feld `bz` (Buzzer) für Mitspieler erlaubt

## 4.9.6 – 11.10.2026
- Bingo-Prüfung ohne Lobby: Nach „Neues Spiel“ zählte die Prüfung die neuen Runden unter Umständen nicht (alter Partie-Beginn blieb gespeichert) → „Noch kein Bingo möglich“, obwohl genug gespielt war. Neues Spiel beginnt jetzt wieder bei Runde 1.
- Neue Bingo-Karten: Die Prüfung zählt nur Runden ab dem Erstellen der Karten (vorher konnten ältere Runden ein Bingo „möglich“ machen); die Handys erfahren das sofort
- „Rückgängig“ nach dem Überspringen: Wurde die neue Runde in den 5 Sekunden schon aufgelöst, sprang „Rückgängig“ trotzdem zurück und brachte Verlauf und Markier-Regeln durcheinander – geht jetzt nur, solange die neue Runde noch läuft
- Mitspieler-Liste: Sortierung nach gültigen Markierungen (Markierungen einer alten Karte zählen nicht mehr mit)
- Playlist-Link laden: Der Knopf hieß danach immer „Laden“ (auch auf Englisch/Französisch/Spanisch)

## 4.9.5 – 11.10.2026
- Fernseher: Mitspieler wieder in einer Spalte; passen nicht alle auf den Bildschirm, läuft die Liste langsam endlos nach oben (weicher Rand oben/unten). Neue Tipps lassen die Liste nicht zurückspringen.

## 4.9.4 – 11.10.2026
- Mitspieler-Leiste: bei vielen Spielern zur Seite scrollbar – auf dem Handy wischen, am PC mit Mausrad oder Ziehen; ein weicher Rand zeigt, dass noch Namen kommen; sehr lange Namen werden gekürzt
- Bingo-Felder bleiben immer quadratisch: lange Kategorien werden nach 3 Zeilen (5 × 5: 2) mit … gekürzt, statt das Feld zu strecken; „Sänger/in“, „Band/Solo“ brechen sauber nach dem „/“ um
- Cover nach der Auflösung auf dem Handy deutlich größer (150–240 px statt ca. 96 px), auf dem iPad hochkant ebenfalls größer

## 4.9.3 – 11.10.2026
- Komplett-Prüfung der Darstellung (automatisch: Text, der aus seinem Kasten oder über den Rand ragt) – alle Ansichten, alle 4 Sprachen, Handy 320/375 px, iPad hoch/quer, PC, Fernseher 720p/1080p. Behoben:
  - 5 × 5-Karten ragten auf schmalen Handys über den Rand, wenn ein Feld einen langen Namen hat (Meine Karte, Bingo prüfen, Mitspieler)
  - Lobby-/Partien-/Größen-Auswahl: Beschreibungen liefen auf Französisch/Spanisch über den Rand – brechen jetzt um
  - Spielende-Bildschirm: Knöpfe ragten auf kleinen Handys über den Rand
  - Designs (Französisch/Spanisch) zu breit auf kleinen Handys
  - „Musik-Bingo“ in der Kopfzeile auf sehr kleinen Handys unter den Knöpfen; bei Mitspielern dort nur noch das Logo-Bild
  - Lange Knopftexte (z. B. „Finalement garder mon ancienne carte“) brechen um
  - Fernseher: bei vielen Mitspielern lief die Liste unten aus dem Bild – ab 9 Mitspielern zwei Spalten, QR-Code passt sich an, Seite immer bildschirmhoch
- Auflösung auf kleinen Bildschirmen: die Frage steht nicht mehr doppelt (oben in der Kategorie reicht)
- Gleicher Name beim Beitreten (zwei „Max“) → automatisch „Max 2“, damit Liste, Siege und Tipps eindeutig sind
- Ohne Songs fragt „Spiel starten“ nicht mehr nach Bingo, sondern öffnet direkt die Playlists bzw. die Anmeldung

## 4.9.2 – 11.10.2026
- Akku: Hintergrund bewegt sich nur noch 5× statt 60× pro Sekunde (sieht gleich aus, die Milchglas-Flächen müssen viel seltener neu berechnet werden); das Pulsieren der leuchtenden Kartenfelder läuft ohne Neuzeichnen über den Grafikchip

## 4.9.1 – 11.10.2026
- Sprache wechseln beim Spielleiter ohne Neuladen: laufende Runde, Musik und Countdown laufen weiter, alle Texte wechseln sofort (Mitspieler laden weiterhin neu – ihr Stand kommt vom Server zurück)
- Rückfragen: lange Knopftexte brechen um statt über den Rand zu laufen; linker Knopf (Abbrechen bzw. zweite Wahl) weiß, Hauptaktion grün bzw. rot

## 4.9.0 – 11.10.2026
- „Spiel starten“ ohne eingerichtetes Bingo fragt jetzt: „Ohne Bingo starten“ oder „Bingo einrichten“ (öffnet direkt die Einrichtung)
- „Meine Karte“ (Spielleiter spielt mit): oben Partie-Stand mit Siegen und wer schon getippt hat – nach der Auflösung die Tipps selbst, wie bei den Mitspielern
- „Markierungen löschen“ nur noch als runder Papierkorb, beim Spielleiter und bei den Mitspielern
- Hinweise lassen sich wegwischen (in jede Richtung, auch mit der Maus); ihr Knopf (z. B. „Rückgängig“) bleibt antippbar

## 4.8.0 – 11.10.2026
- Neue Sprachen: Französisch 🇫🇷 und Spanisch 🇪🇸 (je alle 500 Texte). Geräte mit französischer bzw. spanischer Systemsprache starten automatisch darin

## 4.7.1 – 11.10.2026
- Sprache in den Einstellungen jetzt als Globus-Knopf „🌐 DE“ links oben in der Kopfzeile (statt eigener Zeile); auf Unterseiten steht dort wie gewohnt „‹ Zurück“

## 4.7.0 – 10.10.2026
- Sprachauswahl besser eingebunden: in den Einstellungen als Zeile „🌐 Sprache“ ganz oben (Auswahlliste), bei Mitspielern als Knopf „🌐 DE“ oben, der die Sprachliste öffnet
- Weitere Sprachen lassen sich einfach hinzufügen: jede Sprache ist eine Datei in js/lang/ (Vorlage en.js) und erscheint automatisch in beiden Auswahllisten; scripts/check-lang.js zeigt fehlende Texte und falsche Platzhalter. Anleitung im README
- Lösungen gehen sprachneutral an Handys und Fernseher (Land als Code, feste Antworten auf Deutsch) – jedes Gerät zeigt sie in seiner Sprache, auch Ländernamen
- Behoben: „und“ zwischen Namen („Anna und Ben“) wurde auf Englisch nicht übersetzt

## 4.6.0 – 10.10.2026
- Sprachauswahl Deutsch / English: in den Einstellungen („Sprache · Language“), bei Mitspielern oben der Umschalter „DE | EN“. Voreinstellung ist die Sprache des Geräts. Jedes Gerät hat seine eigene Sprache – Spielleiter, Mitspieler und Fernseher können unterschiedlich eingestellt sein; Standard-Kategorien, Kartenfelder und feste Antworten (z. B. „Band“, Jahrzehnt) erscheinen jeweils übersetzt. Eigene Kategorien bleiben, wie sie eingegeben wurden; Ländernamen kommen in der Sprache des Spielleiters
- Neue Datei js/i18n.js (Wörterbuch mit ~500 Texten)

## 4.5.2 – 10.10.2026
- Leiste unter der Spielfläche: Antippen der freien Fläche macht nichts mehr – nur die Namen öffnen die Karte des Spielers

## 4.5.1 – 10.10.2026
- Leiste unter der Spielfläche: Namen antippen öffnet direkt die Karte dieses Spielers (mit seinen Markierungen); die freie Fläche daneben öffnet wie bisher das Bingo-Menü

## 4.5.0 – 10.10.2026
- Markieren (Lobby) erst nach der Auflösung – vorher wackelt das Feld mit „Erst nach der Auflösung markieren“, und es leuchtet noch nichts
- Vergessen zu markieren? Läuft schon der nächste Song, kann man für die zuletzt aufgelöste Runde noch ein Feld nachtragen – bis die neue Runde aufgelöst wird. Die Felder leuchten dann, ein Hinweis unter der Karte sagt es dazu. Gilt auch für den Spielleiter, wenn er mitspielt; nicht über eine neue Partie hinweg
- Nach „Nächste Partie starten“ lässt sich die noch angezeigte letzte Runde der alten Partie nicht mehr markieren („Neue Partie – markieren geht ab der nächsten Runde“) – vorher zählte so ein Feld fälschlich in der neuen Partie

## 4.4.0 – 10.10.2026
- Zwei neue Kategorien mit Antwort von MusicBrainz, von Haus aus ausgeschaltet:
  - „Band oder Solo?“ 👥 – Antwort Band, Solo, Orchester oder Chor (mit „· mit Gast“, wenn Spotify weitere Interpreten nennt)
  - „Sänger oder Sängerin?“ 🎙️ – bei Bands, Orchestern und Chören „🤔 … – ihr entscheidet selbst“
- Land, Band/Solo und Sänger/Sängerin kommen aus einer gemeinsamen Künstler-Suche (einmal je Künstler, danach gespeichert)

## 4.3.0 – 10.10.2026
- Neue Kategorie „Aus welchem Land kommt der Künstler?“ 🌍 – die Antwort schlägt die App automatisch bei MusicBrainz nach (erst die Aufnahme, dann den Künstler, damit gleichnamige Bands nicht verwechselt werden). Von Haus aus ausgeschaltet; einschalten unter Einstellungen → Kategorien oder beim Bingo-Einrichten. Auch als Auflösung für eigene Kategorien wählbar („Herkunftsland (automatisch)“)
- Eigene Fragen ohne Daten (z. B. „Aus welchem Film?“): Die Auflösung zeigt jetzt ehrlich „🤔 Ihr entscheidet selbst“ und darunter den Song – statt so zu tun, als wäre „Interpret – Titel“ die Antwort. Die Option heißt jetzt „Keine – ihr entscheidet selbst“

## 4.2.1 – 10.10.2026
- Komplett-Test aller Funktionen (Spielleiter, zwei Mitspieler, Fernseher, mit/ohne Lobby). Behoben:
  - „Nochmal spielen“ und „Neues Spiel“ übernehmen die Partienzahl des laufenden Spiels (vorher konnte daraus „endlos“ werden)
  - Spielende: eine noch offene Kartenwahl der Mitspieler wird geschlossen
  - Statistik „Meiste Tipps“ nennt bei Gleichstand alle

## 4.2.0 – 10.10.2026
- Neu: ★ Joker in der Mitte (Bingo einrichten, bei 3 × 3 und 5 × 5) – das mittlere Feld ist schon frei, Bingo geht schneller. Funktioniert mit und ohne Lobby
- Behoben: Wurde während eines laufenden Bingos eine Kategorie hinzugefügt oder eingeschaltet, konnte eine Runde eine Kategorie ziehen, die auf keiner Karte steht – niemand konnte markieren. Jetzt werden nur Kategorien gezogen, die auf den Karten stehen; ein Hinweis unter Einstellungen → Kategorien erklärt das
- Behoben: Lobby am Vortag vorbereitet und App offen gelassen → das nächtliche Aufräumen konnte sie löschen. Beim Zurückkehren in die App wird sie jetzt mit demselben Code neu angelegt (und sonst als aktiv markiert)

## 4.1.1 – 10.10.2026
- Eigene Kategorien bekommen ein passendes Symbol zur Frage (z. B. „Aus welchem Album?“ → 💿, „Aus welchem Film?“ → 🎬, „Aus welchem Land?“ → 🌍), sonst passend zur Art der Auflösung; nur wenn nichts passt, ein freies Symbol
- Auflösung: die Chips „Jahr … · Original“, „1970er“ und „± 3: …“ sind weg – das Jahr steht schon neben dem Interpreten

## 4.1.0 – 10.10.2026
- Bingo einrichten: Kategorien direkt dort an- und ausschalten (antippen) und eigene Kategorien hinzufügen – ohne Umweg über die Einstellungen
- Tipp: Wer einen abgegebenen Tipp nochmal ändert, gilt wieder als „nicht abgegeben“ – der ✓ verschwindet auch bei den anderen und beim Spielleiter, bis man erneut „Fertig“ drückt bzw. das Feld verlässt

## 4.0.5 – 10.10.2026
- „Bingo beenden“ steht jetzt ganz unten in der Bingo-Übersicht (statt versteckt in den Bingo-Einstellungen)
- Lobby-Code-Feld und Profilbild in den Logo-Farben (Orange → Pink) statt Grün → Pink

## 4.0.4 – 10.10.2026
- Neue Partie (Mitspieler): statt Vorschau-Karte plus eigener Karte (zwei Bingo-Felder untereinander) erst nur „Karte Nr. … behalten“ oder „Neue Karte aussuchen“; beim Aussuchen ersetzt die Vorschau die eigene Karte – es ist immer nur eine Karte zu sehen

## 4.0.3 – 10.10.2026
- Behoben: Findet die App das Originaljahr (MusicBrainz) erst nach der Auflösung, bekamen Handys und Fernseher noch das falsche Jahr als Lösung – jetzt wird es nachgereicht (ebenso ein nachgeladenes Cover für den Fernseher)
- Countdown läuft jetzt auch auf den Handys der Mitspieler mit („Runde 3 · noch 12 s“)
- Leertaste & Co. starten keine neue Runde mehr hinter dem Spielende-Bildschirm
- Spielleiter-Karte: wird ein Bingo wieder abgewählt, verschwindet auch die Bestätigung (wie bei den Mitspielern)
- Texte klarer:
  - „Neues Spiel (Siege zurücksetzen)“ heißt jetzt „Nochmal spielen (Siege auf 0)“ – die Rückfrage behauptete fälschlich neue Karten
  - „Neues Spiel“ sagt dazu, dass mit Lobby auch Siege und Partien zurückgesetzt werden
  - Erklärung der Partien: Karten bleiben, Markierungen werden gelöscht, Karte behalten oder neu wählen
  - „Bingo beenden“ sagt, dass die Mitspieler zur Code-Eingabe zurückkommen
  - Mitspieler: „Lobby verlassen“ statt „Zurück zur Lobby-Auswahl“
- Leere „Karte Nr.“ oben wird beim Beitreten nicht mehr angezeigt

## 4.0.2 – 10.10.2026
- Alte Lobbys werden jetzt täglich automatisch gelöscht (GitHub Action „Alte Lobbys aufräumen“, 24 h ohne Aktivität) – über ein eigenes Firebase-Konto, das nur die Datenbank verwalten darf
- Fehlerbehebungen nach Durchsicht:
  - Mitspieler-Ansicht: mögliche Absturzstelle beseitigt, wenn Firebase Daten sofort aus dem Zwischenspeicher liefert
  - Fernseher zeigt nach „Bingo beenden“ zuverlässig „Das Bingo wurde beendet“
  - Spielende-Bildschirm des Spielleiters aktualisiert sich, wenn nachträglich ein weiterer Sieger bestätigt wird (Unentschieden)
  - „Zurück zur Lobby-Auswahl“ entfernt den Mitspieler aus der Lobby (statt als 💤 stehen zu bleiben)
  - Hinweise bleiben vorne, wenn sich danach ein Menü, eine Rückfrage oder der Tipp im Vollbild öffnet
  - „Bingo beenden“ löscht die Lobby auch nach einem Verbindungsfehler beim Start

## 4.0.1 – 10.10.2026
- Hinweise (z. B. „In dieser Runde zählt nur …“) erscheinen jetzt über geöffneten Menüs statt dahinter – und ihre Knöpfe (z. B. „Prüfen“) lassen sich auch bei offenem Menü antippen
- Fernseher-Ansicht: Text zum Beitreten steht unter dem QR-Code statt über den weißen Rand hinaus

## 4.0.0 – 10.10.2026
- Markieren nach Regeln (Lobby): pro Runde genau ein Feld, und nur eines der aktuellen Kategorie; falsches Feld wackelt mit Hinweis, eigenes Feld lässt sich durch nochmal Antippen korrigieren
- Fernseher-Ansicht (…/?tv=CODE) für einen großen Bildschirm: Runde, Countdown, Auflösung mit Cover, Tipps, Siege, QR-Code zum Beitreten, Spielende – nur anzeigen, nichts steuern. Dezenter Link unten in den Bingo-Einstellungen
- Statistik auf dem Spielende-Bildschirm: gespielte Songs, schnellstes Bingo, meiste Tipps
- Verwaiste Lobbys (24 h ohne Aktivität) werden gelöscht; beim Öffnen einer neuen Lobby werden eigene alte Lobbys aufgeräumt
- Code in Dateien aufgeteilt (css/app.css, js/core.js, spotify.js, game.js, lobby.js, bingo.js, views.js, ui.js) – Logik unverändert

## 3.3.1 – 10.10.2026
- Tipp-Status klarer: leer = nichts, getippt = „noch nicht abgegeben“ (orange), abgegeben = „✓ abgegeben“ (grün)
- Bingo-Meldung bei mehreren Rufen: „Lena, Max und Tom“ statt „Lena und Max und Tom“

## 3.3.0 – 10.10.2026
- Spielfläche: keine Tipp-Zählung mehr neben „Tipp/Überspringen“; die Leiste unten zeigt nur noch Namen, 🏆 Siege und ✓ für „fertig getippt“ (keine Feldanzahl)
- Tipp gilt erst als abgegeben, wenn man „Fertig“ auf der Tastatur drückt oder das Feld verlässt (Anzeige „mit ‚Fertig‘ abgeben“ → „✓ abgegeben“)
- Neue Partie: jeder (auch der Spielleiter) kann seine Karte behalten oder eine neue wählen; die Karten bleiben gleich, nur die Markierungen werden gelöscht
- „Nächste Partie starten“ schließt das Menü
- Jahr wird immer klein neben dem Interpreten angezeigt – beim Spielleiter und auf den Handys der Mitspieler
- Immer genau 2 Tipps pro Runde
- Bingo-Karten: kräftigere Farben, die Felder der aktuellen Kategorie leuchten, die anderen treten zurück
- Spielende-Bildschirm mit Sieger und Siegen bei allen; der Song wird sanft ausgeblendet
- Mitspieler sehen, wenn jemand Bingo ruft oder gewinnt
- Nach „Bingo beenden“ (oder per Knopf nach Spielende) kommen die Mitspieler zurück zur Eingabe von Lobby-Code und Name
- Mehrere gleichzeitige Bingo-Rufe werden gemeinsam geprüft und können alle bestätigt werden
- „BINGO!“- und „Spielende!“-Schriftzug in den Logo-Farben

## 3.2.2 – 10.10.2026
Fehlerbehebungen nach kompletter Code-Durchsicht:
- Übersprungene Runden: Tipps werden jetzt über eine eindeutige Runden-ID zugeordnet – ein Tipp aus einer übersprungenen Runde gilt nicht mehr für die nächste, das Tipp-Feld wird geleert; bei „Rückgängig“ kommt der Tipp zurück
- Rundennummer zählt auch nach 300 Runden korrekt weiter (wichtig für die Partie-Prüfung)
- Platte antippen ohne laufende Runde (z. B. nach dem Neuladen) spielt weiter, statt Verlauf, Siege und Markierungen zu löschen
- Mehrere Gewinner in der letzten Partie bekommen alle ihren Sieg
- Bestätigen eines inzwischen entfernten Spielers gibt einen Hinweis statt eines Sync-Fehlers
- Pause/Play: schlägt der Befehl fehl, zeigt die Platte nicht mehr den falschen Zustand
- Mitspieler: „Bingo bestätigt“-Meldung kommt nach dem Neuladen nicht erneut; gespeicherter Tipp steht nach dem Neuladen wieder im Feld
- Live-Updates der Mitspieler bauen beim Spielleiter nicht mehr die ganze Knopfleiste neu auf (keine verschluckten Klicks)
- „Alle Songs entfernen“ nimmt die Runde auch bei den Mitspielern weg
- Kleinigkeiten: zwei Rückfragen gleichzeitig, Browser-Player nach dem Abmelden

## 3.2.1 – 10.10.2026
- „Bingo prüfen“: Hat die App Bedenken (z. B. nicht genug passende Runden gespielt), gibt es den Knopf „Trotzdem bestätigen“ – mit Rückfrage, ob man wirklich bestätigen möchte

## 3.2.0 – 10.10.2026
- Bingo-Menü neu aufgeteilt: Übersicht (Lobby-Code, Partie-Stand, Mitspieler) mit Unterseiten „Mitspieler einladen“, „Bingo prüfen“, „Meine Karte“ und „Bingo-Einstellungen“; ohne laufendes Bingo führt „Bingo einrichten“ zur Einrichtung, danach direkt zur Einladung
- Tipp löschen: ✕ direkt im Eingabefeld (nur sichtbar, wenn etwas drinsteht)
- „Markierungen löschen“ als richtiger Knopf über der Karte (auch beim Spielleiter)
- Spielleiter wird in der Lobby nie mehr als offline (💤) angezeigt

## 3.1.0 – 10.10.2026
- Spielleiter erscheint in der Lobby, wenn er mitspielt („⭐ Name“): Markierungen, Bingo, Tipps und Siege laufen wie bei allen anderen
- „Meine Karte“ des Spielleiters im neuen Stil: eigene Kartenwahl, kompaktes Tipp-Feld, live synchronisiert
- Kartenwahl: eine Karte groß, „Diese Karte nehmen“ oder „Andere Karte zeigen“ (statt 5 kleiner Karten)
- Tipp-Feld neu: „Groß zeigen“-Knopf direkt neben der Eingabe, Anzeige „✓ abgegeben“

## 3.0.0 – 10.10.2026
- Mehrere Partien pro Lobby: nach einem bestätigten Bingo startet der Spielleiter die nächste Partie (neue Karten für alle), die Siege werden gezählt. Einstellbar: 1, 3, 5, 10 Partien oder endlos; am Ende Siegerehrung
- Kartenwahl beim Beitreten: jeder Mitspieler sucht sich eine von 5 Karten aus (oder lässt sich andere zeigen)
- Tipps live: Tipps werden beim Schreiben automatisch abgegeben. Während der Runde sieht jeder, wer schon getippt hat – nach dem Auflösen sehen alle (auch der Spielleiter) die Tipps, Handys zeigen ist nicht mehr nötig
- „Ich spiele selbst mit“ ist jetzt ein Schalter (Spielleiter-Karte optional)
- Alles auf einen Bildschirm: Platte passt sich der Höhe an, Auflösung auf breiten Bildschirmen zweispaltig, kompakter auf niedrigen Bildschirmen; Mitspieler-Ansicht am Handy kompakter
- iPad: Menü-Knöpfe oben ohne Milchglas, damit die Schrift nicht mehr verschwommen wirkt

## 2.3.1 – 10.10.2026
- Fehler behoben: Das letzte Feld, das zum Bingo führt, wurde in der Lobby nicht gespeichert (nur die Bingo-Meldung kam)
- „Bingo prüfen“: Chip „Nummer“ ersetzt durch „⭐ Spielleiter“ (prüft die eigene Karte des Spielleiters); ohne gewählten Chip wird die eingetippte Kartennummer geprüft, gewählten Chip erneut antippen = abwählen

## 2.3.0 – 10.10.2026
- Schalter „Mit Lobby / Ohne Lobby“ beim Erstellen der Bingo-Karten (ohne Lobby: Karte steckt im QR-Code, kein Internet-Sync)
- Beitreten ohne QR-Code: Seite …/musik-bingo-lobby/join öffnen, Lobby-Code und Namen eingeben
- Leiste auf dem Hauptbildschirm zeigt nur noch die Mitspieler (Lobby-Code steht im Bingo-Menü)

## 2.2.1 – 10.10.2026
- Lautstärke-Regler und Tastatur-Hinweise auf iPhone und iPad ausgeblendet (auch iPad mit Tastatur), nur noch am PC/Laptop

## 2.2.0 – 10.10.2026
- „Link teilen“ heißt jetzt „Link kopieren“ und kopiert den Lobby-Link direkt in die Zwischenablage
- Symbole getauscht: Genaues Jahr 🎯, Jahr ± 3 📅
- Kartennummern sind in einer Lobby jetzt eindeutig (keine zwei Spieler mit derselben Karte)
- Versionsnummer unten in den Einstellungen

## 2.1.0 – 10.10.2026
- Wiedergabe robuster: schnelles Weiterklicken, Browser-Player nach Standby, Spotify-App/Box-Zustand, Geräte- und Moduswechsel
- iPad: größere Platte im Hochformat, größere Touch-Knöpfe, Lautstärke sichtbar, Querformat erlaubt

## 2.0.0 – 10.10.2026
- Bingo-Lobbys mit Firebase: Beitreten per QR-Code mit Namen, Live-Sync von Markierungen, Bingo-Rufen und aktueller Runde
- Bingo-Prüfung anhand der echten Markierungen, Bestätigung aufs Handy
- Punktesystem entfernt

## 1.x
- Ursprüngliches Musik-Bingo (Repo `Ku3rb1s/musik-bingo`)
