<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>Domande frequenti

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · **Italiano** · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](FAQ); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](Translations-it#documentation-and-wiki).

**Tokenomics costa qualcosa?**
No. È gratuito e open source con licenza MIT, e non fa chiamate a modelli per conto suo.

**Il "API value" sono soldi che ho risparmiato?**
No. È quanto la sessione costerebbe ai prezzi di listino dell'API; il prezzo del tuo piano non viene sottratto. Vedi [[La cifra del costo|The-cost-figure-it]].

**Perché la barra è in inglese?**
Così si legge allo stesso modo per tutti e resta corta. La configurazione, `/tokenomics-explain`, la documentazione e questa wiki sono tradotte; vedi [[Traduzioni|Translations-it]].

**Tokenomics è nella directory ufficiale dei plugin di Anthropic?**
Non ancora. Al momento la directory accetta plugin con codice proprio (mod) solo da organizzazioni verificate. Tokenomics si installa invece dal proprio marketplace su GitHub, vedi [[Installazione|Installation-it]].

**Tokenomics potrebbe essere una semplice skill?**
No. Una skill è un insieme di istruzioni testuali per Claude. Non può disegnare una barra permanente, e Claude stesso non vede il costo né i limiti della sessione. Solo il codice che gira dentro Claude Code può farlo.

**Rallenta Claude Code?**
Nessun effetto percepibile. Legge cifre che Claude Code ha già ed esegue tre brevi comandi git all'avvio della sessione e dopo ogni turno.

**Perché il nome tokenomics-bar?**
Il nome `tokenomics` era già usato da un altro plugin. La barra e i comandi si chiamano comunque Tokenomics.
