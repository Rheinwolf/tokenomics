<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Bei Tokenomics mitmachen

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · **Deutsch** · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](../../CONTRIBUTING.md); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](CONTRIBUTING.md#the-documentation).

Danke, dass du helfen willst! Fehlerberichte, Ideen, Übersetzungen und Code sind alle willkommen.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Einen Fehler melden oder eine Funktion vorschlagen

Öffne ein [Issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) und wähle die passende Vorlage. Gib bitte deine Tokenomics-Version an (die Leiste beginnt mit `Tokenomics x.y.z`).

Sicherheitsprobleme gehen über den vertraulichen Weg in [SECURITY.md](SECURITY.md), nicht über ein öffentliches Issue.

## <a name="translations"></a>Übersetzungen

Die Texte für die Einrichtung und `/tokenomics-explain` stehen in `hooks/lang.ts` und `hooks/explain.ts`. Korrekturen von Muttersprachlern sind besonders willkommen. Eine neue Sprache braucht:

1. einen Eintrag in `LANGS` in `hooks/lang.ts` (Name, Schreibweisen, häufige Wörter, Einrichtungstexte)
2. einen Eintrag in `TEXTS` in `hooks/explain.ts`

Die Leiste selbst bleibt auf Englisch.

### <a name="the-documentation"></a>Die Dokumentation

Die README, diese Datei, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) und das Wiki gibt es in 15 weiteren Sprachen: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski und Nederlands. Sie wurden mit KI-Hilfe übersetzt, und Englisch bleibt die maßgebliche Fassung. Die Übersetzungen der Dokumente liegen in [`translations/`](../../translations), ein Ordner pro Sprache (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) mit denselben Dateinamen wie auf Englisch. Die Wiki-Seiten einer Sprache liegen in `wiki/<code>/` und enden mit ihrem Code, zum Beispiel `FAQ-de`.

- Korrigiere eine Übersetzung mit einem Pull Request, der nur diese Datei ändert.
- Lass die erste Zeile (`<!-- translation: … -->`), die Sprachleiste und die Links, wie sie sind.
- Die erste Zeile enthält eine Prüfsumme des englischen Texts, aus dem die Übersetzung entstanden ist. Ändert sich der englische Text, schlägt `test/translations.test.ts` fehl, bis jede Übersetzung nachgezogen ist; so können sie nicht zurückbleiben. Wenn du ein englisches Dokument oder eine Wiki-Seite änderst, sag es in deinem Pull Request; übersetzen musst du es nicht selbst.
- Issues, Diskussionen und Pull Requests darfst du in deiner eigenen Sprache schreiben.

## <a name="working-on-the-code"></a>Am Code arbeiten

### <a name="setup"></a>Einrichtung

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Für die Prüfungen brauchst du [Node.js](https://nodejs.org/) 22.18 oder neuer. Es gibt keine Pakete zu installieren.

### <a name="checks"></a>Prüfungen

Führe sie vor jedem Pull Request aus:

```
node --test "test/*.test.ts"
```

Für einen Abdeckungsbericht füge `--experimental-test-coverage` hinzu. Dieselben Prüfungen laufen auf GitHub automatisch (Ubuntu und Windows) bei jedem Push und Pull Request; siehe `.github/workflows/ci.yml`. Neue Grenzfälle gehören in `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Regeln, auf die es ankommt

- **Gib `$` nur an Funktionen weiter, die ganz oben in der Datei deklariert sind.** Claude Code verweigert eine Mod, die `$` an eine verschachtelte Funktion gibt, und die alte Version läuft still weiter.
- **Kein neuer Netzwerkzugriff, keine neuen Programme.** Tokenomics sendet nichts über den Nutzer, stellt keine Anfrage außer dem Opt-in-Download des EZB-Tageskurses und der Opt-in-Anfrage zum Fable-Wochenlimit und führt nur die drei dokumentierten, nur lesenden git-Befehle aus. Alles andere braucht einen sehr guten Grund und eine Aktualisierung des Abschnitts Privacy in der README und von SECURITY.md.
- **Reine Logik gehört in `hooks/format.ts`**, damit sie sich mit einfachem Node testen lässt.
- **Fehlende Daten blenden ein Segment aus.** Rate oder erfinde nie einen Wert.
- **Englisch** für Code, Kommentare und die Leiste.

### <a name="versions"></a>Versionen

Releases laufen automatisch. Wenn eine neue Version auf `main` ankommt, führen GitHub Actions die Prüfungen aus, erstellen den Tag `vX.Y.Z` und das Release mit dem Abschnitt dieser Version aus `CHANGELOG.md` als Notizen; fehlt der Abschnitt, schlägt das Release fehl. Sie veröffentlichen die Version außerdem als npm-Paket `@rheinwolf/tokenomics-bar` auf GitHub Packages, zusammen mit jeder veröffentlichten Version, die dort noch fehlt. Ein Push auf `main` ohne neue Version veröffentlicht nichts. Dependabot hält die GitHub Actions aktuell.

Jedes Release ändert die Version an all diesen Stellen, und `test/version.test.ts` prüft, dass sie übereinstimmen:

- `.claude-plugin/plugin.json` und `.claude-plugin/marketplace.json`
- `VERSION` in `hooks/explain.ts`
- die Zeile `**Version x.y.z**` und die Beispielleiste in `README.md`
- die Beispielleiste in `wiki/Home.md` und die erste Zeile in `wiki/What-the-bar-shows.md`
- dieselben Stellen in den Übersetzungen: `translations/*/README.md`, `wiki/*/Home-*.md` und `wiki/*/What-the-bar-shows-*.md`
- ein neuer Eintrag ganz oben in `CHANGELOG.md`

### Wiki

Die Seiten des [Wikis](https://github.com/Rheinwolf/tokenomics/wiki/Home-de) liegen im Ordner `wiki/`, ihre Übersetzungen in `wiki/<code>/`. Bearbeite sie dort, in einem Pull Request wie jede andere Änderung; jeder Push auf `main` kopiert den Ordner ins Wiki und ersetzt, was dort steht, Änderungen im Web-Editor des Wikis halten also nicht.

In einem Pull Request darfst du die Version in Ruhe lassen; der Maintainer setzt sie beim Release.

## Pull Requests

Halte sie klein und auf eine Sache beschränkt, beschreibe, was sich geändert hat und warum, und fülle die Checkliste in der Vorlage aus.

Jede Änderung, auch die des Maintainers, kommt über einen Pull Request als genau ein Commit auf `main`, und jeder zusammengeführte Pull Request wird ein Release mit eigener Versionsnummer.

Mit deinem Beitrag stimmst du zu, dass deine Arbeit unter der [MIT-Lizenz](../../LICENSE) des Projekts veröffentlicht wird, und du hältst dich an den [Verhaltenskodex](CODE_OF_CONDUCT.md).
