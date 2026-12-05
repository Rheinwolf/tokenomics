<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>पट्टी क्या दिखाती है

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · **हिन्दी** · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> यह पेज AI की मदद से अंग्रेज़ी से अनुवादित किया गया है। [अंग्रेज़ी संस्करण](What-the-bar-shows) ही मान्य है; अगर अनुवाद उससे अलग हो, तो अंग्रेज़ी पाठ लागू होता है। सुधारों का बहुत स्वागत है: [ऐसे मदद करें](Translations-hi#documentation-and-wiki)।

बाएँ से दाएँ:

| हिस्सा | उदाहरण | टिप्पणी |
|---|---|---|
| नाम और संस्करण | `Tokenomics 0.29.0` | हमेशा सबसे पहले |
| सेशन का समय | `1h30m` | सेशन शुरू होने के बाद से (फिर से शुरू किया गया सेशन अपनी पहली शुरुआत से गिनता है) |
| लागत या मूल्य | `API value this session: $4.37` | [[लागत का आँकड़ा|The-cost-figure-hi]] देखें |
| 5 घंटे की सीमा | `5h limit 41% · resets in 1h59m` | केवल सब्सक्रिप्शन |
| 7 दिन की सीमा | `7d limit 17% · resets in 3d11h` | केवल सब्सक्रिप्शन |
| कॉन्टेक्स्ट | `context 38%` | मॉडल की कॉन्टेक्स्ट विंडो कितनी भरी है |
| मॉडल | `Opus 5.5` | **Fable साप्ताहिक सीमा** चालू हो और मॉडल Fable हो तो: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, [[ट्रैफ़िक लाइट|Traffic-light-hi]] के रंगों में; कोई भी दूसरा मॉडल केवल अपना नाम दिखाता है |
| प्रोजेक्ट और git | `my-project · main ✗` | फ़ोल्डर का नाम, ब्रांच, `✗` = बिना कमिट वाले बदलाव |
| लाइनें | `+120 / −30 lines` | पिछले कमिट के मुक़ाबले बिना कमिट वाली लाइनें; हर फ़ाइल के लिए बदलाव पैनल में (`/tokenomics-changes`) |
| प्रति लाइन लागत | `$0.02 / line` | सेशन की लागत को बदली गई लाइनों से भाग दिया गया; बस मज़े के लिए, गुणवत्ता का पैमाना नहीं |
| आज | `today $12.40` | इस कंप्यूटर के सभी सेशनों ने आज कितना जोड़ा (लागत या API मूल्य); तब दिखता है जब यह इस सेशन की लागत से अलग हो। आधी रात के पार चलने वाला सेशन केवल उसके बाद का हिस्सा जोड़ता है |

सीमाएँ और कॉन्टेक्स्ट [[ट्रैफ़िक लाइट|Traffic-light-hi]] इस्तेमाल करते हैं। [[सेटअप|Setup-hi]] में लागत चेतावनी सेट होने पर लागत भी: पहली रक़म पर `△`, दूसरी पर `▲`।

**सीमा सूचना** चालू होने पर, जब कोई सीमा 75 % से ऊपर जाती है तो `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` जैसी एक छोटी सूचना एक बार दिखती है, और फिर केवल तब जब वह सीमा रीसेट हो चुकी हो। Fable साप्ताहिक सीमा चालू होने पर यह `▲ Fable 7d limit 78%` पढ़ती है।

**कुछ भी अंदाज़े से नहीं।** अगर Claude Code कोई मान नहीं देता (जैसे API बिलिंग पर सीमाएँ, या पहले जवाब से पहले कॉन्टेक्स्ट), तो वह हिस्सा बस छोड़ दिया जाता है।
