<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>故障排除

<!-- languages -->
[English](Troubleshooting) · **简体中文** · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](Troubleshooting)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

## <a name="the-bar-does-not-show"></a>状态栏不显示

- 检查 `tokenomics-bar` 是否已在 Claude Code 的插件管理中安装并启用。
- 在聊天中找一条以 `tokenomics-bar` 开头的 **灰色行**，例如 `reload failed: …` 或 `hooks module did not load: …`。它会说明问题所在。请把它粘贴到[错误报告](https://github.com/Rheinwolf/tokenomics/issues/new/choose)中。
- 在 Claude Code 还没有报告任何数字时，状态栏会隐藏自己。发送一条消息，它就会出现。
- 如果输入框上方的横条被折叠了，请把它重新展开。

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Claude Code 更新后状态栏消失了

Tokenomics 基于 Claude Code 的模组（mod）接口构建，而 Claude Code 把这个接口标为抢先体验（Early Access）：它可能在 Claude Code 的版本之间不经通知就发生变化。如果状态栏在更新后立刻不见了：

- 找到上面说的 **灰色行**，把它连同你的 Claude Code 版本一起粘贴到[错误报告](https://github.com/Rheinwolf/tokenomics/issues/new/choose)中。
- 更新 Tokenomics（见[[安装|Installation-zh-Hans]]）；修复可能已经发布了。

## <a name="a-command-is-missing-from-the--list"></a>`/` 列表中缺少某个命令

Claude Code 在会话开始时读取命令列表。请开始一个新会话。在此之前，同样的功能可以用带空格的写法使用：`/tokenomics setup`、`/tokenomics explain`、`/tokenomics reset`。

## <a name="no-5h--7d-limits"></a>没有 5h / 7d 限额

限额只存在于订阅中，而且只在会话中的第一次回答之后才有。在 API 计费下，它们是被故意省略的。

## <a name="no-project-or-branch"></a>没有项目或分支

该文件夹不是 git 仓库、没有安装 git，或者你在 `/tokenomics-setup` 中对项目 + git 回答了 *No*。

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git 缺失、很慢，或者文件夹不寻常

Tokenomics 从不等待 git，也从不因为它显示错误：

- **没有安装 git**，或者该文件夹不是仓库：项目、分支和更改的行数会直接省略。状态栏的其余部分照常工作。
- **Git 很慢**（非常大的仓库）：每条 git 命令都会在 5 秒后被停止。分支和更改的行数会被省略，直到下一次刷新再试。
- **不寻常的输出**（被截断的行、奇怪的文件名）：Tokenomics 读不懂的行会被跳过，绝不猜测。带变音符号或其他非英文字母的文件名会按原样显示。

## <a name="offline-or-the-ecb-is-unreachable"></a>离线或无法访问欧洲央行

开启欧洲央行每日汇率后，Tokenomics 每天最多询问欧洲央行一次。如果下载失败，换算后的数值会沿用它已有的最后一个汇率；如果没有，就只显示美元。没有任何东西会阻塞状态栏。下一次尝试是在第二天，或者在你再次运行 `/tokenomics-setup` 时立即进行。

欧洲央行列出了大约 30 种货币。对于它没有列出的货币，设置会在最后告诉你；请改用固定汇率。

## <a name="odd-numbers-from-claude-code"></a>Claude Code 给出的奇怪数字

负数、缺失或无效的数字会被隐藏，绝不会显示为 `NaN` 或 `-1%`。超过 100 % 的限额保持红色并带有 `▲`。

## <a name="the-cost-looks-different-from-my-invoice"></a>花费看起来和我的账单不一样

这个数字是按标价计算的客户端估算。见[[花费数字|The-cost-figure-zh-Hans]]。

## <a name="other-chats-still-show-an-old-version"></a>其他对话仍然显示旧版本

对于你添加的插件市场，除非为它们打开了自动更新，否则 Claude Code 不会更新其中的插件。运行更新脚本（在 PowerShell 或终端中一行命令，见[安装 → 更新](Installation-zh-Hans#updating)），然后重启 Claude 应用或开始一个新会话。状态栏以它的版本开头，所以你可以看到正在运行的是哪个版本。

## <a name="my-setup-was-reset-after-an-update"></a>更新后我的设置被重置了

0.11.0 版把安装名称改成了 `tokenomics-bar`，所以保存的选择曾经从头开始过一次。请再次运行 `/tokenomics-setup`。
