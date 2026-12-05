<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Tokenomics のアイコン">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · **日本語** · [Italiano](../it/README.md) · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](../../README.md)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](CONTRIBUTING.md#the-documentation)。

**バージョン 0.29.0** · MIT ライセンス · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-ja) · [変更履歴](../../CHANGELOG.md) · [セキュリティ](SECURITY.md) · [コントリビュート](CONTRIBUTING.md) · [アクセシビリティ](ACCESSIBILITY.md)

*Token + economics（トークン + 経済）:* Claude Code（デスクトップアプリとターミナル）のプロンプトの上に表示される、落ち着いた読みやすいバーです。現在のセッションの費用と、上限をどれだけ使っているかを示します。

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **アーリーアクセス:** Tokenomics は Claude Code の mod インターフェースの上に作られています。このインターフェースは Claude Code 自身が Early Access（アーリーアクセス）と位置づけており、Claude Code のリリース間で予告なく変わることがあります。Claude Code の更新後にバーが消えた場合は、[トラブルシューティング](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-ja#the-bar-disappeared-after-a-claude-code-update)を見て、ぜひ[報告してください](https://github.com/Rheinwolf/tokenomics/issues/new/choose)。

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>表示内容

| 項目 | 例 | 取得元 |
|---|---|---|
| 費用 / API 換算額 | `API cost this session: $4.37` | `$.session.usage().cost` |
| 5 時間上限 + リセット | `5h limit 41% · resets in 1h59m` | `rateLimits`（サブスクリプションのみ） |
| 7 日間上限 + リセット | `7d limit 17% · resets in 3d11h` | `rateLimits`（サブスクリプションのみ） |
| コンテキスト使用率 | `context 38%` | `context.percent` |
| モデル | `Opus 5.5` | `$.session.model()` |
| Fable の週間上限 | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | モデル名の後ろ、モデルが Fable の間だけ。オプトイン、Anthropic の使用量レスポンスから取得（[プライバシー](#privacy)を参照） |
| プロジェクト · ブランチ · 未コミット | `LottoLabor · main ✗` | プロジェクトのルート + git |
| 行数 | `+120 / −30 lines` | `HEAD` に対する未コミットの git diff。ファイルごとの内訳は[変更ペイン](#changes-pane)に表示 |
| 1 行あたりの費用 | `$0.02 / line` | セッション費用 ÷ 変更行数 |
| 今日 | `today $12.40` | このコンピューターのすべてのセッションが今日加えた額。このセッションの費用と異なるときに表示 |
| 経過時間 | `1h30m` | セッション開始時刻 |

アプリが提供しない値は、単に表示されません。推測で埋めることは一切ありません。

### <a name="traffic-light"></a>信号
色だけで伝えることはありません。必ず記号も添えます。

上限（5h / 7d、およびモデル名の後ろの Fable 週間上限）とコンテキストは同じ信号を使います。

- 50 % まで: 緑
- 75 % まで: 黄 + `△`
- 75 % 超: 赤 + `▲`

`/tokenomics-setup` で **費用の警告** を設定すると、費用も同じ合図を使います。1 つ目の金額で黄 `△`、2 つ目で赤 `▲` です。上限が 75 % を超えると、**上限の通知** が 1 回表示されます。

## <a name="the-cost-figure"></a>費用の数値

Claude Code は、サブスクリプションであってもセッション費用を常に API の定価で計算します。Tokenomics は課金の種類を自動で判別します。

- **サブスクリプション**（5h/7d の上限データがあることで判別）:
  `API value this session: $4.37 · covered by subscription`
  これは API 価格で計算した場合にこのセッションに *かかったはずの* 金額です。請求はされず、プランの料金は差し引かれて **いません**。また対象はこのセッションだけです。つまり「節約額」ではありません。
- **API 課金:** `API cost this session: $4.37`
  クライアント側での見積もりです。最終的な根拠は請求書です。
- 末尾の `*` は、価格が不明なモデルを別のモデルの料金で計算したことを示します。

アプリ内でこの説明を見るには `/tokenomics-explain` と入力します。

## <a name="install"></a>インストール

### <a name="which-way-is-right-for-you"></a>どの方法が合っていますか？

| Claude Code を使う場所 … | インストール方法 |
|---|---|
| **Claude デスクトップアプリ** だけ（Code タブ） | [A: デスクトップアプリ](#a-desktop-app) |
| **ターミナル**（`claude` コマンド） | [B: ターミナル](#b-terminal)、スコープは **user** を選択 |
| **両方** | **user** スコープの B で両方をカバー、またはアプリで A |
| **チームのプロジェクト** 用で、リポジトリの全員に入れたい | **project** スコープで [B](#b-terminal) |
| **Tokenomics 自体を開発** したい | [C: 開発](#c-development) |

### <a name="a-desktop-app"></a>A: デスクトップアプリ

デスクトップアプリには `/plugin` コマンドがなく、ターミナルも不要です。

1. プロンプト欄の横の **+** をクリックします。
2. **Plugins** → **Add marketplace** を選び、`Rheinwolf/tokenomics` と入力します。
3. `tokenomics-bar` の横の **Install**（または **Add plugin**）をクリックします。
4. `/tokenomics-setup` と入力し、バーに何を表示するかを選びます。

### <a name="b-terminal"></a>B: ターミナル

この方法には Claude Code のコマンドラインツール、つまり `claude` コマンドが必要です。ターミナルに *"claude" is not recognized*（または *command not found*）と表示される場合はインストールされていません。[A](#a-desktop-app) を使うか、先に [Anthropic のセットアップガイド](https://code.claude.com/docs/en/setup)に従ってインストールしてください。

ターミナルの Claude Code セッション内で:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

またはシェル（PowerShell、bash、zsh）から直接:

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

マーケットプレイスを追加するには `y` と答え、続けてスコープを選びます。

| スコープ | バーが有効になる場所 | 向いている用途 |
|---|---|---|
| **User**（推奨） | このコンピューターのすべてのセッションとプロジェクト。ターミナルでもデスクトップアプリの Code タブでも | 自分用 |
| **Project** | このプロジェクトだけで、リポジトリを使う全員（プロジェクトの設定に保存） | チーム |
| **Local** | このプロジェクトだけで、自分だけ | 1 つのプロジェクトで試す |

### <a name="c-development"></a>C: 開発

変更しながらフォルダーから Tokenomics を実行するには、[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>更新

Claude Code は、自分で追加したマーケットプレイスのプラグインを、そのマーケットプレイスの自動更新がオンでない限り更新しません。そのため、インストールが古いバージョンのまま残ることがあります。更新スクリプトは、コンピューター上のすべての Tokenomics を最新バージョンにします。対象は user インストールと、それぞれのフォルダーにある project または local インストールです。実行するのは Claude Code 自身のプラグインコマンド（`claude plugin list`、`claude plugin marketplace update`、`claude plugin update`）だけで、オフラインなどで更新できなかったものがあればはっきり伝えます。Windows ではデスクトップアプリに同梱の Claude Code も見つけます。macOS と Linux では `claude` コマンドが必要です。

Windows（PowerShell）:

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS と Linux（`claude` コマンドが必要）:

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

先に中身を読みたい場合は、[`update.ps1`](../../update.ps1) または [`update.sh`](../../update.sh) をダウンロードして確認し、フルパスで実行してください。例: `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` または `sh ~/Downloads/update.sh`。その後 Claude アプリを再起動するか、新しいセッションを始めます。バーの先頭にはバージョンが表示されます。

0.11.0 より前のインストール（プラグイン `tokenomics`、マーケットプレイス `tokenomics`）はその場では更新できません。スクリプトがそれを検出し、置き換えるための 3 つのコマンドを表示します。

スクリプトなしで今後のバージョンを受け取るには、Claude Code のプラグインマネージャーで `rheinwolf` マーケットプレイスの自動更新をオンにします（*Turn on auto-update*、ターミナルのセッションで `/plugin` → Marketplaces の中）。お使いの Claude Code がこの機能を提供している場合に使えます。

スクリプトを使わない場合: デスクトップアプリでは **+** → **Plugins** から。ターミナルでは次のとおりです。

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>インストール後

- セットアップでの選択（言語、表示する項目、通貨）は一度保存され、すべてのセッションとプロジェクトに適用されます。
- Tokenomics は Claude Code のプラグイン管理でいつでもオフにできます。プロジェクト単位でも可能です。
- 更新するには[更新](#updating)を参照してください。バーの先頭には常にバージョン `Tokenomics x.y.z` が表示されます。

各リリースは、そのバージョンのアーカイブとして、GitHub Packages にも npm パッケージ `@rheinwolf/tokenomics-bar` として公開されます（リポジトリページの *Packages* を参照）。Claude Code はそこからはプラグインをインストールしないので、上のいずれかの方法を使ってください。

## <a name="setup"></a>セットアップ

インストール後、次のように入力します。

```
/tokenomics-setup
```

Claude 自身の質問ダイアログで短いガイド付きセットアップが開き、1 ステップずつ質問します。

0. **言語**: English は常に選択肢にあり、最近のメッセージから検出した言語も表示されます。言語名は英語でも自分の言語でも入力できます（「Japanese」または「日本語」）。セットアップの文章は English、Deutsch、Français、Español、Italiano、Polski、Nederlands、Português で用意されています。それ以外の言語では英語が表示されます。
1. **項目ごとに 1 つの質問（それぞれ短い説明付き）**。*Yes* または *No* で答えます。
   - 使用量の上限（5h / 7d）
   - リセットまでの時間（`resets in 1h59m`）
   - コンテキスト使用率
   - モデル
   - プロジェクト + git ブランチ
   - 変更行数（`+120 / −30 lines`）。プロジェクト + git が *Yes* のときだけ質問
   - 変更 1 行あたりの費用（`$0.02 / line`）。変更行数が *Yes* のときだけ質問
   - 今日の合計（`today $12.40`）。このコンピューターでの今日のすべてのセッション
   - セッション時間

   費用の数値は常に表示されます。
2. **費用の警告**: USD の 2 つの金額で、費用が黄 `△` と赤 `▲` になります。おすすめは `$10 / $25`、ほかに *No warning*、または自分で入力（例: `5/20`）。
3. **上限の通知**: 5h、7d、または Fable 週間上限が 75 % を超えたときに短い通知を出します。上限とリセット期間ごとに 1 回です。上限を表示する場合だけ質問されます。
4. **Fable の週間上限**（オプトイン）: Fable を使っている間、モデル名の後ろに `7d limit 42%` を表示します。Anthropic への小さなリクエストが必要です。[プライバシー](#privacy)を参照してください。上限とモデルを表示する場合だけ質問され、明確な *Yes* のときだけオンになります。
5. **2 つ目の通貨**（任意）: 例えば EUR、GBP、CHF、または入力した任意のコード
6. その通貨の **レート**: 自分で入力する **固定レート**（例: `0.92`）か、オプトインで **欧州中央銀行の日次参照レート**（ecb.europa.eu への 1 日 1 回のリクエスト、[プライバシー](#privacy)を参照）。換算後の値の横に、レートまたは `ECB <date>` が表示されます。

選択内容は保存され、すべてのセッションに適用されます。セットアップを実行するまでは、すべてが表示され、USD だけが表示されます。

### <a name="commands"></a>コマンド

| コマンド | 内容 |
|---|---|
| `/tokenomics-setup` | ガイド付きセットアップ（`/tokenomics setup` でも可） |
| `/tokenomics` | すばやい切り替え: コンパクト（費用、上限、コンテキスト） ↔ 自分の選択 |
| `/tokenomics compact` · `full` | コンパクトにする、または自分の選択に戻す |
| `/tokenomics-explain` | 費用の数値を説明 |
| `/tokenomics-changes` | [変更ペイン](#changes-pane)を開く・閉じる |
| `/tokenomics-reset` | 初期設定に戻す（セットアップの言語は維持） |

### <a name="changes-pane"></a>変更ペイン

`/tokenomics-changes` を実行すると、チャットの横にペインが開き、最後のコミット以降に変更されたすべてのファイルを、ファイルごとの追加行と削除行とともに一覧表示します。新しいファイルには `new` が付き、合計は一番上に表示されます。ターンごとに更新され、開いていたかどうかを覚えています。閉じるにはもう一度コマンドを実行します。

## <a name="privacy"></a>プライバシー

**Tokenomics はあなたに関する情報をどこにも送りません。** テレメトリもありません。初期設定では **ネットワークリクエストを一切行わず**、すべてがあなたのコンピューターの中にとどまります。

例外は 2 つあり、どちらも **オプトイン** です。1 つ目: `/tokenomics-setup` で *Daily ECB rate* を選ぶと、Tokenomics は 1 日に最大 1 回、`https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` から欧州中央銀行の公開参照レートをダウンロードします。公開ファイルの単純なダウンロードで、アカウントもキーも不要、リクエストにあなたに関するデータは含まれません（どの Web サイトとも同じく、ECB のサーバーにはあなたの IP アドレスが見えます）。結果はその日のあいだ、Claude Code のローカルのプラグインストアにキャッシュされます。失敗したダウンロード（インターネットがない、または ECB が掲載していない通貨）も、その日のリクエストとして数えます。次の試行は翌日、または `/tokenomics-setup` をもう一度実行したときです。固定レートまたは USD のみの場合、リクエストは一度も行われません。値が欠けていたり呼び出しが失敗したりした場合は、その項目を隠すだけで、アプリの邪魔をすることはありません。

**2 つ目の例外（これもオプトイン）:** `/tokenomics-setup` で **Fable の週間上限** に *Yes* と答えると、Tokenomics はそれを Anthropic に問い合わせます。Claude Code はこの上限をプラグインに渡さないためです。これは Claude Code が `/usage` のために行うのと同じ読み取り専用リクエスト `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1` です。ログイン情報は Claude Code 自身がリクエストに付け加えます。Tokenomics が持つのは不透明なハンドル（`$.session.authorize()`）だけで、あなたのトークンを見ることはありません。リクエストにはあなたの作業に関する情報は含まれず、レスポンスのうち Fable の行だけを保持します。リクエストが行われるのは、モデルが Fable でモデルが表示されているとき（上限とモデルがオン、コンパクトモードでない）、Claude サブスクリプション（Claude Code が 5h/7d の上限を報告する）かつ bearer ログインのとき、そしてターンが終わった後、セッション開始時、または `/tokenomics-setup` を *Yes* で終えたとき（タイマーが許せば）だけで、操作していない間には決して行いません。すべてのセッションが 1 つの 5 分タイマーを共有するので、リクエストは多くても 5 分に 1 回程度です。失敗したリクエストを早めに繰り返すこともありません。1 つのセッションでオフにすると全セッションで止まり、オフにした後に届いたレスポンスは破棄されます。`CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` が設定されていると、Claude Code はこのリクエストを拒否します。

### <a name="what-it-reads"></a>読み取るもの

| データ | 理由 | 方法 |
|---|---|---|
| セッション費用、5h/7d 上限、コンテキスト使用率、開始時刻 | バーの数値 | `$.session.usage()`、Claude Code 内でローカル |
| モデル名 | モデルの項目 | `$.session.model()` |
| Fable の週間上限（オプトイン） | モデル名の後ろの `7d limit 42%` | Anthropic の使用量レスポンス（`limits`、Fable の `weekly_scoped` 行）、上記を参照 |
| プロジェクトフォルダー | プロジェクト項目に使う名前 | `$.session.root()` |
| git ブランチと未コミットの変更 | `project · branch ✗` の項目と `+/− lines` | プロジェクトフォルダーでローカルに実行する 3 つの読み取り専用 git コマンド（下記） |
| 直近のチャットメッセージ（テキストのみ） | **`/tokenomics-setup` の間だけ**、初期選択する言語を推測するため。ローカルで数えるだけで、保存も送信もしません | `$.session.messages()` |

### <a name="programs-it-runs"></a>実行するプログラム

Tokenomics が起動するプログラムは **`git`** の 1 つだけで、`hooks/register.ts`（関数 `refreshRepo`）に固定の文字列として書かれた、次の 3 つの読み取り専用コマンドだけです。

| コマンド | 理由 |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | 現在のブランチ名（例: `main`） |
| `git status --porcelain --untracked-files=all` | 未コミットの変更の有無（`✗`）と、変更ペイン用の新しいファイル |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | ファイルごとの追加・削除行数（`+120 / −30 lines` と変更ペイン） |

どのコマンドも `git -c core.quotePath=false -c core.fsmonitor=false` で始まります。1 つ目の設定で、ウムラウトなど英語以外の文字を含むファイル名をそのまま出力させます。2 つ目の設定は、`--no-ext-diff` と `--no-textconv` とあわせて、リポジトリ独自の git 設定が指定しうる補助プログラムを git が起動しないようにします。

- 現在のセッションのプロジェクトフォルダーで、セッション開始時と各ターンの後に、5 秒のタイムアウト付きで実行します。
- 読み取るだけです。何も変更せず、どのサーバーにも接続せず（`fetch`、`pull`、`push` はなし）、出力はバーを描くためだけに使います。
- git がインストールされていない、またはフォルダーが git リポジトリでない場合、プロジェクト項目にはフォルダー名だけが表示されます。
- これらを完全に避けたい場合は、`/tokenomics-setup` で **プロジェクト + git** に *No* と答え、変更ペインを閉じたままにしてください。

### <a name="what-it-stores"></a>保存するもの

保存するのは、セットアップでの選択（言語、表示する項目、コンパクト切り替え、費用の警告、上限の通知、通貨とレート、変更ペインが開いているか、Fable 週間上限のオン/オフ）、日次合計のための今日のセッション費用（セッションごとに 2 つの数値: 今日加えた額とこれまでの合計。翌日まで保持）、どの上限期間をすでに通知したか、そしてオプトインした場合は、あなたの通貨のその日の ECB レートと、最後の Fable 週間上限の値（パーセントとリセット時刻）だけです。オプトイン後は、最後の Fable リクエストの時刻とランダムな予約 ID（共有の 5 分タイマー）も保存し、オフにすると削除します。すべて Claude Code のローカルのプラグインストア（`$.store`）に保存されます。

### <a name="what-each-hook-does"></a>各フックの役割

| フック | 内容 |
|---|---|
| `session.start` | 5 つの `/tokenomics…` コマンドを登録し、保存済みのセットアップを読み込み、git 情報を読み取り、オプトインしていれば ECB の日次レートを取得し、最後の Fable 週間上限の値を読み込んで、オプトインしていて時期が来ていれば新しい値を要求し、変更ペインが開いていた場合は再び開きます |
| `command.run` | 5 つの `/tokenomics…` コマンドにだけ応答し、ほかのコマンドには一切触れません |
| `session.measure` | 費用、上限、コンテキストが変わったときにバーを再描画します |
| `turn.complete` | 各ターンの後に git 情報（オプトインしていればその日の ECB レートと、モデルが Fable の間は最大 5 分に 1 回 Fable 週間上限も）を更新し、バーを再描画します |
| `ui.render`（`AbovePrompt`） | プロンプトの上にバーを描きます |
| `ui.render`（`Pane`） | 変更ペイン（`/tokenomics-changes`）を描きます |

Tokenomics はほかのプラグインを使わず、Claude Code 自身のプラグインインターフェースの外にあるものを呼び出しません。

セキュリティ上の問題を見つけた場合は、非公開で報告してください。[SECURITY.md](SECURITY.md) を参照してください。

## <a name="development"></a>開発

```
node --test "test/*.test.ts"
```

Node 組み込みのテストランナーで `test/` のすべてのチェックを実行します。対象は、サンプルデータに対するフォーマッター（サブスクリプション、API 課金、値の欠落、Windows のパス）、エッジケース（壊れた git 出力、NaN や負の値、100 % を超える上限、Unicode の名前、不完全な ECB データ）、翻訳、構文チェック、バージョンチェックです。GitHub Actions は、すべての push と pull request で同じものを Ubuntu と Windows で実行します（`.github/workflows/ci.yml` を参照）。

## <a name="contributing"></a>コントリビュート

バグ報告、アイデア、翻訳を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) と[行動規範](CODE_OF_CONDUCT.md)を参照してください。この README、ほかのドキュメント、Wiki は、さらに 15 の言語でも読めます（上部のリンク）。AI の助けを借りて翻訳したもので、英語版が正式な版です。Tokenomics が色覚の多様性やその他のニーズにどう対応しているかは [ACCESSIBILITY.md](ACCESSIBILITY.md) に書かれています。

## <a name="license"></a>ライセンス

MIT。[LICENSE](../../LICENSE) を参照してください。
