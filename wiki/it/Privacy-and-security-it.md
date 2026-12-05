<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Privacy e sicurezza

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · **Italiano** · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](Privacy-and-security); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](Translations-it#documentation-and-wiki).

**Tokenomics non invia nulla su di te da nessuna parte.** Nessuna telemetria. Di base nessuna richiesta di rete.

## <a name="the-two-network-requests-both-opt-in"></a>Le due richieste di rete (entrambe facoltative)

### <a name="daily-ecb-rate"></a>Cambio BCE giornaliero

Solo se scegli *Cambio BCE giornaliero* in `/tokenomics-setup`: al massimo una volta al giorno Tokenomics scarica i tassi di riferimento pubblici della Banca centrale europea da `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Nessun account, nessuna chiave, nessun dato su di te nella richiesta (il server della BCE vede il tuo indirizzo IP, come per qualsiasi sito web). Il risultato resta in cache per la giornata. Anche un download non riuscito (niente Internet, o una valuta che la BCE non elenca) conta come richiesta di quel giorno. Con un cambio fisso o solo USD non viene fatta alcuna richiesta.

### <a name="fable-weekly-limit"></a>Limite settimanale Fable

Solo se rispondi *Sì* al limite settimanale Fable in `/tokenomics-setup`. Claude Code non passa questo limite ai plugin, quindi Tokenomics lo chiede ad Anthropic con la stessa richiesta in sola lettura che Claude Code fa per `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- È Claude Code stesso ad aggiungere il tuo accesso alla richiesta. Tokenomics tiene solo un handle opaco e non vede mai il tuo token.
- La richiesta non contiene nulla sul tuo lavoro. Della risposta si conserva solo la riga di Fable (percentuale e ora di azzeramento).
- Solo mentre il modello è Fable e il modello è visibile (limiti e modello attivi, non in modalità compatta), solo con un abbonamento Claude (dove Claude Code riporta i limiti 5h/7d) con accesso bearer.
- Solo dopo un turno concluso, all'avvio della sessione o quando concludi `/tokenomics-setup` con *Sì* (se il timer lo consente), mai mentre sei inattivo. Tutte le sessioni condividono un unico timer di 5 minuti, quindi c'è al massimo circa una richiesta ogni 5 minuti. Una richiesta fallita non viene ripetuta prima.
- Disattivarlo in una sessione lo ferma in tutte; una risposta che arriva dopo viene scartata.
- Con `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` impostata, Claude Code rifiuta la richiesta.

## <a name="what-it-reads"></a>Cosa legge

- Le cifre della sessione dall'interfaccia dei plugin di Claude Code: costo, limiti, contesto, ora di inizio, modello, cartella del progetto
- I tuoi messaggi recenti in chat, **solo durante `/tokenomics-setup`**, per indovinare la tua lingua; contati in locale, mai salvati né inviati
- Se hai scelto il limite settimanale Fable: la risposta di utilizzo di Anthropic, di cui si conserva solo la riga di Fable

## <a name="the-only-program-it-runs"></a>L'unico programma che esegue

`git`, con tre comandi fissi in sola lettura nella cartella del tuo progetto (timeout di 5 secondi):

| Comando | Per |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | nome del branch |
| `git status --porcelain --untracked-files=all` | la `✗` per le modifiche non committate, i file nuovi per il pannello delle modifiche |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Ognuno inizia con `git -c core.quotePath=false -c core.fsmonitor=false`: i nomi di file con lettere non inglesi vengono stampati così come sono, e git non avvia alcun programma ausiliario che la configurazione git propria di un repository potrebbe indicare.

Non cambiano nulla e non contattano alcun server. Rispondi *No* a progetto + git in `/tokenomics-setup` e tieni chiuso il pannello delle modifiche, e nessuno di essi viene eseguito.

## <a name="what-it-stores"></a>Cosa salva

Nell'archivio locale dei plugin di Claude Code, solo sul tuo computer:

- le tue scelte della configurazione
- i costi delle sessioni di oggi per il totale giornaliero: due numeri per sessione (quanto ha aggiunto oggi e il suo totale finora), indicizzati per ora di inizio, conservati fino al giorno dopo
- quali periodi di limite sono già stati segnalati, così l'avviso limite compare una volta sola
- se l'hai scelto, il cambio BCE del giorno per la tua valuta
- se l'hai scelto, l'ultima lettura settimanale di Fable (percentuale e ora di azzeramento) e l'ora dell'ultima richiesta Fable (il timer condiviso di 5 minuti), cancellate quando lo disattivi

## <a name="reporting-a-security-problem"></a>Segnalare un problema di sicurezza

In privato, tramite la [scheda Security](https://github.com/Rheinwolf/tokenomics/security) del repository → **Report a vulnerability**. Dettagli in [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/it/SECURITY.md).
