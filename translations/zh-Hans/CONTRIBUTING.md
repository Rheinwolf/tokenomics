<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>为 Tokenomics 做贡献

<!-- languages -->
[English](../../CONTRIBUTING.md) · **简体中文** · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](../../CONTRIBUTING.md)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](CONTRIBUTING.md#the-documentation)。

感谢你愿意帮忙！错误报告、想法、翻译和代码都很受欢迎。

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>报告错误或请求新功能

打开一个 [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose)，并选择对应的模板。请写上你的 Tokenomics 版本（状态栏以 `Tokenomics x.y.z` 开头）。

安全问题请走 [SECURITY.md](SECURITY.md) 中的私密渠道，不要发公开 issue。

## <a name="translations"></a>翻译

设置和 `/tokenomics-explain` 的文本位于 `hooks/lang.ts` 和 `hooks/explain.ts`。特别欢迎母语使用者的更正。新增一种语言需要：

1. `hooks/lang.ts` 中 `LANGS` 的一个条目（名称、各种拼写、常用词、设置文本）
2. `hooks/explain.ts` 中 `TEXTS` 的一个条目

状态栏本身保持英文。

### <a name="the-documentation"></a>文档

README、本文件、[SECURITY.md](SECURITY.md)、[ACCESSIBILITY.md](ACCESSIBILITY.md)、[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) 和 Wiki 还提供另外 15 种语言的版本：简体中文、हिन्दी、Español、العربية、Français、বাংলা、Português、Русский、Bahasa Indonesia、اردو、Deutsch、日本語、Italiano、Polski 和 Nederlands。它们是在 AI 的帮助下翻译的，英文版仍是主要版本。文档的译文位于 [`translations/`](../../translations)，每种语言一个文件夹（`zh-Hans`、`hi`、`es`、`ar`、`fr`、`bn`、`pt`、`ru`、`id`、`ur`、`de`、`ja`、`it`、`pl`、`nl`），文件名与英文版相同。某种语言的 Wiki 页面位于 `wiki/<code>/`，并以该语言代码结尾，例如 `FAQ-de`。

- 修正译文时，请提交只修改那一个文件的拉取请求。
- 第一行（`<!-- translation: … -->`）、语言栏和链接请保持原样。
- 第一行包含译文所依据的英文文本的校验和。英文文本一旦改变，`test/translations.test.ts` 就会失败，直到每个译文都跟上为止，所以译文不会落后。如果你修改了英文文档或 Wiki 页面，请在拉取请求中说明；你不必自己翻译。
- issue、讨论和拉取请求都可以用你自己的语言来写。

## <a name="working-on-the-code"></a>开发代码

### <a name="setup"></a>准备

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

运行检查需要 [Node.js](https://nodejs.org/) 22.18 或更新版本。不需要安装任何包。

### <a name="checks"></a>检查

每次提交拉取请求之前都请运行：

```
node --test "test/*.test.ts"
```

要生成覆盖率报告，请加上 `--experimental-test-coverage`。同样的检查会在 GitHub 上（Ubuntu 和 Windows）针对每次推送和拉取请求自动运行；见 `.github/workflows/ci.yml`。新的边界情况请放进 `test/edge.test.ts`。

### <a name="rules-that-matter"></a>重要规则

- **只把 `$` 传给在文件顶层声明的函数。** 如果模组把 `$` 交给嵌套函数，Claude Code 会拒绝它，而旧版本会悄悄地继续运行。
- **不增加新的网络访问，不增加新的程序。** Tokenomics 不发送任何关于用户的信息，除了需主动开启的欧洲央行每日下载和需主动开启的 Fable 每周限额请求之外不发出任何请求，并且只运行文档中列出的三条只读 git 命令。任何其他东西都需要非常充分的理由，并且要更新 README 的隐私一节和 SECURITY.md。
- **纯逻辑放在 `hooks/format.ts` 中**，这样就能用普通的 Node 测试。
- **缺少数据就隐藏区段。** 永远不要猜测或编造数值。
- 代码、注释和状态栏使用 **英文**。

### <a name="versions"></a>版本

发布是自动的。当新版本进入 `main` 时，GitHub Actions 会运行检查，创建标签 `vX.Y.Z`，并以 `CHANGELOG.md` 中该版本的章节作为说明创建发布；缺少该章节会导致发布失败。它们还会把该版本作为 npm 包 `@rheinwolf/tokenomics-bar` 发布到 GitHub Packages，同时补上那里仍然缺少的已发布版本。没有新版本的 `main` 推送不会发布任何东西。Dependabot 会让 GitHub Actions 保持最新。

每次发布都会修改以下所有位置的版本号，`test/version.test.ts` 会确保它们一致：

- `.claude-plugin/plugin.json` 和 `.claude-plugin/marketplace.json`
- `hooks/explain.ts` 中的 `VERSION`
- `README.md` 中的 `**Version x.y.z**` 一行和示例状态栏
- `wiki/Home.md` 中的示例状态栏和 `wiki/What-the-bar-shows.md` 中的第一行
- 译文中的相同位置：`translations/*/README.md`、`wiki/*/Home-*.md` 和 `wiki/*/What-the-bar-shows-*.md`
- `CHANGELOG.md` 顶部的一个新条目

### Wiki

[Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-zh-Hans) 的页面位于 `wiki/` 文件夹中，它们的译文位于 `wiki/<code>/`。请在那里编辑，和其他更改一样通过拉取请求提交；每次推送到 `main` 都会把这个文件夹复制到 Wiki 并替换原有内容，所以在 Wiki 网页编辑器中所做的修改不会保留。

在拉取请求中你可以不动版本号；维护者在发布时会设置它。

## <a name="pull-requests"></a>拉取请求

请保持拉取请求小而专注于一件事，描述改了什么以及为什么，并填写模板中的检查清单。

每一项更改，包括维护者自己的，都以恰好一个提交的拉取请求进入 `main`，而每个合并的拉取请求都会成为一个有自己版本号的发布。

参与贡献即表示你同意你的成果按照项目的 [MIT 许可证](../../LICENSE) 发布，并且你遵守[行为准则](CODE_OF_CONDUCT.md)。
