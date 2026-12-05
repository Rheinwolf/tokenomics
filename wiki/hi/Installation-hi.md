<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>इंस्टॉलेशन

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · **हिन्दी** · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> यह पेज AI की मदद से अंग्रेज़ी से अनुवादित किया गया है। [अंग्रेज़ी संस्करण](Installation) ही मान्य है; अगर अनुवाद उससे अलग हो, तो अंग्रेज़ी पाठ लागू होता है। सुधारों का बहुत स्वागत है: [ऐसे मदद करें](Translations-hi#documentation-and-wiki)।

## <a name="which-way-is-right-for-you"></a>आपके लिए कौन-सा तरीक़ा सही है?

| आप Claude Code इस्तेमाल करते हैं … | ऐसे इंस्टॉल करें |
|---|---|
| केवल **Claude डेस्कटॉप ऐप** में (Code टैब) | [A: डेस्कटॉप ऐप](#a-desktop-app) |
| **टर्मिनल** में (`claude` कमांड) | [B: टर्मिनल](#b-terminal), **user** स्कोप चुनें |
| **दोनों** में | **user** स्कोप वाला B दोनों को कवर करता है, या ऐप में A |
| किसी **टीम प्रोजेक्ट** के लिए, ताकि रिपॉज़िटरी में सबको मिले | **project** स्कोप के साथ [B](#b-terminal) |
| **ख़ुद Tokenomics पर काम** करने के लिए | [C: डेवलपमेंट](#c-development) |

पक्का नहीं पता? PowerShell (Windows) या Terminal (macOS/Linux) खोलें और `claude --version` टाइप करें। अगर यह कोई संस्करण दिखाए, तो आपके पास टर्मिनल टूल है और आप B इस्तेमाल कर सकते हैं। अगर यह *not recognized* या *command not found* कहे, तो A इस्तेमाल करें।

## <a name="a-desktop-app"></a>A: डेस्कटॉप ऐप

डेस्कटॉप ऐप में `/plugin` कमांड नहीं है और इसके लिए टर्मिनल की ज़रूरत नहीं।

1. प्रॉम्प्ट बॉक्स के पास **+** पर क्लिक करें।
2. **Plugins** → **Add marketplace** चुनें और `Rheinwolf/tokenomics` डालें।
3. `tokenomics-bar` के पास **Install** (या **Add plugin**) पर क्लिक करें।
4. पट्टी में क्या दिखे, यह चुनने के लिए `/tokenomics-setup` टाइप करें।

## <a name="b-terminal"></a>B: टर्मिनल

इसके लिए Claude Code का कमांड-लाइन टूल (`claude`) चाहिए। इसे इंस्टॉल करने के लिए [Anthropic की सेटअप गाइड](https://code.claude.com/docs/en/setup) का पालन करें।

टर्मिनल में Claude Code सेशन के अंदर:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

या सीधे शेल (PowerShell, bash, zsh) से:

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

मार्केटप्लेस जोड़ने के लिए `y` जवाब दें, फिर एक स्कोप चुनें:

| स्कोप | पट्टी कहाँ सक्रिय होती है | किसके लिए अच्छा |
|---|---|---|
| **User** (सुझाया गया) | इस कंप्यूटर के हर सेशन और हर प्रोजेक्ट में, टर्मिनल में और डेस्कटॉप ऐप के Code टैब में | आपके अपने लिए |
| **Project** | केवल इस प्रोजेक्ट में, रिपॉज़िटरी इस्तेमाल करने वाले सभी लोगों के लिए (प्रोजेक्ट की सेटिंग्स में सहेजा जाता है) | टीमों के लिए |
| **Local** | केवल इस प्रोजेक्ट में, केवल आपके लिए | एक प्रोजेक्ट में आज़माने के लिए |

## <a name="c-development"></a>C: डेवलपमेंट

बदलाव करते हुए Tokenomics को किसी फ़ोल्डर से चलाने के लिए:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

विवरण [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/hi/CONTRIBUTING.md) में।

## <a name="updating"></a>अपडेट करना

आपने ख़ुद जो मार्केटप्लेस जोड़े हैं, उनके प्लगइन Claude Code तब तक अपडेट नहीं करता जब तक उस मार्केटप्लेस के लिए ऑटो-अपडेट चालू न हो, इसलिए कोई इंस्टॉलेशन पुराने संस्करण पर अटका रह सकता है। अपडेट स्क्रिप्ट कंप्यूटर पर Tokenomics के हर इंस्टॉलेशन को नवीनतम संस्करण पर ले आती है: user इंस्टॉलेशन, और अपने-अपने फ़ोल्डरों में project या local इंस्टॉलेशन। यह केवल Claude Code के अपने प्लगइन कमांड चलाती है (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) और साफ़ बताती है जब कुछ अपडेट नहीं हो पाया, जैसे ऑफ़लाइन होने पर। Windows पर यह डेस्कटॉप ऐप के साथ आने वाली Claude Code की कॉपी भी ढूँढ लेती है; macOS और Linux पर इसे `claude` कमांड चाहिए।

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS और Linux (`claude` कमांड ज़रूरी):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

पहले पढ़ना चाहते हैं? [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) या [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh) डाउनलोड करें, उसे देखें, और उसके पूरे पाथ के साथ चलाएँ, जैसे `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` या `sh ~/Downloads/update.sh`। फिर Claude ऐप को रीस्टार्ट करें या नया सेशन शुरू करें; पट्टी अपने संस्करण से शुरू होती है।

0.11.0 से पहले का इंस्टॉलेशन (प्लगइन `tokenomics`, मार्केटप्लेस `tokenomics`) अपनी जगह पर अपडेट नहीं हो सकता; स्क्रिप्ट इसे पहचान लेती है और उसकी जगह लेने वाले तीन कमांड दिखाती है।

स्क्रिप्ट के बिना आगे के संस्करण पाने के लिए, Claude Code के प्लगइन मैनेजर में `rheinwolf` मार्केटप्लेस के लिए ऑटो-अपडेट चालू करें (*Turn on auto-update*, टर्मिनल सेशन में `/plugin` → Marketplaces के नीचे), जहाँ आपका Claude Code यह विकल्प देता हो।

स्क्रिप्ट के बिना: डेस्कटॉप ऐप में **+** → **Plugins** से; टर्मिनल में इनसे

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>इंस्टॉल करने के बाद

- एक बार `/tokenomics-setup` चलाएँ। आपके विकल्प सहेजे जाते हैं और हर सेशन और प्रोजेक्ट में लागू होते हैं। तब तक सब कुछ दिखता है और केवल USD दिखाया जाता है।
- आप Claude Code के प्लगइन प्रबंधन में Tokenomics को कभी भी बंद कर सकते हैं, अलग-अलग प्रोजेक्टों के लिए भी।
- अपडेट के लिए [अपडेट करना](#updating) देखें। पट्टी हमेशा अपने संस्करण से शुरू होती है (`Tokenomics x.y.z`)। सभी संस्करण: [Releases](https://github.com/Rheinwolf/tokenomics/releases)।

## <a name="common-problems"></a>आम समस्याएँ

| समस्या | कारण और समाधान |
|---|---|
| *"claude" is not recognized* / *command not found* | टर्मिनल टूल इंस्टॉल नहीं है। [A](#a-desktop-app) इस्तेमाल करें, या सेटअप गाइड से इसे इंस्टॉल करें। |
| डेस्कटॉप ऐप में `/plugin` कुछ नहीं करता या "not available" दिखता है | डेस्कटॉप ऐप में `/plugin` कमांड नहीं है। **+** मेनू इस्तेमाल करें ([A](#a-desktop-app))। |
| स्कोप का सवाल नहीं आया | शायद आपने डेस्कटॉप ऐप में इंस्टॉल किया, या केवल मार्केटप्लेस जोड़ा। जाँचें कि **+** → **Plugins** के नीचे `tokenomics-bar` इंस्टॉल के रूप में दिखता है। |
| पट्टी केवल एक प्रोजेक्ट में दिखती है | इसे **project** या **local** स्कोप के साथ इंस्टॉल किया गया था। **user** के साथ दोबारा इंस्टॉल करें। |
| इंस्टॉल है, पर पट्टी नहीं | [[समस्या निवारण|Troubleshooting-hi]] देखें। |

## <a name="uninstalling"></a>अनइंस्टॉल करना

Claude Code के प्लगइन प्रबंधन में `tokenomics-bar` हटाएँ। Claude Code के स्थानीय प्लगइन स्टोर में आपके सहेजे सेटअप विकल्पों के अलावा कुछ भी पीछे नहीं छूटता।
