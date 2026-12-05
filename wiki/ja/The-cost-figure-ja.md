<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>費用の数値

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · **日本語** · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](The-cost-figure)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

Claude Code は、サブスクリプションであっても、セッションの費用を常に API の定価で計算します。Tokenomics はその数値を表示し、支払い方法に応じてラベルを付けます。

## <a name="on-a-subscription"></a>サブスクリプションの場合

```
API value this session: $4.37 · covered by subscription
```

Claude Code が 5 時間または 7 日間の上限を報告するので、Tokenomics はあなたがサブスクリプションを使っているとわかります。

この数値は、API の定価で計算した場合にこのセッションに **かかったはずの** 金額です。請求は **されません**。プランの料金は差し引かれておらず、対象はこのセッションだけなので、**節約額ではありません**。

## <a name="on-api-billing"></a>API 課金の場合

```
API cost this session: $4.37
```

定価に基づくクライアント側の見積もりです。最終的な根拠は請求書です。

## <a name="a-trailing-"></a>末尾の `*`

`$4.37*` は、価格が不明なモデルを別のモデルの料金で計算したことを示します。

## <a name="second-currency"></a>2 つ目の通貨

[[セットアップ|Setup-ja]]で設定した場合、換算後の値には固定レート、またはオプトインしていれば欧州中央銀行の日次参照レートが使われます。

Claude Code の中でこの説明をセットアップの言語で見るには、`/tokenomics-explain` と入力します。
