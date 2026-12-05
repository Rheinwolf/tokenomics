<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>トラブルシューティング

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · **日本語** · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](Troubleshooting)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

## <a name="the-bar-does-not-show"></a>バーが表示されない

- Claude Code のプラグイン管理で `tokenomics-bar` がインストールされ、有効になっているか確認してください。
- チャットで `tokenomics-bar` から始まる **灰色の行** を探してください。例えば `reload failed: …` や `hooks module did not load: …` です。そこに問題の内容が書かれています。それを[バグ報告](https://github.com/Rheinwolf/tokenomics/issues/new/choose)に貼り付けてください。
- Claude Code がまだ数値を報告していない間、バーは自分を隠します。メッセージを 1 つ送れば表示されます。
- プロンプトの上の帯が折りたたまれている場合は、もう一度広げてください。

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Claude Code の更新後にバーが消えた

Tokenomics は Claude Code の mod インターフェースの上に作られています。このインターフェースは Claude Code が Early Access（アーリーアクセス）と位置づけており、Claude Code のリリース間で予告なく変わることがあります。更新の直後にバーが消えた場合は:

- 上で説明した **灰色の行** を探し、Claude Code のバージョンとあわせて[バグ報告](https://github.com/Rheinwolf/tokenomics/issues/new/choose)に貼り付けてください。
- Tokenomics を更新してください（[[インストール|Installation-ja]]を参照）。修正がすでに出ているかもしれません。

## <a name="a-command-is-missing-from-the--list"></a>`/` の一覧にコマンドがない

Claude Code はセッション開始時にコマンドの一覧を読み込みます。新しいセッションを始めてください。それまでは、同じ機能をスペース区切りで使えます: `/tokenomics setup`、`/tokenomics explain`、`/tokenomics reset`。

## <a name="no-5h--7d-limits"></a>5h / 7d の上限が出ない

上限があるのはサブスクリプションだけで、しかもセッションの最初の応答の後です。API 課金では意図的に表示しません。

## <a name="no-project-or-branch"></a>プロジェクトやブランチが出ない

フォルダーが git リポジトリでない、git がインストールされていない、または `/tokenomics-setup` でプロジェクト + git に *No* と答えています。

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>git がない、遅い、またはフォルダーが特殊

Tokenomics は git を待つことはなく、git のせいでエラーを表示することもありません。

- **git がインストールされていない**、またはフォルダーがリポジトリでない: プロジェクト、ブランチ、変更行数は表示されないだけです。バーのほかの部分はいつもどおり動きます。
- **git が遅い**（非常に大きなリポジトリ）: 各 git コマンドは 5 秒で止められます。その場合、ブランチと変更行数は次の更新（もう一度試みます）まで表示されません。
- **特殊な出力**（途中で切れた行、変わったファイル名）: Tokenomics が読めない行は飛ばし、推測はしません。ウムラウトなど英語以外の文字を含むファイル名はそのまま表示されます。

## <a name="offline-or-the-ecb-is-unreachable"></a>オフライン、または ECB に接続できない

ECB の日次レートがオンのとき、Tokenomics が ECB に問い合わせるのは 1 日に最大 1 回です。ダウンロードが失敗した場合、換算後の値には手元にある最後のレートを使い、それもなければドルだけを表示します。バーが止まることはありません。次の試行は翌日、または `/tokenomics-setup` をもう一度実行したときにすぐです。

ECB が掲載している通貨は約 30 です。掲載されていない通貨の場合は、セットアップの最後にその旨が表示されます。代わりに固定レートを選んでください。

## <a name="odd-numbers-from-claude-code"></a>Claude Code からの変な数値

負の値、欠けた値、無効な値は隠され、`NaN` や `-1%` として表示されることはありません。100 % を超える上限は `▲` 付きの赤のままです。

## <a name="the-cost-looks-different-from-my-invoice"></a>費用が請求書と違って見える

この数値は、定価に基づくクライアント側の見積もりです。[[費用の数値|The-cost-figure-ja]]を参照してください。

## <a name="other-chats-still-show-an-old-version"></a>ほかのチャットでまだ古いバージョンが表示される

Claude Code は、追加したマーケットプレイスのプラグインを、自動更新がオンでない限り更新しません。[インストール → 更新](Installation-ja#updating) にある更新スクリプト（PowerShell またはターミナルで 1 行）を実行し、Claude アプリを再起動するか新しいセッションを始めてください。バーの先頭にバージョンが表示されるので、どれが動いているかわかります。

## <a name="my-setup-was-reset-after-an-update"></a>更新後にセットアップがリセットされた

バージョン 0.11.0 でインストール名が `tokenomics-bar` に変わったため、保存された選択が一度だけ初期化されました。`/tokenomics-setup` をもう一度実行してください。
