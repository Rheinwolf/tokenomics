<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>गोपनीयता और सुरक्षा

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · **हिन्दी** · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> यह पेज AI की मदद से अंग्रेज़ी से अनुवादित किया गया है। [अंग्रेज़ी संस्करण](Privacy-and-security) ही मान्य है; अगर अनुवाद उससे अलग हो, तो अंग्रेज़ी पाठ लागू होता है। सुधारों का बहुत स्वागत है: [ऐसे मदद करें](Translations-hi#documentation-and-wiki)।

**Tokenomics आपके बारे में कुछ भी कहीं नहीं भेजता।** कोई टेलीमेट्री नहीं। डिफ़ॉल्ट रूप से कोई भी नेटवर्क अनुरोध नहीं।

## <a name="the-two-network-requests-both-opt-in"></a>दो नेटवर्क अनुरोध (दोनों ऑप्ट-इन)

### <a name="daily-ecb-rate"></a>दैनिक ECB दर

केवल तब, जब आप `/tokenomics-setup` में *Daily ECB rate* चुनें: दिन में ज़्यादा से ज़्यादा एक बार Tokenomics `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` से यूरोपीय केंद्रीय बैंक की सार्वजनिक संदर्भ दरें डाउनलोड करता है। कोई खाता नहीं, कोई कुंजी नहीं, अनुरोध में आपके बारे में कोई डेटा नहीं (किसी भी वेबसाइट की तरह, ECB का सर्वर आपका IP पता देखता है)। नतीजा उस दिन के लिए रखा जाता है। विफल डाउनलोड (इंटरनेट नहीं, या ऐसी मुद्रा जिसे ECB सूचीबद्ध नहीं करता) भी उस दिन का अनुरोध गिना जाता है। तय दर या केवल USD के साथ कोई अनुरोध नहीं होता।

### <a name="fable-weekly-limit"></a>Fable साप्ताहिक सीमा

केवल तब, जब आप `/tokenomics-setup` में Fable साप्ताहिक सीमा के लिए *Yes* जवाब दें। Claude Code यह सीमा प्लगइनों को नहीं देता, इसलिए Tokenomics इसे Anthropic से उसी केवल-पढ़ने वाले अनुरोध से पूछता है जो Claude Code `/usage` के लिए करता है: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`।

- Claude Code आपका लॉगिन ख़ुद अनुरोध में जोड़ता है। Tokenomics के पास केवल एक अपारदर्शी हैंडल होता है और वह आपका टोकन कभी नहीं देखता।
- अनुरोध में आपके काम के बारे में कुछ नहीं होता। जवाब में से केवल Fable पंक्ति (प्रतिशत और रीसेट समय) रखी जाती है।
- केवल तब जब मॉडल Fable हो और मॉडल दिखाया जा रहा हो (सीमाएँ और मॉडल चालू, संक्षिप्त मोड में नहीं), केवल bearer लॉगिन वाले Claude सब्सक्रिप्शन पर (जहाँ Claude Code 5h/7d सीमाएँ बताता है)।
- केवल किसी टर्न के पूरा होने के बाद, सेशन की शुरुआत में या जब आप `/tokenomics-setup` को *Yes* के साथ पूरा करते हैं (अगर टाइमर अनुमति दे), कभी भी तब नहीं जब आप निष्क्रिय हों। सभी सेशन एक ही 5 मिनट का टाइमर साझा करते हैं, इसलिए लगभग हर 5 मिनट में ज़्यादा से ज़्यादा एक अनुरोध होता है। विफल अनुरोध पहले नहीं दोहराया जाता।
- एक सेशन में इसे बंद करने से यह सभी में रुक जाता है; उसके बाद आया जवाब फेंक दिया जाता है।
- `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` सेट होने पर Claude Code यह अनुरोध मना कर देता है।

## <a name="what-it-reads"></a>यह क्या पढ़ता है

- Claude Code के प्लगइन इंटरफ़ेस से सेशन के आँकड़े: लागत, सीमाएँ, कॉन्टेक्स्ट, शुरुआत का समय, मॉडल, प्रोजेक्ट फ़ोल्डर
- आपके हाल के चैट संदेश, **केवल `/tokenomics-setup` के दौरान**, आपकी भाषा का अंदाज़ा लगाने के लिए; स्थानीय रूप से गिने जाते हैं, कभी सहेजे या भेजे नहीं जाते
- अगर आपने Fable साप्ताहिक सीमा के लिए ऑप्ट-इन किया है: Anthropic का उपयोग वाला जवाब, जिसमें से केवल Fable पंक्ति रखी जाती है

## <a name="the-only-program-it-runs"></a>यह जो एकमात्र प्रोग्राम चलाता है

`git`, आपके प्रोजेक्ट फ़ोल्डर में तीन तय केवल-पढ़ने वाले कमांड के साथ (5 सेकंड की समय-सीमा):

| कमांड | किसलिए |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | ब्रांच का नाम |
| `git status --porcelain --untracked-files=all` | बिना कमिट वाले बदलावों का `✗`, बदलाव पैनल के लिए नई फ़ाइलें |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

हर एक `git -c core.quotePath=false -c core.fsmonitor=false` से शुरू होता है: ग़ैर-अंग्रेज़ी अक्षरों वाले फ़ाइल नाम जैसे हैं वैसे दिखते हैं, और git कोई ऐसा सहायक प्रोग्राम शुरू नहीं करता जिसका नाम किसी रिपॉज़िटरी का अपना git कॉन्फ़िगरेशन दे सकता है।

ये कुछ नहीं बदलते और किसी सर्वर से संपर्क नहीं करते। `/tokenomics-setup` में प्रोजेक्ट + git के लिए *No* जवाब दें और बदलाव पैनल बंद रखें, तो इनमें से कोई नहीं चलता।

## <a name="what-it-stores"></a>यह क्या सहेजता है

Claude Code के स्थानीय प्लगइन स्टोर में, केवल आपके कंप्यूटर पर:

- आपके सेटअप विकल्प
- दैनिक कुल के लिए आज के सेशनों की लागत: हर सेशन के दो अंक (उसने आज कितना जोड़ा और अब तक उसका कुल), उसके शुरुआत के समय के आधार पर, अगले दिन तक रखे जाते हैं
- किन सीमा अवधियों की सूचना पहले ही दी जा चुकी है, ताकि सीमा सूचना केवल एक बार दिखे
- अगर आपने ऑप्ट-इन किया है, तो आपकी मुद्रा के लिए उस दिन की ECB दर
- अगर आपने ऑप्ट-इन किया है, तो आख़िरी Fable साप्ताहिक रीडिंग (प्रतिशत और रीसेट समय), और आख़िरी Fable अनुरोध का समय (साझा 5 मिनट का टाइमर), जो इसे बंद करने पर मिटा दिया जाता है

## <a name="reporting-a-security-problem"></a>सुरक्षा समस्या की रिपोर्ट करना

निजी तौर पर, रिपॉज़िटरी के [Security टैब](https://github.com/Rheinwolf/tokenomics/security) → **Report a vulnerability** से। विवरण [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/hi/SECURITY.md) में।
