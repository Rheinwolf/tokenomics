<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>لاگت کا عدد

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · **اردو** · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> یہ صفحہ AI کی مدد سے انگریزی سے ترجمہ کیا گیا ہے۔ [انگریزی ورژن](The-cost-figure) ہی مستند ہے؛ اگر ترجمہ اس سے مختلف ہو تو انگریزی متن لاگو ہوگا۔ بہتری کی تجاویز کا خیرمقدم ہے: [مدد کیسے کریں](Translations-ur#documentation-and-wiki)۔

Claude Code ہمیشہ API کی فہرستی قیمتوں پر حساب لگاتا ہے کہ ایک سیشن کی لاگت کتنی ہے، سبسکرپشن پر بھی۔ Tokenomics وہ عدد دکھاتا ہے اور آپ کے ادائیگی کے طریقے کے مطابق اس پر لیبل لگاتا ہے۔

## <a name="on-a-subscription"></a>سبسکرپشن پر

```
API value this session: $4.37 · covered by subscription
```

Tokenomics جانتا ہے کہ آپ سبسکرپشن پر ہیں کیونکہ Claude Code 5 گھنٹے یا 7 دن کی حدیں بتاتا ہے۔

یہ عدد وہ ہے جو API کی فہرستی قیمتوں پر اس سیشن کی لاگت **ہوتی**۔ اس کا بل **نہیں** بنتا۔ آپ کے پلان کی قیمت نہیں گھٹائی جاتی، اور یہ عدد صرف اس سیشن کا ہے، اس لیے یہ **کوئی بچت نہیں**۔

## <a name="on-api-billing"></a>API بلنگ پر

```
API cost this session: $4.37
```

فہرستی قیمتوں پر کلائنٹ کی طرف سے ایک تخمینہ۔ حتمی فیصلہ آپ کے بل کا ہے۔

## <a name="a-trailing-"></a>آخر میں `*`

`$4.37*` کا مطلب ہے کہ جس ماڈل کی قیمت معلوم نہیں تھی، اسے کسی دوسرے ماڈل کے نرخوں پر گنا گیا۔

## <a name="second-currency"></a>دوسری کرنسی

اگر آپ نے [[سیٹ اپ|Setup-ur]] میں کوئی مقرر کی ہو تو تبدیل شدہ قدر آپ کا مقررہ ریٹ استعمال کرتی ہے، یا، اگر آپ نے اختیار کیا ہو، یورپی مرکزی بینک کا روزانہ حوالہ جاتی ریٹ۔

Claude Code کے اندر اپنی سیٹ اپ کی زبان میں یہ وضاحت پانے کے لیے `/tokenomics-explain` ٹائپ کریں۔
