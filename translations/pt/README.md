<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Ícone do Tokenomics">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · **Português** · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · [Italiano](../it/README.md) · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](../../README.md) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](CONTRIBUTING.md#the-documentation).

**Versão 0.29.0** · Licença MIT · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-pt) · [Histórico de mudanças](../../CHANGELOG.md) · [Segurança](SECURITY.md) · [Como contribuir](CONTRIBUTING.md) · [Acessibilidade](ACCESSIBILITY.md)

*Token + economics (tokens + economia):* uma barra calma e fácil de ler acima do campo de prompt do Claude Code (aplicativo de desktop e terminal) que mostra quanto custa a sessão atual e quanto dos seus limites ela usa:

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Acesso antecipado:** o Tokenomics é construído sobre a interface de mods do Claude Code, que o próprio Claude Code marca como Early Access (acesso antecipado): ela pode mudar entre versões do Claude Code sem aviso. Se a barra sumir depois de uma atualização do Claude Code, veja [Solução de problemas](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-pt#the-bar-disappeared-after-a-claude-code-update) e, por favor, [relate o problema](https://github.com/Rheinwolf/tokenomics/issues/new/choose).

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>O que ela mostra

| Segmento | Exemplo | Fonte |
|---|---|---|
| Custo / valor API | `API cost this session: $4.37` | `$.session.usage().cost` |
| Limite de 5 horas + reinício | `5h limit 41% · resets in 1h59m` | `rateLimits` (só com assinatura) |
| Limite de 7 dias + reinício | `7d limit 17% · resets in 3d11h` | `rateLimits` (só com assinatura) |
| Uso do contexto | `context 38%` | `context.percent` |
| Modelo | `Opus 5.5` | `$.session.model()` |
| Limite semanal do Fable | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | após o nome do modelo, só enquanto o Fable é o modelo; opcional (opt-in), a partir da resposta de uso da Anthropic (veja [Privacidade](#privacy)) |
| Projeto · branch · sem commit | `LottoLabor · main ✗` | raiz do projeto + git |
| Linhas | `+120 / −30 lines` | git diff sem commit em relação a `HEAD`; por arquivo no [painel de alterações](#changes-pane) |
| Custo por linha | `$0.02 / line` | custo da sessão ÷ linhas alteradas |
| Hoje | `today $12.40` | o que todas as sessões neste computador somaram hoje; aparece quando difere do custo desta sessão |
| Duração | `1h30m` | horário de início da sessão |

Qualquer valor que o aplicativo não forneça é simplesmente omitido. Nada é estimado no chute.

### <a name="traffic-light"></a>Semáforo
A cor nunca é o único sinal: um símbolo também é adicionado.

Os limites (5h / 7d, e o limite semanal do Fable após o nome do modelo) e o contexto usam o mesmo semáforo:

- até 50 %: verde
- até 75 %: amarelo + `△`
- acima de 75 %: vermelho + `▲`

Com um **aviso de custo** definido em `/tokenomics-setup`, o custo usa os mesmos sinais: amarelo `△` no primeiro valor, vermelho `▲` no segundo. Um **aviso de limite** aparece uma vez quando um limite passa de 75 %.

## <a name="the-cost-figure"></a>O número do custo

O Claude Code sempre calcula o custo de uma sessão a preços de tabela da API, mesmo com assinatura. O Tokenomics detecta sozinho o tipo de cobrança:

- **Assinatura** (detectada porque existem dados de limite 5h/7d):
  `API value this session: $4.37 · covered by subscription`
  É quanto a sessão *custaria* a preços da API. Não é cobrado, o preço do seu plano **não** é descontado, e vale só para esta sessão. Portanto, não é uma "economia".
- **Cobrança pela API:** `API cost this session: $4.37`
  Uma estimativa do lado do cliente. Sua fatura é a referência final.
- Um `*` no final significa que um modelo sem preço conhecido foi contado com as tarifas de outro modelo.

Digite `/tokenomics-explain` para ver esta explicação dentro do aplicativo.

## <a name="install"></a>Instalação

### <a name="which-way-is-right-for-you"></a>Qual forma é a certa para você?

| Você usa o Claude Code … | Instale assim |
|---|---|
| só no **aplicativo de desktop do Claude** (aba Code) | [A: aplicativo de desktop](#a-desktop-app) |
| em um **terminal** (o comando `claude`) | [B: terminal](#b-terminal), escolha o escopo **user** |
| nos **dois** | B com o escopo **user** cobre os dois, ou A no aplicativo |
| para um **projeto de equipe**, para que todos no repositório o tenham | [B](#b-terminal) com o escopo **project** |
| para **trabalhar no próprio Tokenomics** | [C: desenvolvimento](#c-development) |

### <a name="a-desktop-app"></a>A: Aplicativo de desktop

O aplicativo de desktop não tem o comando `/plugin` e não precisa de terminal:

1. Clique em **+** ao lado da caixa de prompt.
2. Escolha **Plugins** → **Add marketplace** e digite `Rheinwolf/tokenomics`.
3. Clique em **Install** (ou **Add plugin**) ao lado de `tokenomics-bar`.
4. Digite `/tokenomics-setup` para escolher o que a barra mostra.

### B: Terminal

Isto precisa da ferramenta de linha de comando do Claude Code, ou seja, o comando `claude`. Se o seu terminal disser *"claude" is not recognized* (ou *command not found*), ela não está instalada: use [A](#a-desktop-app) ou instale-a antes seguindo o [guia de instalação da Anthropic](https://code.claude.com/docs/en/setup).

Dentro de uma sessão do Claude Code no terminal:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

ou direto do shell (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Responda `y` para adicionar o marketplace e depois escolha um escopo:

| Escopo | Onde a barra fica ativa | Bom para |
|---|---|---|
| **User** (recomendado) | todas as sessões e todos os projetos neste computador, no terminal e na aba Code do aplicativo de desktop | você mesmo |
| **Project** | só neste projeto, para todos que usam o repositório (salvo nas configurações do projeto) | equipes |
| **Local** | só neste projeto, só para você | experimentar em um projeto |

### <a name="c-development"></a>C: Desenvolvimento

Para rodar o Tokenomics a partir de uma pasta enquanto você o altera, veja [CONTRIBUTING.md](CONTRIBUTING.md):

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Atualização

O Claude Code não atualiza plugins de marketplaces que você mesmo adicionou, a menos que a atualização automática esteja ligada para esse marketplace, então uma instalação pode ficar parada numa versão antiga. O script de atualização leva toda instalação do Tokenomics no computador para a versão mais nova: a instalação de usuário e as instalações de projeto ou locais nas pastas delas. Ele só executa os comandos de plugin do próprio Claude Code (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) e diz claramente quando algo não pôde ser atualizado, por exemplo sem internet. No Windows ele também encontra a cópia do Claude Code que vem com o aplicativo de desktop; no macOS e no Linux ele precisa do comando `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS e Linux (precisa do comando `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Prefere ler antes? Baixe [`update.ps1`](../../update.ps1) ou [`update.sh`](../../update.sh), dê uma olhada e execute-o com o caminho completo, por ex. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` ou `sh ~/Downloads/update.sh`. Depois reinicie o aplicativo do Claude ou inicie uma nova sessão; a barra começa com a sua versão.

Uma instalação de antes da 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) não pode ser atualizada no lugar; o script a reconhece e mostra os três comandos que a substituem.

Para receber as próximas versões sem o script, ligue a atualização automática para o marketplace `rheinwolf` no gerenciador de plugins do Claude Code (*Turn on auto-update*, em `/plugin` → Marketplaces numa sessão de terminal), onde o seu Claude Code oferecer essa opção.

Sem o script: no aplicativo de desktop por **+** → **Plugins**; num terminal com

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Depois de instalar

- Suas escolhas da configuração (idioma, quais itens aparecem, moeda) são salvas uma vez e valem em todas as sessões e projetos.
- Você pode desligar o Tokenomics a qualquer momento no gerenciamento de plugins do Claude Code, também para projetos individuais.
- Para atualizar, veja [Atualização](#updating). A barra sempre começa com a sua versão, `Tokenomics x.y.z`.

Cada versão também é publicada no GitHub Packages como o pacote npm `@rheinwolf/tokenomics-bar` (veja *Packages* na página do repositório), como um arquivo daquela versão. O Claude Code não instala plugins de lá, então use uma das formas acima.

## <a name="setup"></a>Configuração

Depois de instalar, digite:

```
/tokenomics-setup
```

Uma configuração guiada curta abre na caixa de perguntas do próprio Claude e pergunta, um passo de cada vez:

0. **Idioma**: English é sempre oferecido, junto com o idioma detectado nas suas mensagens recentes. Você também pode digitar qualquer idioma, em inglês ou no seu próprio idioma ("Portuguese" ou "Português"). Os textos da configuração existem em English, Deutsch, Français, Español, Italiano, Polski, Nederlands e Português; os outros idiomas usam o inglês.
1. **Uma pergunta por item, cada uma com uma explicação curta**, respondida com *Sim* ou *Não*:
   - limites de uso (5h / 7d)
   - horários de reinício (`resets in 1h59m`)
   - uso do contexto
   - modelo
   - projeto + branch git
   - linhas alteradas (`+120 / −30 lines`), só perguntado se projeto + git for *Sim*
   - custo por linha alterada (`$0.02 / line`), só perguntado se linhas alteradas for *Sim*
   - total do dia (`today $12.40`), todas as sessões de hoje neste computador
   - duração da sessão

   O número do custo sempre aparece.
2. **Aviso de custo**: o custo fica amarelo `△` e vermelho `▲` em dois valores em USD. Sugestão `$10 / $25`, *Sem aviso*, ou digite os seus (por ex. `5/20`).
3. **Aviso de limite**: um aviso curto quando um limite de 5h, 7d ou o limite semanal do Fable passa de 75 %, uma vez por limite e período. Só perguntado se os limites estiverem visíveis.
4. **Limite semanal do Fable** (opcional): mostra `7d limit 42%` após o nome do modelo enquanto você usa o Fable. Precisa de uma pequena requisição à Anthropic, veja [Privacidade](#privacy). Só perguntado se os limites e o modelo estiverem visíveis; só um *Sim* explícito o liga.
5. **Segunda moeda** (opcional): por ex. EUR, GBP, CHF ou qualquer código que você digitar
6. **Taxa** para essa moeda: uma **taxa fixa** que você digita (por ex. `0.92`) ou, de forma opcional, a **taxa de referência diária do Banco Central Europeu** (uma requisição por dia para ecb.europa.eu, veja [Privacidade](#privacy)). A taxa ou `ECB <date>` aparece ao lado do valor convertido.

Suas escolhas são salvas e valem para todas as sessões. Até você rodar a configuração, tudo fica visível e só USD aparece.

### <a name="commands"></a>Comandos

| Comando | O que faz |
|---|---|
| `/tokenomics-setup` | configuração guiada (também `/tokenomics setup`) |
| `/tokenomics` | troca rápida: compacta (custo, limites, contexto) ↔ a sua seleção |
| `/tokenomics compact` · `full` | vai para a compacta ou volta para a sua seleção |
| `/tokenomics-explain` | explica o número do custo |
| `/tokenomics-changes` | abre ou fecha o [painel de alterações](#changes-pane) |
| `/tokenomics-reset` | volta ao padrão (mantém o idioma da configuração) |

### <a name="changes-pane"></a>Painel de alterações

`/tokenomics-changes` abre um painel ao lado do chat que lista todo arquivo alterado desde o último commit, com as linhas adicionadas e removidas por arquivo, arquivos novos marcados com `new`, e o total no topo. Ele se atualiza depois de cada turno e lembra se estava aberto. Rode o comando de novo para fechá-lo.

## <a name="privacy"></a>Privacidade

**O Tokenomics não envia nada sobre você para lugar nenhum** e não tem telemetria. Por padrão ele **não faz nenhuma requisição de rede**; tudo fica no seu computador.

Existem duas exceções, ambas **opcionais (opt-in)**. A primeira: se você escolher *Taxa diária do BCE* em `/tokenomics-setup`, o Tokenomics baixa no máximo uma vez por dia as taxas de referência públicas do Banco Central Europeu de `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. É um download simples de um arquivo público: sem conta, sem chave, sem nenhum dado sobre você na requisição (o servidor do BCE vê o seu endereço IP, como em qualquer site). O resultado fica em cache durante o dia no armazenamento local de plugins do Claude Code. Um download que falha (sem internet, ou uma moeda que o BCE não lista) também conta como a requisição daquele dia; a próxima tentativa é no dia seguinte, ou quando você rodar `/tokenomics-setup` de novo. Com uma taxa fixa ou só USD, nenhuma requisição é feita. Se um valor faltar ou uma chamada falhar, aquele segmento é ocultado e o aplicativo nunca é atrapalhado.

**Segunda exceção, também opcional:** se você responder *Sim* para o **limite semanal do Fable** em `/tokenomics-setup`, o Tokenomics o pede à Anthropic, porque o Claude Code não repassa esse limite aos plugins. É a mesma requisição somente leitura que o Claude Code faz para `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. O próprio Claude Code adiciona o seu login à requisição; o Tokenomics só guarda um identificador opaco (`$.session.authorize()`) e nunca vê o seu token. A requisição não leva nada sobre o seu trabalho, e só a linha do Fable da resposta é guardada. Uma requisição só é feita enquanto o Fable é o modelo e o modelo está visível (limites e modelo ligados, fora do modo compacto), só com uma assinatura do Claude (em que o Claude Code informa os limites 5h/7d) com login bearer, e só depois de um turno concluído, no início da sessão ou quando você termina `/tokenomics-setup` com *Sim* (se o temporizador permitir), nunca enquanto você está parado. Todas as sessões compartilham um temporizador de 5 minutos, então há no máximo cerca de uma requisição a cada 5 minutos; uma requisição que falhou não é repetida antes disso. Desligar em uma sessão desliga em todas, e uma resposta que chegar depois que você desligou é descartada. Com `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` definido, o Claude Code recusa a requisição.

### <a name="what-it-reads"></a>O que ele lê

| Dado | Por quê | Como |
|---|---|---|
| Custo da sessão, limites 5h/7d, uso do contexto, horário de início | os números da barra | `$.session.usage()`, local no Claude Code |
| Nome do modelo | o segmento do modelo | `$.session.model()` |
| Limite semanal do Fable (opcional) | `7d limit 42%` após o nome do modelo | a resposta de uso da Anthropic (`limits`, a linha `weekly_scoped` do Fable), veja acima |
| Pasta do projeto | o nome dela para o segmento do projeto | `$.session.root()` |
| Branch git e alterações sem commit | o segmento `project · branch ✗` e `+/− lines` | três comandos git somente leitura executados localmente na pasta do projeto, listados abaixo |
| Suas últimas mensagens do chat (só texto) | **só durante `/tokenomics-setup`**, para adivinhar o seu idioma para a opção pré-selecionada; contadas localmente, nunca salvas nem enviadas | `$.session.messages()` |

### <a name="programs-it-runs"></a>Programas que ele executa

O Tokenomics inicia exatamente um programa: **`git`**, e só estes três comandos somente leitura, escritos como texto fixo em `hooks/register.ts` (função `refreshRepo`):

| Comando | Por quê |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | o nome da branch atual (por ex. `main`) |
| `git status --porcelain --untracked-files=all` | se há alterações sem commit (o `✗`), e os arquivos novos para o painel de alterações |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | quantas linhas foram adicionadas e removidas, por arquivo (`+120 / −30 lines` e o painel de alterações) |

Cada um começa com `git -c core.quotePath=false -c core.fsmonitor=false`. A primeira configuração faz o git mostrar nomes de arquivo com acentos e outras letras não inglesas como eles são. A segunda, junto com `--no-ext-diff` e `--no-textconv`, impede o git de iniciar programas auxiliares que a própria configuração git de um repositório poderia indicar.

- Eles rodam na pasta do projeto da sessão atual, no início da sessão e depois de cada turno, com um limite de tempo de 5 segundos.
- Eles só leem. Não alteram nada, não contatam nenhum servidor (nada de `fetch`, `pull` ou `push`) e a saída deles só é usada para desenhar a barra.
- Se o git não estiver instalado ou a pasta não for um repositório git, o segmento do projeto simplesmente mostra o nome da pasta.
- Para evitá-los por completo, responda *Não* para **projeto + git** em `/tokenomics-setup` e mantenha o painel de alterações fechado.

### <a name="what-it-stores"></a>O que ele salva

Só as suas escolhas da configuração (idioma, quais itens aparecem, troca para compacta, aviso de custo, aviso de limite, moeda e taxa, se o painel de alterações está aberto, limite semanal do Fable ligado ou desligado), os custos das sessões de hoje para o total do dia (dois números por sessão: o que ela somou hoje e o total dela até agora; guardados até o dia seguinte), quais períodos de limite já foram avisados e, se você optou por isso, a taxa do BCE do dia para a sua moeda e a última leitura semanal do Fable (porcentagem e horário de reinício); depois que você optou por isso, também o horário da última requisição do Fable com um id aleatório de reserva (o temporizador compartilhado de 5 minutos), apagados quando você o desliga. Tudo no armazenamento local de plugins do Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>O que cada hook faz

| Hook | O que faz |
|---|---|
| `session.start` | registra os cinco comandos `/tokenomics…`, carrega a sua configuração salva, lê as informações do git, busca a taxa diária do BCE se você optou por isso, carrega a última leitura semanal do Fable e, se você optou por isso e estiver na hora, pede uma nova, reabre o painel de alterações se ele estava aberto |
| `command.run` | responde só aos cinco comandos `/tokenomics…`; não toca em nenhum outro comando |
| `session.measure` | redesenha a barra quando custo, limites ou contexto mudam |
| `turn.complete` | atualiza as informações do git (e, se você optou por isso, a taxa do BCE do dia e, no máximo a cada 5 minutos enquanto o Fable é o modelo, o limite semanal do Fable) depois de cada turno e redesenha a barra |
| `ui.render` (`AbovePrompt`) | desenha a barra acima do prompt |
| `ui.render` (`Pane`) | desenha o painel de alterações (`/tokenomics-changes`) |

O Tokenomics não usa nenhum outro plugin e não chama nada fora da própria interface de plugins do Claude Code.

Encontrou um problema de segurança? Por favor, relate-o de forma privada, veja [SECURITY.md](SECURITY.md).

## <a name="development"></a>Desenvolvimento

```
node --test "test/*.test.ts"
```

executa todas as verificações em `test/` com o executor de testes embutido do Node: o formatador com dados de exemplo (assinatura, cobrança pela API, valores ausentes, caminhos do Windows), casos extremos (saída quebrada do git, valores NaN e negativos, limites acima de 100 %, nomes Unicode, dados incompletos do BCE), as traduções, uma verificação de sintaxe e a verificação de versão. O GitHub Actions executa o mesmo no Ubuntu e no Windows a cada push e pull request (veja `.github/workflows/ci.yml`).

## <a name="contributing"></a>Como contribuir

Relatos de bugs, ideias e traduções são bem-vindos: veja [CONTRIBUTING.md](CONTRIBUTING.md) e o [Código de conduta](CODE_OF_CONDUCT.md). Este README, os outros documentos e o wiki também estão disponíveis em mais 15 idiomas (os links no topo); eles foram traduzidos com ajuda de IA, e o inglês continua sendo a versão principal. Como o Tokenomics lida com daltonismo e outras necessidades está descrito em [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Licença

MIT, veja [LICENSE](../../LICENSE).
