<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Toegankelijkheid

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](../../ACCESSIBILITY.md) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](CONTRIBUTING.md#the-documentation).

Tokenomics moet voor iedereen leesbaar zijn, ook voor mensen met kleurenblindheid of een visuele beperking.

## <a name="what-we-do"></a>Wat we doen

- **Kleur is nooit het enige signaal.** Geel krijgt altijd `△`, rood `▲`, en elke waarde staat er ook als getal (`context 82%`). Het stoplicht werkt ook bij rood-groenkleurenblindheid.
- **Alleen tekst.** De balk is gewone tekst die Claude Code zelf tekent, dus hij volgt je Claude Code-thema (licht of donker), je lettergrootte en elke zoom die je gebruikt.
- **Standaard rustig.** Alleen waarden die op kunnen raken krijgen een kleur; al het andere blijft gedempt. Niets knippert of beweegt.
- **Instelbare hoeveelheid informatie.** `/tokenomics-setup` vraagt elk onderdeel apart, met een uitleg, en `/tokenomics` wisselt naar een compacte balk en terug.
- **Jouw taal voor setup en hulp.** `/tokenomics-setup` en `/tokenomics-explain` zijn beschikbaar in 8 talen; de setup vraagt eerst naar de taal en accepteert elke schrijfwijze van de naam. De documentatie en de wiki zijn beschikbaar in 16 talen, met een talenbalk bovenaan elke pagina.
- **Alleen toetsenbord.** Alles werkt via slash-commando's en het eigen vragenvenster van Claude Code; een muis is niet nodig.

## <a name="supported-environments"></a>Ondersteunde omgevingen

- Desktop-app van Claude Code (tabblad Code) op Windows en macOS
- Claude Code in de terminal

Getest door de beheerder op Windows 11 met de desktop-app, donker thema.

## <a name="known-limitations"></a>Bekende beperkingen

- **Schermlezers:** de balk is gewone tekst, maar hoe die wordt voorgelezen hangt af van Claude Code en je schermlezer. Dat is nog niet getest.
- **De balk zelf is in het Engels** (labels als `context`, `limit`, `resets in`). Alleen de teksten van de setup en de uitleg zijn vertaald.
- **De vertalingen** behalve Engels en Duits zijn nog niet door moedertaalsprekers nagekeken. De vertaalde documenten en wikipagina's zijn met hulp van AI gemaakt; bij verschillen geldt de Engelse tekst.
- **De kleuren** zijn de themakleuren van Claude Code voor succes, waarschuwing en fout; Tokenomics kan ze niet veranderen.

## <a name="reporting-a-barrier"></a>Een drempel melden

Is iets voor jou moeilijk te lezen of te gebruiken, open dan een [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) en beschrijf wat je gebruikt (bijv. schermlezer, hoog contrast, zoom). Toegankelijkheidsproblemen worden als bugs behandeld.
