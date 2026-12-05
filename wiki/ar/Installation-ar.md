<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>التثبيت

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · **العربية** · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> تُرجمت هذه الصفحة من الإنجليزية بمساعدة الذكاء الاصطناعي. [النسخة الإنجليزية](Installation) هي المرجع؛ وإذا اختلفت الترجمة عنها فالنص الإنجليزي هو المعتمد. نرحّب كثيرًا بالتحسينات: [كيف تساعد](Translations-ar#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>أي طريقة تناسبك؟

| تستخدم Claude Code … | ثبّته بهذه الطريقة |
|---|---|
| فقط في **تطبيق Claude لسطح المكتب** (تبويب Code) | [A: تطبيق سطح المكتب](#a-desktop-app) |
| في **الطرفية** (الأمر `claude`) | [B: الطرفية](#b-terminal)، واختر النطاق **user** |
| في **كليهما** | B مع النطاق **user** يغطي الاثنين، أو A في التطبيق |
| لـ**مشروع فريق**، كي يحصل عليه كل من في المستودع | [B](#b-terminal) مع النطاق **project** |
| لـ**العمل على Tokenomics نفسه** | [C: التطوير](#c-development) |

لست متأكدًا؟ افتح PowerShell (Windows) أو Terminal (macOS/Linux) واكتب `claude --version`. إذا طبع رقم إصدار، فلديك أداة الطرفية ويمكنك استخدام B. وإذا قال *not recognized* أو *command not found*، فاستخدم A.

## <a name="a-desktop-app"></a>A: تطبيق سطح المكتب

لا يحتوي تطبيق سطح المكتب على الأمر `/plugin` ولا يحتاج إلى طرفية.

1. انقر **+** بجانب حقل الإدخال.
2. اختر **Plugins** ← **Add marketplace** وأدخل `Rheinwolf/tokenomics`.
3. انقر **Install** (أو **Add plugin**) بجانب `tokenomics-bar`.
4. اكتب `/tokenomics-setup` لتختار ما يعرضه الشريط.

## <a name="b-terminal"></a>B: الطرفية

يتطلب هذا أداة سطر الأوامر الخاصة بـ Claude Code (`claude`). لتثبيتها، اتبع [دليل الإعداد من Anthropic](https://code.claude.com/docs/en/setup).

داخل جلسة Claude Code في الطرفية:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

أو مباشرة من الصدفة (PowerShell أو bash أو zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

أجب بـ `y` لإضافة السوق (marketplace)، ثم اختر نطاقًا:

| النطاق | أين يكون الشريط نشطًا | مناسب لـ |
|---|---|---|
| **User** (موصى به) | كل جلسة وكل مشروع على هذا الحاسوب، في الطرفية وفي تبويب Code في تطبيق سطح المكتب | نفسك |
| **Project** | في هذا المشروع فقط، لكل من يستخدم المستودع (يُحفظ في إعدادات المشروع) | الفرق |
| **Local** | في هذا المشروع فقط، لك وحدك | تجربته في مشروع واحد |

## <a name="c-development"></a>C: التطوير

لتشغيل Tokenomics من مجلد أثناء تعديله:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

التفاصيل في [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ar/CONTRIBUTING.md).

## <a name="updating"></a>التحديث

لا يحدّث Claude Code الإضافات من الأسواق التي أضفتها بنفسك ما لم يكن التحديث التلقائي مفعّلًا لذلك السوق، لذا قد يبقى التثبيت على إصدار قديم. يجلب سكربت التحديث كل تثبيتات Tokenomics على الحاسوب إلى أحدث إصدار: تثبيت المستخدم، وتثبيتات المشروع أو التثبيتات المحلية في مجلداتها. لا يشغّل إلا أوامر الإضافات الخاصة بـ Claude Code نفسه (`claude plugin list` و`claude plugin marketplace update` و`claude plugin update`) ويقول بوضوح عندما يتعذر تحديث شيء، مثلًا عند انقطاع الاتصال. على Windows يجد أيضًا نسخة Claude Code المرفقة بتطبيق سطح المكتب؛ وعلى macOS وLinux يحتاج إلى الأمر `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS وLinux (يحتاج إلى الأمر `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

تفضّل قراءته أولًا؟ نزّل [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) أو [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh)، واطّلع عليه، وشغّله بمساره الكامل، مثل `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` أو `sh ~/Downloads/update.sh`. ثم أعد تشغيل تطبيق Claude أو ابدأ جلسة جديدة؛ يبدأ الشريط بإصداره.

لا يمكن تحديث تثبيت أقدم من 0.11.0 (الإضافة `tokenomics`، السوق `tokenomics`) في مكانه؛ يتعرّف عليه السكربت ويطبع الأوامر الثلاثة التي تحل محله.

للحصول على الإصدارات القادمة دون السكربت، فعّل التحديث التلقائي لسوق `rheinwolf` في مدير الإضافات في Claude Code (*Turn on auto-update*، تحت `/plugin` ← Marketplaces في جلسة طرفية)، حيث يوفّر Claude Code لديك ذلك.

دون السكربت: في تطبيق سطح المكتب عبر **+** ← **Plugins**؛ وفي الطرفية بالأوامر

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>بعد التثبيت

- شغّل `/tokenomics-setup` مرة واحدة. تُحفظ اختياراتك وتنطبق على كل جلسة ومشروع. وحتى ذلك الحين يكون كل شيء ظاهرًا ولا يُعرض إلا الدولار.
- يمكنك إيقاف Tokenomics في أي وقت من إدارة الإضافات في Claude Code، حتى لمشاريع بعينها.
- للتحديث، راجع [التحديث](#updating). يبدأ الشريط دائمًا بإصداره (`Tokenomics x.y.z`). كل الإصدارات: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>مشكلات شائعة

| المشكلة | السبب والحل |
|---|---|
| *"claude" is not recognized* / *command not found* | أداة الطرفية غير مثبتة. استخدم [A](#a-desktop-app)، أو ثبّتها عبر دليل الإعداد. |
| `/plugin` لا يفعل شيئًا أو يظهر "not available" في تطبيق سطح المكتب | لا يحتوي تطبيق سطح المكتب على الأمر `/plugin`. استخدم قائمة **+** ([A](#a-desktop-app)). |
| لم يظهر سؤال النطاق | على الأرجح ثبّته في تطبيق سطح المكتب، أو أضفت السوق فقط. تحقق من أن `tokenomics-bar` مدرج كمثبّت تحت **+** ← **Plugins**. |
| الشريط يظهر في مشروع واحد فقط | ثُبّت بالنطاق **project** أو **local**. ثبّته مجددًا بالنطاق **user**. |
| مثبّت، لكن لا شريط | انظر [[استكشاف الأخطاء وإصلاحها|Troubleshooting-ar]]. |

## <a name="uninstalling"></a>إلغاء التثبيت

أزل `tokenomics-bar` من إدارة الإضافات في Claude Code. لا يبقى شيء سوى اختيارات الإعداد المحفوظة في مخزن الإضافات المحلي لدى Claude Code.
