<!-- translation: Traffic-light 06abfbdc59dbbdee -->
# <a name="traffic-light"></a>Ampel

<!-- languages -->
[English](Traffic-light) · [简体中文](Traffic-light-zh-Hans) · [हिन्दी](Traffic-light-hi) · [Español](Traffic-light-es) · [العربية](Traffic-light-ar) · [Français](Traffic-light-fr) · [বাংলা](Traffic-light-bn) · [Português](Traffic-light-pt) · [Русский](Traffic-light-ru) · [Bahasa Indonesia](Traffic-light-id) · [اردو](Traffic-light-ur) · **Deutsch** · [日本語](Traffic-light-ja) · [Italiano](Traffic-light-it) · [Polski](Traffic-light-pl) · [Nederlands](Traffic-light-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](Traffic-light); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

Das 5-Stunden-Limit, das 7-Tage-Limit, das Fable-Wochenlimit (hinter dem Modellnamen, falls eingeschaltet) und die Kontextfüllung nutzen dieselben Schwellen:

| Verbraucht | Farbe | Symbol |
|---|---|---|
| bis 50 % | grün | keins |
| 50 – 75 % | gelb | `△` |
| über 75 % | rot | `▲` |

Farbe ist nie das einzige Signal: Gelb und Rot haben immer ein Symbol, und jeder Wert steht als Zahl da. Das funktioniert auch bei Rot-Grün-Schwäche. Alles, was nicht ausgehen kann (Kosten, Modell, Projekt, Zeit), bleibt gedämpft; das Modell nimmt nur dann die Farbe des Fable-Wochenlimits an, wenn es dieses trägt.

Die Farben sind die eigenen Theme-Farben von Claude Code für Erfolg, Warnung und Fehler, sie folgen also deinem hellen oder dunklen Design. Mehr in [ACCESSIBILITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/de/ACCESSIBILITY.md).
