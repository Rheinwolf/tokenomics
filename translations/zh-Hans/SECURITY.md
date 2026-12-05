<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>安全策略

<!-- languages -->
[English](../../SECURITY.md) · **简体中文** · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](../../SECURITY.md)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](CONTRIBUTING.md#the-documentation)。

## <a name="supported-versions"></a>受支持的版本

只有最新的发布会得到安全修复。报告之前请先更新（见 README 中的 *更新* 一节）。

| 版本 | 受支持 |
|---|---|
| 最新的发布 | ✅ |
| 更早的版本 | ❌ |

## <a name="reporting-a-vulnerability"></a>报告漏洞

**请不要为安全问题打开公开的 issue。**

请改为通过 GitHub 私下报告：

1. 打开本仓库的 [Security 选项卡](https://github.com/Rheinwolf/tokenomics/security)。
2. 点击 **Report a vulnerability**。
3. 描述你发现了什么、如何复现，以及你使用的是哪个版本。

只有你和维护者能看到这份报告。Tokenomics 是一个由一个人维护的业余项目，所以回复会尽力而为：通常在一周之内。修复发布后，你会在发布说明中得到致谢，除非你不希望这样。

## <a name="what-counts-as-a-security-issue"></a>什么算安全问题

例如：

- Tokenomics 把任何关于你的数据发送到任何地方（它的设计是什么都不发送）
- Tokenomics 发出了除需主动开启的欧洲央行每日下载和需主动开启的 Fable 每周限额请求之外的任何网络请求，或者在你没有选择时发出了请求
- Tokenomics 运行了文档中列出的三条只读 git 命令以外的任何东西
- Tokenomics 读取了 README 所列之外的数据，或者存储了这些数据
- 一种能让 Tokenomics 运行他人提供的代码或命令的方法

显示错误、错误的数字或翻译错误属于普通的 bug：请为它们打开普通的 issue。

## <a name="security-design"></a>安全设计

Tokenomics 做什么、不做什么，你可以在 `hooks/` 中自己检查：

- **默认没有网络访问。** 没有遥测。只有两个请求，都需要主动开启：公开的欧洲央行每日参考汇率（`ecb.europa.eu`），每天最多一次（失败的下载也算），不包含任何关于你的数据；以及来自 Anthropic 用量端点（`api.anthropic.com/api/oauth/usage`）的 Fable 每周限额，最多大约每 5 分钟一次，只在 Claude 订阅下模型是 Fable 时。对于后者，Claude Code 会自己加上你的登录信息；Tokenomics 只持有一个不透明的句柄，从不持有令牌，也不发送任何关于你工作的内容。
- **一个程序，只读。** 它只运行 `git`，使用三条固定的只读命令（`rev-parse`、`status`、`diff --numstat`），在项目文件夹中本地运行，超时时间为 5 秒。这些命令关闭了 git 的文件系统监视器、外部 diff 程序和文本转换器，所以仓库自身的 git 配置无法让它们启动其他程序。如果在 `/tokenomics-setup` 中对项目 + git 回答 *No* 并保持更改面板关闭，它一条也不运行。
- **最少的读取。** 来自 Claude Code 插件接口的会话数据；你最近的聊天消息只在 `/tokenomics-setup` 期间用来猜测你的语言，从不存储或发送；如果主动开启，还有 Anthropic 用量答复中的 Fable 那一行。
- **最少的存储。** 只有你的设置选择、今日的会话花费（每个会话两个数字，保留到第二天）和哪些限额周期已经提醒过，以及在主动开启时最近的欧洲央行汇率、最近一次 Fable 每周读数和最近一次 Fable 请求的时间（在你关闭时删除），都存放在 Claude Code 的本地插件存储中。
- **没有依赖。** 不使用来自 npm 或其他任何地方的包；所有代码都在这个仓库里。

完整列表见 [README](README.md) 中的 **隐私** 一节。
