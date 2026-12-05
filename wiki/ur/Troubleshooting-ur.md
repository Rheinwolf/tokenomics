<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>مسائل کا حل

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · **اردو** · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> یہ صفحہ AI کی مدد سے انگریزی سے ترجمہ کیا گیا ہے۔ [انگریزی ورژن](Troubleshooting) ہی مستند ہے؛ اگر ترجمہ اس سے مختلف ہو تو انگریزی متن لاگو ہوگا۔ بہتری کی تجاویز کا خیرمقدم ہے: [مدد کیسے کریں](Translations-ur#documentation-and-wiki)۔

## <a name="the-bar-does-not-show"></a>پٹی نہیں دکھتی

- جانچیں کہ Claude Code کے پلگ اِن مینجمنٹ میں `tokenomics-bar` انسٹال اور فعال ہے۔
- چیٹ میں `tokenomics-bar` سے شروع ہونے والی ایک **سرمئی لائن** تلاش کریں، مثلاً `reload failed: …` یا `hooks module did not load: …`۔ یہ مسئلے کا نام بتاتی ہے۔ براہِ کرم اسے ایک [بگ رپورٹ](https://github.com/Rheinwolf/tokenomics/issues/new/choose) میں چسپاں کریں۔
- جب تک Claude Code کوئی اعداد نہیں بتاتا، پٹی خود کو چھپائے رکھتی ہے۔ ایک پیغام بھیجیں اور یہ دکھائی دے گی۔
- اگر پرامپٹ کے اوپر والی پٹی سمٹی ہوئی ہو تو اسے دوبارہ پھیلا دیں۔

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Claude Code اپ ڈیٹ کے بعد پٹی غائب ہو گئی

Tokenomics، Claude Code کے موڈ انٹرفیس پر بنا ہے، جسے Claude Code، Early Access (ابتدائی رسائی) کے طور پر نشان زد کرتا ہے: یہ Claude Code کے ورژنز کے درمیان بغیر اطلاع کے بدل سکتا ہے۔ اگر کسی اپ ڈیٹ کے فوراً بعد پٹی غائب ہو جائے:

- اوپر بیان کردہ **سرمئی لائن** تلاش کریں اور اپنے Claude Code ورژن کے ساتھ اسے ایک [بگ رپورٹ](https://github.com/Rheinwolf/tokenomics/issues/new/choose) میں چسپاں کریں۔
- Tokenomics اپ ڈیٹ کریں ([[انسٹالیشن|Installation-ur]] دیکھیں)؛ ہو سکتا ہے اصلاح پہلے ہی آ چکی ہو۔

## <a name="a-command-is-missing-from-the--list"></a>`/` فہرست میں کوئی کمانڈ غائب ہے

Claude Code سیشن شروع ہوتے وقت کمانڈز کی فہرست پڑھتا ہے۔ نیا سیشن شروع کریں۔ تب تک یہی کام وقفے کے ساتھ چلتے ہیں: `/tokenomics setup`، `/tokenomics explain`، `/tokenomics reset`۔

## <a name="no-5h--7d-limits"></a>5h / 7d حدیں نہیں

حدیں صرف سبسکرپشن پر ہوتی ہیں، اور صرف سیشن کے پہلے جواب کے بعد۔ API بلنگ پر انہیں جان بوجھ کر چھوڑ دیا جاتا ہے۔

## <a name="no-project-or-branch"></a>پروجیکٹ یا برانچ نہیں

فولڈر git ریپوزیٹری نہیں، git انسٹال نہیں، یا آپ نے `/tokenomics-setup` میں پروجیکٹ + git کا جواب *No* دیا۔

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>git غائب ہے، سست ہے یا فولڈر غیر معمولی ہے

Tokenomics کبھی git کا انتظار نہیں کرتا اور اس کی وجہ سے کبھی کوئی خرابی نہیں دکھاتا:

- **git انسٹال نہیں** یا فولڈر ریپوزیٹری نہیں: پروجیکٹ، برانچ اور بدلی ہوئی لائنیں بس چھوڑ دی جاتی ہیں۔ پٹی کا باقی حصہ معمول کے مطابق کام کرتا ہے۔
- **git سست ہے** (بہت بڑی ریپوزیٹریز): ہر git کمانڈ 5 سیکنڈ بعد روک دی جاتی ہے۔ پھر برانچ اور بدلی ہوئی لائنیں اگلے ریفریش تک چھوڑی جاتی ہیں، جو دوبارہ کوشش کرتا ہے۔
- **غیر معمولی آؤٹ پٹ** (کٹی ہوئی لائنیں، عجیب فائل نام): جو لائنیں Tokenomics پڑھ نہ سکے وہ چھوڑ دی جاتی ہیں، کبھی اندازے سے نہیں لکھی جاتیں۔ اُملاؤٹ یا دوسرے غیر انگریزی حروف والے فائل نام جیسے ہیں ویسے دکھتے ہیں۔

## <a name="offline-or-the-ecb-is-unreachable"></a>آف لائن یا ECB تک رسائی نہیں

روزانہ ECB ریٹ آن ہو تو Tokenomics دن میں زیادہ سے زیادہ ایک بار ECB سے پوچھتا ہے۔ اگر وہ ڈاؤن لوڈ ناکام ہو جائے تو تبدیل شدہ قدر اس کے پاس موجود آخری ریٹ رکھتی ہے؛ کوئی نہ ہو تو صرف ڈالر دکھائے جاتے ہیں۔ کچھ بھی پٹی کو نہیں روکتا۔ اگلی کوشش اگلے دن ہوتی ہے، یا فوراً، جب آپ دوبارہ `/tokenomics-setup` چلائیں۔

ECB تقریباً 30 کرنسیوں کی فہرست رکھتا ہے۔ جو کرنسی اس کی فہرست میں نہ ہو، اس کے لیے سیٹ اپ آخر میں بتا دیتا ہے؛ اس کے بجائے مقررہ ریٹ چنیں۔

## <a name="odd-numbers-from-claude-code"></a>Claude Code سے عجیب اعداد

منفی، غائب یا غلط اعداد چھپا دیے جاتے ہیں، کبھی `NaN` یا `-1%` کے طور پر نہیں دکھائے جاتے۔ 100 % سے اوپر کی حدیں `▲` کے ساتھ سرخ رہتی ہیں۔

## <a name="the-cost-looks-different-from-my-invoice"></a>لاگت میرے بل سے مختلف لگتی ہے

یہ عدد فہرستی قیمتوں پر کلائنٹ کی طرف سے ایک تخمینہ ہے۔ [[لاگت کا عدد|The-cost-figure-ur]] دیکھیں۔

## <a name="other-chats-still-show-an-old-version"></a>دوسری چیٹس میں ابھی بھی پرانا ورژن دکھتا ہے

آپ کے شامل کردہ مارکیٹ پلیسز کے پلگ اِن Claude Code تب تک اپ ڈیٹ نہیں کرتا جب تک ان کے لیے آٹو اپ ڈیٹ آن نہ ہو۔ [انسٹالیشن → اپ ڈیٹ کرنا](Installation-ur#updating) سے اپ ڈیٹ اسکرپٹ چلائیں، PowerShell یا ٹرمینل میں ایک لائن، پھر Claude ایپ دوبارہ شروع کریں یا نیا سیشن شروع کریں۔ پٹی اپنے ورژن سے شروع ہوتی ہے، اس لیے آپ دیکھ سکتے ہیں کہ کون سا چل رہا ہے۔

## <a name="my-setup-was-reset-after-an-update"></a>اپ ڈیٹ کے بعد میرا سیٹ اپ ری سیٹ ہو گیا

ورژن 0.11.0 نے انسٹالیشن کا نام بدل کر `tokenomics-bar` کر دیا، اس لیے محفوظ انتخاب ایک بار نئے سرے سے شروع ہوئے۔ دوبارہ `/tokenomics-setup` چلائیں۔
