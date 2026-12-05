<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Politica di sicurezza

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · **Italiano** · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](../../SECURITY.md); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Versioni supportate

Solo l'ultimo rilascio riceve correzioni di sicurezza. Aggiorna prima di segnalare (vedi *Aggiornamento* nel README).

| Versione | Supportata |
|---|---|
| l'ultimo rilascio | ✅ |
| precedenti | ❌ |

## <a name="reporting-a-vulnerability"></a>Segnalare una vulnerabilità

**Non aprire una issue pubblica per problemi di sicurezza.**

Segnalali invece in privato tramite GitHub:

1. Apri la [scheda Security](https://github.com/Rheinwolf/tokenomics/security) di questo repository.
2. Fai clic su **Report a vulnerability**.
3. Descrivi cosa hai trovato, come riprodurlo e quale versione hai usato.

Solo tu e il manutentore potete vedere la segnalazione. Tokenomics è un progetto amatoriale curato da una sola persona, quindi le risposte arrivano nei limiti del possibile: di solito entro una settimana. Quando una correzione viene rilasciata, verrai citato nelle note di rilascio, a meno che tu preferisca di no.

## <a name="what-counts-as-a-security-issue"></a>Cosa conta come problema di sicurezza

Per esempio:

- Tokenomics che invia da qualche parte qualsiasi dato su di te (è progettato per non inviare nulla)
- Tokenomics che fa una richiesta di rete diversa dal download giornaliero facoltativo della BCE e dalla richiesta facoltativa del limite settimanale Fable, o che ne fa una quando non l'hai scelta
- Tokenomics che esegue qualcosa di diverso dai tre comandi git in sola lettura documentati
- Tokenomics che legge dati oltre a quelli elencati nel README, o che li salva
- Un modo per far eseguire a Tokenomics codice o comandi forniti da qualcun altro

Problemi di visualizzazione, numeri sbagliati o errori di traduzione sono bug normali: per quelli apri una issue normale.

## <a name="security-design"></a>Progettazione della sicurezza

Cosa fa e cosa non fa Tokenomics, così puoi verificarlo tu stesso in `hooks/`:

- **Nessun accesso alla rete di base.** Nessuna telemetria. Esistono due richieste, entrambe facoltative: i tassi di riferimento giornalieri pubblici della BCE (`ecb.europa.eu`), al massimo una volta al giorno (conta anche un download non riuscito), senza alcun dato su di te; e il limite settimanale Fable dall'endpoint di utilizzo di Anthropic (`api.anthropic.com/api/oauth/usage`), al massimo circa ogni 5 minuti, solo mentre il modello è Fable con un abbonamento Claude. Per quella è Claude Code stesso ad aggiungere il tuo accesso; Tokenomics tiene solo un handle opaco, mai il token, e non invia nulla sul tuo lavoro.
- **Un solo programma, in sola lettura.** Esegue solo `git`, con tre comandi fissi in sola lettura (`rev-parse`, `status`, `diff --numstat`), in locale nella cartella del progetto, con un timeout di 5 secondi. Disattivano il monitor del file system di git, i programmi di diff esterni e i convertitori di testo, così la configurazione git propria di un repository non può fargli avviare un altro programma. Con *No* a progetto + git in `/tokenomics-setup` e il pannello delle modifiche chiuso, non ne esegue nessuno.
- **Lettura minima.** Le cifre della sessione dall'interfaccia dei plugin di Claude Code; i tuoi messaggi recenti in chat solo durante `/tokenomics-setup`, per indovinare la tua lingua, mai salvati né inviati; se l'hai scelto, la riga di Fable della risposta di utilizzo di Anthropic.
- **Archiviazione minima.** Solo le tue scelte della configurazione, i costi delle sessioni di oggi (due numeri per sessione, conservati fino al giorno dopo) e quali periodi di limite sono già stati segnalati e, se l'hai scelto, l'ultimo cambio BCE, l'ultima lettura settimanale di Fable e l'ora dell'ultima richiesta Fable (cancellati quando lo disattivi), nell'archivio locale dei plugin di Claude Code.
- **Nessuna dipendenza.** Nessun pacchetto da npm o da altrove; tutto il codice è in questo repository.

Vedi la sezione **Privacy** del [README](README.md) per l'elenco completo.
