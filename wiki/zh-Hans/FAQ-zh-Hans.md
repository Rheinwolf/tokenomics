<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>常见问题

<!-- languages -->
[English](FAQ) · **简体中文** · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · [Italiano](FAQ-it) · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> 本页面借助 AI 从英文翻译而来。以[英文版](FAQ)为准；如译文与英文不一致，以英文为准。非常欢迎改进：[参与方式](Translations-zh-Hans#documentation-and-wiki)。

**Tokenomics 要花钱吗？**
不要。它是免费的开源软件，采用 MIT 许可证，而且它自己不调用任何模型。

**“API value” 是我省下的钱吗？**
不是。它是本会话按 API 标价将会花费的金额；你的套餐价格没有被扣除。见[[花费数字|The-cost-figure-zh-Hans]]。

**为什么状态栏是英文的？**
这样它对每个人读起来都一样，而且保持简短。设置、`/tokenomics-explain`、文档和这个 Wiki 都有翻译；见[[翻译|Translations-zh-Hans]]。

**Tokenomics 在 Anthropic 的官方插件目录里吗？**
还没有。该目录目前只接受来自经过验证的组织、带有自身代码的插件（模组）。Tokenomics 改为从它自己的 GitHub 插件市场安装，见[[安装|Installation-zh-Hans]]。

**Tokenomics 能不能只做成一个普通的技能（skill）？**
不能。技能是给 Claude 的文字指令。它无法绘制一条常驻的状态栏，而且 Claude 自己也看不到会话的花费或限额。只有在 Claude Code 内部运行的代码才能做到。

**它会让 Claude Code 变慢吗？**
没有明显影响。它读取的是 Claude Code 已经有的数字，并在会话开始时和每一轮对话后运行三条很短的 git 命令。

**为什么叫 tokenomics-bar？**
`tokenomics` 这个名字已经被另一个插件用了。状态栏和命令仍然叫 Tokenomics。
