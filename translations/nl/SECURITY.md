<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Beveiligingsbeleid

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](../../SECURITY.md) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Ondersteunde versies

Alleen de nieuwste release krijgt beveiligingsfixes. Werk bij voordat je iets meldt (zie *Bijwerken* in de README).

| Versie | Ondersteund |
|---|---|
| nieuwste release | ✅ |
| oudere | ❌ |

## <a name="reporting-a-vulnerability"></a>Een kwetsbaarheid melden

**Open geen openbaar issue voor beveiligingsproblemen.**

Meld ze in plaats daarvan privé via GitHub:

1. Open het [tabblad Security](https://github.com/Rheinwolf/tokenomics/security) van deze repository.
2. Klik op **Report a vulnerability**.
3. Beschrijf wat je hebt gevonden, hoe je het kunt reproduceren en welke versie je gebruikte.

Alleen jij en de beheerder kunnen de melding zien. Tokenomics is een hobbyproject dat door één persoon wordt onderhouden, dus antwoorden komen naar beste kunnen: meestal binnen een week. Wordt er een fix uitgebracht, dan word je genoemd in de releasenotities, tenzij je dat liever niet hebt.

## <a name="what-counts-as-a-security-issue"></a>Wat telt als beveiligingsprobleem

Bijvoorbeeld:

- Tokenomics stuurt ergens gegevens over jou naartoe (het is ontworpen om niets te versturen)
- Tokenomics doet een ander netwerkverzoek dan de optionele dagelijkse ECB-download en het optionele verzoek voor de wekelijkse Fable-limiet, of doet er een terwijl je die niet gekozen hebt
- Tokenomics voert iets anders uit dan de drie gedocumenteerde alleen-lezen git-commando's
- Tokenomics leest gegevens die verder gaan dan wat in de README staat, of slaat ze op
- Een manier om Tokenomics code of commando's van iemand anders te laten uitvoeren

Weergaveproblemen, verkeerde getallen of vertaalfouten zijn gewone bugs: open daarvoor een gewoon issue.

## <a name="security-design"></a>Beveiligingsontwerp

Wat Tokenomics wel en niet doet, zodat je het zelf kunt controleren in `hooks/`:

- **Standaard geen netwerktoegang.** Geen telemetrie. Er zijn twee verzoeken, allebei optioneel: de openbare dagelijkse referentiekoersen van de ECB (`ecb.europa.eu`), hooguit één keer per dag (een mislukte download telt ook), zonder gegevens over jou; en de wekelijkse Fable-limiet van het gebruiksendpoint van Anthropic (`api.anthropic.com/api/oauth/usage`), hooguit ongeveer elke 5 minuten, alleen zolang het model Fable is met een Claude-abonnement. Voor dat verzoek voegt Claude Code zelf je login toe; Tokenomics houdt alleen een ondoorzichtige handle, nooit de token, en stuurt niets over je werk.
- **Eén programma, alleen-lezen.** Het voert alleen `git` uit, met drie vaste alleen-lezen-commando's (`rev-parse`, `status`, `diff --numstat`), lokaal in de projectmap, met een time-out van 5 seconden. Die zetten de bestandssysteemmonitor van git, externe diff-programma's en tekstconverters uit, zodat de eigen git-configuratie van een repository het geen ander programma kan laten starten. Met *Nee* op project + git in `/tokenomics-setup` en het wijzigingenpaneel dicht voert het er geen enkele uit.
- **Minimaal lezen.** De sessiecijfers uit de plugininterface van Claude Code; je recente chatberichten alleen tijdens `/tokenomics-setup`, om je taal te raden, nooit opgeslagen of verstuurd; als je ervoor gekozen hebt, de Fable-regel uit het gebruiksantwoord van Anthropic.
- **Minimaal opslaan.** Alleen je keuzes uit de setup, de kosten van de sessies van vandaag (twee getallen per sessie, bewaard tot de volgende dag) en welke limietperiodes al gemeld zijn en, als je ervoor gekozen hebt, de laatste ECB-koers, de laatste wekelijkse Fable-meting en het tijdstip van het laatste Fable-verzoek (gewist als je het uitzet), in de lokale pluginopslag van Claude Code.
- **Geen afhankelijkheden.** Geen pakketten van npm of ergens anders; alle code staat in deze repository.

Zie het onderdeel **Privacy** van de [README](README.md) voor de volledige lijst.
