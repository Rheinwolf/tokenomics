<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>安装

<!-- languages -->
[English](Installation) · **简体中文** · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](Installation)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

## <a name="which-way-is-right-for-you"></a>哪种方式适合你？

| 你使用 Claude Code … | 这样安装 |
|---|---|
| 只在 **Claude 桌面应用**（Code 选项卡）中 | [A：桌面应用](#a-desktop-app) |
| 在 **终端** 中（`claude` 命令） | [B：终端](#b-terminal)，选择 **user** 作用域 |
| **两者都用** | 使用 **user** 作用域的 B 可以同时覆盖两者，或者在应用里用 A |
| 用于 **团队项目**，让仓库里的每个人都能用 | 使用 **project** 作用域的 [B](#b-terminal) |
| 用来 **开发 Tokenomics 本身** | [C：开发](#c-development) |

不确定？打开 PowerShell（Windows）或终端（macOS/Linux），输入 `claude --version`。如果它输出了版本号，说明你有终端工具，可以使用 B。如果它提示 *not recognized* 或 *command not found*，请使用 A。

## <a name="a-desktop-app"></a>A：桌面应用

桌面应用没有 `/plugin` 命令，也不需要终端。

1. 点击输入框旁边的 **+**。
2. 选择 **Plugins** → **Add marketplace**，然后输入 `Rheinwolf/tokenomics`。
3. 点击 `tokenomics-bar` 旁边的 **Install**（或 **Add plugin**）。
4. 输入 `/tokenomics-setup`，选择状态栏要显示的内容。

## <a name="b-terminal"></a>B：终端

这需要 Claude Code 命令行工具（`claude`）。要安装它，请按照 [Anthropic 的安装指南](https://code.claude.com/docs/en/setup)操作。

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

## <a name="c-development"></a>C：开发

要在修改 Tokenomics 的同时从一个文件夹运行它：

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

详情见 [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/zh-Hans/CONTRIBUTING.md)。

## <a name="updating"></a>更新

对于你自己添加的插件市场，除非为它打开了自动更新，否则 Claude Code 不会更新其中的插件，所以已安装的版本可能一直停留在旧版本。更新脚本会把这台电脑上所有的 Tokenomics 安装都升级到最新版本：user 安装，以及各自文件夹中的 project 或 local 安装。它只运行 Claude Code 自己的插件命令（`claude plugin list`、`claude plugin marketplace update`、`claude plugin update`），如果有东西无法更新（例如离线时），会明确告诉你。在 Windows 上，它还能找到桌面应用自带的那份 Claude Code；在 macOS 和 Linux 上，它需要 `claude` 命令。

Windows（PowerShell）：

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS 和 Linux（需要 `claude` 命令）：

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

想先读一读？下载 [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) 或 [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh)，看过之后用完整路径运行，例如 `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` 或 `sh ~/Downloads/update.sh`。然后重启 Claude 应用或开始一个新会话；状态栏开头会显示它的版本。

0.11.0 之前的安装（插件 `tokenomics`，插件市场 `tokenomics`）无法原地更新；脚本会识别出来，并打印出替换它的三条命令。

如果不想用脚本也能获得以后的版本，可以在 Claude Code 的插件管理器中为 `rheinwolf` 插件市场打开自动更新（在终端会话中位于 `/plugin` → Marketplaces 下的 *Turn on auto-update*），前提是你的 Claude Code 提供这个选项。

不用脚本：在桌面应用中通过 **+** → **Plugins**；在终端中使用

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>安装之后

- 运行一次 `/tokenomics-setup`。你的选择会被保存，并在每个会话和项目中生效。在此之前，所有内容都可见，并且只显示美元。
- 你可以随时在 Claude Code 的插件管理中关闭 Tokenomics，也可以只针对单个项目关闭。
- 关于更新，请参阅[更新](#updating)。状态栏总是以它的版本开头（`Tokenomics x.y.z`）。所有版本：[Releases](https://github.com/Rheinwolf/tokenomics/releases)。

## <a name="common-problems"></a>常见问题

| 问题 | 原因和解决办法 |
|---|---|
| *"claude" is not recognized* / *command not found* | 没有安装终端工具。请使用 [A](#a-desktop-app)，或按照安装指南安装它。 |
| 在桌面应用中 `/plugin` 没有反应或显示 "not available" | 桌面应用没有 `/plugin` 命令。请使用 **+** 菜单（[A](#a-desktop-app)）。 |
| 没有出现作用域的问题 | 你可能是在桌面应用中安装的，或者只添加了插件市场。检查 `tokenomics-bar` 是否在 **+** → **Plugins** 下显示为已安装。 |
| 状态栏只在一个项目中显示 | 它是用 **project** 或 **local** 作用域安装的。请用 **user** 重新安装。 |
| 已安装，但没有状态栏 | 见[[故障排除|Troubleshooting-zh-Hans]]。 |

## <a name="uninstalling"></a>卸载

在 Claude Code 的插件管理中移除 `tokenomics-bar`。除了 Claude Code 本地插件存储中你保存的设置选择之外，不会留下任何东西。
