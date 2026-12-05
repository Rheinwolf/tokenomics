<!-- translation: Installation ddf8a98085f0293e -->
# Installation

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · **Deutsch** · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](Installation); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Welcher Weg passt zu dir?

| Du nutzt Claude Code … | So installierst du es |
|---|---|
| nur in der **Claude-Desktop-App** (Code-Tab) | [A: Desktop-App](#a-desktop-app) |
| in einem **Terminal** (der Befehl `claude`) | [B: Terminal](#b-terminal), wähle den Bereich **User** |
| in **beidem** | B mit dem Bereich **User** deckt beides ab, oder A in der App |
| für ein **Team-Projekt**, damit alle im Repository es bekommen | [B](#b-terminal) mit dem Bereich **Project** |
| um **an Tokenomics selbst zu arbeiten** | [C: Entwicklung](#c-development) |

Nicht sicher? Öffne PowerShell (Windows) oder Terminal (macOS/Linux) und tipp `claude --version`. Zeigt es eine Version, hast du das Terminal-Werkzeug und kannst B nehmen. Steht da *not recognized* oder *command not found*, nimm A.

## A: Desktop-App

Die Desktop-App hat keinen `/plugin`-Befehl und braucht kein Terminal.

1. Klick auf **+** neben dem Eingabefeld.
2. Wähle **Plugins** → **Add marketplace** und gib `Rheinwolf/tokenomics` ein.
3. Klick neben `tokenomics-bar` auf **Install** (oder **Add plugin**).
4. Tipp `/tokenomics-setup`, um auszuwählen, was die Leiste zeigt.

## B: Terminal

Dafür brauchst du das Kommandozeilen-Werkzeug von Claude Code (`claude`). Zum Installieren folge [Anthropics Einrichtungsanleitung](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C: Entwicklung

Um Tokenomics aus einem Ordner zu starten, während du daran arbeitest:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Details in [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/de/CONTRIBUTING.md).

## <a name="updating"></a>Aktualisieren

Claude Code aktualisiert Plugins aus selbst hinzugefügten Marketplaces nur, wenn für diesen Marketplace Auto-Update eingeschaltet ist; eine Installation kann also auf einer alten Version stehen bleiben. Das Update-Skript bringt jede Tokenomics-Installation auf dem Computer auf die neueste Version: die User-Installation und Project- oder Local-Installationen in ihren eigenen Ordnern. Es führt nur die eigenen Plugin-Befehle von Claude Code aus (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) und sagt klar, wenn sich etwas nicht aktualisieren ließ, zum Beispiel offline. Unter Windows findet es auch die Kopie von Claude Code, die mit der Desktop-App kommt; unter macOS und Linux braucht es den Befehl `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS und Linux (braucht den Befehl `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Lieber erst lesen? Lade [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) oder [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh) herunter, sieh es dir an und starte es mit vollem Pfad, z. B. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` oder `sh ~/Downloads/update.sh`. Starte danach die Claude-App neu oder beginne eine neue Sitzung; die Leiste beginnt mit ihrer Version.

Eine Installation von vor 0.11.0 (Plugin `tokenomics`, Marketplace `tokenomics`) lässt sich nicht direkt aktualisieren; das Skript erkennt sie und zeigt die drei Befehle, die sie ersetzen.

Um künftige Versionen ohne das Skript zu bekommen, schalte in der Plugin-Verwaltung von Claude Code Auto-Update für den Marketplace `rheinwolf` ein (*Turn on auto-update*, in einer Terminal-Sitzung unter `/plugin` → Marketplaces), sofern dein Claude Code das anbietet.

Ohne das Skript: in der Desktop-App über **+** → **Plugins**; im Terminal mit

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Nach der Installation

- Führe `/tokenomics-setup` einmal aus. Deine Auswahl wird gespeichert und gilt in jeder Sitzung und jedem Projekt. Bis dahin ist alles sichtbar und nur USD wird gezeigt.
- Du kannst Tokenomics jederzeit in der Plugin-Verwaltung von Claude Code ausschalten, auch für einzelne Projekte.
- Zum Aktualisieren siehe [Aktualisieren](#updating). Die Leiste beginnt immer mit ihrer Version (`Tokenomics x.y.z`). Alle Versionen: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Häufige Probleme

| Problem | Ursache und Lösung |
|---|---|
| *"claude" is not recognized* / *command not found* | Das Terminal-Werkzeug ist nicht installiert. Nimm [A](#a-desktop-app) oder installiere es über die Einrichtungsanleitung. |
| `/plugin` tut nichts oder ist in der Desktop-App „not available“ | Die Desktop-App hat keinen `/plugin`-Befehl. Nimm das **+**-Menü ([A](#a-desktop-app)). |
| Es kam keine Frage nach dem Bereich | Wahrscheinlich hast du in der Desktop-App installiert oder nur den Marketplace hinzugefügt. Prüfe, ob `tokenomics-bar` unter **+** → **Plugins** als installiert erscheint. |
| Die Leiste erscheint nur in einem Projekt | Sie wurde mit dem Bereich **Project** oder **Local** installiert. Installiere noch einmal mit **User**. |
| Installiert, aber keine Leiste | Siehe [[Fehlerbehebung|Troubleshooting-de]]. |

## <a name="uninstalling"></a>Deinstallieren

Entferne `tokenomics-bar` in der Plugin-Verwaltung von Claude Code. Es bleibt nichts zurück außer deinen gespeicherten Einstellungen im lokalen Plugin-Speicher von Claude Code.
