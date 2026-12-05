<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>プライバシーとセキュリティ

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · **日本語** · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](Privacy-and-security)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

**Tokenomics はあなたに関する情報をどこにも送りません。** テレメトリもありません。初期設定ではネットワークリクエストを一切行いません。

## <a name="the-two-network-requests-both-opt-in"></a>2 つのネットワークリクエスト（どちらもオプトイン）

### <a name="daily-ecb-rate"></a>ECB の日次レート

`/tokenomics-setup` で *Daily ECB rate* を選んだ場合だけ: Tokenomics は 1 日に最大 1 回、`https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` から欧州中央銀行の公開参照レートをダウンロードします。アカウントもキーも不要で、リクエストにあなたに関するデータは含まれません（どの Web サイトとも同じく、ECB のサーバーにはあなたの IP アドレスが見えます）。結果はその日のあいだキャッシュされます。失敗したダウンロード（インターネットがない、または ECB が掲載していない通貨）も、その日のリクエストとして数えます。固定レートまたは USD のみの場合、リクエストは行いません。

### <a name="fable-weekly-limit"></a>Fable の週間上限

`/tokenomics-setup` で Fable の週間上限に *Yes* と答えた場合だけです。Claude Code はこの上限をプラグインに渡さないので、Tokenomics は Claude Code が `/usage` のために行うのと同じ読み取り専用リクエストで Anthropic に問い合わせます: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`。

- ログイン情報は Claude Code 自身がリクエストに付け加えます。Tokenomics が持つのは不透明なハンドルだけで、あなたのトークンを見ることはありません。
- リクエストにはあなたの作業に関する情報は含まれません。レスポンスのうち保持するのは Fable の行（パーセントとリセット時刻）だけです。
- モデルが Fable でモデルが表示されているとき（上限とモデルがオン、コンパクトモードでない）、かつ Claude サブスクリプション（Claude Code が 5h/7d の上限を報告する）で bearer ログインのときだけです。
- ターンが終わった後、セッション開始時、または `/tokenomics-setup` を *Yes* で終えたとき（タイマーが許せば）だけで、操作していない間には決して行いません。すべてのセッションが 1 つの 5 分タイマーを共有するので、リクエストは多くても 5 分に 1 回程度です。失敗したリクエストを早めに繰り返すこともありません。
- 1 つのセッションでオフにすると全セッションで止まり、その後に届いたレスポンスは破棄されます。
- `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` が設定されていると、Claude Code はこのリクエストを拒否します。

## <a name="what-it-reads"></a>読み取るもの

- Claude Code のプラグインインターフェースからのセッションの数値: 費用、上限、コンテキスト、開始時刻、モデル、プロジェクトフォルダー
- 直近のチャットメッセージ。**`/tokenomics-setup` の間だけ**、言語を推測するために使います。ローカルで数えるだけで、保存も送信もしません
- Fable の週間上限をオプトインした場合: Anthropic の使用量レスポンス。保持するのは Fable の行だけです

## <a name="the-only-program-it-runs"></a>実行する唯一のプログラム

`git` です。プロジェクトフォルダーで、3 つの固定の読み取り専用コマンドを実行します（タイムアウト 5 秒）。

| コマンド | 用途 |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | ブランチ名 |
| `git status --porcelain --untracked-files=all` | 未コミットの変更を示す `✗`、変更ペイン用の新しいファイル |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

どのコマンドも `git -c core.quotePath=false -c core.fsmonitor=false` で始まります。英語以外の文字を含むファイル名はそのまま表示され、リポジトリ独自の git 設定が指定しうる補助プログラムを git が起動することはありません。

これらは何も変更せず、どのサーバーにも接続しません。`/tokenomics-setup` でプロジェクト + git に *No* と答え、変更ペインを閉じたままにすれば、1 つも実行されません。

## <a name="what-it-stores"></a>保存するもの

Claude Code のローカルのプラグインストアに、あなたのコンピューター上だけに保存します。

- セットアップでの選択
- 日次合計のための今日のセッション費用: セッションごとに 2 つの数値（今日加えた額とこれまでの合計）。開始時刻をキーにして、翌日まで保持
- どの上限期間をすでに通知したか（上限の通知を 1 回だけにするため）
- オプトインした場合、あなたの通貨のその日の ECB レート
- オプトインした場合、最後の Fable 週間上限の値（パーセントとリセット時刻）と、最後の Fable リクエストの時刻（共有の 5 分タイマー）。オフにすると削除

## <a name="reporting-a-security-problem"></a>セキュリティ上の問題の報告

リポジトリの [Security タブ](https://github.com/Rheinwolf/tokenomics/security) → **Report a vulnerability** から非公開で報告してください。詳しくは [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ja/SECURITY.md) を参照してください。
