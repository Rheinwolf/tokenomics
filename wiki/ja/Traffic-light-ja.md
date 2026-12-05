<!-- translation: Traffic-light 06abfbdc59dbbdee -->
# <a name="traffic-light"></a>信号

<!-- languages -->
[English](Traffic-light) · [简体中文](Traffic-light-zh-Hans) · [हिन्दी](Traffic-light-hi) · [Español](Traffic-light-es) · [العربية](Traffic-light-ar) · [Français](Traffic-light-fr) · [বাংলা](Traffic-light-bn) · [Português](Traffic-light-pt) · [Русский](Traffic-light-ru) · [Bahasa Indonesia](Traffic-light-id) · [اردو](Traffic-light-ur) · [Deutsch](Traffic-light-de) · **日本語** · [Italiano](Traffic-light-it) · [Polski](Traffic-light-pl) · [Nederlands](Traffic-light-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](Traffic-light)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

5 時間上限、7 日間上限、Fable 週間上限（オンの場合、モデル名の後ろ）、コンテキスト使用率は、同じしきい値を使います。

| 使用率 | 色 | 記号 |
|---|---|---|
| 50 % まで | 緑 | なし |
| 50 – 75 % | 黄 | `△` |
| 75 % 超 | 赤 | `▲` |

色だけで伝えることはありません。黄と赤には必ず記号が付き、すべての値は数値で書かれます。赤緑の色覚特性があっても使えます。使い切ることのないもの（費用、モデル、プロジェクト、時間）は控えめな色のままです。モデルが Fable 週間上限の色になるのは、その上限を一緒に表示しているときだけです。

色は Claude Code 自身のテーマにある成功・警告・エラーの色なので、ライトテーマにもダークテーマにも合わせて変わります。詳しくは [ACCESSIBILITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ja/ACCESSIBILITY.md) を参照してください。
