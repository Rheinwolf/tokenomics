<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Accessibilità

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · **Italiano** · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](../../ACCESSIBILITY.md); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](CONTRIBUTING.md#the-documentation).

Tokenomics dovrebbe essere leggibile per tutti, comprese le persone daltoniche o ipovedenti.

## <a name="what-we-do"></a>Cosa facciamo

- **Il colore non è mai l'unico segnale.** Il giallo è sempre accompagnato da `△`, il rosso da `▲`, e ogni valore è scritto anche come numero (`context 82%`). Il semaforo funziona anche con il daltonismo rosso-verde.
- **Solo testo.** La barra è testo semplice disegnato da Claude Code stesso, quindi segue il tuo tema di Claude Code (chiaro o scuro), la dimensione del carattere e qualsiasi zoom tu usi.
- **Calma di base.** Ricevono un colore solo i valori che possono esaurirsi; tutto il resto resta smorzato. Niente lampeggia né si muove.
- **Quantità di informazioni regolabile.** `/tokenomics-setup` chiede di ogni elemento uno per uno, con una spiegazione, e `/tokenomics` passa a una barra compatta e ritorno.
- **La tua lingua per configurazione e aiuto.** `/tokenomics-setup` e `/tokenomics-explain` sono disponibili in 8 lingue; la configurazione chiede per prima cosa la lingua e accetta qualsiasi grafia del suo nome. La documentazione e la wiki sono disponibili in 16 lingue, con una barra delle lingue in cima a ogni pagina.
- **Solo tastiera.** Tutto funziona tramite comandi slash e la finestra di domande di Claude Code stesso; non serve il mouse.

## <a name="supported-environments"></a>Ambienti supportati

- App desktop di Claude Code (scheda Code) su Windows e macOS
- Claude Code nel terminale

Testato dal manutentore su Windows 11 con l'app desktop, tema scuro.

## <a name="known-limitations"></a>Limiti noti

- **Lettori di schermo:** la barra è testo semplice, ma come viene letta dipende da Claude Code e dal tuo lettore di schermo. Non è ancora stato testato.
- **La barra in sé è in inglese** (etichette come `context`, `limit`, `resets in`). Sono tradotti solo i testi della configurazione e della spiegazione.
- **Le traduzioni** diverse dall'inglese e dal tedesco non sono ancora state riviste da madrelingua. I documenti e le pagine wiki tradotti sono stati fatti con l'aiuto dell'IA; in caso di differenze vale il testo inglese.
- **I colori** sono i colori del tema di Claude Code per successo, avviso ed errore; Tokenomics non può cambiarli.

## <a name="reporting-a-barrier"></a>Segnalare una barriera

Se qualcosa è difficile da leggere o da usare per te, apri una [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) e descrivi cosa usi (per es. lettore di schermo, contrasto elevato, zoom). I problemi di accessibilità vengono trattati come bug.
