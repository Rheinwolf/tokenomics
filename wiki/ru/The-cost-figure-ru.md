<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>Сумма стоимости

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · **Русский** · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Эта страница переведена с английского с помощью ИИ. Основной является [английская версия](The-cost-figure); если перевод расходится с ней, действует английский текст. Улучшения очень приветствуются: [как помочь](Translations-ru#documentation-and-wiki).

Claude Code всегда считает, сколько стоит сессия по прейскурантным ценам API, даже по подписке. Tokenomics показывает это число и подписывает его в зависимости от того, как вы платите.

## <a name="on-a-subscription"></a>По подписке

```
API value this session: $4.37 · covered by subscription
```

Tokenomics знает, что у вас подписка, потому что Claude Code сообщает 5-часовой или 7-дневный лимит.

Сумма — это то, сколько эта сессия **стоила бы** по прейскурантным ценам API. Она **не** выставляется в счёт. Цена вашего тарифа не вычитается, а сумма относится только к этой сессии, поэтому это **не экономия**.

## <a name="on-api-billing"></a>При оплате через API

```
API cost this session: $4.37
```

Оценка на стороне клиента по прейскурантным ценам. Окончательное слово за вашим счётом.

## <a name="a-trailing-"></a>`*` в конце

`$4.37*` означает, что модель без известной цены посчитана по тарифам другой модели.

## <a name="second-currency"></a>Вторая валюта

Если вы задали её в [[настройке|Setup-ru]], пересчитанное значение использует ваш фиксированный курс или, если вы согласились, ежедневный справочный курс Европейского центрального банка.

Введите `/tokenomics-explain`, чтобы получить это объяснение прямо в Claude Code, на языке вашей настройки.
