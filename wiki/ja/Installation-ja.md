<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>インストール

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · **日本語** · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> このページは AI の助けを借りて英語から翻訳されました。正式なのは[英語版](Installation)です。翻訳と英語版が異なる場合は英語版が優先されます。改善の提案は大歓迎です：[協力する方法](Translations-ja#documentation-and-wiki)。

## <a name="which-way-is-right-for-you"></a>どの方法が合っていますか？

| Claude Code を使う場所 … | インストール方法 |
|---|---|
| **Claude デスクトップアプリ** だけ（Code タブ） | [A: デスクトップアプリ](#a-desktop-app) |
| **ターミナル**（`claude` コマンド） | [B: ターミナル](#b-terminal)、スコープは **user** を選択 |
| **両方** | **user** スコープの B で両方をカバー、またはアプリで A |
| **チームのプロジェクト** 用で、リポジトリの全員に入れたい | **project** スコープで [B](#b-terminal) |
| **Tokenomics 自体を開発** したい | [C: 開発](#c-development) |

わからない場合は、PowerShell（Windows）またはターミナル（macOS/Linux）を開いて `claude --version` と入力してください。バージョンが表示されればターミナル用のツールがあるので B を使えます。*not recognized* や *command not found* と表示される場合は A を使ってください。

## <a name="a-desktop-app"></a>A: デスクトップアプリ

デスクトップアプリには `/plugin` コマンドがなく、ターミナルも不要です。

1. プロンプト欄の横の **+** をクリックします。
2. **Plugins** → **Add marketplace** を選び、`Rheinwolf/tokenomics` と入力します。
3. `tokenomics-bar` の横の **Install**（または **Add plugin**）をクリックします。
4. `/tokenomics-setup` と入力し、バーに何を表示するかを選びます。

## <a name="b-terminal"></a>B: ターミナル

この方法には Claude Code のコマンドラインツール（`claude`）が必要です。インストールするには [Anthropic のセットアップガイド](https://code.claude.com/docs/en/setup)に従ってください。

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

## <a name="c-development"></a>C: 開発

変更しながらフォルダーから Tokenomics を実行するには:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

詳しくは [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ja/CONTRIBUTING.md) を参照してください。

## <a name="updating"></a>更新

Claude Code は、自分で追加したマーケットプレイスのプラグインを、そのマーケットプレイスの自動更新がオンでない限り更新しません。そのため、インストールが古いバージョンのまま残ることがあります。更新スクリプトは、コンピューター上のすべての Tokenomics を最新バージョンにします。対象は user インストールと、それぞれのフォルダーにある project または local インストールです。実行するのは Claude Code 自身のプラグインコマンド（`claude plugin list`、`claude plugin marketplace update`、`claude plugin update`）だけで、オフラインなどで更新できなかったものがあればはっきり伝えます。Windows ではデスクトップアプリに同梱の Claude Code も見つけます。macOS と Linux では `claude` コマンドが必要です。

Windows（PowerShell）:

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS と Linux（`claude` コマンドが必要）:

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

先に中身を読みたい場合は、[`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) または [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh) をダウンロードして確認し、フルパスで実行してください。例: `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` または `sh ~/Downloads/update.sh`。その後 Claude アプリを再起動するか、新しいセッションを始めます。バーの先頭にはバージョンが表示されます。

0.11.0 より前のインストール（プラグイン `tokenomics`、マーケットプレイス `tokenomics`）はその場では更新できません。スクリプトがそれを検出し、置き換えるための 3 つのコマンドを表示します。

スクリプトなしで今後のバージョンを受け取るには、Claude Code のプラグインマネージャーで `rheinwolf` マーケットプレイスの自動更新をオンにします（*Turn on auto-update*、ターミナルのセッションで `/plugin` → Marketplaces の中）。お使いの Claude Code がこの機能を提供している場合に使えます。

スクリプトを使わない場合: デスクトップアプリでは **+** → **Plugins** から。ターミナルでは次のとおりです。

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>インストール後

- `/tokenomics-setup` を一度実行してください。選択内容は保存され、すべてのセッションとプロジェクトに適用されます。それまではすべてが表示され、USD だけが表示されます。
- Tokenomics は Claude Code のプラグイン管理でいつでもオフにできます。プロジェクト単位でも可能です。
- 更新するには[更新](#updating)を参照してください。バーの先頭には常にバージョン（`Tokenomics x.y.z`）が表示されます。すべてのバージョン: [Releases](https://github.com/Rheinwolf/tokenomics/releases)。

## <a name="common-problems"></a>よくある問題

| 問題 | 原因と対処 |
|---|---|
| *"claude" is not recognized* / *command not found* | ターミナル用のツールがインストールされていません。[A](#a-desktop-app) を使うか、セットアップガイドに従ってインストールしてください。 |
| デスクトップアプリで `/plugin` が何もしない、または「not available」と表示される | デスクトップアプリには `/plugin` コマンドがありません。**+** メニューを使ってください（[A](#a-desktop-app)）。 |
| スコープの質問が出なかった | おそらくデスクトップアプリでインストールしたか、マーケットプレイスを追加しただけです。**+** → **Plugins** で `tokenomics-bar` がインストール済みになっているか確認してください。 |
| バーが 1 つのプロジェクトでしか表示されない | **project** または **local** スコープでインストールされています。**user** でもう一度インストールしてください。 |
| インストールしたのにバーが出ない | [[トラブルシューティング|Troubleshooting-ja]]を参照してください。 |

## <a name="uninstalling"></a>アンインストール

Claude Code のプラグイン管理で `tokenomics-bar` を削除してください。Claude Code のローカルのプラグインストアに保存されたセットアップの選択以外、何も残りません。
