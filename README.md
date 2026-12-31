# OnlineGame von DondeDonde

Ein browserbasiertes HTML5-Spiel. Zum lokalen Testen `index.html` in einem Browser öffnen.

## Grafiken anpassen

Die Pixelgrafiken liegen in separat geladenen Dateien:

- `assets/scene-assets.js`: Räume, Möbel, Pflanzen und sonstige Szenenobjekte.
- `assets/character-assets.js`: Grundaussehen und richtungsabhängige Darstellung der Figuren.

Änderungen an diesen Dateien benötigen keinen Build-Schritt. Die Seite im Browser neu laden, um sie zu sehen.

## Spielstart und Schwierigkeit

Die Spielerauswahl fragt zuerst die Spielerzahl und anschließend die Eigenschaften jeder Figur einzeln ab. Frisur, Haarfarbe, Bart, Brille und Outfit lassen sich dabei festlegen. Standardmäßig sind die Haare für alle Figuren kurz, braun und ohne Bart; die Haarlänge wird nicht separat ausgewählt. Das Spieler-Level steigt alle fünf Jahre: 0–4 leicht, 5–9 locker, 10–14 mittel, 15–19 schwierig, 20–24 sehr schwierig, 25–29 extrem, 30–34 Profi, 35–39 Experte, 40–44 Meister und ab 45 Level 10 (Legende). Normale Rätsel sind auf Level 9 begrenzt; Level 10 als höchste Rätselschwierigkeit gibt es nur im Easteregg. Umfang und Abfolge der Aufgaben skalieren mit dem Level; bei Rätsel 6 werden die Wörter in den höheren Leveln länger. Am Rätsel selbst werden Spielername und Level angezeigt, nicht das Alter.

Im Rätsel-Fenster lässt sich die Schwierigkeit mit „−“ und „+“ für jedes Rätsel einzeln anpassen. Ein Wechsel erzeugt die Aufgabe auf der neuen Stufe neu; die gewählte Stufe bleibt für diesen Raum bis zum Spielneustart erhalten.

Als Easteregg aktiviert ein Einzelspieler mit dem Namen „René“ das #50runs-Lauf-Thema mit einer Läuferfigur und zehn laufbezogenen Rätseln auf Level 10. Jeder der zehn Räume bringt 5 Runs; zusammen ergeben sie 50 Runs. Die Räume enthalten unter anderem eine Laufschuh-Skulptur, ein Laufband, einen Verpflegungstisch und einen Pokal mit 50-Runs-Emblem. Das Thema ist inspiriert von [50runs.com](https://50runs.com/); das Spiel speichert keine echten Laufeinheiten.

Als weiteres Einzelspieler-Easteregg aktiviert der Name „Peter“ die Roboter-Villa. Peter spielt dabei als humanoider Roboter; in allen zwölf Räumen stehen humanoide Roboter, Quadrupeds, Staubsauger- und mobile Roboter. Die Rätsel werden als Robotik-Stationen mit Energiekristallen präsentiert.
