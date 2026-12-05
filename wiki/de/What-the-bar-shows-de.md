<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>Was die Leiste zeigt

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · **Deutsch** · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](What-the-bar-shows); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

Von links nach rechts:

| Segment | Beispiel | Hinweise |
|---|---|---|
| Name und Version | `Tokenomics 0.29.0` | immer zuerst |
| Sitzungsdauer | `1h30m` | seit dem Start der Sitzung (eine fortgesetzte Sitzung zählt ab ihrem ersten Start) |
| Kosten oder Wert | `API value this session: $4.37` | siehe [[Die Kostenzahl|The-cost-figure-de]] |
| 5-Stunden-Limit | `5h limit 41% · resets in 1h59m` | nur mit Abo |
| 7-Tage-Limit | `7d limit 17% · resets in 3d11h` | nur mit Abo |
| Kontext | `context 38%` | wie voll das Kontextfenster des Modells ist |
| Modell | `Opus 5.5` | mit eingeschaltetem **Fable-Wochenlimit** und Fable als Modell: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, in den Farben der [[Ampel|Traffic-light-de]]; jedes andere Modell zeigt nur seinen Namen |
| Projekt und git | `my-project · main ✗` | Ordnername, Zweig, `✗` = nicht committete Änderungen |
| Zeilen | `+120 / −30 lines` | nicht committete Zeilen gegenüber dem letzten Commit; pro Datei im Änderungs-Pane (`/tokenomics-changes`) |
| Kosten pro Zeile | `$0.02 / line` | Sitzungskosten geteilt durch die geänderten Zeilen; nur zum Spaß, kein Maß für Qualität |
| Heute | `today $12.40` | was alle Sitzungen auf diesem Computer heute dazugerechnet haben (Kosten oder API-Wert); erscheint, wenn es von den Kosten dieser Sitzung abweicht. Eine Sitzung, die über Mitternacht läuft, rechnet nur dazu, was danach kommt |

Limits und Kontext nutzen die [[Ampel|Traffic-light-de]]. Mit einer in der [[Einrichtung|Setup-de]] gesetzten Kostenwarnung tun es auch die Kosten: `△` beim ersten Betrag, `▲` beim zweiten.

Mit eingeschaltetem **Limit-Hinweis** erscheint ein kurzer Hinweis wie `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` einmal, wenn ein Limit über 75 % steigt, und erst wieder, nachdem dieses Limit zurückgesetzt wurde. Mit eingeschaltetem Fable-Wochenlimit lautet er `▲ Fable 7d limit 78%`.

**Nichts wird geraten.** Liefert Claude Code einen Wert nicht (zum Beispiel Limits bei API-Abrechnung oder den Kontext vor der ersten Antwort), wird das Segment einfach weggelassen.
