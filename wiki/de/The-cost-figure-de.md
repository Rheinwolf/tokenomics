<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>Die Kostenzahl

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · **Deutsch** · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Diese Seite wurde mit KI-Hilfe aus dem Englischen übersetzt. Maßgeblich ist die [englische Fassung](The-cost-figure); weicht die Übersetzung ab, gilt das Englische. Verbesserungen sind sehr willkommen: [so hilfst du mit](Translations-de#documentation-and-wiki).

Claude Code berechnet immer, was eine Sitzung zu API-Listenpreisen kostet, auch mit Abo. Tokenomics zeigt diese Zahl und beschriftet sie danach, wie du bezahlst.

## <a name="on-a-subscription"></a>Mit Abo

```
API value this session: $4.37 · covered by subscription
```

Tokenomics weiß, dass du ein Abo hast, weil Claude Code 5-Stunden- oder 7-Tage-Limits meldet.

Die Zahl ist, was diese Sitzung zu API-Listenpreisen kosten **würde**. Sie wird **nicht** berechnet. Dein Abopreis wird nicht abgezogen, und die Zahl gilt nur für diese Sitzung, sie ist also **keine Ersparnis**.

## <a name="on-api-billing"></a>Mit API-Abrechnung

```
API cost this session: $4.37
```

Eine Schätzung auf deinem Rechner zu Listenpreisen. Maßgeblich ist deine Rechnung.

## <a name="a-trailing-"></a>Ein angehängtes `*`

`$4.37*` bedeutet, dass ein Modell ohne bekannten Preis mit den Preisen eines anderen Modells gerechnet wurde.

## <a name="second-currency"></a>Zweite Währung

Hast du in der [[Einrichtung|Setup-de]] eine gewählt, nutzt der umgerechnete Wert deinen festen Kurs oder, wenn du zugestimmt hast, den täglichen Referenzkurs der Europäischen Zentralbank.

Mit `/tokenomics-explain` bekommst du diese Erklärung in Claude Code, in deiner Einrichtungssprache.
