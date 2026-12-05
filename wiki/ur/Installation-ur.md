<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>انسٹالیشن

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · **اردو** · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> یہ صفحہ AI کی مدد سے انگریزی سے ترجمہ کیا گیا ہے۔ [انگریزی ورژن](Installation) ہی مستند ہے؛ اگر ترجمہ اس سے مختلف ہو تو انگریزی متن لاگو ہوگا۔ بہتری کی تجاویز کا خیرمقدم ہے: [مدد کیسے کریں](Translations-ur#documentation-and-wiki)۔

## <a name="which-way-is-right-for-you"></a>آپ کے لیے کون سا طریقہ درست ہے؟

| آپ Claude Code استعمال کرتے ہیں … | ایسے انسٹال کریں |
|---|---|
| صرف **Claude ڈیسک ٹاپ ایپ** میں (Code ٹیب) | [A: ڈیسک ٹاپ ایپ](#a-desktop-app) |
| **ٹرمینل** میں (`claude` کمانڈ) | [B: ٹرمینل](#b-terminal)، **user** دائرہ منتخب کریں |
| **دونوں** میں | **user** دائرے والا B دونوں کا احاطہ کرتا ہے، یا ایپ میں A |
| کسی **ٹیم پروجیکٹ** کے لیے، تاکہ ریپوزیٹری میں ہر ایک کو مل جائے | **project** دائرے کے ساتھ [B](#b-terminal) |
| **خود Tokenomics پر کام** کرنے کے لیے | [C: ڈیولپمنٹ](#c-development) |

یقین نہیں؟ PowerShell (Windows) یا Terminal (macOS/Linux) کھولیں اور `claude --version` ٹائپ کریں۔ اگر یہ کوئی ورژن دکھائے تو آپ کے پاس ٹرمینل ٹول ہے اور آپ B استعمال کر سکتے ہیں۔ اگر یہ *not recognized* یا *command not found* کہے تو A استعمال کریں۔

## <a name="a-desktop-app"></a>A: ڈیسک ٹاپ ایپ

ڈیسک ٹاپ ایپ میں `/plugin` کمانڈ نہیں ہے اور اس کے لیے ٹرمینل کی ضرورت نہیں۔

1. پرامپٹ باکس کے ساتھ **+** پر کلک کریں۔
2. **Plugins** → **Add marketplace** منتخب کریں اور `Rheinwolf/tokenomics` درج کریں۔
3. `tokenomics-bar` کے ساتھ **Install** (یا **Add plugin**) پر کلک کریں۔
4. پٹی میں کیا دکھے، یہ چننے کے لیے `/tokenomics-setup` ٹائپ کریں۔

## <a name="b-terminal"></a>B: ٹرمینل

اس کے لیے Claude Code کا کمانڈ لائن ٹول (`claude`) چاہیے۔ اسے انسٹال کرنے کے لیے [Anthropic کی سیٹ اپ گائیڈ](https://code.claude.com/docs/en/setup) پر عمل کریں۔

ٹرمینل میں Claude Code سیشن کے اندر:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

یا براہِ راست شیل سے (PowerShell، bash، zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

مارکیٹ پلیس شامل کرنے کے لیے `y` جواب دیں، پھر ایک دائرہ منتخب کریں:

| دائرہ | پٹی کہاں فعال ہے | کس کے لیے اچھا |
|---|---|---|
| **User** (تجویز کردہ) | اس کمپیوٹر کے ہر سیشن اور ہر پروجیکٹ میں، ٹرمینل میں اور ڈیسک ٹاپ ایپ کے Code ٹیب میں | آپ کے اپنے لیے |
| **Project** | صرف اس پروجیکٹ میں، ریپوزیٹری استعمال کرنے والے سب کے لیے (پروجیکٹ کی سیٹنگز میں محفوظ) | ٹیموں کے لیے |
| **Local** | صرف اس پروجیکٹ میں، صرف آپ کے لیے | کسی ایک پروجیکٹ میں آزمانے کے لیے |

## <a name="c-development"></a>C: ڈیولپمنٹ

Tokenomics میں تبدیلیاں کرتے ہوئے اسے کسی فولڈر سے چلانے کے لیے:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

تفصیل [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ur/CONTRIBUTING.md) میں۔

## <a name="updating"></a>اپ ڈیٹ کرنا

جو مارکیٹ پلیس آپ نے خود شامل کیے ہیں، ان کے پلگ اِن Claude Code تب تک اپ ڈیٹ نہیں کرتا جب تک اس مارکیٹ پلیس کے لیے آٹو اپ ڈیٹ آن نہ ہو، اس لیے کوئی انسٹالیشن پرانے ورژن پر رکی رہ سکتی ہے۔ اپ ڈیٹ اسکرپٹ کمپیوٹر پر Tokenomics کی ہر انسٹالیشن کو تازہ ترین ورژن تک لے آتا ہے: user انسٹالیشن، اور اپنے اپنے فولڈروں میں project یا local انسٹالیشنز۔ یہ صرف Claude Code کی اپنی پلگ اِن کمانڈز چلاتا ہے (`claude plugin list`، `claude plugin marketplace update`، `claude plugin update`) اور جب کچھ اپ ڈیٹ نہ ہو سکے تو صاف بتا دیتا ہے، مثلاً آف لائن ہونے پر۔ Windows پر یہ ڈیسک ٹاپ ایپ کے ساتھ آنے والی Claude Code کی کاپی بھی ڈھونڈ لیتا ہے؛ macOS اور Linux پر اسے `claude` کمانڈ چاہیے۔

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS اور Linux (`claude` کمانڈ درکار ہے):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

پہلے پڑھنا چاہتے ہیں؟ [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) یا [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh) ڈاؤن لوڈ کریں، اسے دیکھیں، اور اس کے پورے پاتھ کے ساتھ چلائیں، مثلاً `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` یا `sh ~/Downloads/update.sh`۔ پھر Claude ایپ دوبارہ شروع کریں یا نیا سیشن شروع کریں؛ پٹی اپنے ورژن سے شروع ہوتی ہے۔

0.11.0 سے پہلے کی انسٹالیشن (پلگ اِن `tokenomics`، مارکیٹ پلیس `tokenomics`) اپنی جگہ پر اپ ڈیٹ نہیں ہو سکتی؛ اسکرپٹ اسے پہچان لیتا ہے اور اس کی جگہ لینے والی تین کمانڈز دکھاتا ہے۔

اسکرپٹ کے بغیر آئندہ ورژن پانے کے لیے Claude Code کے پلگ اِن مینیجر میں `rheinwolf` مارکیٹ پلیس کے لیے آٹو اپ ڈیٹ آن کریں (*Turn on auto-update*، ٹرمینل سیشن میں `/plugin` → Marketplaces کے نیچے)، جہاں آپ کا Claude Code یہ سہولت دیتا ہو۔

اسکرپٹ کے بغیر: ڈیسک ٹاپ ایپ میں **+** → **Plugins** کے ذریعے؛ ٹرمینل میں ان سے

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>انسٹال کرنے کے بعد

- ایک بار `/tokenomics-setup` چلائیں۔ آپ کے انتخاب محفوظ ہوتے ہیں اور ہر سیشن اور پروجیکٹ میں لاگو ہوتے ہیں۔ تب تک سب کچھ دکھتا ہے اور صرف USD دکھایا جاتا ہے۔
- آپ Claude Code کے پلگ اِن مینجمنٹ میں کسی بھی وقت Tokenomics بند کر سکتے ہیں، الگ الگ پروجیکٹس کے لیے بھی۔
- اپ ڈیٹ کرنے کے لیے [اپ ڈیٹ کرنا](#updating) دیکھیں۔ پٹی ہمیشہ اپنے ورژن سے شروع ہوتی ہے (`Tokenomics x.y.z`)۔ تمام ورژنز: [Releases](https://github.com/Rheinwolf/tokenomics/releases)۔

## <a name="common-problems"></a>عام مسائل

| مسئلہ | وجہ اور حل |
|---|---|
| *"claude" is not recognized* / *command not found* | ٹرمینل ٹول انسٹال نہیں ہے۔ [A](#a-desktop-app) استعمال کریں، یا سیٹ اپ گائیڈ سے اسے انسٹال کریں۔ |
| ڈیسک ٹاپ ایپ میں `/plugin` کچھ نہیں کرتا یا "not available" دکھاتا ہے | ڈیسک ٹاپ ایپ میں `/plugin` کمانڈ نہیں ہے۔ **+** مینو استعمال کریں ([A](#a-desktop-app))۔ |
| دائرے کا سوال نہیں آیا | شاید آپ نے ڈیسک ٹاپ ایپ میں انسٹال کیا، یا صرف مارکیٹ پلیس شامل کیا۔ جانچیں کہ **+** → **Plugins** کے نیچے `tokenomics-bar` انسٹال شدہ کے طور پر درج ہے۔ |
| پٹی صرف ایک پروجیکٹ میں دکھتی ہے | اسے **project** یا **local** دائرے کے ساتھ انسٹال کیا گیا تھا۔ **user** کے ساتھ دوبارہ انسٹال کریں۔ |
| انسٹال ہے، مگر پٹی نہیں | [[مسائل کا حل|Troubleshooting-ur]] دیکھیں۔ |

## <a name="uninstalling"></a>ان انسٹال کرنا

Claude Code کے پلگ اِن مینجمنٹ میں `tokenomics-bar` ہٹا دیں۔ Claude Code کے مقامی پلگ اِن اسٹور میں آپ کے محفوظ کردہ سیٹ اپ انتخاب کے سوا کچھ پیچھے نہیں رہتا۔
