<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Privacy en beveiliging

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](Privacy-and-security) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](Translations-nl#documentation-and-wiki).

**Tokenomics stuurt nergens iets over jou naartoe.** Geen telemetrie. Standaard geen netwerkverzoeken.

## <a name="the-two-network-requests-both-opt-in"></a>De twee netwerkverzoeken (allebei optioneel)

### <a name="daily-ecb-rate"></a>Dagelijkse ECB-koers

Alleen als je *Dagelijkse ECB-koers* kiest in `/tokenomics-setup`: hooguit één keer per dag haalt Tokenomics de openbare referentiekoersen van de Europese Centrale Bank op van `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Geen account, geen sleutel, geen gegevens over jou in het verzoek (de ECB-server ziet je IP-adres, zoals bij elke website). Het resultaat wordt voor die dag bewaard. Ook een mislukte download (geen internet, of een valuta die de ECB niet vermeldt) telt als het verzoek van die dag. Met een vaste koers of alleen USD wordt er geen verzoek gedaan.

### <a name="fable-weekly-limit"></a>Wekelijkse Fable-limiet

Alleen als je *Ja* antwoordt op de wekelijkse Fable-limiet in `/tokenomics-setup`. Claude Code geeft deze limiet niet aan plugins door, dus vraagt Tokenomics hem op bij Anthropic met hetzelfde alleen-lezen-verzoek dat Claude Code voor `/usage` doet: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- Claude Code voegt zelf je login aan het verzoek toe. Tokenomics houdt alleen een ondoorzichtige handle en ziet je token nooit.
- Het verzoek bevat niets over je werk. Van het antwoord wordt alleen de Fable-regel bewaard (percentage en resettijd).
- Alleen zolang het model Fable is en het model zichtbaar is (limieten en model aan, niet in compacte modus), alleen met een Claude-abonnement (waar Claude Code de 5h/7d-limieten meldt) met bearer-login.
- Alleen na een afgeronde beurt, bij de start van de sessie of wanneer je `/tokenomics-setup` met *Ja* afrondt (als de timer het toelaat), nooit terwijl je niets doet. Alle sessies delen één timer van 5 minuten, dus er is hooguit ongeveer één verzoek per 5 minuten. Een mislukt verzoek wordt niet eerder herhaald.
- Zet je het in één sessie uit, dan stopt het in alle sessies; een antwoord dat daarna binnenkomt, wordt weggegooid.
- Als `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` is ingesteld, weigert Claude Code het verzoek.

## <a name="what-it-reads"></a>Wat het leest

- De sessiecijfers uit de plugininterface van Claude Code: kosten, limieten, context, starttijd, model, projectmap
- Je recente chatberichten, **alleen tijdens `/tokenomics-setup`**, om je taal te raden; lokaal geteld, nooit opgeslagen of verstuurd
- Als je de wekelijkse Fable-limiet hebt gekozen: het gebruiksantwoord van Anthropic, waarvan alleen de Fable-regel wordt bewaard

## <a name="the-only-program-it-runs"></a>Het enige programma dat het uitvoert

`git`, met drie vaste alleen-lezen-commando's in je projectmap (time-out van 5 seconden):

| Commando | Voor |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | branchnaam |
| `git status --porcelain --untracked-files=all` | de `✗` voor niet-gecommitte wijzigingen, nieuwe bestanden voor het wijzigingenpaneel |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Elk begint met `git -c core.quotePath=false -c core.fsmonitor=false`: bestandsnamen met niet-Engelse letters worden ongewijzigd getoond, en git start geen hulpprogramma dat de eigen git-configuratie van een repository zou kunnen aanwijzen.

Ze veranderen niets en maken geen contact met een server. Antwoord *Nee* op project + git in `/tokenomics-setup` en houd het wijzigingenpaneel dicht, dan draait er geen enkele.

## <a name="what-it-stores"></a>Wat het opslaat

In de lokale pluginopslag van Claude Code, alleen op je computer:

- je setupkeuzes
- de kosten van de sessies van vandaag voor het dagtotaal: twee getallen per sessie (wat ze vandaag heeft toegevoegd en haar totaal tot nu toe), op starttijd, bewaard tot de volgende dag
- welke limietperiodes al gemeld zijn, zodat de limietmelding maar één keer verschijnt
- als je ervoor gekozen hebt, de ECB-koers van vandaag voor je valuta
- als je ervoor gekozen hebt, de laatste wekelijkse Fable-meting (percentage en resettijd) en het tijdstip van het laatste Fable-verzoek (de gedeelde timer van 5 minuten), gewist als je het uitzet

## <a name="reporting-a-security-problem"></a>Een beveiligingsprobleem melden

Privé, via het [tabblad Security](https://github.com/Rheinwolf/tokenomics/security) van de repository → **Report a vulnerability**. Details in [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/nl/SECURITY.md).
