<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>Perguntas frequentes

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · **Português** · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · [Italiano](FAQ-it) · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](FAQ) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](Translations-pt#documentation-and-wiki).

**O Tokenomics custa alguma coisa?**
Não. Ele é gratuito e de código aberto sob a licença MIT, e não faz nenhuma chamada de modelo por conta própria.

**O "API value" é dinheiro que eu economizei?**
Não. É quanto a sessão custaria a preços de tabela da API; o preço do seu plano não é descontado. Veja [[O número do custo|The-cost-figure-pt]].

**Por que a barra está em inglês?**
Para ser lida do mesmo jeito por todos e continuar curta. A configuração, o `/tokenomics-explain`, a documentação e este wiki são traduzidos; veja [[Traduções|Translations-pt]].

**O Tokenomics está no diretório oficial de plugins da Anthropic?**
Ainda não. No momento o diretório só aceita plugins com código próprio (mods) de organizações verificadas. Em vez disso, o Tokenomics é instalado do seu próprio marketplace no GitHub, veja [[Instalação|Installation-pt]].

**O Tokenomics poderia ser uma simples skill?**
Não. Uma skill são instruções em texto para o Claude. Ela não consegue desenhar uma barra permanente, e o próprio Claude não consegue ver o custo nem os limites da sessão. Só código que roda dentro do Claude Code consegue.

**Ele deixa o Claude Code mais lento?**
Nenhum efeito perceptível. Ele lê números que o Claude Code já tem e executa três comandos git curtos no início da sessão e depois de cada turno.

**Por que o nome tokenomics-bar?**
O nome `tokenomics` já era usado por outro plugin. A barra e os comandos continuam se chamando Tokenomics.
