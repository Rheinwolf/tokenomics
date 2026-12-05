<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>Installatie

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](Installation) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](Translations-nl#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Welke weg past bij jou?

| Je gebruikt Claude Code … | Zo installeer je |
|---|---|
| alleen in de **Claude desktop-app** (tabblad Code) | [A: desktop-app](#a-desktop-app) |
| in een **terminal** (het commando `claude`) | [B: terminal](#b-terminal), kies het bereik **user** |
| in **allebei** | B met het bereik **user** dekt beide, of A in de app |
| voor een **teamproject**, zodat iedereen in de repository hem heeft | [B](#b-terminal) met het bereik **project** |
| om **aan Tokenomics zelf te werken** | [C: ontwikkeling](#c-development) |

Weet je het niet zeker? Open PowerShell (Windows) of Terminal (macOS/Linux) en typ `claude --version`. Verschijnt er een versie, dan heb je het terminalprogramma en kun je B gebruiken. Staat er *not recognized* of *command not found*, gebruik dan A.

## A: Desktop-app

De desktop-app heeft geen `/plugin`-commando en heeft geen terminal nodig.

1. Klik op **+** naast het promptvak.
2. Kies **Plugins** → **Add marketplace** en voer `Rheinwolf/tokenomics` in.
3. Klik op **Install** (of **Add plugin**) naast `tokenomics-bar`.
4. Typ `/tokenomics-setup` om te kiezen wat de balk toont.

## B: Terminal

Je hebt het opdrachtregelprogramma van Claude Code nodig (`claude`). Om het te installeren, volg je de [installatiehandleiding van Anthropic](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C: Ontwikkeling

Om Tokenomics vanuit een map te draaien terwijl je eraan werkt:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Details in [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/nl/CONTRIBUTING.md).

## <a name="updating"></a>Bijwerken

Claude Code werkt plugins uit marketplaces die je zelf hebt toegevoegd niet bij, tenzij automatisch bijwerken voor die marketplace aanstaat, dus een installatie kan op een oude versie blijven staan. Het updatescript brengt elke Tokenomics-installatie op de computer naar de nieuwste versie: de user-installatie en project- of local-installaties in hun mappen. Het voert alleen de eigen plugincommando's van Claude Code uit (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) en zegt duidelijk wanneer iets niet kon worden bijgewerkt, bijvoorbeeld offline. Op Windows vindt het ook de kopie van Claude Code die bij de desktop-app hoort; op macOS en Linux is het commando `claude` nodig.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS en Linux (commando `claude` nodig):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Lees je het liever eerst? Download [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) of [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), bekijk het en voer het uit met het volledige pad, bijv. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` of `sh ~/Downloads/update.sh`. Start daarna de Claude-app opnieuw of begin een nieuwe sessie; de balk begint met zijn versie.

Een installatie van vóór 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) kan niet ter plekke worden bijgewerkt; het script herkent die en toont de drie commando's die hem vervangen.

Om toekomstige versies zonder het script te krijgen, zet je automatisch bijwerken aan voor de marketplace `rheinwolf` in de pluginbeheerder van Claude Code (*Turn on auto-update*, onder `/plugin` → Marketplaces in een terminalsessie), waar je Claude Code dat aanbiedt.

Zonder het script: in de desktop-app via **+** → **Plugins**; in een terminal met

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Na de installatie

- Voer één keer `/tokenomics-setup` uit. Je keuzes worden opgeslagen en gelden in elke sessie en elk project. Tot dan is alles zichtbaar en wordt alleen USD getoond.
- Je kunt Tokenomics altijd uitzetten in het pluginbeheer van Claude Code, ook per project.
- Om bij te werken, zie [Bijwerken](#updating). De balk begint altijd met zijn versie (`Tokenomics x.y.z`). Alle versies: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Veelvoorkomende problemen

| Probleem | Oorzaak en oplossing |
|---|---|
| *"claude" is not recognized* / *command not found* | Het terminalprogramma is niet geïnstalleerd. Gebruik [A](#a-desktop-app), of installeer het met de installatiehandleiding. |
| `/plugin` doet niets of is „not available” in de desktop-app | De desktop-app heeft geen `/plugin`-commando. Gebruik het menu **+** ([A](#a-desktop-app)). |
| Er kwam geen vraag naar het bereik | Waarschijnlijk is er in de desktop-app geïnstalleerd, of is alleen de marketplace toegevoegd. Controleer of `tokenomics-bar` als geïnstalleerd staat onder **+** → **Plugins**. |
| De balk verschijnt maar in één project | Hij is geïnstalleerd met het bereik **project** of **local**. Installeer hem opnieuw met **user**. |
| Geïnstalleerd, maar geen balk | Zie [[Problemen oplossen|Troubleshooting-nl]]. |

## <a name="uninstalling"></a>Verwijderen

Verwijder `tokenomics-bar` in het pluginbeheer van Claude Code. Er blijft niets achter behalve je opgeslagen setupkeuzes in de lokale pluginopslag van Claude Code.
