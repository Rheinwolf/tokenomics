<!-- translation: FAQ 32a4ad001c5b3d21 -->
# FAQ

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · **Deutsch** · [日本語](FAQ-ja) · [Italiano](FAQ-it) · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](FAQ); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

**Kostet Tokenomics etwas?**
Nein. Es ist kostenlos und Open Source unter der MIT-Lizenz, und es stellt keine eigenen Modellaufrufe.

**Ist der „API value“ Geld, das ich gespart habe?**
Nein. Es ist, was die Sitzung zu API-Listenpreisen kosten würde; dein Abopreis wird nicht abgezogen. Siehe [[Die Kostenzahl|The-cost-figure-de]].

**Warum ist die Leiste auf Englisch?**
Damit sie für alle gleich lesbar und kurz bleibt. Die Einrichtung, `/tokenomics-explain`, die Dokumentation und dieses Wiki sind übersetzt; siehe [[Übersetzungen|Translations-de]].

**Ist Tokenomics im offiziellen Plugin-Verzeichnis von Anthropic?**
Noch nicht. Das Verzeichnis nimmt Plugins mit eigenem Code (Mods) derzeit nur von verifizierten Organisationen an. Tokenomics wird stattdessen aus seinem eigenen GitHub-Marketplace installiert, siehe [[Installation|Installation-de]].

**Könnte Tokenomics stattdessen ein einfacher Skill sein?**
Nein. Ein Skill ist eine Textanleitung für Claude. Er kann keine dauerhafte Leiste zeichnen, und Claude selbst sieht weder die Kosten noch die Limits der Sitzung. Das kann nur Code, der in Claude Code läuft.

**Macht es Claude Code langsamer?**
Nicht spürbar. Es liest Zahlen, die Claude Code schon hat, und führt beim Sitzungsstart und nach jedem Turn drei kurze git-Befehle aus.

**Warum der Name tokenomics-bar?**
Der Name `tokenomics` war schon von einem anderen Plugin belegt. Die Leiste und die Befehle heißen trotzdem Tokenomics.
