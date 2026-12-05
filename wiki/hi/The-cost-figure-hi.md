<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>लागत का आँकड़ा

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · **हिन्दी** · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> यह पेज AI की मदद से अंग्रेज़ी से अनुवादित किया गया है। [अंग्रेज़ी संस्करण](The-cost-figure) ही मान्य है; अगर अनुवाद उससे अलग हो, तो अंग्रेज़ी पाठ लागू होता है। सुधारों का बहुत स्वागत है: [ऐसे मदद करें](Translations-hi#documentation-and-wiki)।

Claude Code हमेशा गिनता है कि API सूची कीमतों पर किसी सेशन की लागत कितनी है, सब्सक्रिप्शन पर भी। Tokenomics वह संख्या दिखाता है और आप कैसे भुगतान करते हैं, उसके अनुसार उस पर लेबल लगाता है।

## <a name="on-a-subscription"></a>सब्सक्रिप्शन पर

```
API value this session: $4.37 · covered by subscription
```

Tokenomics जानता है कि आप सब्सक्रिप्शन पर हैं, क्योंकि Claude Code 5 घंटे या 7 दिन की सीमाएँ बताता है।

यह आँकड़ा वह है जो यह सेशन API सूची कीमतों पर **लगता**। इसका बिल **नहीं** बनता। आपके प्लान की क़ीमत घटाई नहीं जाती, और यह आँकड़ा केवल इसी सेशन का है, इसलिए यह **बचत नहीं** है।

## <a name="on-api-billing"></a>API बिलिंग पर

```
API cost this session: $4.37
```

सूची कीमतों पर क्लाइंट की ओर से एक अनुमान। अंतिम प्रमाण आपका बिल है।

## <a name="a-trailing-"></a>आख़िर में `*`

`$4.37*` का मतलब है कि जिस मॉडल की क़ीमत मालूम नहीं थी, उसे किसी दूसरे मॉडल की दरों पर गिना गया।

## <a name="second-currency"></a>दूसरी मुद्रा

अगर आपने [[सेटअप|Setup-hi]] में कोई मुद्रा सेट की है, तो बदला गया मान आपकी तय दर इस्तेमाल करता है, या, अगर आपने ऑप्ट-इन किया है, तो यूरोपीय केंद्रीय बैंक की दैनिक संदर्भ दर।

Claude Code के अंदर, आपकी सेटअप भाषा में यही व्याख्या देखने के लिए `/tokenomics-explain` टाइप करें।
