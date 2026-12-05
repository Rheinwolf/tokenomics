<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Tokenomics में योगदान

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · **हिन्दी** · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> यह पेज AI की मदद से अंग्रेज़ी से अनुवादित किया गया है। [अंग्रेज़ी संस्करण](../../CONTRIBUTING.md) ही मान्य है; अगर अनुवाद उससे अलग हो, तो अंग्रेज़ी पाठ लागू होता है। सुधारों का बहुत स्वागत है: [ऐसे मदद करें](CONTRIBUTING.md#the-documentation)।

मदद करना चाहने के लिए धन्यवाद! बग रिपोर्ट, विचार, अनुवाद और कोड, सबका स्वागत है।

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>बग की रिपोर्ट करना या किसी फ़ीचर का अनुरोध करना

एक [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) खोलें और उपयुक्त टेम्पलेट चुनें। कृपया अपना Tokenomics संस्करण लिखें (पट्टी `Tokenomics x.y.z` से शुरू होती है)।

सुरक्षा समस्याएँ [SECURITY.md](SECURITY.md) में बताए निजी रास्ते से भेजें, सार्वजनिक issue से नहीं।

## <a name="translations"></a>अनुवाद

सेटअप और `/tokenomics-explain` के पाठ `hooks/lang.ts` और `hooks/explain.ts` में हैं। मूल भाषियों के सुधार ख़ास तौर पर स्वागत योग्य हैं। एक नई भाषा के लिए चाहिए:

1. `hooks/lang.ts` में `LANGS` की एक प्रविष्टि (नाम, वर्तनियाँ, आम शब्द, सेटअप के पाठ)
2. `hooks/explain.ts` में `TEXTS` की एक प्रविष्टि

पट्टी ख़ुद अंग्रेज़ी में रहती है।

### <a name="the-documentation"></a>दस्तावेज़

README, यह फ़ाइल, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) और विकी 15 और भाषाओं में उपलब्ध हैं: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski और Nederlands। इनका अनुवाद AI की मदद से किया गया है, और अंग्रेज़ी ही मुख्य संस्करण है। दस्तावेज़ों के अनुवाद [`translations/`](../../translations) में हैं, हर भाषा का एक फ़ोल्डर (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`), फ़ाइलों के वही नाम जो अंग्रेज़ी में हैं। किसी भाषा के विकी पेज `wiki/<code>/` में हैं और उसके कोड पर ख़त्म होते हैं, जैसे `FAQ-de`।

- किसी अनुवाद को ऐसे pull request से ठीक करें जो केवल उसी फ़ाइल को बदले।
- पहली पंक्ति (`<!-- translation: … -->`), भाषा पट्टी और लिंक जैसे हैं वैसे ही रखें।
- पहली पंक्ति में उस अंग्रेज़ी पाठ का चेकसम है जिससे अनुवाद बना था। अंग्रेज़ी पाठ बदलने पर `test/translations.test.ts` तब तक विफल रहता है जब तक हर अनुवाद उसके साथ न चल पड़े, इसलिए वे पीछे नहीं रह सकते। अगर आप कोई अंग्रेज़ी दस्तावेज़ या विकी पेज बदलते हैं, तो अपने pull request में यह बताएँ; आपको ख़ुद उसका अनुवाद नहीं करना है।
- Issues, चर्चाएँ और pull requests आपकी अपनी भाषा में लिखे जा सकते हैं।

## <a name="working-on-the-code"></a>कोड पर काम करना

### <a name="setup"></a>तैयारी

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

जाँचें चलाने के लिए आपको [Node.js](https://nodejs.org/) 22.18 या नया चाहिए। कोई पैकेज इंस्टॉल नहीं करना है।

### <a name="checks"></a>जाँचें

हर pull request से पहले इन्हें चलाएँ:

```
node --test "test/*.test.ts"
```

कवरेज रिपोर्ट के लिए `--experimental-test-coverage` जोड़ें। यही जाँचें GitHub पर (Ubuntu और Windows) हर push और pull request पर अपने-आप चलती हैं; `.github/workflows/ci.yml` देखें। नए किनारे के मामले `test/edge.test.ts` में जाते हैं।

### <a name="rules-that-matter"></a>ज़रूरी नियम

- **`$` केवल फ़ाइल के ऊपरी स्तर पर घोषित फ़ंक्शनों को दें।** जो मॉड `$` को किसी नेस्टेड फ़ंक्शन को देता है, उसे Claude Code अस्वीकार कर देता है, और पुराना संस्करण चुपचाप चलता रहता है।
- **कोई नया नेटवर्क एक्सेस नहीं, कोई नया प्रोग्राम नहीं।** Tokenomics उपयोगकर्ता के बारे में कुछ नहीं भेजता, ऑप्ट-इन दैनिक ECB डाउनलोड और ऑप्ट-इन Fable साप्ताहिक सीमा अनुरोध के अलावा कोई अनुरोध नहीं करता, और केवल तीन दस्तावेज़ित केवल-पढ़ने वाले git कमांड चलाता है। इसके अलावा कुछ भी करने के लिए बहुत अच्छा कारण चाहिए, और README के Privacy खंड व SECURITY.md को अपडेट करना होगा।
- **शुद्ध लॉजिक `hooks/format.ts` में जाता है**, ताकि उसे सामान्य Node से जाँचा जा सके।
- **डेटा न हो तो हिस्सा छिप जाता है।** कभी कोई मान अंदाज़े से न भरें, न गढ़ें।
- कोड, टिप्पणियों और पट्टी के लिए **अंग्रेज़ी**।

### <a name="versions"></a>संस्करण

रिलीज़ अपने-आप होती हैं। जब कोई नया संस्करण `main` पर पहुँचता है, तो GitHub Actions जाँचें चलाती हैं, टैग `vX.Y.Z` बनाती हैं और `CHANGELOG.md` में उस संस्करण के खंड को नोट्स बनाकर रिलीज़ बनाती हैं; खंड न हो तो रिलीज़ विफल हो जाती है। वे उस संस्करण को GitHub Packages पर npm पैकेज `@rheinwolf/tokenomics-bar` के रूप में भी प्रकाशित करती हैं, साथ में हर वह रिलीज़ हुआ संस्करण जो वहाँ अब भी नहीं है। बिना नए संस्करण वाला `main` पर push कुछ भी रिलीज़ नहीं करता। Dependabot GitHub Actions को अप-टू-डेट रखता है।

हर रिलीज़ इन सभी जगहों पर संस्करण बदलती है, और `test/version.test.ts` यह पक्का करता है कि वे मेल खाएँ:

- `.claude-plugin/plugin.json` और `.claude-plugin/marketplace.json`
- `hooks/explain.ts` में `VERSION`
- `README.md` में `**Version x.y.z**` वाली पंक्ति और उदाहरण पट्टी
- `wiki/Home.md` में उदाहरण पट्टी और `wiki/What-the-bar-shows.md` की पहली पंक्ति
- अनुवादों में वही जगहें: `translations/*/README.md`, `wiki/*/Home-*.md` और `wiki/*/What-the-bar-shows-*.md`
- `CHANGELOG.md` में सबसे ऊपर एक नई प्रविष्टि

### <a name="wiki"></a>विकी

[विकी](https://github.com/Rheinwolf/tokenomics/wiki/Home-hi) के पेज `wiki/` फ़ोल्डर में रहते हैं, उनके अनुवाद `wiki/<code>/` में। उन्हें वहीं संपादित करें, किसी भी दूसरे बदलाव की तरह pull request में; `main` पर हर push फ़ोल्डर को विकी में कॉपी करता है और वहाँ जो है उसे बदल देता है, इसलिए विकी के वेब एडिटर में किए बदलाव टिकते नहीं।

किसी pull request में आप संस्करण को छोड़ सकते हैं; मेंटेनर रिलीज़ करते समय उसे सेट करता है।

## Pull requests

इन्हें छोटा और एक ही बात पर केंद्रित रखें, बताएँ कि क्या बदला और क्यों, और टेम्पलेट की चेकलिस्ट भरें।

हर बदलाव, मेंटेनर का भी, ठीक एक कमिट वाले pull request से `main` में जाता है, और हर मर्ज हुआ pull request अपने संस्करण नंबर वाली एक रिलीज़ बनता है।

योगदान देकर आप सहमत होते हैं कि आपका काम प्रोजेक्ट के [MIT लाइसेंस](../../LICENSE) के तहत प्रकाशित हो, और आप [आचार संहिता](CODE_OF_CONDUCT.md) का पालन करते हैं।
