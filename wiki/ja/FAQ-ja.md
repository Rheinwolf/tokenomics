<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>よくある質問

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · **日本語** · [Italiano](FAQ-it) · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](FAQ)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

**Tokenomics は有料ですか？**
いいえ。MIT ライセンスの無料のオープンソースで、自分でモデルを呼び出すこともありません。

**「API value」は私が節約したお金ですか？**
いいえ。API の定価で計算した場合のセッションの費用で、プランの料金は差し引かれていません。[[費用の数値|The-cost-figure-ja]]を参照してください。

**なぜバーは英語なのですか？**
誰にとっても同じように読め、短く保てるからです。セットアップ、`/tokenomics-explain`、ドキュメント、この Wiki は翻訳されています。[[翻訳|Translations-ja]]を参照してください。

**Tokenomics は Anthropic の公式プラグインディレクトリにありますか？**
まだです。現在、このディレクトリが独自のコードを含むプラグイン（mod）を受け付けるのは、認証済みの組織からだけです。代わりに Tokenomics は自前の GitHub マーケットプレイスからインストールします。[[インストール|Installation-ja]]を参照してください。

**Tokenomics を単なるスキルにできなかったのですか？**
できません。スキルは Claude へのテキストの指示です。常時表示のバーを描くことはできず、Claude 自身もセッションの費用や上限を見ることはできません。それができるのは Claude Code の中で動くコードだけです。

**Claude Code が遅くなりませんか？**
体感できるほどの影響はありません。Claude Code がすでに持っている数値を読み、セッション開始時と各ターンの後に短い git コマンドを 3 つ実行するだけです。

**なぜ tokenomics-bar という名前なのですか？**
`tokenomics` という名前は、すでに別のプラグインが使っていました。バーとコマンドの名前は今も Tokenomics です。
