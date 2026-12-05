<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>O que a barra mostra

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · **Português** · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](What-the-bar-shows) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](Translations-pt#documentation-and-wiki).

Da esquerda para a direita:

| Segmento | Exemplo | Observações |
|---|---|---|
| Nome e versão | `Tokenomics 0.29.0` | sempre primeiro |
| Duração da sessão | `1h30m` | desde o início da sessão (uma sessão retomada conta a partir do seu primeiro início) |
| Custo ou valor | `API value this session: $4.37` | veja [[O número do custo|The-cost-figure-pt]] |
| Limite de 5 horas | `5h limit 41% · resets in 1h59m` | só com assinatura |
| Limite de 7 dias | `7d limit 17% · resets in 3d11h` | só com assinatura |
| Contexto | `context 38%` | quão cheia está a janela de contexto do modelo |
| Modelo | `Opus 5.5` | com o **limite semanal do Fable** ligado e o Fable como modelo: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, nas cores do [[Semáforo|Traffic-light-pt]]; qualquer outro modelo mostra só o nome |
| Projeto e git | `my-project · main ✗` | nome da pasta, branch, `✗` = alterações sem commit |
| Linhas | `+120 / −30 lines` | linhas sem commit em relação ao último commit; por arquivo no painel de alterações (`/tokenomics-changes`) |
| Custo por linha | `$0.02 / line` | custo da sessão dividido pelas linhas alteradas; só por diversão, não mede qualidade |
| Hoje | `today $12.40` | o que todas as sessões neste computador somaram hoje (custo ou valor API); aparece quando difere do custo desta sessão. Uma sessão que passa da meia-noite só soma o que vem depois |

Os limites e o contexto usam o [[Semáforo|Traffic-light-pt]]. Com um aviso de custo definido na [[Configuração|Setup-pt]], o custo também: `△` no primeiro valor, `▲` no segundo.

Com o **aviso de limite** ligado, um aviso curto como `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` aparece uma vez quando um limite passa de 75 %, e de novo só depois que esse limite reiniciou. Com o limite semanal do Fable ligado, ele diz `▲ Fable 7d limit 78%`.

**Nada é estimado no chute.** Se o Claude Code não fornecer um valor (por exemplo, limites na cobrança pela API, ou o contexto antes da primeira resposta), aquele segmento é simplesmente omitido.
