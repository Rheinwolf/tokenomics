<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>Instalação

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · **Português** · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](Installation) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](Translations-pt#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Qual forma é a certa para você?

| Você usa o Claude Code … | Instale assim |
|---|---|
| só no **aplicativo de desktop do Claude** (aba Code) | [A: aplicativo de desktop](#a-desktop-app) |
| em um **terminal** (o comando `claude`) | [B: terminal](#b-terminal), escolha o escopo **user** |
| nos **dois** | B com o escopo **user** cobre os dois, ou A no aplicativo |
| para um **projeto de equipe**, para que todos no repositório o tenham | [B](#b-terminal) com o escopo **project** |
| para **trabalhar no próprio Tokenomics** | [C: desenvolvimento](#c-development) |

Não tem certeza? Abra o PowerShell (Windows) ou o Terminal (macOS/Linux) e digite `claude --version`. Se aparecer uma versão, você tem a ferramenta de terminal e pode usar B. Se aparecer *not recognized* ou *command not found*, use A.

## <a name="a-desktop-app"></a>A: Aplicativo de desktop

O aplicativo de desktop não tem o comando `/plugin` e não precisa de terminal.

1. Clique em **+** ao lado da caixa de prompt.
2. Escolha **Plugins** → **Add marketplace** e digite `Rheinwolf/tokenomics`.
3. Clique em **Install** (ou **Add plugin**) ao lado de `tokenomics-bar`.
4. Digite `/tokenomics-setup` para escolher o que a barra mostra.

## B: Terminal

Isto precisa da ferramenta de linha de comando do Claude Code (`claude`). Para instalá-la, siga o [guia de instalação da Anthropic](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C: Desenvolvimento

Para rodar o Tokenomics a partir de uma pasta enquanto você o altera:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Detalhes em [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/pt/CONTRIBUTING.md).

## <a name="updating"></a>Atualização

O Claude Code não atualiza plugins de marketplaces que você mesmo adicionou, a menos que a atualização automática esteja ligada para esse marketplace, então uma instalação pode ficar parada numa versão antiga. O script de atualização leva toda instalação do Tokenomics no computador para a versão mais nova: a instalação de usuário e as instalações de projeto ou locais nas pastas delas. Ele só executa os comandos de plugin do próprio Claude Code (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) e diz claramente quando algo não pôde ser atualizado, por exemplo sem internet. No Windows ele também encontra a cópia do Claude Code que vem com o aplicativo de desktop; no macOS e no Linux ele precisa do comando `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS e Linux (precisa do comando `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Prefere ler antes? Baixe [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) ou [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), dê uma olhada e execute-o com o caminho completo, por ex. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` ou `sh ~/Downloads/update.sh`. Depois reinicie o aplicativo do Claude ou inicie uma nova sessão; a barra começa com a sua versão.

Uma instalação de antes da 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) não pode ser atualizada no lugar; o script a reconhece e mostra os três comandos que a substituem.

Para receber as próximas versões sem o script, ligue a atualização automática para o marketplace `rheinwolf` no gerenciador de plugins do Claude Code (*Turn on auto-update*, em `/plugin` → Marketplaces numa sessão de terminal), onde o seu Claude Code oferecer essa opção.

Sem o script: no aplicativo de desktop por **+** → **Plugins**; num terminal com

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Depois de instalar

- Rode `/tokenomics-setup` uma vez. Suas escolhas são salvas e valem em todas as sessões e projetos. Até lá, tudo fica visível e só USD aparece.
- Você pode desligar o Tokenomics a qualquer momento no gerenciamento de plugins do Claude Code, também para projetos individuais.
- Para atualizar, veja [Atualização](#updating). A barra sempre começa com a sua versão (`Tokenomics x.y.z`). Todas as versões: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Problemas comuns

| Problema | Causa e solução |
|---|---|
| *"claude" is not recognized* / *command not found* | A ferramenta de terminal não está instalada. Use [A](#a-desktop-app) ou instale-a pelo guia de instalação. |
| `/plugin` não faz nada ou está "not available" no aplicativo de desktop | O aplicativo de desktop não tem o comando `/plugin`. Use o menu **+** ([A](#a-desktop-app)). |
| A pergunta do escopo não apareceu | Provavelmente você instalou no aplicativo de desktop, ou só adicionou o marketplace. Confira se `tokenomics-bar` aparece como instalado em **+** → **Plugins**. |
| A barra aparece em um projeto só | Ela foi instalada com o escopo **project** ou **local**. Instale de novo com **user**. |
| Instalado, mas sem barra | Veja [[Solução de problemas|Troubleshooting-pt]]. |

## <a name="uninstalling"></a>Desinstalação

Remova `tokenomics-bar` no gerenciamento de plugins do Claude Code. Nada fica para trás, exceto as suas escolhas de configuração salvas no armazenamento local de plugins do Claude Code.
