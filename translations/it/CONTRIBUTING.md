<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Contribuire a Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · **Italiano** · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](../../CONTRIBUTING.md); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](CONTRIBUTING.md#the-documentation).

Grazie di voler dare una mano! Segnalazioni di bug, idee, traduzioni e codice sono tutti benvenuti.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Segnalare un bug o chiedere una funzione

Apri una [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) e scegli il modello adatto. Indica la tua versione di Tokenomics (la barra inizia con `Tokenomics x.y.z`).

I problemi di sicurezza seguono la via privata descritta in [SECURITY.md](SECURITY.md), non una issue pubblica.

## <a name="translations"></a>Traduzioni

I testi della configurazione e di `/tokenomics-explain` si trovano in `hooks/lang.ts` e `hooks/explain.ts`. Le correzioni di madrelingua sono particolarmente benvenute. Una nuova lingua richiede:

1. una voce in `LANGS` in `hooks/lang.ts` (nome, grafie, parole frequenti, testi della configurazione)
2. una voce in `TEXTS` in `hooks/explain.ts`

La barra in sé resta in inglese.

### <a name="the-documentation"></a>La documentazione

Il README, questo file, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) e la wiki sono disponibili in altre 15 lingue: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski e Nederlands. Sono stati tradotti con l'aiuto dell'IA, e l'inglese resta la versione principale. Le traduzioni dei documenti si trovano in [`translations/`](../../translations), una cartella per lingua (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) con gli stessi nomi di file dell'inglese. Le pagine wiki di una lingua si trovano in `wiki/<code>/` e terminano con il suo codice, per esempio `FAQ-de`.

- Correggi una traduzione con una pull request che modifichi solo quel file.
- Lascia com'è la prima riga (`<!-- translation: … -->`), la barra delle lingue e i link.
- La prima riga contiene un checksum del testo inglese da cui è stata fatta la traduzione. Quando il testo inglese cambia, `test/translations.test.ts` fallisce finché tutte le traduzioni non si sono allineate, così non possono restare indietro. Se modifichi un documento o una pagina wiki in inglese, dillo nella tua pull request; non devi tradurlo tu.
- Issue, discussioni e pull request possono essere scritte nella tua lingua.

## <a name="working-on-the-code"></a>Lavorare sul codice

### <a name="setup"></a>Preparazione

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Per eseguire i controlli ti serve [Node.js](https://nodejs.org/) 22.18 o successivo. Non ci sono pacchetti da installare.

### <a name="checks"></a>Controlli

Eseguili prima di ogni pull request:

```
node --test "test/*.test.ts"
```

Per un rapporto di copertura aggiungi `--experimental-test-coverage`. Gli stessi controlli girano automaticamente su GitHub (Ubuntu e Windows) per ogni push e pull request; vedi `.github/workflows/ci.yml`. I nuovi casi limite vanno in `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Regole che contano

- **Passa `$` solo a funzioni dichiarate in cima al file.** Claude Code rifiuta un mod che passa `$` a una funzione annidata, e la versione vecchia continua a girare in silenzio.
- **Nessun nuovo accesso alla rete, nessun nuovo programma.** Tokenomics non invia nulla sull'utente, non fa richieste oltre al download giornaliero facoltativo della BCE e alla richiesta facoltativa del limite settimanale Fable, ed esegue solo i tre comandi git in sola lettura documentati. Qualsiasi altra cosa richiede un ottimo motivo e un aggiornamento della sezione Privacy del README e di SECURITY.md.
- **La logica pura va in `hooks/format.ts`**, così può essere testata con Node semplice.
- **I dati mancanti nascondono un segmento.** Non indovinare né inventare mai un valore.
- **Inglese** per codice, commenti e la barra.

### <a name="versions"></a>Versioni

I rilasci sono automatici. Quando una nuova versione arriva su `main`, GitHub Actions esegue i controlli, crea il tag `vX.Y.Z` e il rilascio con la sezione di quella versione di `CHANGELOG.md` come note; una sezione mancante fa fallire il rilascio. Pubblica anche la versione come pacchetto npm `@rheinwolf/tokenomics-bar` su GitHub Packages, insieme a qualsiasi versione già rilasciata che lì manchi ancora. Un push su `main` senza nuova versione non rilascia nulla. Dependabot mantiene aggiornate le GitHub Actions.

Ogni rilascio cambia la versione in tutti questi punti, e `test/version.test.ts` verifica che corrispondano:

- `.claude-plugin/plugin.json` e `.claude-plugin/marketplace.json`
- `VERSION` in `hooks/explain.ts`
- la riga `**Version x.y.z**` e la barra di esempio in `README.md`
- la barra di esempio in `wiki/Home.md` e la prima riga in `wiki/What-the-bar-shows.md`
- gli stessi punti nelle traduzioni: `translations/*/README.md`, `wiki/*/Home-*.md` e `wiki/*/What-the-bar-shows-*.md`
- una nuova voce in cima a `CHANGELOG.md`

### Wiki

Le pagine della [wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-it) si trovano nella cartella `wiki/`, le loro traduzioni in `wiki/<code>/`. Modificale lì, in una pull request come qualsiasi altra modifica; ogni push su `main` copia la cartella nella wiki e sostituisce ciò che c'è, quindi le modifiche fatte nell'editor web della wiki non durano.

In una pull request puoi lasciare stare la versione; la imposta il manutentore al momento del rilascio.

## <a name="pull-requests"></a>Pull request

Tienile piccole e concentrate su una cosa sola, descrivi cosa è cambiato e perché, e compila la lista di controllo del modello.

Ogni modifica, comprese quelle del manutentore, entra in `main` tramite una pull request con esattamente un commit, e ogni pull request unita diventa un rilascio con il proprio numero di versione.

Contribuendo, accetti che il tuo lavoro sia pubblicato sotto la [licenza MIT](../../LICENSE) del progetto e segui il [Codice di condotta](CODE_OF_CONDUCT.md).
