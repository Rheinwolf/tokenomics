<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Fehlerbehebung

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · **Deutsch** · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](Troubleshooting); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>Die Leiste erscheint nicht

- Prüfe, ob `tokenomics-bar` in der Plugin-Verwaltung von Claude Code installiert und eingeschaltet ist.
- Such im Chat nach einer **grauen Zeile**, die mit `tokenomics-bar` beginnt, zum Beispiel `reload failed: …` oder `hooks module did not load: …`. Sie nennt das Problem. Füge sie bitte in einen [Fehlerbericht](https://github.com/Rheinwolf/tokenomics/issues/new/choose) ein.
- Die Leiste blendet sich aus, solange Claude Code noch keine Zahlen meldet. Schick eine Nachricht, dann erscheint sie.
- Ist der Streifen über dem Eingabefeld eingeklappt, klapp ihn wieder auf.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Die Leiste ist nach einem Claude-Code-Update verschwunden

Tokenomics baut auf der Mod-Schnittstelle von Claude Code auf, die Claude Code als Early Access kennzeichnet: Sie kann sich zwischen Claude-Code-Versionen ohne Ankündigung ändern. Ist die Leiste direkt nach einem Update weg:

- Such nach der oben beschriebenen **grauen Zeile** und füge sie zusammen mit deiner Claude-Code-Version in einen [Fehlerbericht](https://github.com/Rheinwolf/tokenomics/issues/new/choose) ein.
- Aktualisiere Tokenomics (siehe [[Installation|Installation-de]]); vielleicht gibt es schon eine Korrektur.

## <a name="a-command-is-missing-from-the--list"></a>Ein Befehl fehlt in der `/`-Liste

Claude Code liest die Befehlsliste beim Start einer Sitzung ein. Starte eine neue Sitzung. Bis dahin funktionieren dieselben Funktionen mit Leerzeichen: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>Keine 5h- / 7d-Limits

Limits gibt es nur mit Abo und erst nach der ersten Antwort in einer Sitzung. Bei API-Abrechnung werden sie absichtlich weggelassen.

## <a name="no-project-or-branch"></a>Kein Projekt oder Zweig

Der Ordner ist kein git-Repository, git ist nicht installiert, oder du hast in `/tokenomics-setup` bei Projekt + git *Nein* geantwortet.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git fehlt, ist langsam oder der Ordner ist ungewöhnlich

Tokenomics wartet nie auf git und zeigt dafür nie einen Fehler:

- **Git nicht installiert** oder der Ordner ist kein Repository: Projekt, Zweig und geänderte Zeilen werden einfach weggelassen. Der Rest der Leiste funktioniert wie gewohnt.
- **Git ist langsam** (sehr große Repositorys): Jeder git-Befehl wird nach 5 Sekunden gestoppt. Zweig und geänderte Zeilen werden dann bis zur nächsten Aktualisierung weggelassen, die es erneut versucht.
- **Ungewöhnliche Ausgabe** (abgeschnittene Zeilen, seltsame Dateinamen): Zeilen, die Tokenomics nicht lesen kann, werden übersprungen, nie geraten. Dateinamen mit Umlauten oder anderen nicht-englischen Buchstaben erscheinen so, wie sie sind.

## <a name="offline-or-the-ecb-is-unreachable"></a>Offline oder die EZB ist nicht erreichbar

Mit eingeschaltetem EZB-Tageskurs fragt Tokenomics die EZB höchstens einmal pro Tag. Schlägt dieser Download fehl, behält der umgerechnete Wert den letzten Kurs, den er hat; gibt es keinen, werden nur Dollar gezeigt. Nichts blockiert die Leiste. Der nächste Versuch ist am folgenden Tag oder sofort, wenn du `/tokenomics-setup` erneut ausführst.

Die EZB führt etwa 30 Währungen. Für eine, die sie nicht führt, sagt die Einrichtung das am Ende; wähle dann einen festen Kurs.

## <a name="odd-numbers-from-claude-code"></a>Seltsame Zahlen von Claude Code

Negative, fehlende oder ungültige Zahlen werden ausgeblendet, nie als `NaN` oder `-1%` gezeigt. Limits über 100 % bleiben rot mit `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>Die Kosten sehen anders aus als auf meiner Rechnung

Die Zahl ist eine Schätzung auf deinem Rechner zu Listenpreisen. Siehe [[Die Kostenzahl|The-cost-figure-de]].

## <a name="other-chats-still-show-an-old-version"></a>Andere Chats zeigen noch eine alte Version

Claude Code aktualisiert Plugins aus selbst hinzugefügten Marketplaces nur, wenn dafür Auto-Update eingeschaltet ist. Führe das Update-Skript aus, eine Zeile in PowerShell oder einem Terminal, aus [Installation → Aktualisieren](Installation-de#updating), und starte danach die Claude-App neu oder beginne eine neue Sitzung. Die Leiste beginnt mit ihrer Version, so siehst du, welche läuft.

## <a name="my-setup-was-reset-after-an-update"></a>Meine Einrichtung wurde nach einem Update zurückgesetzt

Version 0.11.0 hat den Installationsnamen in `tokenomics-bar` geändert, gespeicherte Einstellungen begannen also einmal neu. Führe `/tokenomics-setup` noch einmal aus.
