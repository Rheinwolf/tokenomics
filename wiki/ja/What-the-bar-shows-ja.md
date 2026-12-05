<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>バーの表示内容

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · **日本語** · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](What-the-bar-shows)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

左から右へ:

| 項目 | 例 | 補足 |
|---|---|---|
| 名前とバージョン | `Tokenomics 0.29.0` | 常に先頭 |
| セッション時間 | `1h30m` | セッション開始からの時間（再開したセッションは最初の開始から数える） |
| 費用または換算額 | `API value this session: $4.37` | [[費用の数値|The-cost-figure-ja]]を参照 |
| 5 時間上限 | `5h limit 41% · resets in 1h59m` | サブスクリプションのみ |
| 7 日間上限 | `7d limit 17% · resets in 3d11h` | サブスクリプションのみ |
| コンテキスト | `context 38%` | モデルのコンテキストウィンドウの使用率 |
| モデル | `Opus 5.5` | **Fable の週間上限** がオンでモデルが Fable のとき: `Fable 5.2 · 7d limit 42% · resets in 3d11h`、[[信号|Traffic-light-ja]]の色で表示。ほかのモデルは名前だけ |
| プロジェクトと git | `my-project · main ✗` | フォルダー名、ブランチ、`✗` = 未コミットの変更 |
| 行数 | `+120 / −30 lines` | 最後のコミットに対する未コミットの行数。ファイルごとの内訳は変更ペイン（`/tokenomics-changes`） |
| 1 行あたりの費用 | `$0.02 / line` | セッション費用を変更行数で割ったもの。お遊びであって、品質の尺度ではありません |
| 今日 | `today $12.40` | このコンピューターのすべてのセッションが今日加えた額（費用または API 換算額）。このセッションの費用と異なるときに表示。日付をまたいだセッションは、0 時以降の分だけを加えます |

上限とコンテキストは[[信号|Traffic-light-ja]]を使います。[[セットアップ|Setup-ja]]で費用の警告を設定すると、費用も同様です。1 つ目の金額で `△`、2 つ目で `▲` です。

**上限の通知** がオンなら、上限が 75 % を超えたときに `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` のような短い通知が 1 回表示され、その上限がリセットされるまで再表示されません。Fable の週間上限がオンなら、表示は `▲ Fable 7d limit 78%` になります。

**推測は一切しません。** Claude Code が値を提供しない場合（例えば API 課金での上限や、最初の応答前のコンテキスト）、その項目は単に表示されません。
