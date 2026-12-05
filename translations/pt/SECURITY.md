<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Política de segurança

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · **Português** · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](../../SECURITY.md) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Versões com suporte

Só a versão mais recente recebe correções de segurança. Por favor, atualize antes de relatar (veja *Atualização* no README).

| Versão | Com suporte |
|---|---|
| a versão mais recente | ✅ |
| mais antigas | ❌ |

## <a name="reporting-a-vulnerability"></a>Relatar uma vulnerabilidade

**Por favor, não abra uma issue pública para problemas de segurança.**

Em vez disso, relate de forma privada pelo GitHub:

1. Abra a [aba Security](https://github.com/Rheinwolf/tokenomics/security) deste repositório.
2. Clique em **Report a vulnerability**.
3. Descreva o que você encontrou, como reproduzir e qual versão você usou.

Só você e o mantenedor podem ver o relato. O Tokenomics é um projeto de hobby mantido por uma pessoa, então as respostas são feitas na medida do possível: normalmente dentro de uma semana. Quando uma correção for lançada, você será creditado nas notas da versão, a menos que prefira não ser.

## <a name="what-counts-as-a-security-issue"></a>O que conta como problema de segurança

Por exemplo:

- O Tokenomics enviar qualquer dado sobre você para qualquer lugar (ele foi feito para não enviar nada)
- O Tokenomics fazer qualquer requisição de rede além do download diário opcional do BCE e da requisição opcional do limite semanal do Fable, ou fazer uma quando você não a escolheu
- O Tokenomics executar qualquer coisa além dos três comandos git somente leitura documentados
- O Tokenomics ler dados além do que o README lista, ou salvá-los
- Uma forma de fazer o Tokenomics executar código ou comandos fornecidos por outra pessoa

Falhas de exibição, números errados ou erros de tradução são bugs normais: para esses, abra uma issue comum.

## <a name="security-design"></a>Projeto de segurança

O que o Tokenomics faz e não faz, para você mesmo poder conferir em `hooks/`:

- **Sem acesso à rede por padrão.** Sem telemetria. Existem duas requisições, ambas opcionais: as taxas de referência diárias públicas do BCE (`ecb.europa.eu`), no máximo uma vez por dia (um download que falha também conta), sem nenhum dado sobre você; e o limite semanal do Fable a partir do endpoint de uso da Anthropic (`api.anthropic.com/api/oauth/usage`), no máximo cerca de a cada 5 minutos, só enquanto o Fable é o modelo numa assinatura do Claude. Para essa, o próprio Claude Code adiciona o seu login; o Tokenomics só guarda um identificador opaco, nunca o token, e não envia nada sobre o seu trabalho.
- **Um programa, somente leitura.** Ele executa só o `git`, com três comandos fixos somente leitura (`rev-parse`, `status`, `diff --numstat`), localmente na pasta do projeto, com um limite de tempo de 5 segundos. Eles desligam o monitor de sistema de arquivos do git, programas de diff externos e conversores de texto, para que a própria configuração git de um repositório não consiga fazê-los iniciar outro programa. Com *Não* para projeto + git em `/tokenomics-setup` e o painel de alterações fechado, ele não executa nenhum.
- **Leitura mínima.** Os números da sessão pela interface de plugins do Claude Code; as suas mensagens recentes do chat só durante `/tokenomics-setup`, para adivinhar o seu idioma, nunca salvas nem enviadas; se você optou por isso, a linha do Fable da resposta de uso da Anthropic.
- **Armazenamento mínimo.** Só as suas escolhas da configuração, os custos das sessões de hoje (dois números por sessão, guardados até o dia seguinte) e quais períodos de limite já foram avisados e, se você optou por isso, a última taxa do BCE, a última leitura semanal do Fable e o horário da última requisição do Fable (apagados quando você o desliga), no armazenamento local de plugins do Claude Code.
- **Sem dependências.** Nenhum pacote do npm nem de qualquer outro lugar; todo o código está neste repositório.

Veja a seção **Privacidade** do [README](README.md) para a lista completa.
