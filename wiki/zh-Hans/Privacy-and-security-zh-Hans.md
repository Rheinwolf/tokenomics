<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>隐私与安全

<!-- languages -->
[English](Privacy-and-security) · **简体中文** · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](Privacy-and-security)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

**Tokenomics 不会把任何关于你的信息发送到任何地方。** 没有遥测。默认情况下完全不发出网络请求。

## <a name="the-two-network-requests-both-opt-in"></a>两个网络请求（都需要主动开启）

### <a name="daily-ecb-rate"></a>欧洲央行每日汇率

只有当你在 `/tokenomics-setup` 中选择 *Daily ECB rate* 时：Tokenomics 每天最多一次从 `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` 下载欧洲央行的公开参考汇率。没有账户，没有密钥，请求中没有任何关于你的数据（和访问任何网站一样，欧洲央行的服务器会看到你的 IP 地址）。结果会缓存当天。下载失败（没有网络，或者欧洲央行没有列出的货币）也算作当天的请求。使用固定汇率或只用美元时，不会发出请求。

### <a name="fable-weekly-limit"></a>Fable 每周限额

只有当你在 `/tokenomics-setup` 中对 Fable 每周限额回答 *Yes* 时。Claude Code 不会把这个限额传给插件，所以 Tokenomics 会用 Claude Code 为 `/usage` 发出的同一个只读请求向 Anthropic 查询：`GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`。

- Claude Code 会自己把你的登录信息加到请求中。Tokenomics 只持有一个不透明的句柄，永远看不到你的令牌。
- 请求中不包含任何关于你工作的内容。答复中只保留 Fable 那一行（百分比和重置时间）。
- 只在模型是 Fable 且模型被显示时（限额和模型已开启，不在精简模式），只在使用 Bearer 登录的 Claude 订阅下（此时 Claude Code 会报告 5h/7d 限额）。
- 只在一轮对话结束后、会话开始时，或你以 *Yes* 完成 `/tokenomics-setup` 时（如果计时器允许），绝不会在你空闲时发出。所有会话共用一个 5 分钟的计时器，所以最多大约每 5 分钟一次请求。失败的请求不会提前重试。
- 在一个会话中关闭它，所有会话都会停止；之后才到达的答复会被丢弃。
- 设置了 `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` 时，Claude Code 会拒绝这个请求。

## <a name="what-it-reads"></a>读取的内容

- 来自 Claude Code 插件接口的会话数据：花费、限额、上下文、开始时间、模型、项目文件夹
- 你最近的聊天消息，**仅在 `/tokenomics-setup` 期间**，用来猜测你的语言；在本地统计，从不存储或发送
- 如果你主动开启了 Fable 每周限额：Anthropic 的用量答复，其中只保留 Fable 那一行

## <a name="the-only-program-it-runs"></a>它运行的唯一程序

`git`，在你的项目文件夹中运行三条固定的只读命令（超时时间 5 秒）：

| 命令 | 用途 |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | 分支名称 |
| `git status --porcelain --untracked-files=all` | 表示未提交更改的 `✗`，以及更改面板中的新文件 |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

每条命令都以 `git -c core.quotePath=false -c core.fsmonitor=false` 开头：带非英文字母的文件名按原样输出，而且 git 不会启动仓库自身 git 配置中可能指定的辅助程序。

它们不做任何更改，也不联系任何服务器。在 `/tokenomics-setup` 中对项目 + git 回答 *No* 并保持更改面板关闭，它们就一条也不会运行。

## <a name="what-it-stores"></a>存储的内容

在 Claude Code 的本地插件存储中，只保存在你的电脑上：

- 你的设置选择
- 用于每日合计的今日会话花费：每个会话两个数字（它今天增加的花费和到目前为止的总额），以开始时间为键，保留到第二天
- 哪些限额周期已经提醒过，这样限额提醒只显示一次
- 如果你主动开启了，你所用货币的当日欧洲央行汇率
- 如果你主动开启了，最近一次 Fable 每周读数（百分比和重置时间），以及最近一次 Fable 请求的时间（共享的 5 分钟计时器），在你关闭它时删除

## <a name="reporting-a-security-problem"></a>报告安全问题

请私下通过仓库的 [Security 选项卡](https://github.com/Rheinwolf/tokenomics/security) → **Report a vulnerability** 报告。详情见 [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/zh-Hans/SECURITY.md)。
