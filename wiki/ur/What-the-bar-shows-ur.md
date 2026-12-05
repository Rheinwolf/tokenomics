<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>پٹی کیا دکھاتی ہے

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · **اردو** · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> یہ صفحہ AI کی مدد سے انگریزی سے ترجمہ کیا گیا ہے۔ [انگریزی ورژن](What-the-bar-shows) ہی مستند ہے؛ اگر ترجمہ اس سے مختلف ہو تو انگریزی متن لاگو ہوگا۔ بہتری کی تجاویز کا خیرمقدم ہے: [مدد کیسے کریں](Translations-ur#documentation-and-wiki)۔

بائیں سے دائیں:

| حصہ | مثال | نوٹس |
|---|---|---|
| نام اور ورژن | `Tokenomics 0.29.0` | ہمیشہ سب سے پہلے |
| سیشن کا وقت | `1h30m` | سیشن شروع ہونے کے بعد سے (دوبارہ شروع کیا گیا سیشن اپنے پہلے آغاز سے گنتا ہے) |
| لاگت یا قدر | `API value this session: $4.37` | [[لاگت کا عدد|The-cost-figure-ur]] دیکھیں |
| 5 گھنٹے کی حد | `5h limit 41% · resets in 1h59m` | صرف سبسکرپشن پر |
| 7 دن کی حد | `7d limit 17% · resets in 3d11h` | صرف سبسکرپشن پر |
| کانٹیکسٹ | `context 38%` | ماڈل کی کانٹیکسٹ ونڈو کتنی بھری ہے |
| ماڈل | `Opus 5.5` | **Fable کی ہفتہ وار حد** آن ہو اور ماڈل Fable ہو تو: `Fable 5.2 · 7d limit 42% · resets in 3d11h`، [[ٹریفک لائٹ|Traffic-light-ur]] کے رنگوں میں؛ کوئی بھی دوسرا ماڈل صرف اپنا نام دکھاتا ہے |
| پروجیکٹ اور git | `my-project · main ✗` | فولڈر کا نام، برانچ، `✗` = غیر کمٹ شدہ تبدیلیاں |
| لائنیں | `+120 / −30 lines` | آخری کمٹ کے مقابلے میں غیر کمٹ شدہ لائنیں؛ ہر فائل کے لیے تبدیلیوں کے پین میں (`/tokenomics-changes`) |
| فی لائن لاگت | `$0.02 / line` | سیشن کی لاگت تقسیم بدلی ہوئی لائنیں؛ بس تفریح کے لیے، معیار کا پیمانہ نہیں |
| آج | `today $12.40` | اس کمپیوٹر کے تمام سیشنز نے آج کتنا جوڑا (لاگت یا API قدر)؛ تب دکھایا جاتا ہے جب یہ اس سیشن کی لاگت سے مختلف ہو۔ آدھی رات سے آگے چلنے والا سیشن صرف اس کے بعد والا حصہ جوڑتا ہے |

حدیں اور کانٹیکسٹ [[ٹریفک لائٹ|Traffic-light-ur]] استعمال کرتے ہیں۔ [[سیٹ اپ|Setup-ur]] میں لاگت کی وارننگ مقرر ہو تو لاگت بھی: پہلی رقم پر `△`، دوسری پر `▲`۔

**حد کی اطلاع** آن ہو تو جب کوئی حد 75 % سے بڑھ جائے، `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` جیسی ایک مختصر اطلاع ایک بار دکھتی ہے، اور پھر صرف تب جب وہ حد ری سیٹ ہو چکی ہو۔ Fable کی ہفتہ وار حد آن ہو تو یہ `▲ Fable 7d limit 78%` پڑھتی ہے۔

**کچھ بھی اندازے سے نہیں لکھا جاتا۔** اگر Claude Code کوئی قدر نہ دے (مثلاً API بلنگ پر حدیں، یا پہلے جواب سے پہلے کانٹیکسٹ) تو وہ حصہ بس چھوڑ دیا جاتا ہے۔
