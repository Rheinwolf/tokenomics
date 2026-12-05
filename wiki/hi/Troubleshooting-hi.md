<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>समस्या निवारण

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · **हिन्दी** · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> यह पेज AI की मदद से अंग्रेज़ी से अनुवादित किया गया है। [अंग्रेज़ी संस्करण](Troubleshooting) ही मान्य है; अगर अनुवाद उससे अलग हो, तो अंग्रेज़ी पाठ लागू होता है। सुधारों का बहुत स्वागत है: [ऐसे मदद करें](Translations-hi#documentation-and-wiki)।

## <a name="the-bar-does-not-show"></a>पट्टी नहीं दिखती

- जाँचें कि Claude Code के प्लगइन प्रबंधन में `tokenomics-bar` इंस्टॉल और सक्षम है।
- चैट में एक **स्लेटी पंक्ति** खोजें जो `tokenomics-bar` से शुरू होती है, जैसे `reload failed: …` या `hooks module did not load: …`। उसमें समस्या का नाम होता है। कृपया उसे किसी [बग रिपोर्ट](https://github.com/Rheinwolf/tokenomics/issues/new/choose) में चिपकाएँ।
- जब तक Claude Code कोई आँकड़ा नहीं बताता, पट्टी ख़ुद को छिपा लेती है। एक संदेश भेजें और यह दिखने लगेगी।
- अगर प्रॉम्प्ट के ऊपर वाली पट्टी सिमटी हुई है, तो उसे फिर से फैलाएँ।

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Claude Code अपडेट के बाद पट्टी गायब हो गई

Tokenomics, Claude Code के मॉड इंटरफ़ेस पर बना है, जिसे Claude Code अर्ली एक्सेस बताता है: यह Claude Code के संस्करणों के बीच बिना सूचना के बदल सकता है। अगर अपडेट के तुरंत बाद पट्टी चली जाए:

- ऊपर बताई **स्लेटी पंक्ति** खोजें और उसे अपने Claude Code संस्करण के साथ किसी [बग रिपोर्ट](https://github.com/Rheinwolf/tokenomics/issues/new/choose) में चिपकाएँ।
- Tokenomics अपडेट करें ([[इंस्टॉलेशन|Installation-hi]] देखें); हो सकता है कि सुधार पहले ही आ चुका हो।

## <a name="a-command-is-missing-from-the--list"></a>`/` सूची में कोई कमांड ग़ायब है

Claude Code सेशन शुरू होने पर कमांड सूची पढ़ता है। नया सेशन शुरू करें। तब तक वही काम स्पेस के साथ चलते हैं: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`।

## <a name="no-5h--7d-limits"></a>5h / 7d सीमाएँ नहीं

सीमाएँ केवल सब्सक्रिप्शन पर होती हैं, और किसी सेशन में केवल पहले जवाब के बाद। API बिलिंग पर उन्हें जानबूझकर छोड़ा जाता है।

## <a name="no-project-or-branch"></a>प्रोजेक्ट या ब्रांच नहीं

फ़ोल्डर git रिपॉज़िटरी नहीं है, git इंस्टॉल नहीं है, या आपने `/tokenomics-setup` में प्रोजेक्ट + git के लिए *No* जवाब दिया।

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git ग़ायब है, धीमा है या फ़ोल्डर असामान्य है

Tokenomics कभी git का इंतज़ार नहीं करता और उसके लिए कभी कोई त्रुटि नहीं दिखाता:

- **Git इंस्टॉल नहीं** या फ़ोल्डर रिपॉज़िटरी नहीं: प्रोजेक्ट, ब्रांच और बदली गई लाइनें बस छोड़ दी जाती हैं। बाक़ी पट्टी हमेशा की तरह काम करती है।
- **Git धीमा है** (बहुत बड़ी रिपॉज़िटरी): हर git कमांड 5 सेकंड बाद रोक दिया जाता है। तब ब्रांच और बदली गई लाइनें अगले रिफ़्रेश तक छोड़ दी जाती हैं, जो फिर से कोशिश करता है।
- **असामान्य आउटपुट** (कटी हुई पंक्तियाँ, अजीब फ़ाइल नाम): जिन पंक्तियों को Tokenomics पढ़ नहीं सकता, उन्हें छोड़ दिया जाता है, कभी अंदाज़ा नहीं लगाया जाता। उमलाउट या दूसरे ग़ैर-अंग्रेज़ी अक्षरों वाले फ़ाइल नाम जैसे हैं वैसे दिखते हैं।

## <a name="offline-or-the-ecb-is-unreachable"></a>ऑफ़लाइन या ECB तक पहुँच नहीं

दैनिक ECB दर चालू होने पर Tokenomics दिन में ज़्यादा से ज़्यादा एक बार ECB से पूछता है। अगर वह डाउनलोड विफल हो, तो बदला गया मान उसके पास मौजूद आख़िरी दर इस्तेमाल करता है; अगर कोई नहीं है, तो केवल डॉलर दिखाए जाते हैं। कुछ भी पट्टी को नहीं रोकता। अगली कोशिश अगले दिन होती है, या तुरंत जब आप `/tokenomics-setup` दोबारा चलाते हैं।

ECB लगभग 30 मुद्राएँ सूचीबद्ध करता है। जो मुद्रा वह सूचीबद्ध नहीं करता, उसके लिए सेटअप आख़िर में यह बता देता है; उसकी जगह तय दर चुनें।

## <a name="odd-numbers-from-claude-code"></a>Claude Code से अजीब अंक

ऋणात्मक, ग़ायब या अमान्य आँकड़े छिपा दिए जाते हैं, कभी `NaN` या `-1%` के रूप में नहीं दिखाए जाते। 100 % से ऊपर की सीमाएँ `▲` के साथ लाल रहती हैं।

## <a name="the-cost-looks-different-from-my-invoice"></a>लागत मेरे बिल से अलग दिखती है

यह आँकड़ा सूची कीमतों पर क्लाइंट की ओर से एक अनुमान है। [[लागत का आँकड़ा|The-cost-figure-hi]] देखें।

## <a name="other-chats-still-show-an-old-version"></a>दूसरी चैट अब भी पुराना संस्करण दिखाती हैं

आपने जो मार्केटप्लेस जोड़े हैं, उनके प्लगइन Claude Code तब तक अपडेट नहीं करता जब तक उनके लिए ऑटो-अपडेट चालू न हो। [इंस्टॉलेशन → अपडेट करना](Installation-hi#updating) से अपडेट स्क्रिप्ट चलाएँ, PowerShell या टर्मिनल में एक पंक्ति, फिर Claude ऐप रीस्टार्ट करें या नया सेशन शुरू करें। पट्टी अपने संस्करण से शुरू होती है, इसलिए आप देख सकते हैं कि कौन-सा चल रहा है।

## <a name="my-setup-was-reset-after-an-update"></a>अपडेट के बाद मेरा सेटअप रीसेट हो गया

संस्करण 0.11.0 ने इंस्टॉल का नाम बदलकर `tokenomics-bar` कर दिया, इसलिए सहेजे विकल्प एक बार नए सिरे से शुरू हुए। `/tokenomics-setup` दोबारा चलाएँ।
