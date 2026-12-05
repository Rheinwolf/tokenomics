<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Pictogram van Tokenomics">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · [Italiano](../it/README.md) · [Polski](../pl/README.md) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](../../README.md) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](CONTRIBUTING.md#the-documentation).

**Versie 0.29.0** · MIT-licentie · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-nl) · [Wijzigingslog](../../CHANGELOG.md) · [Beveiliging](SECURITY.md) · [Bijdragen](CONTRIBUTING.md) · [Toegankelijkheid](ACCESSIBILITY.md)

*Token + economics (token + economie):* een rustige, leesbare balk boven het promptveld van Claude Code (desktop-app en terminal) die laat zien wat de huidige sessie kost en hoeveel van je limieten ze gebruikt:

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Vroege toegang:** Tokenomics is gebouwd op de mod-interface van Claude Code, die Claude Code zelf als Early Access (vroege toegang) aanmerkt: die kan tussen versies van Claude Code zonder aankondiging veranderen. Verdwijnt de balk na een update van Claude Code, kijk dan bij [Problemen oplossen](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-nl#the-bar-disappeared-after-a-claude-code-update) en [meld het](https://github.com/Rheinwolf/tokenomics/issues/new/choose) alsjeblieft.

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>Wat hij toont

| Segment | Voorbeeld | Bron |
|---|---|---|
| Kosten / API-waarde | `API cost this session: $4.37` | `$.session.usage().cost` |
| Limiet van 5 uur + reset | `5h limit 41% · resets in 1h59m` | `rateLimits` (alleen met abonnement) |
| Limiet van 7 dagen + reset | `7d limit 17% · resets in 3d11h` | `rateLimits` (alleen met abonnement) |
| Contextvulling | `context 38%` | `context.percent` |
| Model | `Opus 5.5` | `$.session.model()` |
| Wekelijkse Fable-limiet | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | achter de modelnaam, alleen zolang het model Fable is; optioneel (opt-in), uit het gebruiksantwoord van Anthropic (zie [Privacy](#privacy)) |
| Project · branch · niet gecommit | `LottoLabor · main ✗` | projectmap + git |
| Regels | `+120 / −30 lines` | niet-gecommitte git diff tegenover `HEAD`; per bestand in het [wijzigingenpaneel](#changes-pane) |
| Kosten per regel | `$0.02 / line` | sessiekosten ÷ gewijzigde regels |
| Vandaag | `today $12.40` | wat alle sessies op deze computer vandaag hebben toegevoegd; verschijnt als het afwijkt van de kosten van deze sessie |
| Duur | `1h30m` | starttijd van de sessie |

Elke waarde die de app niet levert, wordt gewoon weggelaten. Er wordt niets geraden.

### <a name="traffic-light"></a>Stoplicht
Kleur is nooit het enige signaal: er komt altijd een symbool bij.

De limieten (5h / 7d, en de wekelijkse Fable-limiet achter de modelnaam) en de context gebruiken hetzelfde stoplicht:

- tot 50 %: groen
- tot 75 %: geel + `△`
- boven 75 %: rood + `▲`

Met een **kostenalarm** ingesteld in `/tokenomics-setup` gebruiken de kosten dezelfde signalen: geel `△` bij het eerste bedrag, rood `▲` bij het tweede. Een **limietmelding** verschijnt één keer als een limiet boven 75 % komt.

## <a name="the-cost-figure"></a>Het kostenbedrag

Claude Code berekent de kosten van een sessie altijd tegen de API-lijstprijzen, ook met een abonnement. Tokenomics herkent zelf hoe je betaalt:

- **Abonnement** (herkend doordat er gegevens over de 5h/7d-limieten zijn):
  `API value this session: $4.37 · covered by subscription`
  Dit is wat de sessie tegen API-prijzen *zou kosten*. Het wordt niet gefactureerd, de prijs van je abonnement wordt **niet** afgetrokken en het gaat alleen om deze sessie. Het is dus geen „besparing”.
- **API-facturering:** `API cost this session: $4.37`
  Een schatting aan de clientkant. Je factuur is leidend.
- Een `*` aan het eind betekent dat een model zonder bekende prijs is berekend met de tarieven van een ander model.

Typ `/tokenomics-explain` om deze uitleg in de app te krijgen.

## <a name="install"></a>Installatie

### <a name="which-way-is-right-for-you"></a>Welke weg past bij jou?

| Je gebruikt Claude Code … | Zo installeer je |
|---|---|
| alleen in de **Claude desktop-app** (tabblad Code) | [A: desktop-app](#a-desktop-app) |
| in een **terminal** (het commando `claude`) | [B: terminal](#b-terminal), kies het bereik **user** |
| in **allebei** | B met het bereik **user** dekt beide, of A in de app |
| voor een **teamproject**, zodat iedereen in de repository hem heeft | [B](#b-terminal) met het bereik **project** |
| om **aan Tokenomics zelf te werken** | [C: ontwikkeling](#c-development) |

### A: Desktop-app

De desktop-app heeft geen `/plugin`-commando en heeft geen terminal nodig:

1. Klik op **+** naast het promptvak.
2. Kies **Plugins** → **Add marketplace** en voer `Rheinwolf/tokenomics` in.
3. Klik op **Install** (of **Add plugin**) naast `tokenomics-bar`.
4. Typ `/tokenomics-setup` om te kiezen wat de balk toont.

### B: Terminal

Je hebt het opdrachtregelprogramma van Claude Code nodig, dus het commando `claude`. Zegt je terminal *"claude" is not recognized* (of *command not found*), dan is het niet geïnstalleerd: gebruik [A](#a-desktop-app), of installeer het eerst met de [installatiehandleiding van Anthropic](https://code.claude.com/docs/en/setup).

Binnen een Claude Code-sessie in de terminal:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

of rechtstreeks vanuit de shell (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Antwoord `y` om de marketplace toe te voegen en kies dan een bereik:

| Bereik | Waar de balk actief is | Geschikt voor |
|---|---|---|
| **User** (aanbevolen) | elke sessie en elk project op deze computer, in de terminal en in het tabblad Code van de desktop-app | jezelf |
| **Project** | alleen in dit project, voor iedereen die de repository gebruikt (opgeslagen in de projectinstellingen) | teams |
| **Local** | alleen in dit project, alleen voor jou | uitproberen in één project |

### <a name="c-development"></a>C: Ontwikkeling

Om Tokenomics vanuit een map te draaien terwijl je eraan werkt, zie [CONTRIBUTING.md](CONTRIBUTING.md):

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Bijwerken

Claude Code werkt plugins uit marketplaces die je zelf hebt toegevoegd niet bij, tenzij automatisch bijwerken voor die marketplace aanstaat, dus een installatie kan op een oude versie blijven staan. Het updatescript brengt elke Tokenomics-installatie op de computer naar de nieuwste versie: de user-installatie en project- of local-installaties in hun mappen. Het voert alleen de eigen plugincommando's van Claude Code uit (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) en zegt duidelijk wanneer iets niet kon worden bijgewerkt, bijvoorbeeld offline. Op Windows vindt het ook de kopie van Claude Code die bij de desktop-app hoort; op macOS en Linux is het commando `claude` nodig.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS en Linux (commando `claude` nodig):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Lees je het liever eerst? Download [`update.ps1`](../../update.ps1) of [`update.sh`](../../update.sh), bekijk het en voer het uit met het volledige pad, bijv. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` of `sh ~/Downloads/update.sh`. Start daarna de Claude-app opnieuw of begin een nieuwe sessie; de balk begint met zijn versie.

Een installatie van vóór 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) kan niet ter plekke worden bijgewerkt; het script herkent die en toont de drie commando's die hem vervangen.

Om toekomstige versies zonder het script te krijgen, zet je automatisch bijwerken aan voor de marketplace `rheinwolf` in de pluginbeheerder van Claude Code (*Turn on auto-update*, onder `/plugin` → Marketplaces in een terminalsessie), waar je Claude Code dat aanbiedt.

Zonder het script: in de desktop-app via **+** → **Plugins**; in een terminal met

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Na de installatie

- Je keuzes uit de setup (taal, welke onderdelen je toont, valuta) worden één keer opgeslagen en gelden in elke sessie en elk project.
- Je kunt Tokenomics altijd uitzetten in het pluginbeheer van Claude Code, ook per project.
- Om bij te werken, zie [Bijwerken](#updating). De balk begint altijd met zijn versie, `Tokenomics x.y.z`.

Elke versie wordt ook op GitHub Packages gepubliceerd als npm-pakket `@rheinwolf/tokenomics-bar` (zie *Packages* op de repositorypagina), als archief van die versie. Claude Code installeert daar geen plugins vandaan, dus gebruik een van de wegen hierboven.

## Setup

Typ na de installatie:

```
/tokenomics-setup
```

Een korte begeleide setup opent in het eigen vragenvenster van Claude en vraagt stap voor stap:

0. **Taal**: English wordt altijd aangeboden, samen met de taal die in je recente berichten is herkend. Je kunt ook elke taal typen, in het Engels of in je eigen taal („Dutch” of „Nederlands”). De teksten van de setup bestaan in English, Deutsch, Français, Español, Italiano, Polski, Nederlands en Português; andere talen vallen terug op Engels.
1. **Eén vraag per onderdeel, elk met een korte uitleg**, die je met *Ja* of *Nee* beantwoordt:
   - gebruikslimieten (5h / 7d)
   - resettijden (`resets in 1h59m`)
   - contextvulling
   - model
   - project + git-branch
   - gewijzigde regels (`+120 / −30 lines`), alleen gevraagd als project + git *Ja* is
   - kosten per gewijzigde regel (`$0.02 / line`), alleen gevraagd als gewijzigde regels *Ja* is
   - dagtotaal (`today $12.40`), alle sessies van vandaag op deze computer
   - sessieduur

   Het kostenbedrag is altijd zichtbaar.
2. **Kostenalarm**: de kosten worden geel `△` en rood `▲` bij twee bedragen in USD. Voorgesteld `$10 / $25`, *Geen waarschuwing*, of typ je eigen (bijv. `5/20`).
3. **Limietmelding**: een korte melding als een 5h-, 7d- of wekelijkse Fable-limiet boven 75 % komt, één keer per limiet en resetperiode. Alleen gevraagd als de limieten zichtbaar zijn.
4. **Wekelijkse Fable-limiet** (optioneel): toont `7d limit 42%` achter de modelnaam zolang je Fable gebruikt. Daarvoor is één klein verzoek aan Anthropic nodig, zie [Privacy](#privacy). Alleen gevraagd als limieten en model zichtbaar zijn; alleen een uitdrukkelijk *Ja* zet het aan.
5. **Tweede valuta** (optioneel): bijv. EUR, GBP, CHF of elke code die je typt
6. **Koers** voor die valuta: een **vaste koers** die je typt (bijv. `0.92`) of, optioneel, de **dagelijkse referentiekoers van de Europese Centrale Bank** (één verzoek per dag naar ecb.europa.eu, zie [Privacy](#privacy)). De koers of `ECB <date>` verschijnt naast het omgerekende bedrag.

Je keuzes worden opgeslagen en gelden voor elke sessie. Zolang je de setup niet hebt doorlopen, is alles zichtbaar en wordt alleen USD getoond.

### <a name="commands"></a>Commando's

| Commando | Wat het doet |
|---|---|
| `/tokenomics-setup` | begeleide setup (ook `/tokenomics setup`) |
| `/tokenomics` | snel wisselen: compact (kosten, limieten, context) ↔ jouw selectie |
| `/tokenomics compact` · `full` | naar compact, of terug naar jouw selectie |
| `/tokenomics-explain` | legt het kostenbedrag uit |
| `/tokenomics-changes` | opent of sluit het [wijzigingenpaneel](#changes-pane) |
| `/tokenomics-reset` | terug naar de standaardinstellingen (houdt de taal van de setup) |

### <a name="changes-pane"></a>Wijzigingenpaneel

`/tokenomics-changes` opent naast de chat een paneel met elk bestand dat sinds de laatste commit is gewijzigd, met de toegevoegde en verwijderde regels per bestand, nieuwe bestanden gemarkeerd met `new` en het totaal bovenaan. Het ververst na elke beurt en onthoudt of het open was. Voer het commando opnieuw uit om het te sluiten.

## Privacy

**Tokenomics stuurt nergens iets over jou naartoe** en heeft geen telemetrie. Standaard doet het **geen enkel netwerkverzoek**; alles blijft op je computer.

Er zijn twee uitzonderingen, allebei **optioneel (opt-in)**. De eerste: kies je *Dagelijkse ECB-koers* in `/tokenomics-setup`, dan haalt Tokenomics hooguit één keer per dag de openbare referentiekoersen van de Europese Centrale Bank op van `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Dat is een gewone download van een openbaar bestand: geen account, geen sleutel, geen gegevens over jou in het verzoek (de ECB-server ziet je IP-adres, zoals bij elke website). Het resultaat wordt voor die dag bewaard in de lokale pluginopslag van Claude Code. Ook een mislukte download (geen internet, of een valuta die de ECB niet vermeldt) telt als het verzoek van die dag; de volgende poging is de volgende dag, of wanneer je `/tokenomics-setup` opnieuw uitvoert. Met een vaste koers of alleen USD wordt er nooit een verzoek gedaan. Ontbreekt een waarde of mislukt een aanroep, dan wordt dat segment verborgen en wordt de app nooit gestoord.

**Tweede uitzondering, ook optioneel:** antwoord je *Ja* op de **wekelijkse Fable-limiet** in `/tokenomics-setup`, dan vraagt Tokenomics die op bij Anthropic, omdat Claude Code deze limiet niet aan plugins doorgeeft. Het is hetzelfde alleen-lezen-verzoek dat Claude Code voor `/usage` doet: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. Claude Code voegt zelf je login aan het verzoek toe; Tokenomics houdt alleen een ondoorzichtige handle (`$.session.authorize()`) en ziet je token nooit. Het verzoek bevat niets over je werk, en van het antwoord wordt alleen de Fable-regel bewaard. Het verzoek wordt alleen gedaan zolang het model Fable is en het model zichtbaar is (limieten en model aan, niet in compacte modus), alleen met een Claude-abonnement (waar Claude Code de 5h/7d-limieten meldt) met bearer-login, en alleen na een afgeronde beurt, bij de start van de sessie of wanneer je `/tokenomics-setup` met *Ja* afrondt (als de timer het toelaat), nooit terwijl je niets doet. Alle sessies delen één timer van 5 minuten, dus er is hooguit ongeveer één verzoek per 5 minuten; een mislukt verzoek wordt niet eerder herhaald. Zet je het in één sessie uit, dan stopt het in alle sessies, en een antwoord dat na het uitzetten binnenkomt, wordt weggegooid. Als `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` is ingesteld, weigert Claude Code het verzoek.

### <a name="what-it-reads"></a>Wat het leest

| Gegeven | Waarom | Hoe |
|---|---|---|
| Sessiekosten, 5h/7d-limieten, contextvulling, starttijd | de bedragen op de balk | `$.session.usage()`, lokaal in Claude Code |
| Modelnaam | het modelsegment | `$.session.model()` |
| Wekelijkse Fable-limiet (optioneel) | `7d limit 42%` achter de modelnaam | het gebruiksantwoord van Anthropic (`limits`, de `weekly_scoped`-regel van Fable), zie hierboven |
| Projectmap | de naam ervan voor het projectsegment | `$.session.root()` |
| Git-branch en niet-gecommitte wijzigingen | het segment `project · branch ✗` en `+/− lines` | drie alleen-lezen git-commando's, lokaal uitgevoerd in de projectmap, hieronder vermeld |
| Je laatste chatberichten (alleen tekst) | **alleen tijdens `/tokenomics-setup`**, om je taal te raden voor de vooraf gekozen optie; lokaal geteld, nooit opgeslagen of verstuurd | `$.session.messages()` |

### <a name="programs-it-runs"></a>Programma's die het uitvoert

Tokenomics start precies één programma: **`git`**, en alleen deze drie alleen-lezen-commando's, vastgelegd als vaste tekst in `hooks/register.ts` (functie `refreshRepo`):

| Commando | Waarom |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | de naam van de huidige branch (bijv. `main`) |
| `git status --porcelain --untracked-files=all` | of er niet-gecommitte wijzigingen zijn (de `✗`), en nieuwe bestanden voor het wijzigingenpaneel |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | hoeveel regels er zijn toegevoegd en verwijderd, per bestand (`+120 / −30 lines` en het wijzigingenpaneel) |

Elk begint met `git -c core.quotePath=false -c core.fsmonitor=false`. De eerste instelling zorgt dat git bestandsnamen met umlauts en andere niet-Engelse letters ongewijzigd toont. De tweede voorkomt, samen met `--no-ext-diff` en `--no-textconv`, dat git hulpprogramma's start die de eigen git-configuratie van een repository zou kunnen aanwijzen.

- Ze draaien in de projectmap van de huidige sessie, bij de start van de sessie en na elke beurt, met een time-out van 5 seconden.
- Ze lezen alleen. Ze veranderen niets, maken geen contact met een server (geen `fetch`, `pull` of `push`) en hun uitvoer dient alleen om de balk te tekenen.
- Is git niet geïnstalleerd of is de map geen git-repository, dan toont het projectsegment gewoon de mapnaam.
- Om ze helemaal te vermijden, antwoord je *Nee* op **project + git** in `/tokenomics-setup` en houd je het wijzigingenpaneel dicht.

### <a name="what-it-stores"></a>Wat het opslaat

Alleen je keuzes uit de setup (taal, welke onderdelen je toont, compacte schakelaar, kostenalarm, limietmelding, valuta en koers, of het wijzigingenpaneel open is, wekelijkse Fable-limiet aan of uit), de kosten van de sessies van vandaag voor het dagtotaal (twee getallen per sessie: wat ze vandaag heeft toegevoegd en haar totaal tot nu toe; bewaard tot de volgende dag), welke limietperiodes al gemeld zijn en, als je ervoor gekozen hebt, de ECB-koers van vandaag voor je valuta en de laatste wekelijkse Fable-meting (percentage en resettijd); zodra je ervoor gekozen hebt, ook het tijdstip van het laatste Fable-verzoek met een willekeurige reserverings-id (de gedeelde timer van 5 minuten), gewist als je het uitzet. Alles in de lokale pluginopslag van Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>Wat elke hook doet

| Hook | Wat hij doet |
|---|---|
| `session.start` | registreert de vijf `/tokenomics…`-commando's, laadt de opgeslagen setup, leest de git-info, haalt de dagelijkse ECB-koers op als je die gekozen hebt, laadt de laatste wekelijkse Fable-meting en vraagt, als je die gekozen hebt en het tijd is, een nieuwe op, en opent het wijzigingenpaneel opnieuw als het open was |
| `command.run` | reageert alleen op de vijf `/tokenomics…`-commando's; raakt geen ander commando aan |
| `session.measure` | tekent de balk opnieuw als kosten, limieten of context veranderen |
| `turn.complete` | ververst de git-info (en, als je dat gekozen hebt, de ECB-koers van vandaag en, hooguit elke 5 minuten zolang het model Fable is, de wekelijkse Fable-limiet) na elke beurt en tekent de balk opnieuw |
| `ui.render` (`AbovePrompt`) | tekent de balk boven de prompt |
| `ui.render` (`Pane`) | tekent het wijzigingenpaneel (`/tokenomics-changes`) |

Tokenomics gebruikt geen andere plugin en roept niets aan buiten de eigen plugininterface van Claude Code.

Een beveiligingsprobleem gevonden? Meld het privé, zie [SECURITY.md](SECURITY.md).

## <a name="development"></a>Ontwikkeling

```
node --test "test/*.test.ts"
```

voert elke controle in `test/` uit met de ingebouwde testrunner van Node: de formatter op voorbeelddata (abonnement, API-facturering, ontbrekende waarden, Windows-paden), randgevallen (kapotte git-uitvoer, NaN- en negatieve waarden, limieten boven 100 %, Unicode-namen, onvolledige ECB-data), de vertalingen, een syntaxcontrole en de versiecontrole. GitHub Actions voert hetzelfde uit op Ubuntu en Windows bij elke push en pull request (zie `.github/workflows/ci.yml`).

## <a name="contributing"></a>Bijdragen

Bugmeldingen, ideeën en vertalingen zijn welkom: zie [CONTRIBUTING.md](CONTRIBUTING.md) en de [Gedragscode](CODE_OF_CONDUCT.md). Deze README, de andere documenten en de wiki zijn ook beschikbaar in 15 andere talen (de links bovenaan); ze zijn met hulp van AI vertaald, en Engels blijft de hoofdversie. Hoe Tokenomics rekening houdt met kleurenblindheid en andere behoeften, staat in [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Licentie

MIT, zie [LICENSE](../../LICENSE).
