<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>无障碍

<!-- languages -->
[English](../../ACCESSIBILITY.md) · **简体中文** · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](../../ACCESSIBILITY.md)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](CONTRIBUTING.md#the-documentation)。

Tokenomics 应该让每个人都能读懂，包括色觉障碍或视力较弱的人。

## <a name="what-we-do"></a>我们的做法

- **颜色从来不是唯一的信号。** 黄色总是伴随 `△`，红色总是伴随 `▲`，而且每个值也都写成数字（`context 82%`）。红绿灯在红绿色盲下也能正常使用。
- **只有文本。** 状态栏是由 Claude Code 自己绘制的纯文本，所以它会跟随你的 Claude Code 主题（浅色或深色）、字号以及你使用的任何缩放。
- **默认安静。** 只有可能耗尽的值才有颜色；其他一切都保持低调。没有任何东西闪烁或移动。
- **信息量可调。** `/tokenomics-setup` 会逐个询问每个项目并附上说明，`/tokenomics` 可以切换到精简状态栏再切回来。
- **设置和帮助使用你的语言。** `/tokenomics-setup` 和 `/tokenomics-explain` 提供 8 种语言；设置会先询问语言，并接受语言名称的任何写法。文档和 Wiki 提供 16 种语言，每页顶部都有语言栏。
- **只用键盘。** 一切都通过斜杠命令和 Claude Code 自己的提问对话框完成；不需要鼠标。

## <a name="supported-environments"></a>支持的环境

- Windows 和 macOS 上的 Claude Code 桌面应用（Code 选项卡）
- 终端中的 Claude Code

维护者在 Windows 11 上使用桌面应用和深色主题进行了测试。

## <a name="known-limitations"></a>已知限制

- **屏幕阅读器：** 状态栏是纯文本，但它如何被朗读取决于 Claude Code 和你的屏幕阅读器。这一点还没有测试过。
- **状态栏本身是英文的**（`context`、`limit`、`resets in` 等标签）。只有设置和解释文本被翻译了。
- 除英语和德语以外的 **译文** 尚未经过母语使用者审校。翻译后的文档和 Wiki 页面是在 AI 的帮助下完成的；如有出入，以英文文本为准。
- **颜色** 是 Claude Code 主题中表示成功、警告和错误的颜色；Tokenomics 无法更改它们。

## <a name="reporting-a-barrier"></a>报告障碍

如果有什么东西让你难以阅读或使用，请打开一个 [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose)，并说明你使用的工具（例如屏幕阅读器、高对比度、缩放）。无障碍问题会被当作 bug 处理。
