<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Problemen oplossen

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · **Nederlands**
<!-- /languages -->

> [!NOTE]
> Deze pagina is met hulp van AI uit het Engels vertaald. De [Engelse versie](Troubleshooting) is leidend; als de vertaling afwijkt, geldt de Engelse tekst. Verbeteringen zijn van harte welkom: [zo help je mee](Translations-nl#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>De balk verschijnt niet

- Controleer of `tokenomics-bar` geïnstalleerd en ingeschakeld is in het pluginbeheer van Claude Code.
- Zoek in de chat naar een **grijze regel** die begint met `tokenomics-bar`, bijvoorbeeld `reload failed: …` of `hooks module did not load: …`. Die noemt het probleem. Plak hem in een [bugmelding](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- De balk verbergt zich zolang Claude Code nog geen cijfers meldt. Stuur een bericht, dan verschijnt hij.
- Is de strook boven de prompt ingeklapt, klap hem dan weer uit.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>De balk is verdwenen na een update van Claude Code

Tokenomics is gebouwd op de mod-interface van Claude Code, die Claude Code als Early Access (vroege toegang) aanmerkt: die kan tussen versies van Claude Code zonder aankondiging veranderen. Verdwijnt de balk direct na een update:

- Zoek de hierboven beschreven **grijze regel** en plak hem in een [bugmelding](https://github.com/Rheinwolf/tokenomics/issues/new/choose), samen met je versie van Claude Code.
- Werk Tokenomics bij (zie [[Installatie|Installation-nl]]); misschien is er al een fix uit.

## <a name="a-command-is-missing-from-the--list"></a>Een commando ontbreekt in de `/`-lijst

Claude Code leest de lijst met commando's in bij de start van een sessie. Begin een nieuwe sessie. Tot dan werken dezelfde functies met een spatie: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>Geen 5h- / 7d-limieten

Limieten bestaan alleen met een abonnement, en pas na het eerste antwoord van een sessie. Bij API-facturering worden ze bewust weggelaten.

## <a name="no-project-or-branch"></a>Geen project of branch

De map is geen git-repository, git is niet geïnstalleerd, of je hebt *Nee* geantwoord op project + git in `/tokenomics-setup`.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git ontbreekt, is traag of de map is ongewoon

Tokenomics wacht nooit op git en toont daardoor nooit een fout:

- **Git niet geïnstalleerd** of de map is geen repository: project, branch en gewijzigde regels worden gewoon weggelaten. De rest van de balk werkt als altijd.
- **Git is traag** (heel grote repositories): elk git-commando wordt na 5 seconden gestopt. Branch en gewijzigde regels worden dan weggelaten tot de volgende verversing, die het opnieuw probeert.
- **Ongewone uitvoer** (afgekapte regels, vreemde bestandsnamen): regels die Tokenomics niet kan lezen, worden overgeslagen, nooit geraden. Bestandsnamen met umlauts of andere niet-Engelse letters verschijnen ongewijzigd.

## <a name="offline-or-the-ecb-is-unreachable"></a>Offline of de ECB is onbereikbaar

Met de dagelijkse ECB-koers aan vraagt Tokenomics hooguit één keer per dag bij de ECB. Mislukt die download, dan houdt het omgerekende bedrag de laatste koers die het heeft; heeft het er geen, dan worden alleen dollars getoond. Niets blokkeert de balk. De volgende poging is de volgende dag, of meteen, wanneer je `/tokenomics-setup` opnieuw uitvoert.

De ECB vermeldt ongeveer 30 valuta's. Voor een valuta die ze niet vermeldt, zegt de setup je dat aan het eind; kies dan een vaste koers.

## <a name="odd-numbers-from-claude-code"></a>Vreemde getallen van Claude Code

Negatieve, ontbrekende of ongeldige waarden worden verborgen, nooit getoond als `NaN` of `-1%`. Limieten boven 100 % blijven rood met `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>De kosten zien er anders uit dan op mijn factuur

Het bedrag is een schatting aan de clientkant tegen lijstprijzen. Zie [[Het kostenbedrag|The-cost-figure-nl]].

## <a name="other-chats-still-show-an-old-version"></a>Andere chats tonen nog een oude versie

Claude Code werkt plugins uit marketplaces die je hebt toegevoegd niet bij, tenzij automatisch bijwerken voor die marketplaces aanstaat. Voer het updatescript uit, één regel in PowerShell of een terminal, uit [Installatie → Bijwerken](Installation-nl#updating), en start daarna de Claude-app opnieuw of begin een nieuwe sessie. De balk begint met zijn versie, zodat je ziet welke er draait.

## <a name="my-setup-was-reset-after-an-update"></a>Mijn setup is na een update teruggezet

Versie 0.11.0 veranderde de installatienaam in `tokenomics-bar`, dus opgeslagen keuzes begonnen één keer opnieuw. Voer `/tokenomics-setup` opnieuw uit.
