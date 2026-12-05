<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>المساهمة في Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · **العربية** · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> تُرجمت هذه الصفحة من الإنجليزية بمساعدة الذكاء الاصطناعي. [النسخة الإنجليزية](../../CONTRIBUTING.md) هي المرجع؛ وإذا اختلفت الترجمة عنها فالنص الإنجليزي هو المعتمد. نرحّب كثيرًا بالتحسينات: [كيف تساعد](CONTRIBUTING.md#the-documentation).

شكرًا لرغبتك في المساعدة! نرحب بتقارير الأخطاء والأفكار والترجمات والشيفرة.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>الإبلاغ عن خطأ أو طلب ميزة

افتح [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) واختر القالب المناسب. من فضلك اذكر إصدار Tokenomics لديك (يبدأ الشريط بـ `Tokenomics x.y.z`).

المشكلات الأمنية تمر عبر الطريق الخاص الموصوف في [SECURITY.md](SECURITY.md)، لا عبر issue علنية.

## <a name="translations"></a>الترجمات

نصوص الإعداد و`/tokenomics-explain` موجودة في `hooks/lang.ts` و`hooks/explain.ts`. نرحب خصوصًا بتصحيحات الناطقين الأصليين. تحتاج اللغة الجديدة إلى:

1. مدخل في `LANGS` في `hooks/lang.ts` (الاسم، والتهجئات، والكلمات الشائعة، ونصوص الإعداد)
2. مدخل في `TEXTS` في `hooks/explain.ts`

يبقى الشريط نفسه بالإنجليزية.

### <a name="the-documentation"></a>الوثائق

ملف README وهذا الملف و[SECURITY.md](SECURITY.md) و[ACCESSIBILITY.md](ACCESSIBILITY.md) و[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) والويكي متوفرة بـ 15 لغة أخرى: 简体中文 وहिन्दी وEspañol والعربية وFrançais وবাংলা وPortuguês وРусский وBahasa Indonesia واردو وDeutsch و日本語 وItaliano وPolski وNederlands. تُرجمت بمساعدة الذكاء الاصطناعي، وتبقى الإنجليزية هي النسخة الرئيسية. ترجمات الوثائق موجودة في [`translations/`](../../translations)، مجلد لكل لغة (`zh-Hans` و`hi` و`es` و`ar` و`fr` و`bn` و`pt` و`ru` و`id` و`ur` و`de` و`ja` و`it` و`pl` و`nl`) بأسماء الملفات نفسها كما في الإنجليزية. صفحات الويكي للغة ما موجودة في `wiki/<code>/` وتنتهي برمزها، مثل `FAQ-de`.

- صحّح ترجمة بطلب سحب (pull request) لا يغيّر إلا ذلك الملف.
- أبقِ السطر الأول (`<!-- translation: … -->`) وشريط اللغات والروابط كما هي.
- يحمل السطر الأول مجموعًا اختباريًا (checksum) للنص الإنجليزي الذي صُنعت منه الترجمة. عندما يتغير النص الإنجليزي، يفشل `test/translations.test.ts` إلى أن تلحق كل ترجمة به، فلا يمكن أن تتأخر. إذا غيّرت وثيقة أو صفحة ويكي إنجليزية، فاذكر ذلك في طلب السحب؛ ولست مضطرًا إلى ترجمتها بنفسك.
- يمكن كتابة الـ issues والنقاشات وطلبات السحب بلغتك.

## <a name="working-on-the-code"></a>العمل على الشيفرة

### <a name="setup"></a>التهيئة

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

تحتاج إلى [Node.js](https://nodejs.org/) 22.18 أو أحدث لتشغيل الفحوص. لا توجد حزم لتثبيتها.

### <a name="checks"></a>الفحوص

شغّلها قبل كل طلب سحب:

```
node --test "test/*.test.ts"
```

لتقرير التغطية أضف `--experimental-test-coverage`. تعمل الفحوص نفسها تلقائيًا على GitHub (Ubuntu وWindows) لكل push وطلب سحب؛ انظر `.github/workflows/ci.yml`. الحالات الحدية الجديدة مكانها `test/edge.test.ts`.

### <a name="rules-that-matter"></a>قواعد مهمة

- **لا تمرّر `$` إلا إلى دوال مُعرَّفة في المستوى الأعلى من الملف.** يرفض Claude Code التعديل (mod) الذي يمرّر `$` إلى دالة متداخلة، ويستمر الإصدار القديم في العمل بصمت.
- **لا وصول جديد إلى الشبكة، ولا برامج جديدة.** لا يرسل Tokenomics أي شيء عن المستخدم، ولا يجري أي طلب سوى التنزيل اليومي الاختياري من البنك المركزي الأوروبي وطلب حد Fable الأسبوعي الاختياري، ولا يشغّل إلا أوامر git الثلاثة الموثّقة للقراءة فقط. أي شيء آخر يحتاج إلى سبب وجيه جدًا وإلى تحديث قسم Privacy في README وSECURITY.md.
- **المنطق الخالص مكانه `hooks/format.ts`**، كي يمكن اختباره بـ Node العادي.
- **البيانات الناقصة تُخفي الجزء.** لا تخمّن قيمة ولا تخترعها أبدًا.
- **الإنجليزية** للشيفرة والتعليقات والشريط.

### <a name="versions"></a>الإصدارات

الإصدارات تلقائية. عندما يصل إصدار جديد إلى `main`، تشغّل GitHub Actions الفحوص، وتنشئ الوسم `vX.Y.Z` والإصدار مع قسم ذلك الإصدار من `CHANGELOG.md` كملاحظات؛ وغياب القسم يُفشل الإصدار. وتنشر أيضًا الإصدار بوصفه حزمة npm باسم `@rheinwolf/tokenomics-bar` على GitHub Packages، مع أي إصدار منشور لا يزال مفقودًا هناك. لا ينشر push إلى `main` دون إصدار جديد أي شيء. يحافظ Dependabot على تحديث GitHub Actions.

كل إصدار يغيّر رقم الإصدار في كل هذه الأماكن، ويتأكد `test/version.test.ts` من تطابقها:

- `.claude-plugin/plugin.json` و`.claude-plugin/marketplace.json`
- `VERSION` في `hooks/explain.ts`
- سطر `**Version x.y.z**` والشريط المثال في `README.md`
- الشريط المثال في `wiki/Home.md` والصف الأول في `wiki/What-the-bar-shows.md`
- الأماكن نفسها في الترجمات: `translations/*/README.md` و`wiki/*/Home-*.md` و`wiki/*/What-the-bar-shows-*.md`
- مدخل جديد في أعلى `CHANGELOG.md`

### <a name="wiki"></a>الويكي

صفحات [الويكي](https://github.com/Rheinwolf/tokenomics/wiki/Home-ar) موجودة في المجلد `wiki/`، وترجماتها في `wiki/<code>/`. عدّلها هناك، في طلب سحب مثل أي تغيير آخر؛ كل push إلى `main` ينسخ المجلد إلى الويكي ويستبدل ما فيه، لذا لا تدوم التغييرات المجراة في محرر الويكي على الويب.

في طلب السحب يمكنك ترك الإصدار كما هو؛ يضبطه المشرف عند الإصدار.

## <a name="pull-requests"></a>طلبات السحب

اجعلها صغيرة ومركّزة على شيء واحد، وصف ما تغيّر ولماذا، واملأ قائمة التحقق في القالب.

كل تغيير، بما فيه تغييرات المشرف، يدخل `main` عبر طلب سحب بإيداع واحد بالضبط، وكل طلب سحب مدموج يصبح إصدارًا برقم إصدار خاص به.

بمساهمتك، توافق على نشر عملك بموجب [رخصة MIT](../../LICENSE) الخاصة بالمشروع، وتلتزم بـ[مدونة السلوك](CODE_OF_CONDUCT.md).
