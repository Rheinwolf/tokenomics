<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Sicherheitsrichtlinie

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · **Deutsch** · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](../../SECURITY.md); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Unterstützte Versionen

Nur das neueste Release bekommt Sicherheitskorrekturen. Bitte aktualisiere vor einer Meldung (siehe *Aktualisieren* in der README).

| Version | Unterstützt |
|---|---|
| das neueste Release | ✅ |
| ältere | ❌ |

## <a name="reporting-a-vulnerability"></a>Eine Schwachstelle melden

**Bitte öffne für Sicherheitsprobleme kein öffentliches Issue.**

Melde es stattdessen vertraulich über GitHub:

1. Öffne den [Security-Tab](https://github.com/Rheinwolf/tokenomics/security) dieses Repositorys.
2. Klick auf **Report a vulnerability**.
3. Beschreibe, was du gefunden hast, wie es sich nachstellen lässt und welche Version du benutzt hast.

Nur du und der Maintainer können die Meldung sehen. Tokenomics ist ein Hobbyprojekt, das eine Person pflegt, Antworten kommen also nach bestem Bemühen: meist innerhalb einer Woche. Sobald eine Korrektur veröffentlicht ist, wirst du in den Release-Notizen genannt, außer du möchtest das nicht.

## <a name="what-counts-as-a-security-issue"></a>Was als Sicherheitsproblem zählt

Zum Beispiel:

- Tokenomics sendet irgendwelche Daten über dich irgendwohin (es ist so gebaut, dass es nichts sendet)
- Tokenomics stellt eine andere Netzwerkanfrage als den Opt-in-Download des EZB-Tageskurses und die Opt-in-Anfrage zum Fable-Wochenlimit, oder stellt eine, obwohl du sie nicht gewählt hast
- Tokenomics führt etwas anderes aus als die drei dokumentierten, nur lesenden git-Befehle
- Tokenomics liest Daten über das hinaus, was die README auflistet, oder speichert sie
- Ein Weg, Tokenomics Code oder Befehle von jemand anderem ausführen zu lassen

Darstellungsfehler, falsche Zahlen oder Übersetzungsfehler sind normale Fehler: Öffne dafür bitte ein normales Issue.

## <a name="security-design"></a>Sicherheitskonzept

Was Tokenomics tut und was nicht, damit du es selbst in `hooks/` prüfen kannst:

- **Standardmäßig kein Netzwerkzugriff.** Keine Telemetrie. Es gibt zwei Anfragen, beide Opt-in: die öffentlichen täglichen Referenzkurse der EZB (`ecb.europa.eu`), höchstens einmal pro Tag (ein fehlgeschlagener Download zählt mit), ohne Daten über dich; und das Fable-Wochenlimit vom Nutzungs-Endpunkt von Anthropic (`api.anthropic.com/api/oauth/usage`), höchstens etwa alle 5 Minuten, nur solange Fable das Modell mit einem Claude-Abo ist. Dafür fügt Claude Code deine Anmeldung selbst hinzu; Tokenomics hält nur ein undurchsichtiges Handle, nie das Token, und sendet nichts über deine Arbeit.
- **Ein Programm, nur lesend.** Es führt nur `git` aus, mit drei festen, nur lesenden Befehlen (`rev-parse`, `status`, `diff --numstat`), lokal im Projektordner, mit 5 Sekunden Zeitlimit. Sie schalten den Dateisystem-Monitor von git, externe Diff-Programme und Textkonverter ab, damit die git-Konfiguration eines Repositorys kein anderes Programm starten kann. Mit *Nein* bei Projekt + git in `/tokenomics-setup` und geschlossenem Änderungs-Pane führt es keinen aus.
- **Minimales Lesen.** Sitzungszahlen aus der Plugin-Schnittstelle von Claude Code; deine letzten Chatnachrichten nur während `/tokenomics-setup`, um deine Sprache zu erraten, nie gespeichert oder gesendet; mit Zustimmung die Fable-Zeile aus Anthropics Nutzungsantwort.
- **Minimales Speichern.** Nur deine Einstellungen, die heutigen Sitzungskosten (zwei Zahlen pro Sitzung, aufbewahrt bis zum Folgetag) und welche Limit-Zeiträume schon gemeldet wurden, und mit Zustimmung der letzte EZB-Kurs, die letzte Fable-Wochenablesung und die Zeit der letzten Fable-Anfrage (gelöscht, wenn du es ausschaltest), im lokalen Plugin-Speicher von Claude Code.
- **Keine Abhängigkeiten.** Keine Pakete von npm oder sonst woher; der gesamte Code liegt in diesem Repository.

Die vollständige Liste steht im Abschnitt **Privacy** der [README](README.md).
