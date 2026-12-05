<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Bijdragen aan Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](../../CONTRIBUTING.md) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](CONTRIBUTING.md#the-documentation).

Fijn dat je wilt helpen! Bugmeldingen, ideeën, vertalingen en code zijn allemaal welkom.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Een bug melden of een functie vragen

Open een [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) en kies het passende sjabloon. Vermeld je Tokenomics-versie (de balk begint met `Tokenomics x.y.z`).

Beveiligingsproblemen gaan via de privéweg uit [SECURITY.md](SECURITY.md), niet via een openbaar issue.

## <a name="translations"></a>Vertalingen

De teksten van de setup en van `/tokenomics-explain` staan in `hooks/lang.ts` en `hooks/explain.ts`. Correcties van moedertaalsprekers zijn extra welkom. Een nieuwe taal heeft nodig:

1. een vermelding in `LANGS` in `hooks/lang.ts` (naam, schrijfwijzen, veelvoorkomende woorden, setupteksten)
2. een vermelding in `TEXTS` in `hooks/explain.ts`

De balk zelf blijft in het Engels.

### <a name="the-documentation"></a>De documentatie

De README, dit bestand, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) en de wiki zijn beschikbaar in 15 andere talen: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski en Nederlands. Ze zijn met hulp van AI vertaald, en Engels blijft de hoofdversie. De vertalingen van de documenten staan in [`translations/`](../../translations), één map per taal (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) met dezelfde bestandsnamen als in het Engels. De wikipagina's van een taal staan in `wiki/<code>/` en eindigen op de code van die taal, bijvoorbeeld `FAQ-de`.

- Verbeter een vertaling met een pull request die alleen dat bestand wijzigt.
- Laat de eerste regel (`<!-- translation: … -->`), de talenbalk en de links zoals ze zijn.
- De eerste regel bevat een controlesom van de Engelse tekst waaruit de vertaling is gemaakt. Als de Engelse tekst verandert, faalt `test/translations.test.ts` totdat alle vertalingen zijn bijgewerkt, zodat ze niet achter kunnen blijven. Wijzig je een Engels document of een Engelse wikipagina, zeg dat dan in je pull request; je hoeft het niet zelf te vertalen.
- Issues, discussies en pull requests mag je in je eigen taal schrijven.

## <a name="working-on-the-code"></a>Aan de code werken

### <a name="setup"></a>Voorbereiding

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Om de controles uit te voeren heb je [Node.js](https://nodejs.org/) 22.18 of nieuwer nodig. Er zijn geen pakketten te installeren.

### <a name="checks"></a>Controles

Voer ze uit vóór elke pull request:

```
node --test "test/*.test.ts"
```

Voeg `--experimental-test-coverage` toe voor een dekkingsrapport. Dezelfde controles draaien automatisch op GitHub (Ubuntu en Windows) bij elke push en pull request; zie `.github/workflows/ci.yml`. Nieuwe randgevallen horen in `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Regels die ertoe doen

- **Geef `$` alleen door aan functies die bovenaan het bestand zijn gedeclareerd.** Claude Code weigert een mod die `$` aan een geneste functie doorgeeft, en de oude versie blijft dan stilletjes draaien.
- **Geen nieuwe netwerktoegang, geen nieuwe programma's.** Tokenomics stuurt niets over de gebruiker, doet geen verzoeken behalve de optionele dagelijkse ECB-download en het optionele verzoek voor de wekelijkse Fable-limiet, en voert alleen de drie gedocumenteerde alleen-lezen git-commando's uit. Al het andere vraagt om een heel goede reden en een update van het onderdeel Privacy in de README en van SECURITY.md.
- **Pure logica hoort in `hooks/format.ts`**, zodat ze met gewone Node te testen is.
- **Ontbrekende gegevens verbergen een segment.** Raad of verzin nooit een waarde.
- **Engels** voor code, commentaar en de balk.

### <a name="versions"></a>Versies

Releases gaan automatisch. Komt er een nieuwe versie op `main`, dan voert GitHub Actions de controles uit, maakt de tag `vX.Y.Z` aan en de release met het deel van die versie uit `CHANGELOG.md` als notities; ontbreekt dat deel, dan mislukt de release. Het publiceert de versie ook als npm-pakket `@rheinwolf/tokenomics-bar` op GitHub Packages, samen met elke al uitgebrachte versie die daar nog ontbreekt. Een push naar `main` zonder nieuwe versie brengt niets uit. Dependabot houdt de GitHub Actions bij.

Elke release verandert de versie op al deze plekken, en `test/version.test.ts` controleert dat ze overeenkomen:

- `.claude-plugin/plugin.json` en `.claude-plugin/marketplace.json`
- `VERSION` in `hooks/explain.ts`
- de regel `**Version x.y.z**` en de voorbeeldbalk in `README.md`
- de voorbeeldbalk in `wiki/Home.md` en de eerste regel in `wiki/What-the-bar-shows.md`
- dezelfde plekken in de vertalingen: `translations/*/README.md`, `wiki/*/Home-*.md` en `wiki/*/What-the-bar-shows-*.md`
- een nieuwe vermelding bovenaan `CHANGELOG.md`

### Wiki

De pagina's van de [wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-nl) staan in de map `wiki/`, hun vertalingen in `wiki/<code>/`. Wijzig ze daar, in een pull request zoals elke andere wijziging; elke push naar `main` kopieert de map naar de wiki en vervangt wat daar staat, dus wijzigingen in de webeditor van de wiki blijven niet bewaard.

In een pull request kun je de versie laten voor wat ze is; de beheerder stelt haar in bij de release.

## Pull requests

Houd ze klein en gericht op één ding, beschrijf wat er veranderd is en waarom, en vul de checklist van het sjabloon in.

Elke wijziging, ook die van de beheerder, komt op `main` via een pull request met precies één commit, en elke samengevoegde pull request wordt een release met een eigen versienummer.

Door bij te dragen ga je ermee akkoord dat je werk onder de [MIT-licentie](../../LICENSE) van het project wordt gepubliceerd, en volg je de [Gedragscode](CODE_OF_CONDUCT.md).
