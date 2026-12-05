<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Privacidade e segurança

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · **Português** · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](Privacy-and-security) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](Translations-pt#documentation-and-wiki).

**O Tokenomics não envia nada sobre você para lugar nenhum.** Sem telemetria. Por padrão, nenhuma requisição de rede.

## <a name="the-two-network-requests-both-opt-in"></a>As duas requisições de rede (ambas opcionais)

### <a name="daily-ecb-rate"></a>Taxa diária do BCE

Só se você escolher *Taxa diária do BCE* em `/tokenomics-setup`: no máximo uma vez por dia o Tokenomics baixa as taxas de referência públicas do Banco Central Europeu de `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Sem conta, sem chave, sem dados sobre você na requisição (o servidor do BCE vê o seu endereço IP, como em qualquer site). O resultado fica em cache durante o dia. Um download que falha (sem internet, ou uma moeda que o BCE não lista) também conta como a requisição daquele dia. Com uma taxa fixa ou só USD, nenhuma requisição é feita.

### <a name="fable-weekly-limit"></a>Limite semanal do Fable

Só se você responder *Sim* para o limite semanal do Fable em `/tokenomics-setup`. O Claude Code não repassa esse limite aos plugins, então o Tokenomics o pede à Anthropic com a mesma requisição somente leitura que o Claude Code faz para `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- O próprio Claude Code adiciona o seu login à requisição. O Tokenomics só guarda um identificador opaco e nunca vê o seu token.
- A requisição não leva nada sobre o seu trabalho. Da resposta, só a linha do Fable (porcentagem e horário de reinício) é guardada.
- Só enquanto o Fable é o modelo e o modelo está visível (limites e modelo ligados, fora do modo compacto), só numa assinatura do Claude (em que o Claude Code informa os limites 5h/7d) com login bearer.
- Só depois de um turno concluído, no início da sessão ou quando você termina `/tokenomics-setup` com *Sim* (se o temporizador permitir), nunca enquanto você está parado. Todas as sessões compartilham um temporizador de 5 minutos, então há no máximo cerca de uma requisição a cada 5 minutos. Uma requisição que falhou não é repetida antes disso.
- Desligar em uma sessão desliga em todas; uma resposta que chegar depois disso é descartada.
- Com `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` definido, o Claude Code recusa a requisição.

## <a name="what-it-reads"></a>O que ele lê

- Os números da sessão pela interface de plugins do Claude Code: custo, limites, contexto, horário de início, modelo, pasta do projeto
- As suas mensagens recentes do chat, **só durante `/tokenomics-setup`**, para adivinhar o seu idioma; contadas localmente, nunca salvas nem enviadas
- Se você optou pelo limite semanal do Fable: a resposta de uso da Anthropic, da qual só a linha do Fable é guardada

## <a name="the-only-program-it-runs"></a>O único programa que ele executa

`git`, com três comandos fixos somente leitura na pasta do seu projeto (limite de tempo de 5 segundos):

| Comando | Para |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | nome da branch |
| `git status --porcelain --untracked-files=all` | o `✗` das alterações sem commit, os arquivos novos para o painel de alterações |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Cada um começa com `git -c core.quotePath=false -c core.fsmonitor=false`: nomes de arquivo com letras não inglesas aparecem como são, e o git não inicia nenhum programa auxiliar que a própria configuração git de um repositório poderia indicar.

Eles não alteram nada e não contatam nenhum servidor. Responda *Não* para projeto + git em `/tokenomics-setup` e mantenha o painel de alterações fechado, e nenhum deles roda.

## <a name="what-it-stores"></a>O que ele salva

No armazenamento local de plugins do Claude Code, só no seu computador:

- as suas escolhas da configuração
- os custos das sessões de hoje para o total do dia: dois números por sessão (o que ela somou hoje e o total dela até agora), identificados pelo horário de início, guardados até o dia seguinte
- quais períodos de limite já foram avisados, para que o aviso de limite apareça só uma vez
- se você optou por isso, a taxa do BCE do dia para a sua moeda
- se você optou por isso, a última leitura semanal do Fable (porcentagem e horário de reinício) e o horário da última requisição do Fable (o temporizador compartilhado de 5 minutos), apagados quando você o desliga

## <a name="reporting-a-security-problem"></a>Relatar um problema de segurança

De forma privada, pela [aba Security](https://github.com/Rheinwolf/tokenomics/security) do repositório → **Report a vulnerability**. Detalhes em [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/pt/SECURITY.md).
