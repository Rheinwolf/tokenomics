<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Datenschutz und Sicherheit

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · **Deutsch** · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](Privacy-and-security); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

**Tokenomics sendet nichts über dich irgendwohin.** Keine Telemetrie. Standardmäßig überhaupt keine Netzwerkanfragen.

## <a name="the-two-network-requests-both-opt-in"></a>Die zwei Netzwerkanfragen (beide Opt-in)

### <a name="daily-ecb-rate"></a>EZB-Tageskurs

Nur wenn du in `/tokenomics-setup` *Daily ECB rate* wählst: Höchstens einmal pro Tag lädt Tokenomics die öffentlichen Referenzkurse der Europäischen Zentralbank von `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Kein Konto, kein Schlüssel, keine Daten über dich in der Anfrage (der Server der EZB sieht deine IP-Adresse, wie jede Website). Das Ergebnis wird für den Tag zwischengespeichert. Ein fehlgeschlagener Download (kein Internet oder eine Währung, die die EZB nicht führt) zählt ebenfalls als Anfrage dieses Tages. Mit einem festen Kurs oder nur USD gibt es keine Anfrage.

### <a name="fable-weekly-limit"></a>Fable-Wochenlimit

Nur wenn du in `/tokenomics-setup` beim Fable-Wochenlimit *Ja* antwortest. Claude Code gibt dieses Limit nicht an Plugins weiter, darum fragt Tokenomics Anthropic danach, mit derselben nur lesenden Anfrage, die Claude Code für `/usage` stellt: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- Claude Code fügt deine Anmeldung selbst hinzu. Tokenomics hält nur ein undurchsichtiges Handle und sieht dein Token nie.
- Die Anfrage enthält nichts über deine Arbeit. Von der Antwort wird nur die Fable-Zeile (Prozent und Reset-Zeit) behalten.
- Nur solange Fable das Modell ist und das Modell angezeigt wird (Limits und Modell eingeschaltet, nicht im Kompaktmodus), nur mit einem Claude-Abo (bei dem Claude Code die 5h-/7d-Limits meldet) mit Bearer-Anmeldung.
- Nur nach einem beendeten Turn, beim Sitzungsstart oder wenn du `/tokenomics-setup` mit *Ja* abschließt (sofern der Timer es erlaubt), nie während du nichts tust. Alle Sitzungen teilen sich einen 5-Minuten-Timer, es gibt also höchstens etwa eine Anfrage alle 5 Minuten. Eine fehlgeschlagene Anfrage wird nicht früher wiederholt.
- Ausschalten in einer Sitzung stoppt es in allen; eine Antwort, die danach eintrifft, wird verworfen.
- Ist `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` gesetzt, lehnt Claude Code die Anfrage ab.

## <a name="what-it-reads"></a>Was es liest

- Sitzungszahlen aus der Plugin-Schnittstelle von Claude Code: Kosten, Limits, Kontext, Startzeit, Modell, Projektordner
- Deine letzten Chatnachrichten, **nur während `/tokenomics-setup`**, um deine Sprache zu erraten; lokal gezählt, nie gespeichert oder gesendet
- Wenn du dem Fable-Wochenlimit zugestimmt hast: Anthropics Nutzungsantwort, von der nur die Fable-Zeile behalten wird

## <a name="the-only-program-it-runs"></a>Das einzige Programm, das es startet

`git`, mit drei festen, nur lesenden Befehlen in deinem Projektordner (5 Sekunden Zeitlimit):

| Befehl | Wofür |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | Name des Zweigs |
| `git status --porcelain --untracked-files=all` | das `✗` für nicht committete Änderungen, neue Dateien für das Änderungs-Pane |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Jeder beginnt mit `git -c core.quotePath=false -c core.fsmonitor=false`: Dateinamen mit nicht-englischen Buchstaben werden so ausgegeben, wie sie sind, und git startet kein Hilfsprogramm, das die git-Konfiguration eines Repositorys benennen könnte.

Sie ändern nichts und kontaktieren keinen Server. Antworte in `/tokenomics-setup` bei Projekt + git mit *Nein* und lass das Änderungs-Pane geschlossen, dann läuft keiner davon.

## <a name="what-it-stores"></a>Was es speichert

Im lokalen Plugin-Speicher von Claude Code, nur auf deinem Computer:

- deine Einstellungen
- die heutigen Sitzungskosten für die Tagessumme: zwei Zahlen pro Sitzung (was sie heute dazugerechnet hat und ihre bisherige Summe), nach ihrer Startzeit geordnet, aufbewahrt bis zum Folgetag
- welche Limit-Zeiträume schon gemeldet wurden, damit der Limit-Hinweis nur einmal erscheint
- falls du zugestimmt hast, den EZB-Tageskurs für deine Währung
- falls du zugestimmt hast, die letzte Fable-Wochenablesung (Prozent und Reset-Zeit) und die Zeit der letzten Fable-Anfrage (der gemeinsame 5-Minuten-Timer), gelöscht, wenn du es ausschaltest

## <a name="reporting-a-security-problem"></a>Ein Sicherheitsproblem melden

Vertraulich über den [Security-Tab](https://github.com/Rheinwolf/tokenomics/security) des Repositorys → **Report a vulnerability**. Details in [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/de/SECURITY.md).
