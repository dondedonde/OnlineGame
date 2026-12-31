# OnlineGame

Ein browserbasiertes HTML5-Spiel. Zum lokalen Testen `index.html` in einem Browser öffnen.

## Grafiken anpassen

Die Pixelgrafiken liegen in separat geladenen Dateien:

- `assets/scene-assets.js`: Räume, Möbel, Pflanzen und sonstige Szenenobjekte.
- `assets/character-assets.js`: Grundaussehen und richtungsabhängige Darstellung der Figuren.

Änderungen an diesen Dateien benötigen keinen Build-Schritt. Die Seite im Browser neu laden, um sie zu sehen.

## Spielstart und Schwierigkeit

Die Spielerauswahl fragt zuerst die Spielerzahl und anschließend die Eigenschaften jeder Figur einzeln ab. Frisur, Haarlänge, Haarfarbe, Bart, Brille und Outfit lassen sich dabei festlegen. Das Rätsel-Level richtet sich nach dem Alter: 0–9 leicht, 10–19 locker, 20–29 mittel, 30–39 schwierig und ab 40 sehr schwierig. Umfang und Abfolge der Aufgaben skalieren mit dem Level; ab 40 kommen die schwierigsten Varianten. Die Spieler sind reihum für die Räume zuständig; Name und Level stehen direkt am jeweiligen Rätsel.

Als Easteregg aktiviert ein Einzelspieler mit dem Namen „René“ das #50runs-Lauf-Thema mit einer Läuferfigur und Rätseln auf Level 5. Das ist inspiriert von [50runs.com](https://50runs.com/); das Spiel speichert keine echten Laufeinheiten.
