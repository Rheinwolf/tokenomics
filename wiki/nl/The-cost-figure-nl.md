<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>Het kostenbedrag

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](The-cost-figure) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](Translations-nl#documentation-and-wiki).

Claude Code berekent altijd wat een sessie kost tegen de API-lijstprijzen, ook met een abonnement. Tokenomics toont dat getal en geeft het een label dat past bij hoe je betaalt.

## <a name="on-a-subscription"></a>Met een abonnement

```
API value this session: $4.37 · covered by subscription
```

Tokenomics weet dat je een abonnement hebt omdat Claude Code limieten van 5 uur of 7 dagen meldt.

Het bedrag is wat deze sessie tegen API-lijstprijzen **zou kosten**. Het wordt **niet** gefactureerd. De prijs van je abonnement wordt niet afgetrokken en het bedrag gaat alleen over deze sessie, dus het is **geen besparing**.

## <a name="on-api-billing"></a>Met API-facturering

```
API cost this session: $4.37
```

Een schatting aan de clientkant tegen lijstprijzen. Je factuur is leidend.

## <a name="a-trailing-"></a>Een `*` aan het eind

`$4.37*` betekent dat een model zonder bekende prijs is berekend met de tarieven van een ander model.

## <a name="second-currency"></a>Tweede valuta

Als je er een hebt ingesteld in de [[setup|Setup-nl]], gebruikt het omgerekende bedrag je vaste koers of, als je die gekozen hebt, de dagelijkse referentiekoers van de Europese Centrale Bank.

Typ `/tokenomics-explain` om deze uitleg in Claude Code te krijgen, in de taal van je setup.
