<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>アクセシビリティ

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · **日本語** · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](../../ACCESSIBILITY.md)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](CONTRIBUTING.md#the-documentation)。

Tokenomics は、色覚に多様性のある人や視力の弱い人を含め、誰にとっても読みやすいものであるべきです。

## <a name="what-we-do"></a>取り組んでいること

- **色だけで伝えることはありません。** 黄には必ず `△`、赤には `▲` が付き、すべての値は数値でも書かれます（`context 82%`）。信号は赤緑の色覚特性があっても機能します。
- **テキストのみ。** バーは Claude Code 自身が描くプレーンテキストなので、Claude Code のテーマ（ライトまたはダーク）、文字サイズ、使っている拡大率に従います。
- **初期設定は落ち着いた表示。** 色が付くのは、使い切る可能性のある値だけです。それ以外は控えめな色のままです。点滅したり動いたりするものはありません。
- **情報量を調整できます。** `/tokenomics-setup` は項目を 1 つずつ説明付きで尋ね、`/tokenomics` でコンパクトなバーとの間を切り替えられます。
- **セットアップとヘルプはあなたの言語で。** `/tokenomics-setup` と `/tokenomics-explain` は 8 言語に対応しています。セットアップは最初に言語を尋ね、言語名のどんな表記も受け付けます。ドキュメントと Wiki は 16 言語で読め、各ページの上部に言語バーがあります。
- **キーボードだけで操作できます。** すべてスラッシュコマンドと Claude Code 自身の質問ダイアログで動くので、マウスは不要です。

## <a name="supported-environments"></a>対応環境

- Windows と macOS の Claude Code デスクトップアプリ（Code タブ）
- ターミナルの Claude Code

メンテナーが Windows 11 のデスクトップアプリ、ダークテーマで確認しています。

## <a name="known-limitations"></a>既知の制限

- **スクリーンリーダー:** バーはプレーンテキストですが、どう読み上げられるかは Claude Code とお使いのスクリーンリーダー次第です。まだ確認していません。
- **バー自体は英語です**（`context`、`limit`、`resets in` などのラベル）。翻訳されているのはセットアップと説明の文章だけです。
- 英語とドイツ語以外の **翻訳** は、まだネイティブスピーカーの確認を受けていません。翻訳されたドキュメントと Wiki ページは AI の助けを借りて作成しました。内容が異なる場合は英語版が優先されます。
- **色** は、成功・警告・エラーを表す Claude Code のテーマカラーです。Tokenomics からは変更できません。

## <a name="reporting-a-barrier"></a>バリアの報告

読みにくい、使いにくいと感じることがあれば、[issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) を開き、使っているもの（例: スクリーンリーダー、ハイコントラスト、拡大）を書いてください。アクセシビリティの問題はバグとして扱います。
