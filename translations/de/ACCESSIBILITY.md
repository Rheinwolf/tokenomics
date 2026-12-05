<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Barrierefreiheit

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · **Deutsch** · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](../../ACCESSIBILITY.md); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](CONTRIBUTING.md#the-documentation).

Tokenomics soll für alle lesbar sein, auch für Menschen mit Farbsehschwäche oder eingeschränktem Sehvermögen.

## <a name="what-we-do"></a>Was wir tun

- **Farbe ist nie das einzige Signal.** Gelb kommt immer mit `△`, Rot mit `▲`, und jeder Wert steht auch als Zahl da (`context 82%`). Die Ampel funktioniert auch bei Rot-Grün-Schwäche.
- **Nur Text.** Die Leiste ist einfacher Text, den Claude Code selbst zeichnet; sie folgt also deinem Claude-Code-Design (hell oder dunkel), deiner Schriftgröße und jedem Zoom, den du nutzt.
- **Standardmäßig ruhig.** Nur Werte, die ausgehen können, bekommen eine Farbe; alles andere bleibt gedämpft. Nichts blinkt oder bewegt sich.
- **Einstellbare Informationsmenge.** `/tokenomics-setup` fragt jedes Element einzeln ab, mit Erklärung, und `/tokenomics` schaltet auf eine kompakte Leiste und zurück.
- **Deine Sprache für Einrichtung und Hilfe.** `/tokenomics-setup` und `/tokenomics-explain` gibt es in 8 Sprachen; die Einrichtung fragt zuerst danach und versteht jede Schreibweise eines Sprachnamens. Die Dokumentation und das Wiki gibt es in 16 Sprachen, mit einer Sprachleiste oben auf jeder Seite.
- **Nur Tastatur.** Alles funktioniert über Slash-Befehle und den eigenen Fragedialog von Claude Code; eine Maus braucht es nicht.

## <a name="supported-environments"></a>Unterstützte Umgebungen

- Claude-Code-Desktop-App (Code-Tab) unter Windows und macOS
- Claude Code im Terminal

Vom Maintainer getestet unter Windows 11 mit der Desktop-App, dunkles Design.

## <a name="known-limitations"></a>Bekannte Einschränkungen

- **Screenreader:** Die Leiste ist einfacher Text, aber wie sie vorgelesen wird, hängt von Claude Code und deinem Screenreader ab. Das ist noch nicht getestet.
- **Die Leiste selbst ist auf Englisch** (Beschriftungen wie `context`, `limit`, `resets in`). Nur die Einrichtungs- und Erklärtexte sind übersetzt.
- **Übersetzungen** außer Englisch und Deutsch wurden noch nicht von Muttersprachlern geprüft. Die übersetzten Dokumente und Wiki-Seiten entstanden mit KI-Hilfe; weichen sie ab, gilt der englische Text.
- **Farben** sind die Theme-Farben von Claude Code für Erfolg, Warnung und Fehler; Tokenomics kann sie nicht ändern.

## <a name="reporting-a-barrier"></a>Eine Barriere melden

Wenn dir etwas schwer zu lesen oder zu benutzen fällt, öffne bitte ein [Issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) und beschreibe, was du nutzt (z. B. Screenreader, hoher Kontrast, Zoom). Probleme mit der Barrierefreiheit werden als Fehler behandelt.
