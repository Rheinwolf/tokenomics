<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Tokenomics へのコントリビュート

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · **日本語** · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](../../CONTRIBUTING.md)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](CONTRIBUTING.md#the-documentation)。

協力してくださってありがとうございます！バグ報告、アイデア、翻訳、コード、どれも歓迎します。

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>バグの報告・機能の要望

[issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) を開き、該当するテンプレートを選んでください。Tokenomics のバージョン（バーの先頭の `Tokenomics x.y.z`）も書いてください。

セキュリティ上の問題は公開の issue ではなく、[SECURITY.md](SECURITY.md) にある非公開の経路で報告してください。

## <a name="translations"></a>翻訳

セットアップと `/tokenomics-explain` の文章は `hooks/lang.ts` と `hooks/explain.ts` にあります。ネイティブスピーカーによる修正は特に歓迎します。新しい言語には次が必要です。

1. `hooks/lang.ts` の `LANGS` へのエントリー（名前、表記ゆれ、よく使われる単語、セットアップの文章）
2. `hooks/explain.ts` の `TEXTS` へのエントリー

バー自体は英語のままです。

### <a name="the-documentation"></a>ドキュメント

README、このファイル、[SECURITY.md](SECURITY.md)、[ACCESSIBILITY.md](ACCESSIBILITY.md)、[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)、そして Wiki は、さらに 15 の言語で読めます: 简体中文、हिन्दी、Español、العربية、Français、বাংলা、Português、Русский、Bahasa Indonesia、اردو、Deutsch、日本語、Italiano、Polski、Nederlands。AI の助けを借りて翻訳したもので、英語版が正式な版です。ドキュメントの翻訳は [`translations/`](../../translations) にあり、言語ごとに 1 つのフォルダー（`zh-Hans`、`hi`、`es`、`ar`、`fr`、`bn`、`pt`、`ru`、`id`、`ur`、`de`、`ja`、`it`、`pl`、`nl`）で、ファイル名は英語版と同じです。ある言語の Wiki ページは `wiki/<code>/` にあり、名前の末尾がその言語コードになります（例: `FAQ-de`）。

- 翻訳の修正は、そのファイルだけを変更する pull request で行ってください。
- 1 行目（`<!-- translation: … -->`）、言語バー、リンクはそのままにしてください。
- 1 行目には、翻訳の元になった英語テキストのチェックサムが入っています。英語テキストが変わると、すべての翻訳が追いつくまで `test/translations.test.ts` が失敗するので、翻訳が取り残されることはありません。英語のドキュメントや Wiki ページを変更した場合は、pull request でそのことを伝えてください。自分で翻訳する必要はありません。
- issue、ディスカッション、pull request は自分の言語で書いてかまいません。

## <a name="working-on-the-code"></a>コードに取り組む

### <a name="setup"></a>準備

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

チェックの実行には [Node.js](https://nodejs.org/) 22.18 以降が必要です。インストールが必要なパッケージはありません。

### <a name="checks"></a>チェック

pull request の前に毎回実行してください。

```
node --test "test/*.test.ts"
```

カバレッジレポートが欲しい場合は `--experimental-test-coverage` を付けます。同じチェックが、すべての push と pull request で GitHub（Ubuntu と Windows）上で自動実行されます。`.github/workflows/ci.yml` を参照してください。新しいエッジケースは `test/edge.test.ts` に追加します。

### <a name="rules-that-matter"></a>大事なルール

- **`$` はファイルの先頭で宣言した関数にだけ渡してください。** Claude Code は、入れ子の関数に `$` を渡す mod を拒否し、古いバージョンが黙って動き続けます。
- **新しいネットワークアクセスも、新しいプログラムも追加しないこと。** Tokenomics は利用者に関する情報を何も送らず、オプトインの ECB 日次ダウンロードとオプトインの Fable 週間上限リクエスト以外のリクエストは行わず、文書化された 3 つの読み取り専用 git コマンドだけを実行します。それ以外のことには、非常に強い理由と、README のプライバシーの節および SECURITY.md の更新が必要です。
- **純粋なロジックは `hooks/format.ts` に置きます。** そうすれば素の Node でテストできます。
- **データがなければ項目を隠します。** 値を推測したり作り出したりしないでください。
- コード、コメント、バーは **英語** で書きます。

### <a name="versions"></a>バージョン

リリースは自動です。新しいバージョンが `main` に入ると、GitHub Actions がチェックを実行し、タグ `vX.Y.Z` と、`CHANGELOG.md` のそのバージョンの節をノートにしたリリースを作成します。節がなければリリースは失敗します。あわせて、そのバージョンを GitHub Packages の npm パッケージ `@rheinwolf/tokenomics-bar` として公開し、まだそこにないリリース済みバージョンも一緒に公開します。新しいバージョンのない `main` への push では何もリリースされません。Dependabot が GitHub Actions を最新に保ちます。

リリースごとに、次のすべての場所のバージョンを変更します。`test/version.test.ts` がそれらの一致を確認します。

- `.claude-plugin/plugin.json` と `.claude-plugin/marketplace.json`
- `hooks/explain.ts` の `VERSION`
- `README.md` の `**Version x.y.z**` の行と例のバー
- `wiki/Home.md` の例のバーと、`wiki/What-the-bar-shows.md` の最初の行
- 翻訳内の同じ場所: `translations/*/README.md`、`wiki/*/Home-*.md`、`wiki/*/What-the-bar-shows-*.md`
- `CHANGELOG.md` の先頭への新しいエントリー

### Wiki

[Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-ja) のページは `wiki/` フォルダーに、その翻訳は `wiki/<code>/` にあります。ほかの変更と同じく、pull request の中でそこを編集してください。`main` への push のたびにフォルダーが Wiki にコピーされ、既存の内容を置き換えるので、Wiki の Web エディターでの変更は残りません。

pull request ではバージョンを変えなくてかまいません。メンテナーがリリース時に設定します。

## <a name="pull-requests"></a>Pull request

小さく、1 つのことに絞ってください。何をなぜ変えたのかを書き、テンプレートのチェックリストを埋めてください。

メンテナー自身のものも含め、すべての変更は、ちょうど 1 つのコミットからなる pull request を通じて `main` に入り、マージされた pull request はそれぞれ独自のバージョン番号を持つリリースになります。

コントリビュートすることで、あなたの成果物がプロジェクトの [MIT ライセンス](../../LICENSE) で公開されることに同意し、[行動規範](CODE_OF_CONDUCT.md) に従うものとします。
