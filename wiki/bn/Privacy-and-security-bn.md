<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>গোপনীয়তা ও নিরাপত্তা

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · **বাংলা** · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> এই পৃষ্ঠাটি AI-এর সাহায্যে ইংরেজি থেকে অনুবাদ করা হয়েছে। [ইংরেজি সংস্করণটিই](Privacy-and-security) প্রামাণ্য; অনুবাদে কোনো পার্থক্য থাকলে ইংরেজি লেখাই প্রযোজ্য। উন্নতির পরামর্শ খুবই স্বাগত: [কীভাবে সাহায্য করবেন](Translations-bn#documentation-and-wiki)।

**Tokenomics আপনার সম্পর্কে কোথাও কিছুই পাঠায় না।** কোনো টেলিমেট্রি নেই। ডিফল্টভাবে কোনো নেটওয়ার্ক অনুরোধই নেই।

## <a name="the-two-network-requests-both-opt-in"></a>দুটি নেটওয়ার্ক অনুরোধ (দুটোই অপ্ট-ইন)

### <a name="daily-ecb-rate"></a>দৈনিক ECB হার

শুধু যদি আপনি `/tokenomics-setup`-এ *Daily ECB rate* বেছে নেন: দিনে বড়জোর একবার Tokenomics ইউরোপীয় কেন্দ্রীয় ব্যাংকের সর্বজনীন রেফারেন্স হার ডাউনলোড করে `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` থেকে। কোনো অ্যাকাউন্ট নেই, কোনো কী নেই, অনুরোধে আপনার সম্পর্কে কোনো ডেটা নেই (যেকোনো ওয়েবসাইটের মতোই ECB-র সার্ভার আপনার IP ঠিকানা দেখে)। ফলাফল সেদিনের জন্য ক্যাশ করা থাকে। যে ডাউনলোড ব্যর্থ হয় (ইন্টারনেট নেই, বা এমন মুদ্রা যা ECB তালিকায় রাখে না), সেটিও সেদিনের অনুরোধ হিসেবে গোনা হয়। নির্দিষ্ট হার বা শুধু USD হলে কোনো অনুরোধ হয় না।

### <a name="fable-weekly-limit"></a>Fable সাপ্তাহিক সীমা

শুধু যদি আপনি `/tokenomics-setup`-এ Fable সাপ্তাহিক সীমায় *Yes* উত্তর দেন। Claude Code এই সীমা প্লাগইনকে দেয় না, তাই Tokenomics এটি Anthropic-এর কাছে জানতে চায় সেই একই শুধু-পড়া অনুরোধ দিয়ে, যা Claude Code `/usage`-এর জন্য করে: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`।

- Claude Code নিজেই অনুরোধে আপনার লগইন যোগ করে। Tokenomics শুধু একটি অস্বচ্ছ হ্যান্ডেল রাখে এবং আপনার টোকেন কখনো দেখে না।
- অনুরোধে আপনার কাজ সম্পর্কে কিছুই থাকে না। উত্তরের মধ্যে শুধু Fable সারি (শতাংশ ও রিসেটের সময়) রাখা হয়।
- শুধু যতক্ষণ মডেলটি Fable এবং মডেল দেখানো হচ্ছে (সীমা ও মডেল চালু, কমপ্যাক্ট মোডে নয়), শুধু Claude সাবস্ক্রিপশনে (যেখানে Claude Code 5h/7d সীমা জানায়) bearer লগইনসহ।
- শুধু একটি সম্পূর্ণ পালার পরে, সেশন শুরুর সময় বা যখন আপনি *Yes* দিয়ে `/tokenomics-setup` শেষ করেন (টাইমার অনুমতি দিলে), আপনি নিষ্ক্রিয় থাকার সময় কখনো নয়। সব সেশন একটি 5 মিনিটের টাইমার ভাগ করে, তাই প্রায় প্রতি 5 মিনিটে বড়জোর একটি অনুরোধ হয়। ব্যর্থ অনুরোধ আগেভাগে আবার করা হয় না।
- একটি সেশনে এটি বন্ধ করলে সবগুলোতে বন্ধ হয়; এর পরে আসা উত্তর ফেলে দেওয়া হয়।
- `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` সেট থাকলে Claude Code অনুরোধটি প্রত্যাখ্যান করে।

## <a name="what-it-reads"></a>এটি কী পড়ে

- Claude Code-এর প্লাগইন ইন্টারফেস থেকে সেশনের সংখ্যা: খরচ, সীমা, কনটেক্সট, শুরুর সময়, মডেল, প্রজেক্ট ফোল্ডার
- আপনার ভাষা আন্দাজ করতে আপনার সাম্প্রতিক চ্যাট বার্তা, **শুধু `/tokenomics-setup` চলার সময়**; লোকালি গোনা হয়, কখনো সংরক্ষণ বা পাঠানো হয় না
- আপনি Fable সাপ্তাহিক সীমায় অপ্ট-ইন করলে: Anthropic-এর ব্যবহার-উত্তর, যার মধ্যে শুধু Fable সারি রাখা হয়

## <a name="the-only-program-it-runs"></a>এটি একমাত্র যে প্রোগ্রাম চালায়

`git`, আপনার প্রজেক্ট ফোল্ডারে তিনটি নির্দিষ্ট শুধু-পড়া কমান্ড দিয়ে (5 সেকেন্ডের টাইমআউট):

| কমান্ড | কীসের জন্য |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | ব্রাঞ্চের নাম |
| `git status --porcelain --untracked-files=all` | কমিট না-করা পরিবর্তনের `✗`, পরিবর্তন প্যানেলের জন্য নতুন ফাইল |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

প্রতিটি শুরু হয় `git -c core.quotePath=false -c core.fsmonitor=false` দিয়ে: অ-ইংরেজি অক্ষরযুক্ত ফাইলের নাম যেমন আছে তেমনই দেখানো হয়, এবং git এমন কোনো সহায়ক প্রোগ্রাম চালু করে না, যার নাম কোনো রিপোজিটরির নিজস্ব git কনফিগারেশন দিতে পারে।

এগুলো কিছুই বদলায় না এবং কোনো সার্ভারের সঙ্গে যোগাযোগ করে না। `/tokenomics-setup`-এ প্রজেক্ট + git-এ *No* উত্তর দিন এবং পরিবর্তন প্যানেল বন্ধ রাখুন, তাহলে এগুলোর একটিও চলে না।

## <a name="what-it-stores"></a>এটি কী সংরক্ষণ করে

Claude Code-এর লোকাল প্লাগইন স্টোরে, শুধু আপনার কম্পিউটারে:

- আপনার সেটআপ পছন্দ
- দৈনিক মোটের জন্য আজকের সেশন-খরচ: প্রতি সেশনে দুটি সংখ্যা (আজ এটি কত যোগ করেছে এবং এখন পর্যন্ত এর মোট), এর শুরুর সময় দিয়ে চিহ্নিত, পরের দিন পর্যন্ত রাখা হয়
- কোন সীমা-পর্বগুলো আগেই জানানো হয়েছে, যাতে সীমা বিজ্ঞপ্তি শুধু একবার দেখা যায়
- আপনি অপ্ট-ইন করলে, আপনার মুদ্রার জন্য সেদিনের ECB হার
- আপনি অপ্ট-ইন করলে, শেষ Fable সাপ্তাহিক রিডিং (শতাংশ ও রিসেটের সময়), এবং শেষ Fable অনুরোধের সময় (ভাগ করা 5 মিনিটের টাইমার), যা আপনি এটি বন্ধ করলে মুছে ফেলা হয়

## <a name="reporting-a-security-problem"></a>নিরাপত্তা সমস্যার রিপোর্ট

গোপনে, রিপোজিটরির [Security ট্যাব](https://github.com/Rheinwolf/tokenomics/security) → **Report a vulnerability** দিয়ে। বিস্তারিত [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/bn/SECURITY.md)-এ।
