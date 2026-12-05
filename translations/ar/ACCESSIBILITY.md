<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>إمكانية الوصول

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · **العربية** · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> تُرجمت هذه الصفحة من الإنجليزية بمساعدة الذكاء الاصطناعي. [النسخة الإنجليزية](../../ACCESSIBILITY.md) هي المرجع؛ وإذا اختلفت الترجمة عنها فالنص الإنجليزي هو المعتمد. نرحّب كثيرًا بالتحسينات: [كيف تساعد](CONTRIBUTING.md#the-documentation).

ينبغي أن يكون Tokenomics مقروءًا للجميع، بمن فيهم ذوو ضعف تمييز الألوان أو ضعف البصر.

## <a name="what-we-do"></a>ما نفعله

- **اللون ليس الإشارة الوحيدة أبدًا.** يأتي الأصفر دائمًا مع `△`، والأحمر مع `▲`، وتُكتب كل قيمة أيضًا رقمًا (`context 82%`). تعمل إشارة المرور مع عمى الألوان الأحمر والأخضر.
- **نص فقط.** الشريط نص عادي يرسمه Claude Code نفسه، لذا يتبع سمة Claude Code لديك (فاتحة أو داكنة) وحجم الخط وأي تكبير تستخدمه.
- **هادئ افتراضيًا.** لا تُلوَّن إلا القيم التي قد تنفد؛ ويبقى كل ما عداها خافتًا. لا شيء يومض أو يتحرك.
- **كمية معلومات قابلة للضبط.** يسأل `/tokenomics-setup` عن كل عنصر على حدة مع شرح، ويبدّل `/tokenomics` إلى شريط مختصر ثم يعود.
- **لغتك للإعداد والمساعدة.** يتوفر `/tokenomics-setup` و`/tokenomics-explain` بـ 8 لغات؛ يسأل الإعداد أولًا ويقبل أي تهجئة لاسم اللغة. الوثائق والويكي متوفرة بـ 16 لغة، مع شريط لغات في أعلى كل صفحة.
- **لوحة المفاتيح وحدها.** كل شيء يعمل عبر أوامر الشرطة المائلة ومربع الأسئلة الخاص بـ Claude Code؛ لا حاجة إلى فأرة.

## <a name="supported-environments"></a>البيئات المدعومة

- تطبيق Claude Code لسطح المكتب (تبويب Code) على Windows وmacOS
- Claude Code في الطرفية

اختبره المشرف على Windows 11 مع تطبيق سطح المكتب والسمة الداكنة.

## <a name="known-limitations"></a>قيود معروفة

- **قارئات الشاشة:** الشريط نص عادي، لكن طريقة نطقه تعتمد على Claude Code وقارئ الشاشة لديك. لم يُختبر هذا بعد.
- **الشريط نفسه بالإنجليزية** (تسميات مثل `context` و`limit` و`resets in`). لا يُترجم إلا نصوص الإعداد والشرح.
- **الترجمات** غير الإنجليزية والألمانية لم يراجعها ناطقون أصليون بعد. صُنعت الوثائق وصفحات الويكي المترجمة بمساعدة الذكاء الاصطناعي؛ وإذا اختلفت، فالنص الإنجليزي هو المعتمد.
- **الألوان** هي ألوان سمة Claude Code للنجاح والتحذير والخطأ؛ ولا يستطيع Tokenomics تغييرها.

## <a name="reporting-a-barrier"></a>الإبلاغ عن عائق

إذا كان شيء ما صعب القراءة أو الاستخدام بالنسبة لك، فمن فضلك افتح [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) وصف ما تستخدمه (مثل قارئ الشاشة أو التباين العالي أو التكبير). تُعامل مشكلات إمكانية الوصول على أنها أخطاء.
