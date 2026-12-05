<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>花费数字

<!-- languages -->
[English](The-cost-figure) · **简体中文** · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](The-cost-figure)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

Claude Code 总是按 API 标价计算一个会话的花费，即使你用的是订阅。Tokenomics 显示这个数字，并根据你的付费方式给它加上标签。

## <a name="on-a-subscription"></a>订阅

```
API value this session: $4.37 · covered by subscription
```

Tokenomics 知道你在用订阅，是因为 Claude Code 报告了 5 小时或 7 天限额。

这个数字是本会话按 API 标价 **将会** 花费的金额。它 **不会** 被收费。你的套餐价格没有被扣除，而且这个数字只涵盖本会话，所以它 **不是省下的钱**。

## <a name="on-api-billing"></a>API 计费

```
API cost this session: $4.37
```

按标价计算的客户端估算，以你的账单为准。

## <a name="a-trailing-"></a>末尾的 `*`

`$4.37*` 表示某个没有已知价格的模型按另一个模型的费率计算。

## <a name="second-currency"></a>第二种货币

如果你在[[设置|Setup-zh-Hans]]中设置了第二种货币，换算后的数值会使用你的固定汇率，或者在你主动开启时使用欧洲央行的每日参考汇率。

在 Claude Code 中输入 `/tokenomics-explain`，可以用你的设置语言看到这段解释。
