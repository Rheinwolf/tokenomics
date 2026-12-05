<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>Configuração

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · **Português** · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](Setup) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](Translations-pt#documentation-and-wiki).

```
/tokenomics-setup
```

A configuração roda na própria caixa de perguntas do Claude Code, uma pergunta de cada vez, cada uma com uma explicação curta. Você pode cancelar em qualquer pergunta; nada muda nesse caso.

## <a name="language"></a>Idioma

*Which language do you speak?* English é sempre oferecido. A segunda opção é o idioma que o Tokenomics detecta nas suas mensagens recentes, por ex. `Português (detected)`. Você também pode digitar qualquer idioma em **Other**, em inglês ou no seu próprio idioma: `Portuguese`, `Português` e `I speak Portuguese` funcionam.

Os textos da configuração e da explicação existem em English, Deutsch, Français, Español, Italiano, Polski, Nederlands e Português. Os outros idiomas usam o inglês. Veja [[Traduções|Translations-pt]].

## <a name="one-question-per-item"></a>Uma pergunta por item

Cada item é perguntado separadamente, com um exemplo, e respondido com **Sim** ou **Não**:

| Item | Exemplo | Observação |
|---|---|---|
| Limites de uso | `5h limit 41%` | limites de 5 horas e 7 dias, só com assinatura, cores do [[Semáforo|Traffic-light-pt]] |
| Horários de reinício | `resets in 1h59m` | aparecem após cada limite |
| Contexto | `context 38%` | quão cheia está a janela de contexto |
| Modelo | `Opus 5.5` | |
| Projeto + git | `my-project · main ✗` | executa localmente três comandos git somente leitura; com *Não*, nenhum |
| Linhas alteradas | `+120 / −30 lines` | só perguntado se projeto + git for *Sim* |
| Custo por linha | `$0.02 / line` | só perguntado se linhas alteradas for *Sim* |
| Total do dia | `today $12.40` | todas as sessões de hoje neste computador, guardado localmente |
| Duração da sessão | `1h30m` | |

O número do custo sempre aparece. Para mudar uma única resposta depois, é só rodar a configuração de novo.

## <a name="cost-warning"></a>Aviso de custo

O custo fica amarelo `△` no primeiro valor e vermelho `▲` no segundo, em USD. Escolha `$10 / $25`, **Sem aviso**, ou digite os seus em **Other**: `5/20`, `$5 - $20` ou um único valor como `8` (só amarelo).

## <a name="limit-notice"></a>Aviso de limite

*Sim* mostra um aviso curto quando um limite de 5h, 7d ou o limite semanal do Fable passa de 75 %, uma vez por limite e período de reinício. Só perguntado se os limites de uso estiverem visíveis.

## <a name="fable-weekly-limit"></a>Limite semanal do Fable

*Sim* mostra o seu limite semanal do Fable após o nome do modelo, por ex. `Fable 5.2 · 7d limit 42%`, só enquanto o Fable é o modelo. O Claude Code não repassa esse limite aos plugins, então o Tokenomics o pede à Anthropic: a mesma requisição que o `/usage` faz, no máximo cerca de a cada 5 minutos, só numa assinatura do Claude e fora do modo compacto, com o seu login adicionado pelo Claude Code (o Tokenomics nunca vê o token). Veja [[Privacidade e segurança|Privacy-and-security-pt]]. Só perguntado se os limites e o modelo estiverem visíveis; qualquer resposta que não seja um *Sim* explícito o deixa desligado.

## <a name="second-currency"></a>Segunda moeda

O dólar fica sempre. Se quiser, adicione EUR, GBP, CHF ou qualquer código de moeda que você digitar.

## <a name="rate"></a>Taxa

Duas opções:

- **Taxa diária do BCE (internet)**: opcional. Uma vez por dia o Tokenomics baixa as taxas de referência públicas do Banco Central Europeu (cerca de 30 moedas). A barra mostra a data: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Veja [[Privacidade e segurança|Privacy-and-security-pt]].
- **Taxa fixa**: digite em **Other** quanto vale 1 USD na sua moeda, por ex. `0.92`. Nada de internet. A barra mostra a taxa: `$4.37 (≈ 4.02 EUR @ 0.92)`.

Se o BCE não tiver taxa para a sua moeda, ou se você estiver sem internet, o valor convertido é omitido (a última taxa conhecida do dia é mantida).

## <a name="quick-switch"></a>Troca rápida

`/tokenomics` alterna entre uma barra **compacta** (custo, limites e contexto, sem horários de reinício) e **a sua própria seleção** da configuração.

## <a name="saved-for-every-session"></a>Salvo para todas as sessões

Suas escolhas ficam no armazenamento local de plugins do Claude Code e valem para todas as sessões. `/tokenomics-reset` volta ao padrão (tudo visível, só USD, sem aviso de custo, aviso de limite ligado, sem limite semanal do Fable) e mantém o seu idioma.
