<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Tokenomics 图标">

# Tokenomics

<!-- languages -->
[English](../../README.md) · **简体中文** · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · [Italiano](../it/README.md) · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](../../README.md)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](CONTRIBUTING.md#the-documentation)。

**版本 0.29.0** · MIT 许可证 · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-zh-Hans) · [更新日志](../../CHANGELOG.md) · [安全](SECURITY.md) · [参与贡献](CONTRIBUTING.md) · [无障碍](ACCESSIBILITY.md)

*Token + economics（代币经济学）：* Claude Code（桌面应用和终端）输入框上方一条安静、易读的状态栏，显示当前会话的花费，以及它用掉了你多少限额：

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **抢先体验：** Tokenomics 基于 Claude Code 的模组（mod）接口构建，而 Claude Code 自己把这个接口标为抢先体验（Early Access）：它可能在 Claude Code 的版本之间不经通知就发生变化。如果 Claude Code 更新后状态栏消失了，请查看[故障排除](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-zh-Hans#the-bar-disappeared-after-a-claude-code-update)，并请[报告问题](https://github.com/Rheinwolf/tokenomics/issues/new/choose)。

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>显示内容

| 区段 | 示例 | 来源 |
|---|---|---|
| 花费 / API 价值 | `API cost this session: $4.37` | `$.session.usage().cost` |
| 5 小时限额 + 重置 | `5h limit 41% · resets in 1h59m` | `rateLimits`（仅订阅） |
| 7 天限额 + 重置 | `7d limit 17% · resets in 3d11h` | `rateLimits`（仅订阅） |
| 上下文占用 | `context 38%` | `context.percent` |
| 模型 | `Opus 5.5` | `$.session.model()` |
| Fable 每周限额 | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | 显示在模型名称后面，仅当模型是 Fable 时；需主动开启，数据来自 Anthropic 的用量答复（见[隐私](#privacy)） |
| 项目 · 分支 · 未提交 | `LottoLabor · main ✗` | 项目根目录 + git |
| 行数 | `+120 / −30 lines` | 相对 `HEAD` 的未提交 git diff；按文件列在[更改面板](#changes-pane)中 |
| 每行花费 | `$0.02 / line` | 会话花费 ÷ 更改的行数 |
| 今日 | `today $12.40` | 这台电脑上所有会话今天累计的花费；与本会话花费不同时才显示 |
| 时长 | `1h30m` | 会话开始时间 |

应用没有提供的值会直接省略。不做任何猜测。

### <a name="traffic-light"></a>红绿灯
颜色从来不是唯一的信号，总会同时加上一个符号：

限额（5h / 7d，以及模型名称后面的 Fable 每周限额）和上下文使用同一套红绿灯：

- 50 % 以内：绿色
- 75 % 以内：黄色 + `△`
- 超过 75 %：红色 + `▲`

在 `/tokenomics-setup` 中设置了 **花费警告** 后，花费也使用同样的信号：到第一个金额时变黄 `△`，到第二个金额时变红 `▲`。当某个限额超过 75 % 时，会弹出一次 **限额提醒**。

## <a name="the-cost-figure"></a>花费数字

Claude Code 总是按 API 标价计算会话花费，即使你用的是订阅。Tokenomics 会自己识别计费方式：

- **订阅**（因为存在 5h/7d 限额数据而识别出来）：
  `API value this session: $4.37 · covered by subscription`
  这是本会话按 API 价格 *将会* 花费的金额。它不会被收费，你的套餐价格 **没有** 被扣除，而且它只涵盖本会话。所以它不是“省下的钱”。
- **API 计费：** `API cost this session: $4.37`
  这是客户端的估算，以你的账单为准。
- 末尾的 `*` 表示某个没有已知价格的模型按另一个模型的费率计算。

在应用中输入 `/tokenomics-explain` 可以看到这段解释。

## <a name="install"></a>安装

### <a name="which-way-is-right-for-you"></a>哪种方式适合你？

| 你使用 Claude Code … | 这样安装 |
|---|---|
| 只在 **Claude 桌面应用**（Code 选项卡）中 | [A：桌面应用](#a-desktop-app) |
| 在 **终端** 中（`claude` 命令） | [B：终端](#b-terminal)，选择 **user** 作用域 |
| **两者都用** | 使用 **user** 作用域的 B 可以同时覆盖两者，或者在应用里用 A |
| 用于 **团队项目**，让仓库里的每个人都能用 | 使用 **project** 作用域的 [B](#b-terminal) |
| 用来 **开发 Tokenomics 本身** | [C：开发](#c-development) |

### <a name="a-desktop-app"></a>A：桌面应用

桌面应用没有 `/plugin` 命令，也不需要终端：

1. 点击输入框旁边的 **+**。
2. 选择 **Plugins** → **Add marketplace**，然后输入 `Rheinwolf/tokenomics`。
3. 点击 `tokenomics-bar` 旁边的 **Install**（或 **Add plugin**）。
4. 输入 `/tokenomics-setup`，选择状态栏要显示的内容。

### <a name="b-terminal"></a>B：终端

这需要 Claude Code 命令行工具，也就是 `claude` 命令。如果终端提示 *"claude" is not recognized*（或 *command not found*），说明它没有安装：要么使用 [A](#a-desktop-app)，要么先按照 [Anthropic 的安装指南](https://code.claude.com/docs/en/setup)安装它。

在终端里的 Claude Code 会话中：

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

或者直接在 shell（PowerShell、bash、zsh）中：

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

回答 `y` 添加该插件市场（marketplace），然后选择一个作用域：

| 作用域 | 状态栏在哪里生效 | 适合 |
|---|---|---|
| **User**（推荐） | 这台电脑上的每个会话和每个项目，包括终端和桌面应用的 Code 选项卡 | 你自己 |
| **Project** | 只在这个项目中，对所有使用该仓库的人生效（保存在项目设置中） | 团队 |
| **Local** | 只在这个项目中，只对你生效 | 在一个项目里试用 |

### <a name="c-development"></a>C：开发

要在修改 Tokenomics 的同时从一个文件夹运行它，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)：

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>更新

对于你自己添加的插件市场，除非为它打开了自动更新，否则 Claude Code 不会更新其中的插件，所以已安装的版本可能一直停留在旧版本。更新脚本会把这台电脑上所有的 Tokenomics 安装都升级到最新版本：user 安装，以及各自文件夹中的 project 或 local 安装。它只运行 Claude Code 自己的插件命令（`claude plugin list`、`claude plugin marketplace update`、`claude plugin update`），如果有东西无法更新（例如离线时），会明确告诉你。在 Windows 上，它还能找到桌面应用自带的那份 Claude Code；在 macOS 和 Linux 上，它需要 `claude` 命令。

Windows（PowerShell）：

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS 和 Linux（需要 `claude` 命令）：

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

想先读一读？下载 [`update.ps1`](../../update.ps1) 或 [`update.sh`](../../update.sh)，看过之后用完整路径运行，例如 `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` 或 `sh ~/Downloads/update.sh`。然后重启 Claude 应用或开始一个新会话；状态栏开头会显示它的版本。

0.11.0 之前的安装（插件 `tokenomics`，插件市场 `tokenomics`）无法原地更新；脚本会识别出来，并打印出替换它的三条命令。

如果不想用脚本也能获得以后的版本，可以在 Claude Code 的插件管理器中为 `rheinwolf` 插件市场打开自动更新（在终端会话中位于 `/plugin` → Marketplaces 下的 *Turn on auto-update*），前提是你的 Claude Code 提供这个选项。

不用脚本：在桌面应用中通过 **+** → **Plugins**；在终端中使用

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>安装之后

- 你的设置选择（语言、显示哪些项目、货币）只需保存一次，就会在每个会话和项目中生效。
- 你可以随时在 Claude Code 的插件管理中关闭 Tokenomics，也可以只针对单个项目关闭。
- 关于更新，请参阅[更新](#updating)。状态栏总是以它的版本开头：`Tokenomics x.y.z`。

每个版本也会以 npm 包 `@rheinwolf/tokenomics-bar` 的形式发布到 GitHub Packages（见仓库页面上的 *Packages*），作为该版本的存档。Claude Code 不会从那里安装插件，所以请使用上面的方式之一。

## <a name="setup"></a>设置

安装后输入：

```
/tokenomics-setup
```

一个简短的引导式设置会在 Claude 自己的提问对话框中打开，一步一步地询问：

0. **语言**：总是提供 English，以及从你最近的消息中识别出的语言。你也可以输入任何语言，用英语或你自己的语言都可以（"German" 或 "Deutsch"）。设置文本有 English、Deutsch、Français、Español、Italiano、Polski、Nederlands 和 Português 版本；其他语言会回退到英语。
1. **每个项目一个问题，每个问题都有简短说明**，用 *Yes* 或 *No* 回答：
   - 用量限额（5h / 7d）
   - 重置时间（`resets in 1h59m`）
   - 上下文占用
   - 模型
   - 项目 + git 分支
   - 更改的行数（`+120 / −30 lines`），仅当项目 + git 为 *Yes* 时才询问
   - 每行更改的花费（`$0.02 / line`），仅当更改的行数为 *Yes* 时才询问
   - 今日合计（`today $12.40`），这台电脑上今天的所有会话
   - 会话时长

   花费数字始终显示。
2. **花费警告**：花费在两个以美元计的金额处变成黄色 `△` 和红色 `▲`。建议值 `$10 / $25`、*No warning*，或者输入你自己的值（例如 `5/20`）。
3. **限额提醒**：当 5h、7d 或 Fable 每周限额超过 75 % 时显示一条简短提醒，每个限额在每个重置周期内只提醒一次。仅在显示限额时才询问。
4. **Fable 每周限额**（需主动开启）：在你使用 Fable 时，在模型名称后面显示 `7d limit 42%`。需要向 Anthropic 发送一个小请求，见[隐私](#privacy)。仅在显示限额和模型时才询问；只有明确的 *Yes* 才会开启。
5. **第二种货币**（可选）：例如 EUR、GBP、CHF，或者你输入的任何代码
6. 该货币的 **汇率**：要么是你输入的 **固定汇率**（例如 `0.92`），要么是需主动开启的 **欧洲央行每日参考汇率**（每天向 ecb.europa.eu 发送一次请求，见[隐私](#privacy)）。换算后的数值旁边会显示汇率或 `ECB <date>`。

你的选择会被保存，并适用于每个会话。在你运行设置之前，所有内容都可见，并且只显示美元。

### <a name="commands"></a>命令

| 命令 | 作用 |
|---|---|
| `/tokenomics-setup` | 引导式设置（也可用 `/tokenomics setup`） |
| `/tokenomics` | 快速切换：精简（花费、限额、上下文）↔ 你自己的选择 |
| `/tokenomics compact` · `full` | 跳到精简模式，或回到你的选择 |
| `/tokenomics-explain` | 解释花费数字 |
| `/tokenomics-changes` | 打开或关闭[更改面板](#changes-pane) |
| `/tokenomics-reset` | 恢复默认设置（保留你的设置语言） |

### <a name="changes-pane"></a>更改面板

`/tokenomics-changes` 会在聊天旁边打开一个面板，列出自上次提交以来更改过的每个文件，包括每个文件新增和删除的行数，新文件标记为 `new`，总计显示在顶部。它在每一轮对话后更新，并记住自己是否处于打开状态。再次运行该命令即可关闭。

## <a name="privacy"></a>隐私

**Tokenomics 不会把任何关于你的信息发送到任何地方**，也没有遥测。默认情况下它 **完全不发出网络请求**；一切都留在你的电脑上。

有两个例外，都需要 **主动开启**。第一个：如果你在 `/tokenomics-setup` 中选择 *Daily ECB rate*，Tokenomics 每天最多一次从 `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` 下载欧洲央行的公开参考汇率。这只是对一个公开文件的普通下载：没有账户，没有密钥，请求中没有任何关于你的数据（和访问任何网站一样，欧洲央行的服务器会看到你的 IP 地址）。结果会在 Claude Code 的本地插件存储中缓存当天。下载失败（没有网络，或者欧洲央行没有列出的货币）也算作当天的请求；下一次尝试是在第二天，或者在你再次运行 `/tokenomics-setup` 时。使用固定汇率或只用美元时，永远不会发出请求。如果某个值缺失或某次调用失败，相应区段会被隐藏，应用不会受到任何干扰。

**第二个例外，同样需要主动开启：** 如果你在 `/tokenomics-setup` 中对 **Fable 每周限额** 选择 *Yes*，Tokenomics 会向 Anthropic 查询它，因为 Claude Code 不会把这个限额传给插件。这和 Claude Code 为 `/usage` 发出的只读请求完全相同：`GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`。Claude Code 会自己把你的登录信息加到请求中；Tokenomics 只持有一个不透明的句柄（`$.session.authorize()`），永远看不到你的令牌。请求中不包含任何关于你工作的内容，答复中也只保留 Fable 那一行。只有在以下情况才会发出请求：模型是 Fable 且模型被显示（限额和模型已开启，不在精简模式），只在使用 Bearer 登录的 Claude 订阅下（此时 Claude Code 会报告 5h/7d 限额），而且只在一轮对话结束后、会话开始时，或你以 *Yes* 完成 `/tokenomics-setup` 时（如果计时器允许），绝不会在你空闲时发出。所有会话共用一个 5 分钟的计时器，所以最多大约每 5 分钟一次请求；失败的请求不会提前重试。在一个会话中关闭它，所有会话都会停止，关闭之后才到达的答复会被丢弃。设置了 `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` 时，Claude Code 会拒绝这个请求。

### <a name="what-it-reads"></a>读取的内容

| 数据 | 原因 | 方式 |
|---|---|---|
| 会话花费、5h/7d 限额、上下文占用、开始时间 | 状态栏上的数字 | `$.session.usage()`，在 Claude Code 本地 |
| 模型名称 | 模型区段 | `$.session.model()` |
| Fable 每周限额（需主动开启） | 模型名称后面的 `7d limit 42%` | Anthropic 的用量答复（`limits`，Fable 的 `weekly_scoped` 那一行），见上文 |
| 项目文件夹 | 项目区段中的名称 | `$.session.root()` |
| Git 分支和未提交的更改 | `project · branch ✗` 区段和 `+/− lines` | 在项目文件夹中本地运行的三条只读 git 命令，列在下面 |
| 你最近的聊天消息（仅文本） | **仅在 `/tokenomics-setup` 期间**，用来猜测你的语言作为预选项；在本地统计，从不存储或发送 | `$.session.messages()` |

### <a name="programs-it-runs"></a>运行的程序

Tokenomics 只启动一个程序：**`git`**，而且只运行以下三条只读命令，它们以固定文本写在 `hooks/register.ts` 中（函数 `refreshRepo`）：

| 命令 | 原因 |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | 当前分支的名称（例如 `main`） |
| `git status --porcelain --untracked-files=all` | 是否有未提交的更改（`✗`），以及更改面板中的新文件 |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | 每个文件新增和删除了多少行（`+120 / −30 lines` 和更改面板） |

每条命令都以 `git -c core.quotePath=false -c core.fsmonitor=false` 开头。第一个设置让 git 按原样输出带变音符号和其他非英文字母的文件名。第二个设置，加上 `--no-ext-diff` 和 `--no-textconv`，阻止 git 启动仓库自身 git 配置中可能指定的辅助程序。

- 它们在当前会话的项目文件夹中运行，在会话开始时和每一轮对话后运行，超时时间为 5 秒。
- 它们只读取。它们不做任何更改，不联系任何服务器（没有 `fetch`、`pull` 或 `push`），输出只用于绘制状态栏。
- 如果没有安装 git，或者该文件夹不是 git 仓库，项目区段只显示文件夹名称。
- 要完全避免它们，在 `/tokenomics-setup` 中对 **项目 + git** 回答 *No*，并保持更改面板关闭。

### <a name="what-it-stores"></a>存储的内容

只有你的设置选择（语言、显示哪些项目、精简开关、花费警告、限额提醒、货币和汇率、更改面板是否打开、Fable 每周限额开或关）、用于每日合计的今日会话花费（每个会话两个数字：它今天增加的花费和到目前为止的总额；保留到第二天）、哪些限额周期已经提醒过，以及在你主动开启的情况下，你所用货币的当日欧洲央行汇率和最近一次 Fable 每周读数（百分比和重置时间）；开启后还会存储最近一次 Fable 请求的时间和一个随机的认领 ID（共享的 5 分钟计时器），在你关闭它时删除。所有这些都在 Claude Code 的本地插件存储（`$.store`）中。

### <a name="what-each-hook-does"></a>各个钩子的作用

| 钩子 | 作用 |
|---|---|
| `session.start` | 注册五个 `/tokenomics…` 命令，加载你保存的设置，读取 git 信息，如果你主动开启了就获取欧洲央行每日汇率，加载最近一次 Fable 每周读数，并在你开启且到期时请求新的读数，如果更改面板之前是打开的就重新打开它 |
| `command.run` | 只回应五个 `/tokenomics…` 命令；不触碰任何其他命令 |
| `session.measure` | 当花费、限额或上下文变化时重绘状态栏 |
| `turn.complete` | 每一轮对话后刷新 git 信息（如果已开启，还有当日欧洲央行汇率，以及在模型是 Fable 时最多每 5 分钟一次的 Fable 每周限额），并重绘状态栏 |
| `ui.render`（`AbovePrompt`） | 在输入框上方绘制状态栏 |
| `ui.render`（`Pane`） | 绘制更改面板（`/tokenomics-changes`） |

Tokenomics 不使用任何其他插件，也不调用 Claude Code 自身插件接口之外的任何东西。

发现了安全问题？请私下报告，见 [SECURITY.md](SECURITY.md)。

## <a name="development"></a>开发

```
node --test "test/*.test.ts"
```

使用 Node 内置的测试运行器运行 `test/` 中的所有检查：用示例数据测试格式化器（订阅、API 计费、缺失值、Windows 路径）、边界情况（损坏的 git 输出、NaN 和负值、超过 100 % 的限额、Unicode 名称、不完整的欧洲央行数据）、翻译、语法检查和版本检查。GitHub Actions 会在每次推送和拉取请求时，在 Ubuntu 和 Windows 上运行同样的检查（见 `.github/workflows/ci.yml`）。

## <a name="contributing"></a>参与贡献

欢迎错误报告、想法和翻译：请参阅 [CONTRIBUTING.md](CONTRIBUTING.md) 和[行为准则](CODE_OF_CONDUCT.md)。本 README、其他文档和 Wiki 还提供另外 15 种语言的版本（见顶部的链接）；它们是在 AI 的帮助下翻译的，英文版仍是主要版本。Tokenomics 如何照顾色觉障碍和其他需求，请见 [ACCESSIBILITY.md](ACCESSIBILITY.md)。

## <a name="license"></a>许可证

MIT，见 [LICENSE](../../LICENSE)。
