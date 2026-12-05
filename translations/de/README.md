<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Tokenomics-Symbol">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · **Deutsch** · [日本語](../ja/README.md) · [Italiano](../it/README.md) · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](../../README.md); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](CONTRIBUTING.md#the-documentation).

**Version 0.29.0** · MIT-Lizenz · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-de) · [Changelog](../../CHANGELOG.md) · [Sicherheit](SECURITY.md) · [Mitmachen](CONTRIBUTING.md) · [Barrierefreiheit](ACCESSIBILITY.md)

*Token + Economics:* eine ruhige, gut lesbare Leiste über dem Eingabefeld von Claude Code (Desktop-App und Terminal), die zeigt, was die aktuelle Sitzung kostet und wie viel deiner Limits sie verbraucht:

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Early Access:** Tokenomics baut auf der Mod-Schnittstelle von Claude Code auf, die Claude Code selbst als Early Access kennzeichnet: Sie kann sich zwischen Claude-Code-Versionen ohne Ankündigung ändern. Wenn die Leiste nach einem Claude-Code-Update verschwindet, sieh unter [Fehlerbehebung](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-de#the-bar-disappeared-after-a-claude-code-update) nach und [melde es](https://github.com/Rheinwolf/tokenomics/issues/new/choose) bitte.

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>Was sie zeigt

| Segment | Beispiel | Quelle |
|---|---|---|
| Kosten / API-Wert | `API cost this session: $4.37` | `$.session.usage().cost` |
| 5-Stunden-Limit + Reset | `5h limit 41% · resets in 1h59m` | `rateLimits` (nur mit Abo) |
| 7-Tage-Limit + Reset | `7d limit 17% · resets in 3d11h` | `rateLimits` (nur mit Abo) |
| Kontextfüllung | `context 38%` | `context.percent` |
| Modell | `Opus 5.5` | `$.session.model()` |
| Fable-Wochenlimit | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | hinter dem Modellnamen, nur solange Fable das Modell ist; Opt-in, aus Anthropics Nutzungsantwort (siehe [Datenschutz](#privacy)) |
| Projekt · Zweig · nicht committet | `LottoLabor · main ✗` | Projektordner + git |
| Zeilen | `+120 / −30 lines` | nicht committeter git-Diff gegen `HEAD`; pro Datei im [Änderungs-Pane](#changes-pane) |
| Kosten pro Zeile | `$0.02 / line` | Sitzungskosten ÷ geänderte Zeilen |
| Heute | `today $12.40` | was alle Sitzungen auf diesem Computer heute dazugerechnet haben; erscheint, wenn es von den Kosten dieser Sitzung abweicht |
| Dauer | `1h30m` | Startzeit der Sitzung |

Jeder Wert, den die App nicht liefert, wird einfach weggelassen. Nichts wird geraten.

### <a name="traffic-light"></a>Ampel
Farbe ist nie das einzige Signal, es kommt immer ein Symbol dazu:

Limits (5h / 7d und das Fable-Wochenlimit hinter dem Modellnamen) und der Kontext nutzen dieselbe Ampel:

- bis 50 %: grün
- bis 75 %: gelb + `△`
- über 75 %: rot + `▲`

Mit einer **Kostenwarnung** aus `/tokenomics-setup` nutzen auch die Kosten diese Signale: gelb `△` beim ersten Betrag, rot `▲` beim zweiten. Ein **Limit-Hinweis** erscheint einmal, wenn ein Limit über 75 % steigt.

## <a name="the-cost-figure"></a>Die Kostenzahl

Claude Code berechnet die Kosten einer Sitzung immer zu API-Listenpreisen, auch mit Abo. Tokenomics erkennt die Abrechnungsart selbst:

- **Abo** (erkannt daran, dass 5h-/7d-Limitdaten vorhanden sind):
  `API value this session: $4.37 · covered by subscription`
  So viel *würde* die Sitzung zu API-Preisen kosten. Es wird nicht berechnet, dein Abopreis wird **nicht** abgezogen, und es gilt nur für diese Sitzung. Es ist also keine „Ersparnis“.
- **API-Abrechnung:** `API cost this session: $4.37`
  Eine Schätzung auf deinem Rechner. Maßgeblich ist deine Rechnung.
- Ein angehängtes `*` bedeutet, dass ein Modell ohne bekannten Preis mit den Preisen eines anderen Modells gerechnet wurde.

Mit `/tokenomics-explain` bekommst du diese Erklärung direkt in der App.

## <a name="install"></a>Installation

### <a name="which-way-is-right-for-you"></a>Welcher Weg passt zu dir?

| Du nutzt Claude Code … | So installierst du es |
|---|---|
| nur in der **Claude-Desktop-App** (Code-Tab) | [A: Desktop-App](#a-desktop-app) |
| in einem **Terminal** (der Befehl `claude`) | [B: Terminal](#b-terminal), wähle den Bereich **User** |
| in **beidem** | B mit dem Bereich **User** deckt beides ab, oder A in der App |
| für ein **Team-Projekt**, damit alle im Repository es bekommen | [B](#b-terminal) mit dem Bereich **Project** |
| um **an Tokenomics selbst zu arbeiten** | [C: Entwicklung](#c-development) |

### A: Desktop-App

Die Desktop-App hat keinen `/plugin`-Befehl und braucht kein Terminal:

1. Klick auf **+** neben dem Eingabefeld.
2. Wähle **Plugins** → **Add marketplace** und gib `Rheinwolf/tokenomics` ein.
3. Klick neben `tokenomics-bar` auf **Install** (oder **Add plugin**).
4. Tipp `/tokenomics-setup`, um auszuwählen, was die Leiste zeigt.

### B: Terminal

Dafür brauchst du das Kommandozeilen-Werkzeug von Claude Code, also den Befehl `claude`. Wenn dein Terminal *"claude" is not recognized* (oder *command not found*) meldet, ist es nicht installiert: Nimm dann entweder [A](#a-desktop-app) oder installiere es zuerst nach [Anthropics Einrichtungsanleitung](https://code.claude.com/docs/en/setup).

In einer Claude-Code-Sitzung im Terminal:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

oder direkt aus der Shell (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Antworte mit `y`, um den Marketplace hinzuzufügen, und wähle dann einen Bereich:

| Bereich | Wo die Leiste aktiv ist | Gut für |
|---|---|---|
| **User** (empfohlen) | jede Sitzung und jedes Projekt auf diesem Computer, im Terminal und im Code-Tab der Desktop-App | dich selbst |
| **Project** | nur in diesem Projekt, für alle, die das Repository nutzen (gespeichert in den Projekteinstellungen) | Teams |
| **Local** | nur in diesem Projekt, nur für dich | Ausprobieren in einem Projekt |

### <a name="c-development"></a>C: Entwicklung

Um Tokenomics aus einem Ordner zu starten, während du daran arbeitest, siehe [CONTRIBUTING.md](CONTRIBUTING.md):

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Aktualisieren

Claude Code aktualisiert Plugins aus selbst hinzugefügten Marketplaces nur, wenn für diesen Marketplace Auto-Update eingeschaltet ist; eine Installation kann also auf einer alten Version stehen bleiben. Das Update-Skript bringt jede Tokenomics-Installation auf dem Computer auf die neueste Version: die User-Installation und Project- oder Local-Installationen in ihren eigenen Ordnern. Es führt nur die eigenen Plugin-Befehle von Claude Code aus (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) und sagt klar, wenn sich etwas nicht aktualisieren ließ, zum Beispiel offline. Unter Windows findet es auch die Kopie von Claude Code, die mit der Desktop-App kommt; unter macOS und Linux braucht es den Befehl `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS und Linux (braucht den Befehl `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Lieber erst lesen? Lade [`update.ps1`](../../update.ps1) oder [`update.sh`](../../update.sh) herunter, sieh es dir an und starte es mit vollem Pfad, z. B. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` oder `sh ~/Downloads/update.sh`. Starte danach die Claude-App neu oder beginne eine neue Sitzung; die Leiste beginnt mit ihrer Version.

Eine Installation von vor 0.11.0 (Plugin `tokenomics`, Marketplace `tokenomics`) lässt sich nicht direkt aktualisieren; das Skript erkennt sie und zeigt die drei Befehle, die sie ersetzen.

Um künftige Versionen ohne das Skript zu bekommen, schalte in der Plugin-Verwaltung von Claude Code Auto-Update für den Marketplace `rheinwolf` ein (*Turn on auto-update*, in einer Terminal-Sitzung unter `/plugin` → Marketplaces), sofern dein Claude Code das anbietet.

Ohne das Skript: in der Desktop-App über **+** → **Plugins**; im Terminal mit

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Nach der Installation

- Deine Einstellungen (Sprache, welche Elemente erscheinen, Währung) werden einmal gespeichert und gelten in jeder Sitzung und jedem Projekt.
- Du kannst Tokenomics jederzeit in der Plugin-Verwaltung von Claude Code ausschalten, auch für einzelne Projekte.
- Zum Aktualisieren siehe [Aktualisieren](#updating). Die Leiste beginnt immer mit ihrer Version, `Tokenomics x.y.z`.

Jede Version erscheint außerdem auf GitHub Packages als npm-Paket `@rheinwolf/tokenomics-bar` (siehe *Packages* auf der Repository-Seite), als Archiv dieser Version. Claude Code installiert Plugins nicht von dort, nimm also einen der Wege oben.

## <a name="setup"></a>Einrichtung

Tipp nach der Installation:

```
/tokenomics-setup
```

Eine kurze geführte Einrichtung öffnet sich im Fragedialog von Claude und fragt Schritt für Schritt:

0. **Sprache**: Englisch wird immer angeboten, dazu die Sprache, die aus deinen letzten Nachrichten erkannt wurde. Du kannst auch jede Sprache eintippen, auf Englisch oder in deiner eigenen Sprache („German“ oder „Deutsch“). Einrichtungstexte gibt es auf English, Deutsch, Français, Español, Italiano, Polski, Nederlands und Português; andere Sprachen fallen auf Englisch zurück.
1. **Eine Frage pro Element, jede mit kurzer Erklärung**, beantwortet mit *Ja* oder *Nein*:
   - Nutzungslimits (5h / 7d)
   - Reset-Zeiten (`resets in 1h59m`)
   - Kontextfüllung
   - Modell
   - Projekt + git-Zweig
   - geänderte Zeilen (`+120 / −30 lines`), nur gefragt, wenn Projekt + git *Ja* ist
   - Kosten pro geänderter Zeile (`$0.02 / line`), nur gefragt, wenn geänderte Zeilen *Ja* ist
   - Tagessumme (`today $12.40`), alle Sitzungen heute auf diesem Computer
   - Sitzungsdauer

   Die Kostenzahl erscheint immer.
2. **Kostenwarnung**: Die Kosten werden bei zwei Beträgen in USD gelb `△` und rot `▲`. Vorschlag `$10 / $25`, *Keine Warnung* oder eigene Werte eintippen (z. B. `5/20`).
3. **Limit-Hinweis**: ein kurzer Hinweis, wenn ein 5h-, 7d- oder Fable-Wochenlimit über 75 % steigt, einmal pro Limit und Reset-Zeitraum. Nur gefragt, wenn Limits angezeigt werden.
4. **Fable-Wochenlimit** (Opt-in): zeigt `7d limit 42%` hinter dem Modellnamen, solange du Fable nutzt. Braucht eine kleine Anfrage an Anthropic, siehe [Datenschutz](#privacy). Nur gefragt, wenn Limits und Modell angezeigt werden; nur ein ausdrückliches *Ja* schaltet es ein.
5. **Zweite Währung** (optional): z. B. EUR, GBP, CHF oder jeder Code, den du eintippst
6. **Kurs** für diese Währung: entweder ein **fester Kurs**, den du eintippst (z. B. `0.92`), oder, als Opt-in, der **tägliche Referenzkurs der Europäischen Zentralbank** (eine Anfrage pro Tag an ecb.europa.eu, siehe [Datenschutz](#privacy)). Neben dem umgerechneten Wert stehen der Kurs oder `ECB <date>`.

Deine Auswahl wird gespeichert und gilt für jede Sitzung. Bis du die Einrichtung startest, ist alles sichtbar und nur USD wird gezeigt.

### <a name="commands"></a>Befehle

| Befehl | Was er tut |
|---|---|
| `/tokenomics-setup` | geführte Einrichtung (auch `/tokenomics setup`) |
| `/tokenomics` | Schnellumschalter: kompakt (Kosten, Limits, Kontext) ↔ deine eigene Auswahl |
| `/tokenomics compact` · `full` | direkt zu kompakt oder zurück zu deiner Auswahl |
| `/tokenomics-explain` | erklärt die Kostenzahl |
| `/tokenomics-changes` | öffnet oder schließt das [Änderungs-Pane](#changes-pane) |
| `/tokenomics-reset` | zurück auf die Standardwerte (behält deine Einrichtungssprache) |

### <a name="changes-pane"></a>Änderungs-Pane

`/tokenomics-changes` öffnet neben dem Chat ein Pane, das jede seit dem letzten Commit geänderte Datei auflistet, mit hinzugefügten und entfernten Zeilen pro Datei, neue Dateien mit `new` markiert und die Summe oben. Es aktualisiert sich nach jedem Turn und merkt sich, ob es offen war. Führe den Befehl noch einmal aus, um es zu schließen.

## <a name="privacy"></a>Datenschutz

**Tokenomics sendet nichts über dich irgendwohin** und hat keine Telemetrie. Standardmäßig macht es **überhaupt keine Netzwerkanfragen**; alles bleibt auf deinem Computer.

Es gibt zwei Ausnahmen, beide **Opt-in**. Die erste: Wenn du in `/tokenomics-setup` *Täglicher EZB-Kurs* wählst, lädt Tokenomics höchstens einmal pro Tag die öffentlichen Referenzkurse der Europäischen Zentralbank von `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Das ist ein einfacher Download einer öffentlichen Datei: kein Konto, kein Schlüssel, keine Daten über dich in der Anfrage (der Server der EZB sieht deine IP-Adresse, wie jede Website). Das Ergebnis wird für den Tag im lokalen Plugin-Speicher von Claude Code zwischengespeichert. Ein fehlgeschlagener Download (kein Internet oder eine Währung, die die EZB nicht führt) zählt ebenfalls als Anfrage dieses Tages; der nächste Versuch ist am folgenden Tag oder wenn du `/tokenomics-setup` erneut ausführst. Mit einem festen Kurs oder nur USD wird nie eine Anfrage gestellt. Fehlt ein Wert oder schlägt ein Aufruf fehl, wird das Segment ausgeblendet und die App nie gestört.

**Zweite Ausnahme, ebenfalls Opt-in:** Wenn du in `/tokenomics-setup` beim **Fable-Wochenlimit** *Ja* wählst, fragt Tokenomics Anthropic danach, weil Claude Code dieses Limit nicht an Plugins weitergibt. Es ist dieselbe nur lesende Anfrage, die Claude Code für `/usage` stellt: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. Claude Code fügt deine Anmeldung selbst hinzu; Tokenomics hält nur ein undurchsichtiges Handle (`$.session.authorize()`) und sieht dein Token nie. Die Anfrage enthält nichts über deine Arbeit, und von der Antwort wird nur die Fable-Zeile behalten. Eine Anfrage gibt es nur, solange Fable das Modell ist und das Modell angezeigt wird (Limits und Modell eingeschaltet, nicht im Kompaktmodus), nur mit einem Claude-Abo (bei dem Claude Code die 5h-/7d-Limits meldet) mit Bearer-Anmeldung und nur nach einem beendeten Turn, beim Sitzungsstart oder wenn du `/tokenomics-setup` mit *Ja* abschließt (sofern der Timer es erlaubt), nie während du nichts tust. Alle Sitzungen teilen sich einen 5-Minuten-Timer, es gibt also höchstens etwa eine Anfrage alle 5 Minuten; eine fehlgeschlagene Anfrage wird nicht früher wiederholt. Ausschalten in einer Sitzung stoppt es in allen, und eine Antwort, die nach dem Ausschalten eintrifft, wird verworfen. Ist `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` gesetzt, lehnt Claude Code die Anfrage ab.

### <a name="what-it-reads"></a>Was es liest

| Daten | Wozu | Wie |
|---|---|---|
| Sitzungskosten, 5h-/7d-Limits, Kontextfüllung, Startzeit | die Zahlen der Leiste | `$.session.usage()`, lokal in Claude Code |
| Modellname | das Modell-Segment | `$.session.model()` |
| Fable-Wochenlimit (Opt-in) | `7d limit 42%` hinter dem Modellnamen | Anthropics Nutzungsantwort (`limits`, die `weekly_scoped`-Zeile für Fable), siehe oben |
| Projektordner | sein Name für das Projekt-Segment | `$.session.root()` |
| Git-Zweig und nicht committete Änderungen | das Segment `project · branch ✗` und `+/− lines` | drei nur lesende git-Befehle, lokal im Projektordner ausgeführt, unten aufgelistet |
| Deine letzten Chatnachrichten (nur Text) | **nur während `/tokenomics-setup`**, um deine Sprache für die vorausgewählte Option zu erraten; lokal gezählt, nie gespeichert oder gesendet | `$.session.messages()` |

### <a name="programs-it-runs"></a>Welche Programme es startet

Tokenomics startet genau ein Programm: **`git`**, und nur diese drei nur lesenden Befehle, als fester Text in `hooks/register.ts` (Funktion `refreshRepo`):

| Befehl | Wozu |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | der Name des aktuellen Zweigs (z. B. `main`) |
| `git status --porcelain --untracked-files=all` | ob es nicht committete Änderungen gibt (das `✗`), und die neuen Dateien für das Änderungs-Pane |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | wie viele Zeilen hinzugefügt und entfernt wurden, pro Datei (`+120 / −30 lines` und das Änderungs-Pane) |

Jeder beginnt mit `git -c core.quotePath=false -c core.fsmonitor=false`. Die erste Einstellung lässt git Dateinamen mit Umlauten und anderen nicht-englischen Buchstaben so ausgeben, wie sie sind. Die zweite verhindert zusammen mit `--no-ext-diff` und `--no-textconv`, dass git Hilfsprogramme startet, die die git-Konfiguration eines Repositorys benennen könnte.

- Sie laufen im Projektordner der aktuellen Sitzung, beim Sitzungsstart und nach jedem Turn, mit 5 Sekunden Zeitlimit.
- Sie lesen nur. Sie ändern nichts, kontaktieren keinen Server (kein `fetch`, `pull` oder `push`), und ihre Ausgabe dient nur zum Zeichnen der Leiste.
- Ist git nicht installiert oder der Ordner kein git-Repository, zeigt das Projekt-Segment einfach den Ordnernamen.
- Um sie ganz zu vermeiden, antworte in `/tokenomics-setup` bei **Projekt + git** mit *Nein* und lass das Änderungs-Pane geschlossen.

### <a name="what-it-stores"></a>Was es speichert

Nur deine Einstellungen (Sprache, welche Elemente erscheinen, Kompaktschalter, Kostenwarnung, Limit-Hinweis, Währung und Kurs, ob das Änderungs-Pane offen ist, Fable-Wochenlimit an oder aus), die heutigen Sitzungskosten für die Tagessumme (zwei Zahlen pro Sitzung: was sie heute dazugerechnet hat und ihre bisherige Summe; aufbewahrt bis zum Folgetag), welche Limit-Zeiträume schon gemeldet wurden und, falls du zugestimmt hast, den Tageskurs der EZB für deine Währung und die letzte Fable-Wochenablesung (Prozent und Reset-Zeit); nach deiner Zustimmung außerdem die Zeit der letzten Fable-Anfrage mit einer zufälligen Claim-Id (der gemeinsame 5-Minuten-Timer), gelöscht, wenn du es ausschaltest. Alles im lokalen Plugin-Speicher von Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>Was jeder Hook tut

| Hook | Was er tut |
|---|---|
| `session.start` | registriert die fünf `/tokenomics…`-Befehle, lädt deine gespeicherte Einrichtung, liest die git-Infos, holt den täglichen EZB-Kurs, falls du zugestimmt hast, lädt die letzte Fable-Wochenablesung und fragt, falls du zugestimmt hast und es fällig ist, eine neue an, öffnet das Änderungs-Pane wieder, wenn es offen war |
| `command.run` | beantwortet nur die fünf `/tokenomics…`-Befehle; andere Befehle fasst er nicht an |
| `session.measure` | zeichnet die Leiste neu, wenn sich Kosten, Limits oder Kontext ändern |
| `turn.complete` | aktualisiert nach jedem Turn die git-Infos (und, falls zugestimmt, den EZB-Tageskurs und, höchstens alle 5 Minuten, solange Fable das Modell ist, das Fable-Wochenlimit) und zeichnet die Leiste neu |
| `ui.render` (`AbovePrompt`) | zeichnet die Leiste über dem Eingabefeld |
| `ui.render` (`Pane`) | zeichnet das Änderungs-Pane (`/tokenomics-changes`) |

Tokenomics nutzt kein anderes Plugin und ruft nichts außerhalb der eigenen Plugin-Schnittstelle von Claude Code auf.

Ein Sicherheitsproblem gefunden? Bitte melde es vertraulich, siehe [SECURITY.md](SECURITY.md).

## <a name="development"></a>Entwicklung

```
node --test "test/*.test.ts"
```

führt jede Prüfung in `test/` mit dem eingebauten Testrunner von Node aus: den Formatierer gegen Beispieldaten (Abo, API-Abrechnung, fehlende Werte, Windows-Pfade), Grenzfälle (kaputte git-Ausgabe, NaN- und negative Werte, Limits über 100 %, Unicode-Namen, unvollständige EZB-Daten), die Übersetzungen, eine Syntaxprüfung und die Versionsprüfung. GitHub Actions führt dasselbe bei jedem Push und Pull Request auf Ubuntu und Windows aus (siehe `.github/workflows/ci.yml`).

## <a name="contributing"></a>Mitmachen

Fehlerberichte, Ideen und Übersetzungen sind willkommen: siehe [CONTRIBUTING.md](CONTRIBUTING.md) und den [Verhaltenskodex](CODE_OF_CONDUCT.md). Diese README, die anderen Dokumente und das Wiki gibt es außerdem in 15 weiteren Sprachen (die Links oben); sie wurden mit KI-Hilfe übersetzt, und Englisch bleibt die maßgebliche Fassung. Wie Tokenomics mit Farbsehschwäche und anderen Bedürfnissen umgeht, steht in [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Lizenz

MIT, siehe [LICENSE](../../LICENSE).
