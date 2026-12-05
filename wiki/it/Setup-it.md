<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>Configurazione

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · **Italiano** · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](Setup); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](Translations-it#documentation-and-wiki).

```
/tokenomics-setup
```

La configurazione si svolge nella finestra di domande di Claude Code stesso, una domanda alla volta, ciascuna con una breve spiegazione. Puoi annullare a qualsiasi domanda; in quel caso non cambia nulla.

## <a name="language"></a>Lingua

*Which language do you speak?* English è sempre proposto. La seconda opzione è la lingua che Tokenomics rileva dai tuoi messaggi recenti, per es. `Italiano (detected)`. Puoi anche scrivere qualsiasi lingua sotto **Other**, in inglese o nella tua lingua: `Italian`, `Italiano` e `I speak Italian` funzionano tutti.

I testi della configurazione e della spiegazione esistono in English, Deutsch, Français, Español, Italiano, Polski, Nederlands e Português. Le altre lingue ripiegano sull'inglese. Vedi [[Traduzioni|Translations-it]].

## <a name="one-question-per-item"></a>Una domanda per elemento

Ogni elemento viene chiesto a parte, con un esempio, e si risponde con **Sì** o **No**:

| Elemento | Esempio | Nota |
|---|---|---|
| Limiti di utilizzo | `5h limit 41%` | limiti di 5 ore e di 7 giorni, solo con abbonamento, colori del [[Semaforo|Traffic-light-it]] |
| Orari di azzeramento | `resets in 1h59m` | mostrati dopo ogni limite |
| Contesto | `context 38%` | quanto è piena la finestra di contesto |
| Modello | `Opus 5.5` | |
| Progetto + git | `my-project · main ✗` | esegue in locale tre comandi git in sola lettura; con *No* nessuno |
| Righe modificate | `+120 / −30 lines` | chiesto solo se progetto + git è *Sì* |
| Costo per riga | `$0.02 / line` | chiesto solo se righe modificate è *Sì* |
| Totale del giorno | `today $12.40` | tutte le sessioni di oggi su questo computer, salvato in locale |
| Durata della sessione | `1h30m` | |

La cifra del costo è sempre visibile. Per cambiare una singola risposta in seguito, basta eseguire di nuovo la configurazione.

## <a name="cost-warning"></a>Avviso costo

Il costo diventa giallo `△` al primo importo e rosso `▲` al secondo, in USD. Scegli `$10 / $25`, **Nessun avviso**, oppure scrivi i tuoi sotto **Other**: `5/20`, `$5 - $20` o un solo importo come `8` (solo giallo).

## <a name="limit-notice"></a>Avviso limite

*Sì* mostra un breve avviso quando un limite 5h, 7d o il limite settimanale Fable supera il 75 %, una volta per limite e periodo di azzeramento. Chiesto solo se i limiti di utilizzo sono visibili.

## <a name="fable-weekly-limit"></a>Limite settimanale Fable

*Sì* mostra il tuo limite settimanale Fable dopo il nome del modello, per es. `Fable 5.2 · 7d limit 42%`, solo mentre il modello è Fable. Claude Code non passa questo limite ai plugin, quindi Tokenomics lo chiede ad Anthropic: la stessa richiesta che fa `/usage`, al massimo circa ogni 5 minuti, solo con un abbonamento Claude e non in modalità compatta, con il tuo accesso aggiunto da Claude Code (Tokenomics non vede mai il token). Vedi [[Privacy e sicurezza|Privacy-and-security-it]]. Chiesto solo se limiti e modello sono visibili; qualsiasi risposta diversa da un *Sì* esplicito lo lascia spento.

## <a name="second-currency"></a>Seconda valuta

Il dollaro resta sempre. Se vuoi, aggiungi EUR, GBP, CHF o qualsiasi codice di valuta tu scriva.

## <a name="rate"></a>Cambio

Due scelte:

- **Cambio BCE giornaliero (Internet)**: facoltativo. Una volta al giorno Tokenomics scarica i tassi di riferimento pubblici della Banca centrale europea (circa 30 valute). La barra mostra la data: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Vedi [[Privacy e sicurezza|Privacy-and-security-it]].
- **Cambio fisso**: scrivi sotto **Other** quanto vale 1 USD nella tua valuta, per es. `0.92`. Niente Internet. La barra mostra il cambio: `$4.37 (≈ 4.02 EUR @ 0.92)`.

Se la BCE non ha un cambio per la tua valuta, o sei offline, il valore convertito viene omesso (si mantiene l'ultimo cambio noto della giornata).

## <a name="quick-switch"></a>Cambio rapido

`/tokenomics` passa da una barra **compatta** (costo, limiti e contesto, senza orari di azzeramento) alla **tua selezione** della configurazione, e viceversa.

## <a name="saved-for-every-session"></a>Salvato per ogni sessione

Le tue scelte sono salvate nell'archivio locale dei plugin di Claude Code e valgono per ogni sessione. `/tokenomics-reset` torna ai valori predefiniti (tutto visibile, solo USD, nessun avviso costo, avviso limite attivo, nessun limite settimanale Fable) e mantiene la tua lingua.
