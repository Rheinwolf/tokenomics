<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>设置

<!-- languages -->
[English](Setup) · **简体中文** · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](Setup)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

```
/tokenomics-setup
```

设置在 Claude Code 自己的提问对话框中运行，一次一个问题，每个问题都有简短说明。你可以在任何一个问题处取消；那样什么都不会改变。

## <a name="language"></a>语言

*Which language do you speak?* 总是提供 English。第二个选项是 Tokenomics 从你最近的消息中识别出的语言，例如 `Deutsch (detected)`。你也可以在 **Other** 下输入任何语言，用英语或你自己的语言都可以：`German`、`Deutsch` 和 `I speak German` 都行。

设置和解释文本有 English、Deutsch、Français、Español、Italiano、Polski、Nederlands 和 Português 版本。其他语言会回退到英语。见[[翻译|Translations-zh-Hans]]。

## <a name="one-question-per-item"></a>每个项目一个问题

每个项目单独询问，附带一个示例，用 **Yes** 或 **No** 回答：

| 项目 | 示例 | 说明 |
|---|---|---|
| 用量限额 | `5h limit 41%` | 5 小时和 7 天限额，仅订阅，使用[[红绿灯|Traffic-light-zh-Hans]]颜色 |
| 重置时间 | `resets in 1h59m` | 显示在每个限额后面 |
| 上下文 | `context 38%` | 上下文窗口有多满 |
| 模型 | `Opus 5.5` | |
| 项目 + git | `my-project · main ✗` | 在本地运行三条只读 git 命令；选 *No* 则一条也不运行 |
| 更改的行数 | `+120 / −30 lines` | 仅当项目 + git 为 *Yes* 时才询问 |
| 每行花费 | `$0.02 / line` | 仅当更改的行数为 *Yes* 时才询问 |
| 今日合计 | `today $12.40` | 这台电脑上今天的所有会话，存储在本地 |
| 会话时长 | `1h30m` | |

花费数字始终显示。以后想修改某一个答案，只需再运行一次设置。

## <a name="cost-warning"></a>花费警告

花费到第一个金额时变成黄色 `△`，到第二个金额时变成红色 `▲`，以美元计。选择 `$10 / $25`、**No warning**，或者在 **Other** 下输入你自己的值：`5/20`、`$5 - $20` 或者单个金额，例如 `8`（只有黄色）。

## <a name="limit-notice"></a>限额提醒

*Yes* 会在 5h、7d 或 Fable 每周限额超过 75 % 时显示一条简短提醒，每个限额在每个重置周期内只提醒一次。仅在显示用量限额时才询问。

## <a name="fable-weekly-limit"></a>Fable 每周限额

*Yes* 会在模型名称后面显示你的 Fable 每周限额，例如 `Fable 5.2 · 7d limit 42%`，仅当模型是 Fable 时。Claude Code 不会把这个限额传给插件，所以 Tokenomics 会向 Anthropic 查询：和 `/usage` 发出的请求相同，最多大约每 5 分钟一次，只在 Claude 订阅下且不在精简模式中，登录信息由 Claude Code 添加（Tokenomics 永远看不到令牌）。见[[隐私与安全|Privacy-and-security-zh-Hans]]。仅在显示限额和模型时才询问；除了明确的 *Yes*，其他回答都会让它保持关闭。

## <a name="second-currency"></a>第二种货币

美元始终保留。你可以另外添加 EUR、GBP、CHF，或者你输入的任何货币代码。

## <a name="rate"></a>汇率

两种选择：

- **Daily ECB rate (internet)**：需主动开启。Tokenomics 每天下载一次欧洲央行的公开参考汇率（大约 30 种货币）。状态栏会显示日期：`$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`。见[[隐私与安全|Privacy-and-security-zh-Hans]]。
- **固定汇率**：在 **Other** 下输入 1 美元等于多少你的货币，例如 `0.92`。完全不联网。状态栏会显示汇率：`$4.37 (≈ 4.02 EUR @ 0.92)`。

如果欧洲央行没有你所用货币的汇率，或者你处于离线状态，换算后的数值会被省略（当天最后已知的汇率会被保留）。

## <a name="quick-switch"></a>快速切换

`/tokenomics` 在 **精简** 状态栏（花费、限额和上下文，没有重置时间）和设置中 **你自己的选择** 之间切换。

## <a name="saved-for-every-session"></a>为每个会话保存

你的选择存储在 Claude Code 的本地插件存储中，并适用于每个会话。`/tokenomics-reset` 会恢复默认设置（所有内容可见、只显示美元、没有花费警告、限额提醒开启、没有 Fable 每周限额），并保留你的语言。
