<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Tokenomics میں تعاون

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · **اردو** · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> یہ صفحہ AI کی مدد سے انگریزی سے ترجمہ کیا گیا ہے۔ [انگریزی ورژن](../../CONTRIBUTING.md) ہی مستند ہے؛ اگر ترجمہ اس سے مختلف ہو تو انگریزی متن لاگو ہوگا۔ بہتری کی تجاویز کا خیرمقدم ہے: [مدد کیسے کریں](CONTRIBUTING.md#the-documentation)۔

مدد کرنا چاہنے کا شکریہ! بگ رپورٹس، آئیڈیاز، ترجمے اور کوڈ سب خوش آمدید ہیں۔

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>بگ کی اطلاع دینا یا کسی فیچر کی درخواست

ایک [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) کھولیں اور مطابقت رکھنے والا سانچہ چنیں۔ براہِ کرم اپنا Tokenomics ورژن شامل کریں (پٹی `Tokenomics x.y.z` سے شروع ہوتی ہے)۔

سیکیورٹی کے مسائل عوامی issue کے بجائے [SECURITY.md](SECURITY.md) میں بتائے گئے نجی راستے سے جاتے ہیں۔

## <a name="translations"></a>ترجمے

سیٹ اپ اور `/tokenomics-explain` کے متن `hooks/lang.ts` اور `hooks/explain.ts` میں ہیں۔ اہلِ زبان کی اصلاحات خاص طور پر خوش آمدید ہیں۔ نئی زبان کے لیے درکار ہے:

1. `hooks/lang.ts` میں `LANGS` میں ایک اندراج (نام، املا، عام الفاظ، سیٹ اپ کے متن)
2. `hooks/explain.ts` میں `TEXTS` میں ایک اندراج

پٹی خود انگریزی میں رہتی ہے۔

### <a name="the-documentation"></a>دستاویزات

README، یہ فائل، [SECURITY.md](SECURITY.md)، [ACCESSIBILITY.md](ACCESSIBILITY.md)، [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) اور وکی مزید 15 زبانوں میں دستیاب ہیں: 简体中文، हिन्दी، Español، العربية، Français، বাংলা، Português، Русский، Bahasa Indonesia، اردو، Deutsch، 日本語، Italiano، Polski اور Nederlands۔ ان کا ترجمہ AI کی مدد سے کیا گیا ہے، اور انگریزی ہی بنیادی ورژن رہتا ہے۔ دستاویزات کے ترجمے [`translations/`](../../translations) میں ہیں، ہر زبان کا ایک فولڈر (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`)، انگریزی والے ہی فائل ناموں کے ساتھ۔ کسی زبان کے وکی صفحات `wiki/<code>/` میں ہیں اور اس کے کوڈ پر ختم ہوتے ہیں، مثلاً `FAQ-de`۔

- ترجمے کی اصلاح ایسی pull request سے کریں جو صرف وہی فائل بدلے۔
- پہلی لائن (`<!-- translation: … -->`)، زبانوں کی پٹی اور لنکس جوں کے توں رہنے دیں۔
- پہلی لائن میں اس انگریزی متن کا چیک سم ہوتا ہے جس سے ترجمہ کیا گیا۔ جب انگریزی متن بدلتا ہے تو `test/translations.test.ts` تب تک ناکام رہتا ہے جب تک ہر ترجمہ ساتھ نہ آ جائے، اس لیے ترجمے پیچھے نہیں رہ سکتے۔ اگر آپ کوئی انگریزی دستاویز یا وکی صفحہ بدلیں تو اپنی pull request میں اس کا ذکر کریں؛ آپ کو خود ترجمہ کرنا ضروری نہیں۔
- Issues، مباحثے اور pull requests آپ اپنی زبان میں لکھ سکتے ہیں۔

## <a name="working-on-the-code"></a>کوڈ پر کام کرنا

### <a name="setup"></a>تیاری

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

جانچیں چلانے کے لیے آپ کو [Node.js](https://nodejs.org/) 22.18 یا نیا چاہیے۔ انسٹال کرنے کے لیے کوئی پیکیج نہیں۔

### <a name="checks"></a>جانچیں

ہر pull request سے پہلے انہیں چلائیں:

```
node --test "test/*.test.ts"
```

کوریج رپورٹ کے لیے `--experimental-test-coverage` شامل کریں۔ یہی جانچیں ہر push اور pull request پر GitHub (Ubuntu اور Windows) پر خودکار چلتی ہیں؛ `.github/workflows/ci.yml` دیکھیں۔ نئی انتہائی صورتیں `test/edge.test.ts` میں جاتی ہیں۔

### <a name="rules-that-matter"></a>اہم اصول

- **`$` صرف فائل کے اوپر بیان کیے گئے فنکشنز کو دیں۔** Claude Code ایسا موڈ مسترد کر دیتا ہے جو `$` کو کسی اندرونی فنکشن کو دے، اور پرانا ورژن خاموشی سے چلتا رہتا ہے۔
- **کوئی نئی نیٹ ورک رسائی نہیں، کوئی نئے پروگرام نہیں۔** Tokenomics صارف کے بارے میں کچھ نہیں بھیجتا، اختیاری روزانہ ECB ڈاؤن لوڈ اور اختیاری Fable ہفتہ وار حد کی درخواست کے سوا کوئی درخواست نہیں کرتا، اور صرف تین دستاویزی صرف پڑھنے والی git کمانڈز چلاتا ہے۔ اس کے علاوہ کسی بھی چیز کے لیے بہت ٹھوس وجہ اور README کے رازداری والے حصے اور SECURITY.md کی تازہ کاری درکار ہے۔
- **خالص منطق `hooks/format.ts` میں جاتی ہے**، تاکہ اسے سادہ Node سے جانچا جا سکے۔
- **غائب ڈیٹا ایک حصہ چھپا دیتا ہے۔** کبھی کوئی قدر اندازے سے نہ لکھیں اور نہ گھڑیں۔
- کوڈ، تبصروں اور پٹی کے لیے **انگریزی**۔

### <a name="versions"></a>ورژنز

ریلیز خودکار ہیں۔ جب نیا ورژن `main` تک پہنچتا ہے تو GitHub Actions جانچیں چلاتی ہیں، `vX.Y.Z` ٹیگ بناتی ہیں اور `CHANGELOG.md` سے اس ورژن کے حصے کو نوٹس بنا کر ریلیز بناتی ہیں؛ حصہ غائب ہو تو ریلیز ناکام ہو جاتی ہے۔ یہ ورژن کو GitHub Packages پر npm پیکیج `@rheinwolf/tokenomics-bar` کے طور پر بھی شائع کرتی ہیں، ہر اس جاری شدہ ورژن کے ساتھ جو وہاں ابھی غائب ہو۔ نئے ورژن کے بغیر `main` پر push کچھ جاری نہیں کرتا۔ Dependabot، GitHub Actions کو تازہ رکھتا ہے۔

ہر ریلیز ان سب جگہوں پر ورژن بدلتی ہے، اور `test/version.test.ts` یقینی بناتا ہے کہ یہ آپس میں ملتے ہوں:

- `.claude-plugin/plugin.json` اور `.claude-plugin/marketplace.json`
- `hooks/explain.ts` میں `VERSION`
- `README.md` میں `**Version x.y.z**` والی لائن اور مثالی پٹی
- `wiki/Home.md` میں مثالی پٹی اور `wiki/What-the-bar-shows.md` میں پہلی قطار
- ترجموں میں یہی جگہیں: `translations/*/README.md`، `wiki/*/Home-*.md` اور `wiki/*/What-the-bar-shows-*.md`
- `CHANGELOG.md` کے اوپر ایک نیا اندراج

### <a name="wiki"></a>وکی

[وکی](https://github.com/Rheinwolf/tokenomics/wiki/Home-ur) کے صفحات `wiki/` فولڈر میں ہیں، ان کے ترجمے `wiki/<code>/` میں۔ انہیں وہیں ترمیم کریں، کسی بھی دوسری تبدیلی کی طرح pull request میں؛ `main` پر ہر push فولڈر کو وکی میں کاپی کرتا ہے اور وہاں موجود چیزوں کی جگہ لے لیتا ہے، اس لیے وکی کے ویب ایڈیٹر میں کی گئی تبدیلیاں باقی نہیں رہتیں۔

pull request میں آپ ورژن کو جیسا ہے ویسا چھوڑ سکتے ہیں؛ مینٹینر ریلیز کرتے وقت اسے مقرر کرتا ہے۔

## Pull requests

انہیں چھوٹا اور ایک ہی چیز پر مرکوز رکھیں، بتائیں کیا بدلا اور کیوں، اور سانچے میں دی گئی چیک لسٹ پُر کریں۔

ہر تبدیلی، مینٹینر کی بھی، ٹھیک ایک کمٹ والی pull request کے ذریعے `main` میں جاتی ہے، اور ہر ضم شدہ pull request اپنے ورژن نمبر کے ساتھ ایک ریلیز بن جاتی ہے۔

تعاون کر کے آپ اتفاق کرتے ہیں کہ آپ کا کام پروجیکٹ کے [MIT لائسنس](../../LICENSE) کے تحت شائع ہو، اور آپ [ضابطۂ اخلاق](CODE_OF_CONDUCT.md) کی پیروی کرتے ہیں۔
