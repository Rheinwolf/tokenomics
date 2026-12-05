<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>状态栏显示什么

<!-- languages -->
[English](What-the-bar-shows) · **简体中文** · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](What-the-bar-shows)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

从左到右：

| 区段 | 示例 | 说明 |
|---|---|---|
| 名称和版本 | `Tokenomics 0.29.0` | 总是在最前面 |
| 会话时长 | `1h30m` | 从会话开始算起（恢复的会话从它第一次开始时算起） |
| 花费或价值 | `API value this session: $4.37` | 见[[花费数字|The-cost-figure-zh-Hans]] |
| 5 小时限额 | `5h limit 41% · resets in 1h59m` | 仅订阅 |
| 7 天限额 | `7d limit 17% · resets in 3d11h` | 仅订阅 |
| 上下文 | `context 38%` | 模型的上下文窗口有多满 |
| 模型 | `Opus 5.5` | 开启 **Fable 每周限额** 且模型是 Fable 时：`Fable 5.2 · 7d limit 42% · resets in 3d11h`，使用[[红绿灯|Traffic-light-zh-Hans]]颜色；其他任何模型只显示名称 |
| 项目和 git | `my-project · main ✗` | 文件夹名称、分支，`✗` = 有未提交的更改 |
| 行数 | `+120 / −30 lines` | 相对于上次提交的未提交行数；按文件列在更改面板中（`/tokenomics-changes`） |
| 每行花费 | `$0.02 / line` | 会话花费除以更改的行数；只是好玩，不衡量质量 |
| 今日 | `today $12.40` | 这台电脑上所有会话今天累计的花费（花费或 API 价值）；与本会话花费不同时才显示。跨过午夜的会话只计入午夜之后的部分 |

限额和上下文使用[[红绿灯|Traffic-light-zh-Hans]]。在[[设置|Setup-zh-Hans]]中设置了花费警告后，花费也一样：到第一个金额时 `△`，到第二个金额时 `▲`。

开启 **限额提醒** 后，当某个限额超过 75 % 时，会出现一次类似 `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` 的简短提醒，并且只有在该限额重置之后才会再次出现。开启 Fable 每周限额后，提醒内容为 `▲ Fable 7d limit 78%`。

**不做任何猜测。** 如果 Claude Code 没有提供某个值（例如 API 计费下的限额，或第一次回答之前的上下文），对应区段会直接省略。
