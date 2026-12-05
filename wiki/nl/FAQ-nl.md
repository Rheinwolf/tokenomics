<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>Veelgestelde vragen

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · [Italiano](FAQ-it) · [Polski](FAQ-pl) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](FAQ) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](Translations-nl#documentation-and-wiki).

**Kost Tokenomics iets?**
Nee. Het is gratis en open source onder de MIT-licentie, en het roept zelf geen modellen aan.

**Is de „API value” geld dat ik heb bespaard?**
Nee. Het is wat de sessie tegen API-lijstprijzen zou kosten; de prijs van je abonnement wordt niet afgetrokken. Zie [[Het kostenbedrag|The-cost-figure-nl]].

**Waarom is de balk in het Engels?**
Zodat hij voor iedereen hetzelfde leest en kort blijft. De setup, `/tokenomics-explain`, de documentatie en deze wiki zijn vertaald; zie [[Vertalingen|Translations-nl]].

**Staat Tokenomics in de officiële plugindirectory van Anthropic?**
Nog niet. De directory accepteert plugins met eigen code (mods) op dit moment alleen van geverifieerde organisaties. Tokenomics installeer je in plaats daarvan vanuit zijn eigen marketplace op GitHub, zie [[Installatie|Installation-nl]].

**Kan Tokenomics een gewone skill zijn?**
Nee. Een skill is een set tekstinstructies voor Claude. Die kan geen vaste balk tekenen, en Claude zelf ziet de kosten en limieten van de sessie niet. Alleen code die binnen Claude Code draait, kan dat.

**Maakt het Claude Code trager?**
Geen merkbaar effect. Het leest cijfers die Claude Code al heeft en voert drie korte git-commando's uit bij de start van de sessie en na elke beurt.

**Waarom de naam tokenomics-bar?**
De naam `tokenomics` werd al door een andere plugin gebruikt. De balk en de commando's heten nog steeds Tokenomics.
