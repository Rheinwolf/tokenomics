<!-- translation: Setup bc48bf589a2f11d7 -->
# Setup

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](Setup) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](Translations-nl#documentation-and-wiki).

```
/tokenomics-setup
```

De setup verloopt in het eigen vragenvenster van Claude Code, één vraag tegelijk, elk met een korte uitleg. Je kunt bij elke vraag annuleren; dan verandert er niets.

## <a name="language"></a>Taal

*Which language do you speak?* English wordt altijd aangeboden. De tweede optie is de taal die Tokenomics in je recente berichten herkent, bijv. `Nederlands (detected)`. Je kunt ook elke taal typen onder **Other**, in het Engels of in je eigen taal: `Dutch`, `Nederlands` en `I speak Dutch` werken allemaal.

De teksten van de setup en de uitleg bestaan in English, Deutsch, Français, Español, Italiano, Polski, Nederlands en Português. Andere talen vallen terug op Engels. Zie [[Vertalingen|Translations-nl]].

## <a name="one-question-per-item"></a>Eén vraag per onderdeel

Elk onderdeel wordt apart gevraagd, met een voorbeeld, en je antwoordt met **Ja** of **Nee**:

| Onderdeel | Voorbeeld | Opmerking |
|---|---|---|
| Gebruikslimieten | `5h limit 41%` | limieten van 5 uur en 7 dagen, alleen met abonnement, [[stoplichtkleuren|Traffic-light-nl]] |
| Resettijden | `resets in 1h59m` | getoond achter elke limiet |
| Context | `context 38%` | hoe vol het contextvenster is |
| Model | `Opus 5.5` | |
| Project + git | `my-project · main ✗` | voert lokaal drie alleen-lezen git-commando's uit; bij *Nee* geen enkele |
| Gewijzigde regels | `+120 / −30 lines` | alleen gevraagd als project + git *Ja* is |
| Kosten per regel | `$0.02 / line` | alleen gevraagd als gewijzigde regels *Ja* is |
| Dagtotaal | `today $12.40` | alle sessies van vandaag op deze computer, lokaal opgeslagen |
| Sessieduur | `1h30m` | |

Het kostenbedrag is altijd zichtbaar. Om later één antwoord te veranderen, voer je de setup gewoon opnieuw uit.

## <a name="cost-warning"></a>Kostenalarm

De kosten worden geel `△` bij het eerste bedrag en rood `▲` bij het tweede, in USD. Kies `$10 / $25`, **Geen waarschuwing**, of typ je eigen onder **Other**: `5/20`, `$5 - $20` of één bedrag zoals `8` (alleen geel).

## <a name="limit-notice"></a>Limietmelding

*Ja* toont een korte melding als een 5h-, 7d- of wekelijkse Fable-limiet boven 75 % komt, één keer per limiet en resetperiode. Alleen gevraagd als de gebruikslimieten zichtbaar zijn.

## <a name="fable-weekly-limit"></a>Wekelijkse Fable-limiet

*Ja* toont je wekelijkse Fable-limiet achter de modelnaam, bijv. `Fable 5.2 · 7d limit 42%`, alleen zolang het model Fable is. Claude Code geeft deze limiet niet aan plugins door, dus vraagt Tokenomics hem op bij Anthropic: hetzelfde verzoek dat `/usage` doet, hooguit ongeveer elke 5 minuten, alleen met een Claude-abonnement en niet in compacte modus, met je login toegevoegd door Claude Code (Tokenomics ziet de token nooit). Zie [[Privacy en beveiliging|Privacy-and-security-nl]]. Alleen gevraagd als limieten en model zichtbaar zijn; elk antwoord behalve een uitdrukkelijk *Ja* laat het uit.

## <a name="second-currency"></a>Tweede valuta

De dollar blijft altijd. Als je wilt, voeg je EUR, GBP, CHF of elke valutacode toe die je typt.

## <a name="rate"></a>Koers

Twee keuzes:

- **Dagelijkse ECB-koers (internet)**: optioneel. Eén keer per dag haalt Tokenomics de openbare referentiekoersen van de Europese Centrale Bank op (ongeveer 30 valuta's). De balk toont de datum: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Zie [[Privacy en beveiliging|Privacy-and-security-nl]].
- **Vaste koers**: typ onder **Other** hoeveel 1 USD waard is in je valuta, bijv. `0.92`. Geen internet. De balk toont de koers: `$4.37 (≈ 4.02 EUR @ 0.92)`.

Heeft de ECB geen koers voor je valuta, of ben je offline, dan wordt het omgerekende bedrag weggelaten (de laatst bekende koers van die dag blijft behouden).

## <a name="quick-switch"></a>Snel wisselen

`/tokenomics` wisselt tussen een **compacte** balk (kosten, limieten en context, zonder resettijden) en **jouw selectie** uit de setup, en terug.

## <a name="saved-for-every-session"></a>Opgeslagen voor elke sessie

Je keuzes worden opgeslagen in de lokale pluginopslag van Claude Code en gelden voor elke sessie. `/tokenomics-reset` gaat terug naar de standaardinstellingen (alles zichtbaar, alleen USD, geen kostenalarm, limietmelding aan, geen wekelijkse Fable-limiet) en houdt je taal.
