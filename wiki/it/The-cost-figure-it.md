<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>La cifra del costo

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · **Italiano** · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](The-cost-figure); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](Translations-it#documentation-and-wiki).

Claude Code calcola sempre quanto costa una sessione ai prezzi di listino dell'API, anche con un abbonamento. Tokenomics mostra quel numero e lo etichetta in base a come paghi.

## <a name="on-a-subscription"></a>Con un abbonamento

```
API value this session: $4.37 · covered by subscription
```

Tokenomics sa che hai un abbonamento perché Claude Code riporta limiti di 5 ore o di 7 giorni.

La cifra è quanto questa sessione **costerebbe** ai prezzi di listino dell'API. **Non** viene fatturata. Il prezzo del tuo piano non viene sottratto e la cifra riguarda solo questa sessione, quindi **non è un risparmio**.

## <a name="on-api-billing"></a>Con la fatturazione API

```
API cost this session: $4.37
```

Una stima lato client ai prezzi di listino. Fa fede la tua fattura.

## <a name="a-trailing-"></a>Un `*` finale

`$4.37*` indica che un modello senza prezzo noto è stato conteggiato con le tariffe di un altro modello.

## <a name="second-currency"></a>Seconda valuta

Se ne hai impostata una nella [[Configurazione|Setup-it]], il valore convertito usa il tuo cambio fisso o, se l'hai scelto, il tasso di riferimento giornaliero della Banca centrale europea.

Scrivi `/tokenomics-explain` per avere questa spiegazione dentro Claude Code, nella lingua della tua configurazione.
