<!-- translation: Traffic-light 06abfbdc59dbbdee -->
# <a name="traffic-light"></a>红绿灯

<!-- languages -->
[English](Traffic-light) · **简体中文** · [हिन्दी](Traffic-light-hi) · [Español](Traffic-light-es) · [العربية](Traffic-light-ar) · [Français](Traffic-light-fr) · [বাংলা](Traffic-light-bn) · [Português](Traffic-light-pt) · [Русский](Traffic-light-ru) · [Bahasa Indonesia](Traffic-light-id) · [اردو](Traffic-light-ur) · [Deutsch](Traffic-light-de) · [日本語](Traffic-light-ja) · [Italiano](Traffic-light-it) · [Polski](Traffic-light-pl) · [Nederlands](Traffic-light-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](Traffic-light)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

5 小时限额、7 天限额、Fable 每周限额（显示在模型名称后面，如果已开启）和上下文占用使用相同的阈值：

| 已用 | 颜色 | 符号 |
|---|---|---|
| 50 % 以内 | 绿色 | 无 |
| 50 – 75 % | 黄色 | `△` |
| 超过 75 % | 红色 | `▲` |

颜色从来不是唯一的信号：黄色和红色总是带有符号，而且每个值都写成数字。这在红绿色盲下也能正常使用。所有不会耗尽的东西（花费、模型、项目、时间）都保持低调；只有当模型带着 Fable 每周限额时，它才会使用该限额的颜色。

这些颜色是 Claude Code 自己主题中表示成功、警告和错误的颜色，所以会跟随你的浅色或深色主题。更多内容见 [ACCESSIBILITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/zh-Hans/ACCESSIBILITY.md)。
