<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>الخصوصية والأمان

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · **العربية** · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> تُرجمت هذه الصفحة من الإنجليزية بمساعدة الذكاء الاصطناعي. [النسخة الإنجليزية](Privacy-and-security) هي المرجع؛ وإذا اختلفت الترجمة عنها فالنص الإنجليزي هو المعتمد. نرحّب كثيرًا بالتحسينات: [كيف تساعد](Translations-ar#documentation-and-wiki).

**لا يرسل Tokenomics أي شيء عنك إلى أي مكان.** لا قياس عن بُعد. افتراضيًا لا طلبات شبكة على الإطلاق.

## <a name="the-two-network-requests-both-opt-in"></a>طلبا الشبكة (كلاهما اختياري)

### <a name="daily-ecb-rate"></a>سعر البنك المركزي الأوروبي اليومي

فقط إذا اخترت *Daily ECB rate* في `/tokenomics-setup`: ينزّل Tokenomics مرة يوميًا على الأكثر الأسعار المرجعية العامة للبنك المركزي الأوروبي من `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. بلا حساب، وبلا مفتاح، وبلا أي بيانات عنك في الطلب (يرى خادم البنك المركزي الأوروبي عنوان IP الخاص بك، كما هو الحال مع أي موقع). تُخزَّن النتيجة مؤقتًا لذلك اليوم. التنزيل الذي يفشل (لا إنترنت، أو عملة لا يدرجها البنك) يُحسب أيضًا طلبَ ذلك اليوم. مع سعر ثابت أو الدولار وحده لا يُجرى أي طلب.

### <a name="fable-weekly-limit"></a>حد Fable الأسبوعي

فقط إذا أجبت بـ *Yes* عن حد Fable الأسبوعي في `/tokenomics-setup`. لا يمرّر Claude Code هذا الحد إلى الإضافات، لذا يسأل Tokenomics عنه Anthropic بطلب القراءة فقط نفسه الذي يجريه Claude Code لـ `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- يضيف Claude Code تسجيل دخولك إلى الطلب بنفسه. ولا يملك Tokenomics إلا مقبضًا معتمًا ولا يرى رمزك أبدًا.
- لا يحمل الطلب أي شيء عن عملك. ولا يُحتفظ من الرد إلا بسطر Fable (النسبة ووقت إعادة التعيين).
- فقط ما دام Fable هو النموذج والنموذج معروضًا (الحدود والنموذج مفعّلة، وليس في الوضع المختصر)، وفقط مع اشتراك Claude (حيث يبلّغ Claude Code عن حدود 5h/7d) بتسجيل دخول bearer.
- فقط بعد انتهاء دور، أو عند بدء الجلسة، أو عندما تُنهي `/tokenomics-setup` بـ *Yes* (إذا سمح المؤقت)، وليس أبدًا أثناء خمولك. تتشارك كل الجلسات مؤقتًا واحدًا مدته 5 دقائق، لذا يكون هناك طلب واحد تقريبًا كل 5 دقائق على الأكثر. ولا يُعاد الطلب الفاشل قبل ذلك.
- إيقافه في جلسة واحدة يوقفه في كل الجلسات؛ ويُهمَل أي رد يصل بعد ذلك.
- عند ضبط `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`، يرفض Claude Code الطلب.

## <a name="what-it-reads"></a>ما الذي يقرؤه

- أرقام الجلسة من واجهة الإضافات في Claude Code: التكلفة، والحدود، والسياق، ووقت البدء، والنموذج، ومجلد المشروع
- رسائلك الأخيرة في المحادثة، **أثناء `/tokenomics-setup` فقط**، لتخمين لغتك؛ تُحصى محليًا، ولا تُخزَّن ولا تُرسل أبدًا
- إذا فعّلت حد Fable الأسبوعي: رد الاستخدام لدى Anthropic، ولا يُحتفظ منه إلا بسطر Fable

## <a name="the-only-program-it-runs"></a>البرنامج الوحيد الذي يشغّله

`git`، بثلاثة أوامر ثابتة للقراءة فقط في مجلد مشروعك (مهلة 5 ثوانٍ):

| الأمر | من أجل |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | اسم الفرع |
| `git status --porcelain --untracked-files=all` | علامة `✗` للتغييرات غير المودعة، والملفات الجديدة للوحة التغييرات |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

يبدأ كل منها بـ `git -c core.quotePath=false -c core.fsmonitor=false`: تُطبع أسماء الملفات ذات الحروف غير الإنجليزية كما هي، ولا يشغّل git أي برنامج مساعد قد يسمّيه إعداد git الخاص بالمستودع.

لا تغيّر شيئًا ولا تتصل بأي خادم. أجب بـ *No* عن المشروع + git في `/tokenomics-setup` وأبقِ لوحة التغييرات مغلقة، فلا يعمل أيٌّ منها.

## <a name="what-it-stores"></a>ما الذي يخزّنه

في مخزن الإضافات المحلي لدى Claude Code، على حاسوبك فقط:

- اختيارات الإعداد
- تكاليف جلسات اليوم من أجل الإجمالي اليومي: رقمان لكل جلسة (ما أضافته اليوم ومجموعها حتى الآن)، مفتاحهما وقت بدئها، ويُحتفظ بهما حتى اليوم التالي
- أي فترات الحدود نُبِّه إليها من قبل، كي لا يظهر تنبيه الحد إلا مرة واحدة
- إذا اخترت ذلك، سعر البنك المركزي الأوروبي لعملتك لذلك اليوم
- إذا اخترت ذلك، آخر قراءة لحد Fable الأسبوعي (النسبة ووقت إعادة التعيين)، ووقت آخر طلب Fable (المؤقت المشترك ذو الدقائق الخمس)، ويُحذفان عند إيقافه

## <a name="reporting-a-security-problem"></a>الإبلاغ عن مشكلة أمنية

بشكل خاص، عبر [تبويب Security](https://github.com/Rheinwolf/tokenomics/security) في المستودع ← **Report a vulnerability**. التفاصيل في [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ar/SECURITY.md).
