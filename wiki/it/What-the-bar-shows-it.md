<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>Cosa mostra la barra

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · **Italiano** · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> Questa pagina è stata tradotta dall'inglese con l'aiuto dell'IA. Fa fede la [versione inglese](What-the-bar-shows); se la traduzione differisce, vale il testo inglese. I miglioramenti sono benvenuti: [come aiutare](Translations-it#documentation-and-wiki).

Da sinistra a destra:

| Segmento | Esempio | Note |
|---|---|---|
| Nome e versione | `Tokenomics 0.29.0` | sempre per primo |
| Durata della sessione | `1h30m` | dall'avvio della sessione (una sessione ripresa conta dal suo primo avvio) |
| Costo o valore | `API value this session: $4.37` | vedi [[La cifra del costo|The-cost-figure-it]] |
| Limite di 5 ore | `5h limit 41% · resets in 1h59m` | solo con abbonamento |
| Limite di 7 giorni | `7d limit 17% · resets in 3d11h` | solo con abbonamento |
| Contesto | `context 38%` | quanto è piena la finestra di contesto del modello |
| Modello | `Opus 5.5` | con il **limite settimanale Fable** attivo e Fable come modello: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, nei colori del [[Semaforo|Traffic-light-it]]; qualsiasi altro modello mostra solo il nome |
| Progetto e git | `my-project · main ✗` | nome della cartella, branch, `✗` = modifiche non committate |
| Righe | `+120 / −30 lines` | righe non committate rispetto all'ultimo commit; per file nel pannello delle modifiche (`/tokenomics-changes`) |
| Costo per riga | `$0.02 / line` | costo della sessione diviso per le righe modificate; solo per divertimento, non misura la qualità |
| Oggi | `today $12.40` | quanto hanno aggiunto oggi tutte le sessioni su questo computer (costo o valore API); compare quando differisce dal costo di questa sessione. Una sessione che va oltre la mezzanotte aggiunge solo ciò che viene dopo |

Limiti e contesto usano il [[Semaforo|Traffic-light-it]]. Con un avviso costo impostato nella [[Configurazione|Setup-it]], anche il costo: `△` al primo importo, `▲` al secondo.

Con l'**avviso limite** attivo, un breve avviso come `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` compare una volta quando un limite supera il 75 %, e di nuovo solo dopo che quel limite si è azzerato. Con il limite settimanale Fable attivo, recita `▲ Fable 7d limit 78%`.

**Niente viene indovinato.** Se Claude Code non fornisce un valore (per esempio i limiti con la fatturazione API, o il contesto prima della prima risposta), quel segmento viene semplicemente omesso.
