<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Solução de problemas

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · **Português** · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](Troubleshooting) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](Translations-pt#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>A barra não aparece

- Confira se `tokenomics-bar` está instalado e ativado no gerenciamento de plugins do Claude Code.
- Procure no chat uma **linha cinza** que começa com `tokenomics-bar`, por exemplo `reload failed: …` ou `hooks module did not load: …`. Ela diz qual é o problema. Por favor, cole-a num [relato de bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- A barra se esconde enquanto o Claude Code ainda não informa nenhum número. Envie uma mensagem e ela aparece.
- Se a faixa acima do prompt estiver recolhida, expanda-a de novo.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>A barra sumiu depois de uma atualização do Claude Code

O Tokenomics é construído sobre a interface de mods do Claude Code, que o Claude Code marca como Early Access (acesso antecipado): ela pode mudar entre versões do Claude Code sem aviso. Se a barra sumir logo depois de uma atualização:

- Procure a **linha cinza** descrita acima e cole-a num [relato de bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose), junto com a sua versão do Claude Code.
- Atualize o Tokenomics (veja [[Instalação|Installation-pt]]); talvez uma correção já tenha saído.

## <a name="a-command-is-missing-from-the--list"></a>Falta um comando na lista `/`

O Claude Code lê a lista de comandos quando uma sessão começa. Inicie uma nova sessão. Até lá, as mesmas funções funcionam com espaço: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>Sem limites 5h / 7d

Os limites só existem com assinatura, e só depois da primeira resposta numa sessão. Na cobrança pela API eles são omitidos de propósito.

## <a name="no-project-or-branch"></a>Sem projeto ou branch

A pasta não é um repositório git, o git não está instalado, ou você respondeu *Não* para projeto + git em `/tokenomics-setup`.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>O git está faltando, está lento ou a pasta é incomum

O Tokenomics nunca espera pelo git e nunca mostra um erro por causa dele:

- **git não instalado** ou a pasta não é um repositório: projeto, branch e linhas alteradas são simplesmente omitidos. O resto da barra funciona normalmente.
- **git lento** (repositórios muito grandes): cada comando git é interrompido após 5 segundos. Branch e linhas alteradas ficam então omitidos até a próxima atualização, que tenta de novo.
- **Saída incomum** (linhas cortadas, nomes de arquivo estranhos): as linhas que o Tokenomics não consegue ler são ignoradas, nunca adivinhadas. Nomes de arquivo com acentos ou outras letras não inglesas aparecem como são.

## <a name="offline-or-the-ecb-is-unreachable"></a>Sem internet ou o BCE está fora do ar

Com a taxa diária do BCE ligada, o Tokenomics consulta o BCE no máximo uma vez por dia. Se esse download falhar, o valor convertido mantém a última taxa que tiver; se não houver nenhuma, só dólares aparecem. Nada bloqueia a barra. A próxima tentativa é no dia seguinte, ou na hora, quando você rodar `/tokenomics-setup` de novo.

O BCE lista cerca de 30 moedas. Para uma que ele não lista, a configuração avisa no final; escolha uma taxa fixa no lugar.

## <a name="odd-numbers-from-claude-code"></a>Números estranhos vindos do Claude Code

Valores negativos, ausentes ou inválidos ficam ocultos, nunca aparecem como `NaN` ou `-1%`. Limites acima de 100 % continuam vermelhos com `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>O custo parece diferente da minha fatura

O número é uma estimativa do lado do cliente a preços de tabela. Veja [[O número do custo|The-cost-figure-pt]].

## <a name="other-chats-still-show-an-old-version"></a>Outros chats ainda mostram uma versão antiga

O Claude Code não atualiza plugins de marketplaces que você adicionou, a menos que a atualização automática esteja ligada para eles. Rode o script de atualização, uma linha no PowerShell ou num terminal, de [Instalação → Atualização](Installation-pt#updating), e depois reinicie o aplicativo do Claude ou inicie uma nova sessão. A barra começa com a sua versão, então você vê qual está rodando.

## <a name="my-setup-was-reset-after-an-update"></a>Minha configuração foi zerada depois de uma atualização

A versão 0.11.0 mudou o nome de instalação para `tokenomics-bar`, então as escolhas salvas recomeçaram do zero uma vez. Rode `/tokenomics-setup` de novo.
