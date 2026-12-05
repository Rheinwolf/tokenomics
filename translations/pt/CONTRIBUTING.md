<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Como contribuir com o Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · **Português** · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](../../CONTRIBUTING.md) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](CONTRIBUTING.md#the-documentation).

Obrigado por querer ajudar! Relatos de bugs, ideias, traduções e código são todos bem-vindos.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Relatar um bug ou pedir um recurso

Abra uma [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) e escolha o modelo correspondente. Por favor, inclua a sua versão do Tokenomics (a barra começa com `Tokenomics x.y.z`).

Problemas de segurança seguem o caminho privado descrito em [SECURITY.md](SECURITY.md), não uma issue pública.

## <a name="translations"></a>Traduções

Os textos da configuração e do `/tokenomics-explain` ficam em `hooks/lang.ts` e `hooks/explain.ts`. Correções de falantes nativos são especialmente bem-vindas. Um idioma novo precisa de:

1. uma entrada em `LANGS` em `hooks/lang.ts` (nome, grafias, palavras frequentes, textos da configuração)
2. uma entrada em `TEXTS` em `hooks/explain.ts`

A barra em si continua em inglês.

### <a name="the-documentation"></a>A documentação

O README, este arquivo, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) e o wiki estão disponíveis em mais 15 idiomas: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski e Nederlands. Eles foram traduzidos com ajuda de IA, e o inglês continua sendo a versão principal. As traduções dos documentos ficam em [`translations/`](../../translations), uma pasta por idioma (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) com os mesmos nomes de arquivo do inglês. As páginas do wiki de um idioma ficam em `wiki/<code>/` e terminam com o código dele, por exemplo `FAQ-de`.

- Corrija uma tradução com um pull request que altere só aquele arquivo.
- Mantenha como estão a primeira linha (`<!-- translation: … -->`), a barra de idiomas e os links.
- A primeira linha guarda uma soma de verificação do texto em inglês a partir do qual a tradução foi feita. Quando o texto em inglês muda, `test/translations.test.ts` falha até que todas as traduções acompanhem, então elas não podem ficar para trás. Se você alterar um documento ou uma página do wiki em inglês, diga isso no seu pull request; você não precisa traduzir sozinho.
- Issues, discussões e pull requests podem ser escritos no seu próprio idioma.

## <a name="working-on-the-code"></a>Trabalhar no código

### <a name="setup"></a>Preparação

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Você precisa do [Node.js](https://nodejs.org/) 22.18 ou mais novo para rodar as verificações. Não há pacotes para instalar.

### <a name="checks"></a>Verificações

Rode-as antes de cada pull request:

```
node --test "test/*.test.ts"
```

Para um relatório de cobertura, adicione `--experimental-test-coverage`. As mesmas verificações rodam automaticamente no GitHub (Ubuntu e Windows) a cada push e pull request; veja `.github/workflows/ci.yml`. Novos casos extremos vão em `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Regras que importam

- **Passe `$` só para funções declaradas no topo do arquivo.** O Claude Code recusa um mod que entrega `$` a uma função aninhada, e a versão antiga continua rodando em silêncio.
- **Nenhum acesso de rede novo, nenhum programa novo.** O Tokenomics não envia nada sobre o usuário, não faz nenhuma requisição além do download diário opcional do BCE e da requisição opcional do limite semanal do Fable, e executa só os três comandos git somente leitura documentados. Qualquer outra coisa precisa de um motivo muito bom e de uma atualização da seção Privacidade do README e do SECURITY.md.
- **A lógica pura vai em `hooks/format.ts`**, para poder ser testada com Node puro.
- **Dados ausentes ocultam um segmento.** Nunca adivinhe nem invente um valor.
- **Inglês** para código, comentários e a barra.

### <a name="versions"></a>Versões

As versões são publicadas automaticamente. Quando uma versão nova chega à `main`, o GitHub Actions roda as verificações, cria a tag `vX.Y.Z` e a release com a seção daquela versão do `CHANGELOG.md` como notas; uma seção ausente faz a release falhar. Ele também publica a versão como o pacote npm `@rheinwolf/tokenomics-bar` no GitHub Packages, junto com qualquer versão já lançada que ainda falte lá. Um push para a `main` sem versão nova não publica nada. O Dependabot mantém o GitHub Actions atualizado.

Cada versão muda o número em todos estes lugares, e `test/version.test.ts` garante que eles batem:

- `.claude-plugin/plugin.json` e `.claude-plugin/marketplace.json`
- `VERSION` em `hooks/explain.ts`
- a linha `**Version x.y.z**` e a barra de exemplo em `README.md`
- a barra de exemplo em `wiki/Home.md` e a primeira linha em `wiki/What-the-bar-shows.md`
- os mesmos lugares nas traduções: `translations/*/README.md`, `wiki/*/Home-*.md` e `wiki/*/What-the-bar-shows-*.md`
- uma nova entrada no topo do `CHANGELOG.md`

### Wiki

As páginas do [wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-pt) ficam na pasta `wiki/`, as traduções delas em `wiki/<code>/`. Edite-as ali, num pull request como qualquer outra alteração; cada push para a `main` copia a pasta para o wiki e substitui o que estiver lá, então alterações feitas no editor web do wiki não duram.

Num pull request você pode deixar a versão como está; o mantenedor a define ao publicar.

## Pull requests

Mantenha-os pequenos e focados em uma coisa só, descreva o que mudou e por quê, e preencha a lista de verificação do modelo.

Toda alteração, as do mantenedor também, entra na `main` por um pull request com exatamente um commit, e todo pull request integrado vira uma versão com o seu próprio número.

Ao contribuir, você concorda que o seu trabalho seja publicado sob a [licença MIT](../../LICENSE) do projeto, e segue o [Código de conduta](CODE_OF_CONDUCT.md).
