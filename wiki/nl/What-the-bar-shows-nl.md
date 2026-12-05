<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>Wat de balk toont

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](What-the-bar-shows) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](Translations-nl#documentation-and-wiki).

Van links naar rechts:

| Segment | Voorbeeld | Opmerkingen |
|---|---|---|
| Naam en versie | `Tokenomics 0.29.0` | altijd eerst |
| Sessieduur | `1h30m` | sinds de start van de sessie (een hervatte sessie telt vanaf haar eerste start) |
| Kosten of waarde | `API value this session: $4.37` | zie [[Het kostenbedrag|The-cost-figure-nl]] |
| Limiet van 5 uur | `5h limit 41% · resets in 1h59m` | alleen met abonnement |
| Limiet van 7 dagen | `7d limit 17% · resets in 3d11h` | alleen met abonnement |
| Context | `context 38%` | hoe vol het contextvenster van het model is |
| Model | `Opus 5.5` | met de **wekelijkse Fable-limiet** aan en Fable als model: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, in [[stoplichtkleuren|Traffic-light-nl]]; elk ander model toont alleen de naam |
| Project en git | `my-project · main ✗` | mapnaam, branch, `✗` = niet-gecommitte wijzigingen |
| Regels | `+120 / −30 lines` | niet-gecommitte regels tegenover de laatste commit; per bestand in het wijzigingenpaneel (`/tokenomics-changes`) |
| Kosten per regel | `$0.02 / line` | sessiekosten gedeeld door de gewijzigde regels; alleen voor de lol, geen maat voor kwaliteit |
| Vandaag | `today $12.40` | wat alle sessies op deze computer vandaag hebben toegevoegd (kosten of API-waarde); verschijnt als het afwijkt van de kosten van deze sessie. Een sessie die over middernacht heen loopt, telt alleen mee wat daarna komt |

Limieten en context gebruiken het [[stoplicht|Traffic-light-nl]]. Met een kostenalarm ingesteld in de [[setup|Setup-nl]] ook de kosten: `△` bij het eerste bedrag, `▲` bij het tweede.

Met de **limietmelding** aan verschijnt een korte melding zoals `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` één keer als een limiet boven 75 % komt, en pas opnieuw nadat die limiet is gereset. Met de wekelijkse Fable-limiet aan luidt die `▲ Fable 7d limit 78%`.

**Er wordt niets geraden.** Levert Claude Code een waarde niet (bijvoorbeeld de limieten bij API-facturering, of de context vóór het eerste antwoord), dan wordt dat segment gewoon weggelaten.
