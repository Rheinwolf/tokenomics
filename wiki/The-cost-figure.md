# The cost figure

<!-- languages -->
**English** · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

Claude Code always calculates what a session costs at API list prices, even on a subscription. Tokenomics shows that number and labels it according to how you pay.

## On a subscription

```
API value this session: $4.37 · covered by subscription
```

Tokenomics knows you are on a subscription because Claude Code reports 5-hour or 7-day limits.

The figure is what this session **would** cost at API list prices. It is **not** billed. Your plan price is not subtracted, and the figure covers this session only, so it is **not a saving**.

## On API billing

```
API cost this session: $4.37
```

A client-side estimate at list prices. Your invoice is the final authority.

## A trailing `*`

`$4.37*` means a model without a known price was counted at another model's rates.

## Second currency

If you set one in [[Setup]], the converted value uses your fixed rate, or, if you opted in, the daily reference rate of the European Central Bank.

Type `/tokenomics-explain` for this explanation inside Claude Code, in your setup language.
