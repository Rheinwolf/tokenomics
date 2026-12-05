<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>セットアップ

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · **日本語** · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](Setup)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

```
/tokenomics-setup
```

セットアップは Claude Code 自身の質問ダイアログで、1 問ずつ、それぞれ短い説明付きで進みます。どの質問でもキャンセルでき、その場合は何も変わりません。

## <a name="language"></a>言語

*Which language do you speak?* English は常に選択肢にあります。2 つ目の選択肢は、Tokenomics が最近のメッセージから検出した言語です（例: `Deutsch (detected)`）。**Other** には、英語でも自分の言語でも、どんな言語でも入力できます。`German`、`Deutsch`、`I speak German` のどれでも通じます。

セットアップと説明の文章は English、Deutsch、Français、Español、Italiano、Polski、Nederlands、Português で用意されています。それ以外の言語では英語が表示されます。[[翻訳|Translations-ja]]を参照してください。

## <a name="one-question-per-item"></a>項目ごとに 1 つの質問

各項目は例とともに個別に質問され、**Yes** または **No** で答えます。

| 項目 | 例 | 補足 |
|---|---|---|
| 使用量の上限 | `5h limit 41%` | 5 時間と 7 日間の上限。サブスクリプションのみ。[[信号|Traffic-light-ja]]の色 |
| リセットまでの時間 | `resets in 1h59m` | 各上限の後ろに表示 |
| コンテキスト | `context 38%` | コンテキストウィンドウの使用率 |
| モデル | `Opus 5.5` | |
| プロジェクト + git | `my-project · main ✗` | 読み取り専用の git コマンドを 3 つローカルで実行。*No* なら 1 つも実行しない |
| 変更行数 | `+120 / −30 lines` | プロジェクト + git が *Yes* のときだけ質問 |
| 1 行あたりの費用 | `$0.02 / line` | 変更行数が *Yes* のときだけ質問 |
| 今日の合計 | `today $12.40` | このコンピューターでの今日のすべてのセッション。ローカルに保存 |
| セッション時間 | `1h30m` | |

費用の数値は常に表示されます。あとから 1 つの回答だけ変えたいときは、セットアップをもう一度実行するだけです。

## <a name="cost-warning"></a>費用の警告

費用は 1 つ目の金額で黄 `△`、2 つ目の金額で赤 `▲` になります（USD）。`$10 / $25`、**No warning** を選ぶか、**Other** に自分の金額を入力します。`5/20`、`$5 - $20`、または `8` のような金額 1 つ（黄のみ）です。

## <a name="limit-notice"></a>上限の通知

*Yes* にすると、5h、7d、または Fable 週間上限が 75 % を超えたときに短い通知が出ます。上限とリセット期間ごとに 1 回です。使用量の上限を表示する場合だけ質問されます。

## <a name="fable-weekly-limit"></a>Fable の週間上限

*Yes* にすると、モデルが Fable の間だけ、モデル名の後ろに Fable の週間上限を表示します（例: `Fable 5.2 · 7d limit 42%`）。Claude Code はこの上限をプラグインに渡さないので、Tokenomics が Anthropic に問い合わせます。`/usage` と同じリクエストで、多くても約 5 分に 1 回、Claude サブスクリプションでコンパクトモードでないときだけ、ログイン情報は Claude Code が付け加えます（Tokenomics がトークンを見ることはありません）。[[プライバシーとセキュリティ|Privacy-and-security-ja]]を参照してください。上限とモデルを表示する場合だけ質問され、明確な *Yes* 以外の回答ではオフのままです。

## <a name="second-currency"></a>2 つ目の通貨

ドルは常に表示されます。必要なら EUR、GBP、CHF、または入力した任意の通貨コードを追加できます。

## <a name="rate"></a>レート

選択肢は 2 つです。

- **Daily ECB rate (internet)**: オプトイン。Tokenomics が 1 日に 1 回、欧州中央銀行の公開参照レート（約 30 通貨）をダウンロードします。バーには日付が表示されます: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`。[[プライバシーとセキュリティ|Privacy-and-security-ja]]を参照してください。
- **固定レート**: **Other** に、1 USD があなたの通貨でいくらかを入力します（例: `0.92`）。インターネットは一切使いません。バーにはレートが表示されます: `$4.37 (≈ 4.02 EUR @ 0.92)`。

ECB にあなたの通貨のレートがない場合や、オフラインの場合は、換算後の値は表示されません（その日の最後の既知のレートは保持されます）。

## <a name="quick-switch"></a>すばやい切り替え

`/tokenomics` で、**コンパクト** なバー（費用、上限、コンテキスト。リセットまでの時間はなし）と、セットアップで選んだ **自分の選択** とを切り替えます。

## <a name="saved-for-every-session"></a>すべてのセッションで保存

選択内容は Claude Code のローカルのプラグインストアに保存され、すべてのセッションに適用されます。`/tokenomics-reset` で初期設定（すべて表示、USD のみ、費用の警告なし、上限の通知オン、Fable 週間上限なし）に戻り、言語は維持されます。
