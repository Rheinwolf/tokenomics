<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>Installazione

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · **Italiano** · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](Installation); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](Translations-it#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Quale strada fa per te?

| Usi Claude Code … | Installa così |
|---|---|
| solo nell'**app desktop di Claude** (scheda Code) | [A: app desktop](#a-desktop-app) |
| in un **terminale** (il comando `claude`) | [B: terminale](#b-terminal), scegli l'ambito **user** |
| in **entrambi** | B con l'ambito **user** copre entrambi, oppure A nell'app |
| per un **progetto di squadra**, così che tutti nel repository lo abbiano | [B](#b-terminal) con l'ambito **project** |
| per **lavorare su Tokenomics stesso** | [C: sviluppo](#c-development) |

Non sei sicuro? Apri PowerShell (Windows) o Terminale (macOS/Linux) e scrivi `claude --version`. Se compare una versione, hai lo strumento da terminale e puoi usare B. Se dice *not recognized* o *command not found*, usa A.

## <a name="a-desktop-app"></a>A: App desktop

L'app desktop non ha il comando `/plugin` e non richiede un terminale.

1. Fai clic su **+** accanto alla casella del prompt.
2. Scegli **Plugins** → **Add marketplace** e inserisci `Rheinwolf/tokenomics`.
3. Fai clic su **Install** (o **Add plugin**) accanto a `tokenomics-bar`.
4. Scrivi `/tokenomics-setup` per scegliere cosa mostra la barra.

## <a name="b-terminal"></a>B: Terminale

Serve lo strumento a riga di comando di Claude Code (`claude`). Per installarlo, segui la [guida di installazione di Anthropic](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C: Sviluppo

Per eseguire Tokenomics da una cartella mentre lo modifichi:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Dettagli in [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/it/CONTRIBUTING.md).

## <a name="updating"></a>Aggiornamento

Claude Code non aggiorna i plugin dei marketplace che hai aggiunto tu, a meno che l'aggiornamento automatico sia attivo per quel marketplace, quindi un'installazione può restare a una versione vecchia. Lo script di aggiornamento porta all'ultima versione ogni installazione di Tokenomics sul computer: l'installazione user e le installazioni project o local nelle rispettive cartelle. Esegue solo i comandi dei plugin di Claude Code stesso (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) e dice chiaramente quando qualcosa non si è potuto aggiornare, per esempio offline. Su Windows trova anche la copia di Claude Code che accompagna l'app desktop; su macOS e Linux richiede il comando `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS e Linux (richiede il comando `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Preferisci leggerlo prima? Scarica [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) o [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), dagli un'occhiata ed eseguilo con il percorso completo, per es. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` o `sh ~/Downloads/update.sh`. Poi riavvia l'app di Claude o avvia una nuova sessione; la barra inizia con la sua versione.

Un'installazione precedente alla 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) non può essere aggiornata sul posto; lo script la riconosce e mostra i tre comandi che la sostituiscono.

Per ricevere le versioni future senza lo script, attiva l'aggiornamento automatico per il marketplace `rheinwolf` nel gestore dei plugin di Claude Code (*Turn on auto-update*, sotto `/plugin` → Marketplaces in una sessione del terminale), dove il tuo Claude Code lo offre.

Senza lo script: nell'app desktop tramite **+** → **Plugins**; in un terminale con

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Dopo l'installazione

- Esegui `/tokenomics-setup` una volta. Le tue scelte vengono salvate e valgono in ogni sessione e progetto. Fino ad allora tutto è visibile e viene mostrato solo USD.
- Puoi disattivare Tokenomics in qualsiasi momento nella gestione dei plugin di Claude Code, anche per singoli progetti.
- Per aggiornare, vedi [Aggiornamento](#updating). La barra inizia sempre con la sua versione (`Tokenomics x.y.z`). Tutte le versioni: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Problemi comuni

| Problema | Causa e soluzione |
|---|---|
| *"claude" is not recognized* / *command not found* | Lo strumento da terminale non è installato. Usa [A](#a-desktop-app), oppure installalo seguendo la guida di installazione. |
| `/plugin` non fa nulla o è "not available" nell'app desktop | L'app desktop non ha il comando `/plugin`. Usa il menu **+** ([A](#a-desktop-app)). |
| Non è comparsa la domanda sull'ambito | Probabilmente hai installato nell'app desktop, o hai solo aggiunto il marketplace. Verifica che `tokenomics-bar` risulti installato sotto **+** → **Plugins**. |
| La barra compare in un solo progetto | È stata installata con l'ambito **project** o **local**. Installala di nuovo con **user**. |
| Installato, ma niente barra | Vedi [[Risoluzione dei problemi|Troubleshooting-it]]. |

## <a name="uninstalling"></a>Disinstallazione

Rimuovi `tokenomics-bar` nella gestione dei plugin di Claude Code. Non resta nulla, tranne le tue scelte di configurazione salvate nell'archivio locale dei plugin di Claude Code.
