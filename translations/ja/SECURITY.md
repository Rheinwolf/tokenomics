<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>セキュリティポリシー

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · **日本語** · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](../../SECURITY.md)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](CONTRIBUTING.md#the-documentation)。

## <a name="supported-versions"></a>サポート対象のバージョン

セキュリティ修正を受けるのは最新のリリースだけです。報告の前に更新してください（README の *更新* を参照）。

| バージョン | サポート |
|---|---|
| 最新のリリース | ✅ |
| それより古いもの | ❌ |

## <a name="reporting-a-vulnerability"></a>脆弱性の報告

**セキュリティ上の問題について、公開の issue は開かないでください。**

代わりに GitHub から非公開で報告してください。

1. このリポジトリの [Security タブ](https://github.com/Rheinwolf/tokenomics/security)を開きます。
2. **Report a vulnerability** をクリックします。
3. 見つけた内容、再現方法、使ったバージョンを書きます。

報告を見られるのはあなたとメンテナーだけです。Tokenomics は 1 人で保守している趣味のプロジェクトなので、返信はできる範囲で、通常は 1 週間以内です。修正がリリースされたら、希望されない場合を除き、リリースノートであなたのお名前を挙げます。

## <a name="what-counts-as-a-security-issue"></a>セキュリティ上の問題とみなすもの

例えば次のようなものです。

- Tokenomics があなたに関するデータをどこかに送る（何も送らないように設計されています）
- Tokenomics が、オプトインの ECB 日次ダウンロードとオプトインの Fable 週間上限リクエスト以外のネットワークリクエストを行う、またはあなたが選んでいないのにそれらを行う
- Tokenomics が、文書化された 3 つの読み取り専用 git コマンド以外のものを実行する
- Tokenomics が README に記載された範囲を超えるデータを読む、または保存する
- 他人が用意したコードやコマンドを Tokenomics に実行させる方法

表示の乱れ、数値の誤り、翻訳の誤りは通常のバグです。それらは通常の issue で報告してください。

## <a name="security-design"></a>セキュリティの設計

Tokenomics が何をして何をしないか。`hooks/` で自分で確かめられます。

- **初期設定ではネットワークアクセスなし。** テレメトリもなし。リクエストは 2 つあり、どちらもオプトインです。1 つは ECB の公開日次参照レート（`ecb.europa.eu`）で、1 日に最大 1 回（失敗したダウンロードも数える）、あなたに関するデータは一切含みません。もう 1 つは Anthropic の使用量エンドポイント（`api.anthropic.com/api/oauth/usage`）からの Fable 週間上限で、多くても約 5 分に 1 回、Claude サブスクリプションでモデルが Fable の間だけです。こちらはログイン情報を Claude Code 自身が付け加えます。Tokenomics は不透明なハンドルだけを持ち、トークンは持たず、あなたの作業に関する情報は何も送りません。
- **プログラムは 1 つ、読み取り専用。** 実行するのは `git` だけで、3 つの固定の読み取り専用コマンド（`rev-parse`、`status`、`diff --numstat`）を、プロジェクトフォルダーでローカルに、5 秒のタイムアウト付きで実行します。これらは git のファイルシステムモニター、外部 diff プログラム、テキスト変換をオフにするので、リポジトリ独自の git 設定によって別のプログラムを起動させられることはありません。`/tokenomics-setup` でプロジェクト + git に *No* と答え、変更ペインを閉じていれば、1 つも実行しません。
- **読み取りは最小限。** Claude Code のプラグインインターフェースからのセッションの数値。直近のチャットメッセージは `/tokenomics-setup` の間だけ、言語を推測するために使い、保存も送信もしません。オプトインした場合は、Anthropic の使用量レスポンスの Fable の行。
- **保存も最小限。** セットアップでの選択、今日のセッション費用（セッションごとに 2 つの数値、翌日まで保持）、どの上限期間をすでに通知したか、そしてオプトインした場合は、最後の ECB レート、最後の Fable 週間上限の値、最後の Fable リクエストの時刻（オフにすると削除）だけを、Claude Code のローカルのプラグインストアに保存します。
- **依存関係なし。** npm やほかのどこからのパッケージも使いません。すべてのコードはこのリポジトリにあります。

完全な一覧は [README](README.md) の **プライバシー** の節を参照してください。
