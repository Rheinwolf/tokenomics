<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>Einrichtung

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · **Deutsch** · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](Setup); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

```
/tokenomics-setup
```

Die Einrichtung läuft im eigenen Fragedialog von Claude Code, eine Frage nach der anderen, jede mit einer kurzen Erklärung. Du kannst bei jeder Frage abbrechen; dann ändert sich nichts.

## <a name="language"></a>Sprache

*Which language do you speak?* Englisch wird immer angeboten. Die zweite Option ist die Sprache, die Tokenomics aus deinen letzten Nachrichten erkennt, z. B. `Deutsch (detected)`. Unter **Other** kannst du auch jede Sprache eintippen, auf Englisch oder in deiner eigenen Sprache: `German`, `Deutsch` und `I speak German` funktionieren alle.

Einrichtungs- und Erklärtexte gibt es auf English, Deutsch, Français, Español, Italiano, Polski, Nederlands und Português. Andere Sprachen fallen auf Englisch zurück. Siehe [[Übersetzungen|Translations-de]].

## <a name="one-question-per-item"></a>Eine Frage pro Element

Jedes Element wird einzeln gefragt, mit Beispiel, und mit **Ja** oder **Nein** beantwortet:

| Element | Beispiel | Hinweis |
|---|---|---|
| Nutzungslimits | `5h limit 41%` | 5-Stunden- und 7-Tage-Limit, nur mit Abo, in den Farben der [[Ampel|Traffic-light-de]] |
| Reset-Zeiten | `resets in 1h59m` | hinter jedem Limit |
| Kontext | `context 38%` | wie voll das Kontextfenster ist |
| Modell | `Opus 5.5` | |
| Projekt + git | `my-project · main ✗` | führt drei nur lesende git-Befehle lokal aus; *Nein* führt keinen aus |
| Geänderte Zeilen | `+120 / −30 lines` | nur gefragt, wenn Projekt + git *Ja* ist |
| Kosten pro Zeile | `$0.02 / line` | nur gefragt, wenn geänderte Zeilen *Ja* ist |
| Tagessumme | `today $12.40` | alle Sitzungen heute auf diesem Computer, lokal gespeichert |
| Sitzungsdauer | `1h30m` | |

Die Kostenzahl erscheint immer. Um später eine einzelne Antwort zu ändern, starte die Einrichtung einfach noch einmal.

## <a name="cost-warning"></a>Kostenwarnung

Die Kosten werden beim ersten Betrag gelb `△` und beim zweiten rot `▲`, in USD. Wähle `$10 / $25`, **Keine Warnung**, oder tipp unter **Other** eigene Werte ein: `5/20`, `$5 - $20` oder einen einzelnen Betrag wie `8` (nur gelb).

## <a name="limit-notice"></a>Limit-Hinweis

*Ja* zeigt einen kurzen Hinweis, wenn ein 5h-, 7d- oder Fable-Wochenlimit über 75 % steigt, einmal pro Limit und Reset-Zeitraum. Nur gefragt, wenn Nutzungslimits angezeigt werden.

## <a name="fable-weekly-limit"></a>Fable-Wochenlimit

*Ja* zeigt dein Fable-Wochenlimit hinter dem Modellnamen, z. B. `Fable 5.2 · 7d limit 42%`, nur solange Fable das Modell ist. Claude Code gibt dieses Limit nicht an Plugins weiter, darum fragt Tokenomics Anthropic danach: dieselbe Anfrage, die `/usage` stellt, höchstens etwa alle 5 Minuten, nur mit einem Claude-Abo und nicht im Kompaktmodus, mit deiner Anmeldung, die Claude Code hinzufügt (Tokenomics sieht das Token nie). Siehe [[Datenschutz und Sicherheit|Privacy-and-security-de]]. Nur gefragt, wenn Limits und Modell angezeigt werden; alles außer einem ausdrücklichen *Ja* lässt es aus.

## <a name="second-currency"></a>Zweite Währung

Dollar bleiben immer. Optional kommt EUR, GBP, CHF oder jeder Währungscode dazu, den du eintippst.

## <a name="rate"></a>Kurs

Zwei Möglichkeiten:

- **Täglicher EZB-Kurs (Internet)**: freiwillig (Opt-in). Einmal pro Tag lädt Tokenomics die öffentlichen Referenzkurse der Europäischen Zentralbank (etwa 30 Währungen). Die Leiste zeigt das Datum: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Siehe [[Datenschutz und Sicherheit|Privacy-and-security-de]].
- **Fester Kurs**: Tipp unter **Other** ein, wie viel 1 USD in deiner Währung ist, z. B. `0.92`. Überhaupt kein Internet. Die Leiste zeigt den Kurs: `$4.37 (≈ 4.02 EUR @ 0.92)`.

Hat die EZB keinen Kurs für deine Währung oder bist du offline, wird der umgerechnete Wert weggelassen (der letzte bekannte Kurs des Tages bleibt erhalten).

## <a name="quick-switch"></a>Schnellumschalter

`/tokenomics` schaltet zwischen einer **kompakten** Leiste (Kosten, Limits und Kontext, ohne Reset-Zeiten) und **deiner eigenen Auswahl** aus der Einrichtung um.

## <a name="saved-for-every-session"></a>Gespeichert für jede Sitzung

Deine Auswahl liegt im lokalen Plugin-Speicher von Claude Code und gilt für jede Sitzung. `/tokenomics-reset` geht zurück auf die Standardwerte (alles sichtbar, nur USD, keine Kostenwarnung, Limit-Hinweis an, kein Fable-Wochenlimit) und behält deine Sprache.
