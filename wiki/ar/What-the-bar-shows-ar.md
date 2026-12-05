<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>ماذا يعرض الشريط

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · **العربية** · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> تُرجمت هذه الصفحة من الإنجليزية بمساعدة الذكاء الاصطناعي. [النسخة الإنجليزية](What-the-bar-shows) هي المرجع؛ وإذا اختلفت الترجمة عنها فالنص الإنجليزي هو المعتمد. نرحّب كثيرًا بالتحسينات: [كيف تساعد](Translations-ar#documentation-and-wiki).

من اليسار إلى اليمين:

| الجزء | مثال | ملاحظات |
|---|---|---|
| الاسم والإصدار | `Tokenomics 0.29.0` | دائمًا أولًا |
| مدة الجلسة | `1h30m` | منذ بدء الجلسة (الجلسة المستأنفة تُحسب من أول بدء لها) |
| التكلفة أو القيمة | `API value this session: $4.37` | انظر [[رقم التكلفة|The-cost-figure-ar]] |
| حد الخمس ساعات | `5h limit 41% · resets in 1h59m` | للاشتراكات فقط |
| حد السبعة أيام | `7d limit 17% · resets in 3d11h` | للاشتراكات فقط |
| السياق | `context 38%` | مدى امتلاء نافذة سياق النموذج |
| النموذج | `Opus 5.5` | مع تفعيل **حد Fable الأسبوعي** وكون Fable هو النموذج: `Fable 5.2 · 7d limit 42% · resets in 3d11h`، بألوان [[إشارة المرور|Traffic-light-ar]]؛ وأي نموذج آخر يعرض اسمه فقط |
| المشروع وgit | `my-project · main ✗` | اسم المجلد، الفرع، `✗` = تغييرات غير مودعة |
| الأسطر | `+120 / −30 lines` | الأسطر غير المودعة مقارنةً بآخر إيداع؛ لكل ملف في لوحة التغييرات (`/tokenomics-changes`) |
| التكلفة لكل سطر | `$0.02 / line` | تكلفة الجلسة مقسومة على الأسطر المتغيرة؛ للتسلية فقط، وليست مقياسًا للجودة |
| اليوم | `today $12.40` | ما أضافته كل الجلسات على هذا الحاسوب اليوم (التكلفة أو قيمة API)؛ يظهر عندما يختلف عن تكلفة هذه الجلسة. الجلسة التي تمتد بعد منتصف الليل لا تضيف إلا ما يأتي بعده |

تستخدم الحدود والسياق [[إشارة المرور|Traffic-light-ar]]. ومع ضبط تحذير التكلفة في [[الإعداد|Setup-ar]]، تستخدمها التكلفة أيضًا: `△` عند المبلغ الأول، و`▲` عند الثاني.

مع تفعيل **تنبيه الحد**، يظهر تنبيه قصير مثل `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` مرة واحدة عندما يتجاوز حدٌّ 75 %، ولا يظهر مجددًا إلا بعد إعادة تعيين ذلك الحد. ومع تفعيل حد Fable الأسبوعي، يكون نصه `▲ Fable 7d limit 78%`.

**لا شيء يُخمَّن.** إذا لم يوفّر Claude Code قيمة (مثل الحدود مع فوترة API، أو السياق قبل الإجابة الأولى)، يُحذف ذلك الجزء ببساطة.
