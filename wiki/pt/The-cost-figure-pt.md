<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>O número do custo

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · **Português** · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Esta página foi traduzida do inglês com ajuda de IA. A [versão em inglês](The-cost-figure) é a que vale; se a tradução for diferente, vale o texto em inglês. Melhorias são muito bem-vindas: [como ajudar](Translations-pt#documentation-and-wiki).

O Claude Code sempre calcula quanto custa uma sessão a preços de tabela da API, mesmo com assinatura. O Tokenomics mostra esse número e dá a ele um nome de acordo com a forma como você paga.

## <a name="on-a-subscription"></a>Com assinatura

```
API value this session: $4.37 · covered by subscription
```

O Tokenomics sabe que você tem uma assinatura porque o Claude Code informa limites de 5 horas ou de 7 dias.

O número é quanto esta sessão **custaria** a preços de tabela da API. Ele **não** é cobrado. O preço do seu plano não é descontado, e o número vale só para esta sessão, então **não é uma economia**.

## <a name="on-api-billing"></a>Com cobrança pela API

```
API cost this session: $4.37
```

Uma estimativa do lado do cliente a preços de tabela. Sua fatura é a referência final.

## <a name="a-trailing-"></a>Um `*` no final

`$4.37*` significa que um modelo sem preço conhecido foi contado com as tarifas de outro modelo.

## <a name="second-currency"></a>Segunda moeda

Se você definiu uma na [[Configuração|Setup-pt]], o valor convertido usa a sua taxa fixa ou, se você optou por isso, a taxa de referência diária do Banco Central Europeu.

Digite `/tokenomics-explain` para ver esta explicação dentro do Claude Code, no idioma da sua configuração.
