<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>استكشاف الأخطاء وإصلاحها

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · **العربية** · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> تُرجمت هذه الصفحة من الإنجليزية بمساعدة الذكاء الاصطناعي. [النسخة الإنجليزية](Troubleshooting) هي المرجع؛ وإذا اختلفت الترجمة عنها فالنص الإنجليزي هو المعتمد. نرحّب كثيرًا بالتحسينات: [كيف تساعد](Translations-ar#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>الشريط لا يظهر

- تحقق من أن `tokenomics-bar` مثبّت ومفعّل في إدارة الإضافات في Claude Code.
- ابحث في المحادثة عن **سطر رمادي** يبدأ بـ `tokenomics-bar`، مثل `reload failed: …` أو `hooks module did not load: …`. إنه يسمّي المشكلة. من فضلك الصقه في [بلاغ خطأ](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- يُخفي الشريط نفسه ما دام Claude Code لم يبلّغ عن أي أرقام بعد. أرسل رسالة واحدة وسيظهر.
- إذا كان الشريط العلوي فوق حقل الإدخال مطويًّا، فافرده مجددًا.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>اختفى الشريط بعد تحديث Claude Code

بُني Tokenomics على واجهة التعديلات (mods) في Claude Code، والتي يصفها Claude Code بأنها في مرحلة الوصول المبكر (Early Access): قد تتغير بين إصدارات Claude Code دون إشعار. إذا اختفى الشريط مباشرة بعد تحديث:

- ابحث عن **السطر الرمادي** الموصوف أعلاه والصقه في [بلاغ خطأ](https://github.com/Rheinwolf/tokenomics/issues/new/choose)، مع إصدار Claude Code لديك.
- حدّث Tokenomics (انظر [[التثبيت|Installation-ar]])؛ فقد يكون الإصلاح قد صدر بالفعل.

## <a name="a-command-is-missing-from-the--list"></a>أمر مفقود من قائمة `/`

يقرأ Claude Code قائمة الأوامر عند بدء الجلسة. ابدأ جلسة جديدة. وحتى ذلك الحين تعمل الوظائف نفسها بمسافة: `/tokenomics setup` و`/tokenomics explain` و`/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>لا توجد حدود 5h / 7d

الحدود موجودة مع الاشتراكات فقط، وفقط بعد الإجابة الأولى في الجلسة. ومع فوترة API تُحذف عمدًا.

## <a name="no-project-or-branch"></a>لا مشروع ولا فرع

المجلد ليس مستودع git، أو git غير مثبت، أو أجبت بـ *No* عن المشروع + git في `/tokenomics-setup`.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>git مفقود أو بطيء أو المجلد غير اعتيادي

لا ينتظر Tokenomics git أبدًا ولا يعرض خطأ بسببه أبدًا:

- **git غير مثبت** أو المجلد ليس مستودعًا: يُحذف المشروع والفرع والأسطر المتغيرة ببساطة. ويعمل باقي الشريط كالمعتاد.
- **git بطيء** (مستودعات كبيرة جدًا): يُوقف كل أمر git بعد 5 ثوانٍ. ثم يُحذف الفرع والأسطر المتغيرة حتى التحديث التالي، الذي يحاول مجددًا.
- **مخرجات غير اعتيادية** (أسطر مقطوعة، أسماء ملفات غريبة): تُتخطى الأسطر التي لا يستطيع Tokenomics قراءتها، ولا تُخمَّن أبدًا. وتظهر أسماء الملفات ذات علامات التشكيل أو الحروف غير الإنجليزية كما هي.

## <a name="offline-or-the-ecb-is-unreachable"></a>غير متصل أو تعذّر الوصول إلى البنك المركزي الأوروبي

مع تفعيل سعر البنك المركزي الأوروبي اليومي، يسأل Tokenomics البنك مرة يوميًا على الأكثر. إذا فشل ذلك التنزيل، تحتفظ القيمة المحوَّلة بآخر سعر لديه؛ وإن لم يوجد، لا يُعرض إلا الدولار. لا شيء يعطّل الشريط. المحاولة التالية في اليوم التالي، أو فورًا عندما تشغّل `/tokenomics-setup` مجددًا.

يدرج البنك المركزي الأوروبي نحو 30 عملة. أما العملة التي لا يدرجها، فيخبرك الإعداد بذلك في النهاية؛ فاختر سعرًا ثابتًا بدلًا منها.

## <a name="odd-numbers-from-claude-code"></a>أرقام غريبة من Claude Code

تُخفى الأرقام السالبة أو المفقودة أو غير الصالحة، ولا تُعرض أبدًا على شكل `NaN` أو `-1%`. وتبقى الحدود فوق 100 % حمراء مع `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>التكلفة تبدو مختلفة عن فاتورتي

الرقم تقدير من جهة العميل بأسعار القائمة. انظر [[رقم التكلفة|The-cost-figure-ar]].

## <a name="other-chats-still-show-an-old-version"></a>محادثات أخرى ما زالت تعرض إصدارًا قديمًا

لا يحدّث Claude Code الإضافات من الأسواق التي أضفتها ما لم يكن التحديث التلقائي مفعّلًا لها. شغّل سكربت التحديث، سطر واحد في PowerShell أو الطرفية، من [التثبيت ← التحديث](Installation-ar#updating)، ثم أعد تشغيل تطبيق Claude أو ابدأ جلسة جديدة. يبدأ الشريط بإصداره، لذا ترى أيّها يعمل.

## <a name="my-setup-was-reset-after-an-update"></a>أُعيد ضبط إعدادي بعد تحديث

غيّر الإصدار 0.11.0 اسم التثبيت إلى `tokenomics-bar`، لذا بدأت الاختيارات المحفوظة من جديد مرة واحدة. شغّل `/tokenomics-setup` مجددًا.
