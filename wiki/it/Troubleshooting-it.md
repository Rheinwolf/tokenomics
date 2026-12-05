<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Risoluzione dei problemi

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · **Italiano** · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](Troubleshooting); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](Translations-it#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>La barra non compare

- Verifica che `tokenomics-bar` sia installato e attivo nella gestione dei plugin di Claude Code.
- Cerca nella chat una **riga grigia** che inizia con `tokenomics-bar`, per esempio `reload failed: …` o `hooks module did not load: …`. Indica il problema. Incollala in una [segnalazione di bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- La barra si nasconde finché Claude Code non riporta ancora alcuna cifra. Invia un messaggio e comparirà.
- Se la fascia sopra il prompt è compressa, espandila di nuovo.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>La barra è sparita dopo un aggiornamento di Claude Code

Tokenomics è costruito sull'interfaccia dei mod di Claude Code, che Claude Code indica come Early Access (accesso anticipato): può cambiare tra una versione di Claude Code e l'altra senza preavviso. Se la barra sparisce subito dopo un aggiornamento:

- Cerca la **riga grigia** descritta sopra e incollala in una [segnalazione di bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose), insieme alla tua versione di Claude Code.
- Aggiorna Tokenomics (vedi [[Installazione|Installation-it]]); una correzione potrebbe essere già uscita.

## <a name="a-command-is-missing-from-the--list"></a>Manca un comando nell'elenco `/`

Claude Code legge l'elenco dei comandi all'avvio di una sessione. Avvia una nuova sessione. Fino ad allora le stesse funzioni vanno con uno spazio: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>Nessun limite 5h / 7d

I limiti esistono solo con un abbonamento, e solo dopo la prima risposta di una sessione. Con la fatturazione API vengono omessi di proposito.

## <a name="no-project-or-branch"></a>Nessun progetto o branch

La cartella non è un repository git, git non è installato, oppure hai risposto *No* a progetto + git in `/tokenomics-setup`.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git manca, è lento o la cartella è insolita

Tokenomics non aspetta mai git e non mostra mai un errore a causa sua:

- **Git non installato** o la cartella non è un repository: progetto, branch e righe modificate vengono semplicemente omessi. Il resto della barra funziona come al solito.
- **Git è lento** (repository molto grandi): ogni comando git viene fermato dopo 5 secondi. Branch e righe modificate vengono allora omessi fino al prossimo aggiornamento, che riprova.
- **Output insolito** (righe troncate, nomi di file strani): le righe che Tokenomics non riesce a leggere vengono saltate, mai indovinate. I nomi di file con dieresi o altre lettere non inglesi compaiono così come sono.

## <a name="offline-or-the-ecb-is-unreachable"></a>Offline o la BCE non è raggiungibile

Con il cambio BCE giornaliero attivo, Tokenomics interroga la BCE al massimo una volta al giorno. Se quel download fallisce, il valore convertito mantiene l'ultimo cambio che ha; se non ne ha nessuno, vengono mostrati solo i dollari. Niente blocca la barra. Il tentativo successivo è il giorno dopo, o subito, quando esegui di nuovo `/tokenomics-setup`.

La BCE elenca circa 30 valute. Per una che non elenca, la configurazione te lo dice alla fine; scegli invece un cambio fisso.

## <a name="odd-numbers-from-claude-code"></a>Numeri strani da Claude Code

Valori negativi, mancanti o non validi vengono nascosti, mai mostrati come `NaN` o `-1%`. I limiti oltre il 100 % restano rossi con `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>Il costo sembra diverso dalla mia fattura

La cifra è una stima lato client ai prezzi di listino. Vedi [[La cifra del costo|The-cost-figure-it]].

## <a name="other-chats-still-show-an-old-version"></a>Altre chat mostrano ancora una versione vecchia

Claude Code non aggiorna i plugin dei marketplace che hai aggiunto, a meno che l'aggiornamento automatico sia attivo per loro. Esegui lo script di aggiornamento, una riga in PowerShell o in un terminale, da [Installazione → Aggiornamento](Installation-it#updating), poi riavvia l'app di Claude o avvia una nuova sessione. La barra inizia con la sua versione, così vedi quale è in esecuzione.

## <a name="my-setup-was-reset-after-an-update"></a>La mia configurazione si è azzerata dopo un aggiornamento

La versione 0.11.0 ha cambiato il nome di installazione in `tokenomics-bar`, quindi le scelte salvate sono ripartite da zero una volta. Esegui di nuovo `/tokenomics-setup`.
