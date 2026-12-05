<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Acessibilidade

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · **Português** · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](../../ACCESSIBILITY.md) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](CONTRIBUTING.md#the-documentation).

O Tokenomics deve ser legível para todos, inclusive para pessoas com daltonismo ou baixa visão.

## <a name="what-we-do"></a>O que fazemos

- **A cor nunca é o único sinal.** O amarelo sempre vem com `△`, o vermelho com `▲`, e todo valor também é escrito como número (`context 82%`). O semáforo funciona com daltonismo vermelho-verde.
- **Só texto.** A barra é texto simples desenhado pelo próprio Claude Code, então ela segue o seu tema do Claude Code (claro ou escuro), o tamanho da fonte e qualquer zoom que você use.
- **Calma por padrão.** Só os valores que podem se esgotar ganham cor; todo o resto fica discreto. Nada pisca nem se mexe.
- **Quantidade de informação ajustável.** `/tokenomics-setup` pergunta sobre cada item, um por um, com uma explicação, e `/tokenomics` alterna para uma barra compacta e de volta.
- **O seu idioma na configuração e na ajuda.** `/tokenomics-setup` e `/tokenomics-explain` estão disponíveis em 8 idiomas; a configuração pergunta primeiro e aceita qualquer grafia do nome de um idioma. A documentação e o wiki estão disponíveis em 16 idiomas, com uma barra de idiomas no topo de cada página.
- **Só teclado.** Tudo funciona por comandos de barra e pela caixa de perguntas do próprio Claude Code; não é preciso mouse.

## <a name="supported-environments"></a>Ambientes com suporte

- Aplicativo de desktop do Claude Code (aba Code) no Windows e no macOS
- Claude Code no terminal

Testado pelo mantenedor no Windows 11 com o aplicativo de desktop, tema escuro.

## <a name="known-limitations"></a>Limitações conhecidas

- **Leitores de tela:** a barra é texto simples, mas a forma como ela é anunciada depende do Claude Code e do seu leitor de tela. Isso ainda não foi testado.
- **A barra em si está em inglês** (rótulos como `context`, `limit`, `resets in`). Só os textos da configuração e da explicação são traduzidos.
- **As traduções** além do inglês e do alemão ainda não foram revisadas por falantes nativos. Os documentos e as páginas do wiki traduzidos foram feitos com ajuda de IA; se houver diferença, vale o texto em inglês.
- **As cores** são as cores de tema do Claude Code para sucesso, aviso e erro; o Tokenomics não pode alterá-las.

## <a name="reporting-a-barrier"></a>Relatar uma barreira

Se algo for difícil de ler ou de usar para você, por favor, abra uma [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) e descreva o que você usa (por ex. leitor de tela, alto contraste, zoom). Problemas de acessibilidade são tratados como bugs.
