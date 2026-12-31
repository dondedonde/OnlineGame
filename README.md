# OnlineGame

Ein browserbasiertes HTML5-Spiel. Zum lokalen Testen `index.html` in einem Browser öffnen.

## Grafiken anpassen

Die Pixelgrafiken liegen in separat geladenen Dateien:

- `assets/scene-assets.js`: Räume, Möbel, Pflanzen und sonstige Szenenobjekte.
- `assets/character-assets.js`: Grundaussehen und richtungsabhängige Darstellung der Figuren.

Änderungen an diesen Dateien benötigen keinen Build-Schritt. Die Seite im Browser neu laden, um sie zu sehen.

## Spielstart und Schwierigkeit

Die Spielerauswahl fragt zuerst die Spielerzahl und anschließend die Eigenschaften jeder Figur einzeln ab. Frisur, Haarfarbe, Bart, Brille und Outfit lassen sich dabei festlegen. Standardmäßig sind die Haare kurz (bei Frauen lang), braun und ohne Bart; die Haarlänge wird nicht separat ausgewählt. Das Rätsel-Level richtet sich nach dem Alter: 0–9 leicht, 10–19 locker, 20–29 mittel, 30–39 schwierig, 40–49 sehr schwierig, 50–59 extrem, 60–69 Profi, 70–79 Experte, 80–89 Meister und ab 90 Legende. Umfang und Abfolge der Aufgaben skalieren mit dem Level; bei Rätsel 6 werden die Wörter in den höheren Leveln länger. Am Rätsel selbst werden Spielername und Level angezeigt, nicht das Alter.

Als Easteregg aktiviert ein Einzelspieler mit dem Namen „René“ das #50runs-Lauf-Thema mit einer Läuferfigur und zehn laufbezogenen Rätseln auf Level 10. Jeder der zehn Räume bringt 5 Runs; zusammen ergeben sie 50 Runs. Die Räume enthalten unter anderem eine Laufschuh-Skulptur, ein Laufband, einen Verpflegungstisch und einen Pokal mit 50-Runs-Emblem. Das Thema ist inspiriert von [50runs.com](https://50runs.com/); das Spiel speichert keine echten Laufeinheiten.
