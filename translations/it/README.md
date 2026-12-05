<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Icona di Tokenomics">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · **Italiano** · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](../../README.md); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](CONTRIBUTING.md#the-documentation).

**Versione 0.29.0** · Licenza MIT · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-it) · [Registro delle modifiche](../../CHANGELOG.md) · [Sicurezza](SECURITY.md) · [Contribuire](CONTRIBUTING.md) · [Accessibilità](ACCESSIBILITY.md)

*Token + economics (token + economia):* una barra calma e leggibile sopra il campo del prompt di Claude Code (app desktop e terminale) che mostra quanto costa la sessione in corso e quanta parte dei tuoi limiti consuma:

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Accesso anticipato:** Tokenomics è costruito sull'interfaccia dei mod di Claude Code, che Claude Code stesso indica come Early Access (accesso anticipato): può cambiare tra una versione di Claude Code e l'altra senza preavviso. Se la barra scompare dopo un aggiornamento di Claude Code, consulta [Risoluzione dei problemi](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-it#the-bar-disappeared-after-a-claude-code-update) e per favore [segnalalo](https://github.com/Rheinwolf/tokenomics/issues/new/choose).

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>Cosa mostra

| Segmento | Esempio | Fonte |
|---|---|---|
| Costo / valore API | `API cost this session: $4.37` | `$.session.usage().cost` |
| Limite di 5 ore + azzeramento | `5h limit 41% · resets in 1h59m` | `rateLimits` (solo con abbonamento) |
| Limite di 7 giorni + azzeramento | `7d limit 17% · resets in 3d11h` | `rateLimits` (solo con abbonamento) |
| Riempimento del contesto | `context 38%` | `context.percent` |
| Modello | `Opus 5.5` | `$.session.model()` |
| Limite settimanale Fable | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | dopo il nome del modello, solo mentre il modello è Fable; facoltativo (opt-in), dalla risposta di utilizzo di Anthropic (vedi [Privacy](#privacy)) |
| Progetto · branch · non committato | `LottoLabor · main ✗` | radice del progetto + git |
| Righe | `+120 / −30 lines` | git diff non committato rispetto a `HEAD`; per file nel [pannello delle modifiche](#changes-pane) |
| Costo per riga | `$0.02 / line` | costo della sessione ÷ righe modificate |
| Oggi | `today $12.40` | quanto hanno aggiunto oggi tutte le sessioni su questo computer; compare quando differisce dal costo di questa sessione |
| Durata | `1h30m` | ora di inizio della sessione |

Qualsiasi valore che l'app non fornisce viene semplicemente omesso. Niente viene indovinato.

### <a name="traffic-light"></a>Semaforo
Il colore non è mai l'unico segnale: viene aggiunto anche un simbolo.

I limiti (5h / 7d, e il limite settimanale Fable dopo il nome del modello) e il contesto usano lo stesso semaforo:

- fino al 50 %: verde
- fino al 75 %: giallo + `△`
- oltre il 75 %: rosso + `▲`

Con un **avviso costo** impostato in `/tokenomics-setup`, il costo usa gli stessi segnali: giallo `△` al primo importo, rosso `▲` al secondo. Un **avviso limite** compare una volta quando un limite supera il 75 %.

## <a name="the-cost-figure"></a>La cifra del costo

Claude Code calcola sempre il costo di una sessione ai prezzi di listino dell'API, anche con un abbonamento. Tokenomics riconosce da solo il tipo di fatturazione:

- **Abbonamento** (riconosciuto perché ci sono dati sui limiti 5h/7d):
  `API value this session: $4.37 · covered by subscription`
  È quanto la sessione *costerebbe* ai prezzi dell'API. Non viene fatturato, il prezzo del tuo piano **non** viene sottratto e riguarda solo questa sessione. Quindi non è un "risparmio".
- **Fatturazione API:** `API cost this session: $4.37`
  Una stima lato client. Fa fede la tua fattura.
- Un `*` finale indica che un modello senza prezzo noto è stato conteggiato con le tariffe di un altro modello.

Scrivi `/tokenomics-explain` per avere questa spiegazione dentro l'app.

## <a name="install"></a>Installazione

### <a name="which-way-is-right-for-you"></a>Quale strada fa per te?

| Usi Claude Code … | Installa così |
|---|---|
| solo nell'**app desktop di Claude** (scheda Code) | [A: app desktop](#a-desktop-app) |
| in un **terminale** (il comando `claude`) | [B: terminale](#b-terminal), scegli l'ambito **user** |
| in **entrambi** | B con l'ambito **user** copre entrambi, oppure A nell'app |
| per un **progetto di squadra**, così che tutti nel repository lo abbiano | [B](#b-terminal) con l'ambito **project** |
| per **lavorare su Tokenomics stesso** | [C: sviluppo](#c-development) |

### <a name="a-desktop-app"></a>A: App desktop

L'app desktop non ha il comando `/plugin` e non richiede un terminale:

1. Fai clic su **+** accanto alla casella del prompt.
2. Scegli **Plugins** → **Add marketplace** e inserisci `Rheinwolf/tokenomics`.
3. Fai clic su **Install** (o **Add plugin**) accanto a `tokenomics-bar`.
4. Scrivi `/tokenomics-setup` per scegliere cosa mostra la barra.

### <a name="b-terminal"></a>B: Terminale

Serve lo strumento a riga di comando di Claude Code, cioè il comando `claude`. Se il terminale dice *"claude" is not recognized* (o *command not found*), non è installato: usa [A](#a-desktop-app), oppure installalo prima seguendo la [guida di installazione di Anthropic](https://code.claude.com/docs/en/setup).

Dentro una sessione di Claude Code nel terminale:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

oppure direttamente dalla shell (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Rispondi `y` per aggiungere il marketplace, poi scegli un ambito:

| Ambito | Dove la barra è attiva | Adatto per |
|---|---|---|
| **User** (consigliato) | ogni sessione e ogni progetto su questo computer, nel terminale e nella scheda Code dell'app desktop | te stesso |
| **Project** | solo in questo progetto, per tutti quelli che usano il repository (salvato nelle impostazioni del progetto) | squadre |
| **Local** | solo in questo progetto, solo per te | provarlo in un progetto |

### <a name="c-development"></a>C: Sviluppo

Per eseguire Tokenomics da una cartella mentre lo modifichi, vedi [CONTRIBUTING.md](CONTRIBUTING.md):

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Aggiornamento

Claude Code non aggiorna i plugin dei marketplace che hai aggiunto tu, a meno che l'aggiornamento automatico sia attivo per quel marketplace, quindi un'installazione può restare a una versione vecchia. Lo script di aggiornamento porta all'ultima versione ogni installazione di Tokenomics sul computer: l'installazione user e le installazioni project o local nelle rispettive cartelle. Esegue solo i comandi dei plugin di Claude Code stesso (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) e dice chiaramente quando qualcosa non si è potuto aggiornare, per esempio offline. Su Windows trova anche la copia di Claude Code che accompagna l'app desktop; su macOS e Linux richiede il comando `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS e Linux (richiede il comando `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Preferisci leggerlo prima? Scarica [`update.ps1`](../../update.ps1) o [`update.sh`](../../update.sh), dagli un'occhiata ed eseguilo con il percorso completo, per es. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` o `sh ~/Downloads/update.sh`. Poi riavvia l'app di Claude o avvia una nuova sessione; la barra inizia con la sua versione.

Un'installazione precedente alla 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) non può essere aggiornata sul posto; lo script la riconosce e mostra i tre comandi che la sostituiscono.

Per ricevere le versioni future senza lo script, attiva l'aggiornamento automatico per il marketplace `rheinwolf` nel gestore dei plugin di Claude Code (*Turn on auto-update*, sotto `/plugin` → Marketplaces in una sessione del terminale), dove il tuo Claude Code lo offre.

Senza lo script: nell'app desktop tramite **+** → **Plugins**; in un terminale con

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Dopo l'installazione

- Le tue scelte della configurazione (lingua, quali elementi mostrare, valuta) vengono salvate una volta e valgono in ogni sessione e progetto.
- Puoi disattivare Tokenomics in qualsiasi momento nella gestione dei plugin di Claude Code, anche per singoli progetti.
- Per aggiornare, vedi [Aggiornamento](#updating). La barra inizia sempre con la sua versione, `Tokenomics x.y.z`.

Ogni versione viene pubblicata anche su GitHub Packages come pacchetto npm `@rheinwolf/tokenomics-bar` (vedi *Packages* nella pagina del repository), come archivio di quella versione. Claude Code non installa plugin da lì, quindi usa uno dei metodi sopra.

## <a name="setup"></a>Configurazione

Dopo l'installazione, scrivi:

```
/tokenomics-setup
```

Una breve configurazione guidata si apre nella finestra di domande di Claude stesso e chiede, un passo alla volta:

0. **Lingua**: English è sempre proposto, insieme alla lingua rilevata dai tuoi messaggi recenti. Puoi anche scrivere qualsiasi lingua, in inglese o nella tua lingua ("Italian" o "Italiano"). I testi della configurazione esistono in English, Deutsch, Français, Español, Italiano, Polski, Nederlands e Português; le altre lingue ripiegano sull'inglese.
1. **Una domanda per elemento, ciascuna con una breve spiegazione**, a cui rispondi con *Sì* o *No*:
   - limiti di utilizzo (5h / 7d)
   - orari di azzeramento (`resets in 1h59m`)
   - riempimento del contesto
   - modello
   - progetto + branch git
   - righe modificate (`+120 / −30 lines`), chiesto solo se progetto + git è *Sì*
   - costo per riga modificata (`$0.02 / line`), chiesto solo se righe modificate è *Sì*
   - totale del giorno (`today $12.40`), tutte le sessioni di oggi su questo computer
   - durata della sessione

   La cifra del costo è sempre visibile.
2. **Avviso costo**: il costo diventa giallo `△` e rosso `▲` a due importi in USD. Suggerito `$10 / $25`, *Nessun avviso*, oppure scrivi i tuoi (per es. `5/20`).
3. **Avviso limite**: un breve avviso quando un limite 5h, 7d o il limite settimanale Fable supera il 75 %, una volta per limite e periodo di azzeramento. Chiesto solo se i limiti sono visibili.
4. **Limite settimanale Fable** (facoltativo): mostra `7d limit 42%` dopo il nome del modello mentre usi Fable. Richiede una piccola richiesta ad Anthropic, vedi [Privacy](#privacy). Chiesto solo se limiti e modello sono visibili; lo attiva solo un *Sì* esplicito.
5. **Seconda valuta** (facoltativa): per es. EUR, GBP, CHF o qualsiasi codice tu scriva
6. **Cambio** per quella valuta: un **cambio fisso** che scrivi tu (per es. `0.92`) oppure, facoltativamente, il **tasso di riferimento giornaliero della Banca centrale europea** (una richiesta al giorno a ecb.europa.eu, vedi [Privacy](#privacy)). Il cambio o `ECB <date>` compare accanto al valore convertito.

Le tue scelte vengono salvate e valgono per ogni sessione. Finché non esegui la configurazione, tutto è visibile e viene mostrato solo USD.

### <a name="commands"></a>Comandi

| Comando | Cosa fa |
|---|---|
| `/tokenomics-setup` | configurazione guidata (anche `/tokenomics setup`) |
| `/tokenomics` | cambio rapido: compatta (costo, limiti, contesto) ↔ la tua selezione |
| `/tokenomics compact` · `full` | passa alla compatta o torna alla tua selezione |
| `/tokenomics-explain` | spiega la cifra del costo |
| `/tokenomics-changes` | apre o chiude il [pannello delle modifiche](#changes-pane) |
| `/tokenomics-reset` | torna ai valori predefiniti (mantiene la lingua della configurazione) |

### <a name="changes-pane"></a>Pannello delle modifiche

`/tokenomics-changes` apre accanto alla chat un pannello che elenca ogni file modificato dall'ultimo commit, con le righe aggiunte e rimosse per file, i file nuovi segnati con `new` e il totale in alto. Si aggiorna dopo ogni turno e ricorda se era aperto. Esegui di nuovo il comando per chiuderlo.

## Privacy

**Tokenomics non invia nulla su di te da nessuna parte** e non ha telemetria. Di base **non fa alcuna richiesta di rete**; tutto resta sul tuo computer.

Ci sono due eccezioni, entrambe **facoltative (opt-in)**. La prima: se scegli *Cambio BCE giornaliero* in `/tokenomics-setup`, Tokenomics scarica al massimo una volta al giorno i tassi di riferimento pubblici della Banca centrale europea da `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. È un semplice download di un file pubblico: nessun account, nessuna chiave, nessun dato su di te nella richiesta (il server della BCE vede il tuo indirizzo IP, come per qualsiasi sito web). Il risultato resta in cache per la giornata nell'archivio locale dei plugin di Claude Code. Anche un download non riuscito (niente Internet, o una valuta che la BCE non elenca) conta come richiesta di quel giorno; il tentativo successivo è il giorno dopo, o quando esegui di nuovo `/tokenomics-setup`. Con un cambio fisso o solo USD non viene mai fatta alcuna richiesta. Se un valore manca o una chiamata fallisce, quel segmento viene nascosto e l'app non viene mai disturbata.

**Seconda eccezione, anch'essa facoltativa:** se rispondi *Sì* al **limite settimanale Fable** in `/tokenomics-setup`, Tokenomics lo chiede ad Anthropic, perché Claude Code non passa questo limite ai plugin. È la stessa richiesta in sola lettura che Claude Code fa per `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. È Claude Code stesso ad aggiungere il tuo accesso alla richiesta; Tokenomics tiene solo un handle opaco (`$.session.authorize()`) e non vede mai il tuo token. La richiesta non contiene nulla sul tuo lavoro, e della risposta si conserva solo la riga di Fable. La richiesta viene fatta solo mentre il modello è Fable e il modello è visibile (limiti e modello attivi, non in modalità compatta), solo con un abbonamento Claude (dove Claude Code riporta i limiti 5h/7d) con accesso bearer, e solo dopo un turno concluso, all'avvio della sessione o quando concludi `/tokenomics-setup` con *Sì* (se il timer lo consente), mai mentre sei inattivo. Tutte le sessioni condividono un unico timer di 5 minuti, quindi c'è al massimo circa una richiesta ogni 5 minuti; una richiesta fallita non viene ripetuta prima. Disattivarlo in una sessione lo ferma in tutte, e una risposta che arriva dopo la disattivazione viene scartata. Con `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` impostata, Claude Code rifiuta la richiesta.

### <a name="what-it-reads"></a>Cosa legge

| Dato | Perché | Come |
|---|---|---|
| Costo della sessione, limiti 5h/7d, riempimento del contesto, ora di inizio | le cifre della barra | `$.session.usage()`, in locale in Claude Code |
| Nome del modello | il segmento del modello | `$.session.model()` |
| Limite settimanale Fable (facoltativo) | `7d limit 42%` dopo il nome del modello | la risposta di utilizzo di Anthropic (`limits`, la riga `weekly_scoped` di Fable), vedi sopra |
| Cartella del progetto | il suo nome per il segmento del progetto | `$.session.root()` |
| Branch git e modifiche non committate | il segmento `project · branch ✗` e `+/− lines` | tre comandi git in sola lettura eseguiti in locale nella cartella del progetto, elencati sotto |
| I tuoi ultimi messaggi in chat (solo testo) | **solo durante `/tokenomics-setup`**, per indovinare la tua lingua per l'opzione preselezionata; contati in locale, mai salvati né inviati | `$.session.messages()` |

### <a name="programs-it-runs"></a>Programmi che esegue

Tokenomics avvia esattamente un programma: **`git`**, e solo questi tre comandi in sola lettura, scritti come testo fisso in `hooks/register.ts` (funzione `refreshRepo`):

| Comando | Perché |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | il nome del branch corrente (per es. `main`) |
| `git status --porcelain --untracked-files=all` | se ci sono modifiche non committate (la `✗`), e i file nuovi per il pannello delle modifiche |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | quante righe sono state aggiunte e rimosse, per file (`+120 / −30 lines` e il pannello delle modifiche) |

Ognuno inizia con `git -c core.quotePath=false -c core.fsmonitor=false`. La prima impostazione fa sì che git stampi così come sono i nomi di file con dieresi e altre lettere non inglesi. La seconda, insieme a `--no-ext-diff` e `--no-textconv`, impedisce a git di avviare programmi ausiliari che la configurazione git propria di un repository potrebbe indicare.

- Vengono eseguiti nella cartella del progetto della sessione corrente, all'avvio della sessione e dopo ogni turno, con un timeout di 5 secondi.
- Leggono soltanto. Non cambiano nulla, non contattano alcun server (niente `fetch`, `pull` o `push`) e il loro output serve solo a disegnare la barra.
- Se git non è installato o la cartella non è un repository git, il segmento del progetto mostra semplicemente il nome della cartella.
- Per evitarli del tutto, rispondi *No* a **progetto + git** in `/tokenomics-setup` e tieni chiuso il pannello delle modifiche.

### <a name="what-it-stores"></a>Cosa salva

Solo le tue scelte della configurazione (lingua, quali elementi mostrare, interruttore compatto, avviso costo, avviso limite, valuta e cambio, se il pannello delle modifiche è aperto, limite settimanale Fable attivo o no), i costi delle sessioni di oggi per il totale giornaliero (due numeri per sessione: quanto ha aggiunto oggi e il suo totale finora; conservati fino al giorno dopo), quali periodi di limite sono già stati segnalati e, se l'hai scelto, il cambio BCE del giorno per la tua valuta e l'ultima lettura settimanale di Fable (percentuale e ora di azzeramento); una volta che l'hai scelto, anche l'ora dell'ultima richiesta Fable con un id di prenotazione casuale (il timer condiviso di 5 minuti), cancellati quando lo disattivi. Tutto nell'archivio locale dei plugin di Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>Cosa fa ogni hook

| Hook | Cosa fa |
|---|---|
| `session.start` | registra i cinque comandi `/tokenomics…`, carica la configurazione salvata, legge le informazioni git, scarica il cambio BCE giornaliero se l'hai scelto, carica l'ultima lettura settimanale di Fable e, se l'hai scelto ed è il momento, ne chiede una nuova, riapre il pannello delle modifiche se era aperto |
| `command.run` | risponde solo ai cinque comandi `/tokenomics…`; non tocca nessun altro comando |
| `session.measure` | ridisegna la barra quando cambiano costo, limiti o contesto |
| `turn.complete` | aggiorna le informazioni git (e, se l'hai scelto, il cambio BCE del giorno e, al massimo ogni 5 minuti mentre il modello è Fable, il limite settimanale Fable) dopo ogni turno e ridisegna la barra |
| `ui.render` (`AbovePrompt`) | disegna la barra sopra il prompt |
| `ui.render` (`Pane`) | disegna il pannello delle modifiche (`/tokenomics-changes`) |

Tokenomics non usa nessun altro plugin e non chiama nulla al di fuori dell'interfaccia dei plugin di Claude Code stesso.

Hai trovato un problema di sicurezza? Segnalalo in privato, vedi [SECURITY.md](SECURITY.md).

## <a name="development"></a>Sviluppo

```
node --test "test/*.test.ts"
```

esegue ogni controllo in `test/` con il test runner integrato di Node: il formattatore su dati di esempio (abbonamento, fatturazione API, valori mancanti, percorsi Windows), casi limite (output git rovinato, valori NaN e negativi, limiti oltre il 100 %, nomi Unicode, dati BCE incompleti), le traduzioni, un controllo della sintassi e il controllo della versione. GitHub Actions esegue lo stesso su Ubuntu e Windows per ogni push e pull request (vedi `.github/workflows/ci.yml`).

## <a name="contributing"></a>Contribuire

Segnalazioni di bug, idee e traduzioni sono benvenute: vedi [CONTRIBUTING.md](CONTRIBUTING.md) e il [Codice di condotta](CODE_OF_CONDUCT.md). Questo README, gli altri documenti e la wiki sono disponibili anche in altre 15 lingue (i link in alto); sono stati tradotti con l'aiuto dell'IA, e l'inglese resta la versione principale. Come Tokenomics tiene conto del daltonismo e di altre esigenze è descritto in [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Licenza

MIT, vedi [LICENSE](../../LICENSE).
