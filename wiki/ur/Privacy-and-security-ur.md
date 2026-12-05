<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>رازداری اور سیکیورٹی

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · **اردو** · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> یہ صفحہ AI کی مدد سے انگریزی سے ترجمہ کیا گیا ہے۔ [انگریزی ورژن](Privacy-and-security) ہی مستند ہے؛ اگر ترجمہ اس سے مختلف ہو تو انگریزی متن لاگو ہوگا۔ بہتری کی تجاویز کا خیرمقدم ہے: [مدد کیسے کریں](Translations-ur#documentation-and-wiki)۔

**Tokenomics آپ کے بارے میں کہیں کچھ نہیں بھیجتا۔** کوئی ٹیلیمیٹری نہیں۔ ڈیفالٹ طور پر کوئی نیٹ ورک درخواست ہی نہیں۔

## <a name="the-two-network-requests-both-opt-in"></a>دو نیٹ ورک درخواستیں (دونوں اختیاری)

### <a name="daily-ecb-rate"></a>روزانہ ECB ریٹ

صرف اگر آپ `/tokenomics-setup` میں *Daily ECB rate* چنیں: دن میں زیادہ سے زیادہ ایک بار Tokenomics یورپی مرکزی بینک کے عوامی حوالہ جاتی ریٹ `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` سے ڈاؤن لوڈ کرتا ہے۔ کوئی اکاؤنٹ نہیں، کوئی کلید نہیں، درخواست میں آپ کے بارے میں کوئی ڈیٹا نہیں (کسی بھی ویب سائٹ کی طرح ECB کا سرور آپ کا IP پتہ دیکھتا ہے)۔ نتیجہ اس دن کے لیے کیش ہو جاتا ہے۔ ناکام ڈاؤن لوڈ (انٹرنیٹ نہ ہو، یا ایسی کرنسی جو ECB کی فہرست میں نہیں) بھی اس دن کی درخواست شمار ہوتا ہے۔ مقررہ ریٹ یا صرف USD کے ساتھ کوئی درخواست نہیں ہوتی۔

### <a name="fable-weekly-limit"></a>Fable کی ہفتہ وار حد

صرف اگر آپ `/tokenomics-setup` میں Fable کی ہفتہ وار حد کا جواب *Yes* دیں۔ Claude Code یہ حد پلگ اِنز کو نہیں دیتا، اس لیے Tokenomics اسے Anthropic سے اسی صرف پڑھنے والی درخواست سے پوچھتا ہے جو Claude Code `/usage` کے لیے کرتا ہے: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`۔

- Claude Code آپ کا لاگ اِن خود درخواست میں شامل کرتا ہے۔ Tokenomics صرف ایک مبہم ہینڈل رکھتا ہے اور آپ کا ٹوکن کبھی نہیں دیکھتا۔
- درخواست میں آپ کے کام کے بارے میں کچھ نہیں ہوتا۔ جواب میں سے صرف Fable والی قطار (فیصد اور ری سیٹ کا وقت) رکھی جاتی ہے۔
- صرف جب ماڈل Fable ہو اور ماڈل دکھایا جا رہا ہو (حدیں اور ماڈل آن، مختصر موڈ میں نہیں)، صرف Claude سبسکرپشن پر (جہاں Claude Code 5h/7d حدیں بتاتا ہے) bearer لاگ اِن کے ساتھ۔
- صرف کسی مکمل باری کے بعد، سیشن کے آغاز پر یا جب آپ `/tokenomics-setup` کو *Yes* کے ساتھ ختم کریں (اگر ٹائمر اجازت دے)، اور کبھی تب نہیں جب آپ غیر فعال ہوں۔ تمام سیشنز ایک ہی 5 منٹ کا ٹائمر بانٹتے ہیں، اس لیے زیادہ سے زیادہ تقریباً ہر 5 منٹ میں ایک درخواست ہوتی ہے۔ ناکام درخواست اس سے پہلے دہرائی نہیں جاتی۔
- ایک سیشن میں اسے بند کرنے سے یہ سب میں بند ہو جاتی ہے؛ اس کے بعد آنے والا جواب پھینک دیا جاتا ہے۔
- اگر `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` مقرر ہو تو Claude Code درخواست مسترد کر دیتا ہے۔

## <a name="what-it-reads"></a>یہ کیا پڑھتا ہے

- Claude Code کے پلگ اِن انٹرفیس سے سیشن کے اعداد: لاگت، حدیں، کانٹیکسٹ، آغاز کا وقت، ماڈل، پروجیکٹ فولڈر
- آپ کے حالیہ چیٹ پیغامات، **صرف `/tokenomics-setup` کے دوران**، آپ کی زبان کا اندازہ لگانے کو؛ مقامی طور پر گنے جاتے ہیں، کبھی محفوظ یا بھیجے نہیں جاتے
- اگر آپ نے Fable کی ہفتہ وار حد اختیار کی ہو: Anthropic کا استعمال والا جواب، جس میں سے صرف Fable والی قطار رکھی جاتی ہے

## <a name="the-only-program-it-runs"></a>واحد پروگرام جو یہ چلاتا ہے

`git`، آپ کے پروجیکٹ فولڈر میں تین مقررہ صرف پڑھنے والی کمانڈز کے ساتھ (5 سیکنڈ کا ٹائم آؤٹ):

| کمانڈ | کس لیے |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | برانچ کا نام |
| `git status --porcelain --untracked-files=all` | غیر کمٹ شدہ تبدیلیوں کے لیے `✗`، تبدیلیوں کے پین کے لیے نئی فائلیں |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

ہر ایک `git -c core.quotePath=false -c core.fsmonitor=false` سے شروع ہوتی ہے: غیر انگریزی حروف والے فائل نام جیسے ہیں ویسے دکھتے ہیں، اور git کوئی ایسا مددگار پروگرام شروع نہیں کرتا جس کا نام کسی ریپوزیٹری کی اپنی git کنفیگریشن دے سکتی ہو۔

یہ کچھ نہیں بدلتیں اور کسی سرور سے رابطہ نہیں کرتیں۔ `/tokenomics-setup` میں پروجیکٹ + git کا جواب *No* دیں اور تبدیلیوں کا پین بند رکھیں، تو ان میں سے کوئی بھی نہیں چلتی۔

## <a name="what-it-stores"></a>یہ کیا محفوظ کرتا ہے

Claude Code کے مقامی پلگ اِن اسٹور میں، صرف آپ کے کمپیوٹر پر:

- آپ کے سیٹ اپ کے انتخاب
- روزانہ کل کے لیے آج کے سیشنز کی لاگت: ہر سیشن کے دو عدد (اس نے آج کتنا جوڑا اور اب تک اس کا کل)، اس کے آغاز کے وقت کی کلید سے، اگلے دن تک رکھے جاتے ہیں
- کن حدوں کی مدتوں کی اطلاع پہلے دی جا چکی ہے، تاکہ حد کی اطلاع صرف ایک بار دکھے
- اگر آپ نے اختیار کیا ہو، آپ کی کرنسی کا اس دن کا ECB ریٹ
- اگر آپ نے اختیار کیا ہو، Fable کی آخری ہفتہ وار ریڈنگ (فیصد اور ری سیٹ کا وقت)، اور آخری Fable درخواست کا وقت (مشترکہ 5 منٹ کا ٹائمر)، جو اسے بند کرنے پر حذف ہو جاتے ہیں

## <a name="reporting-a-security-problem"></a>سیکیورٹی مسئلے کی اطلاع دینا

نجی طور پر، ریپوزیٹری کے [Security ٹیب](https://github.com/Rheinwolf/tokenomics/security) → **Report a vulnerability** کے ذریعے۔ تفصیل [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ur/SECURITY.md) میں۔
