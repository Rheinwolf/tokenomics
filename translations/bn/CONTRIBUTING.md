<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Tokenomics-এ অবদান রাখা

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · **বাংলা** · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> এই পৃষ্ঠাটি AI-এর সাহায্যে ইংরেজি থেকে অনুবাদ করা হয়েছে। [ইংরেজি সংস্করণটিই](../../CONTRIBUTING.md) প্রামাণ্য; অনুবাদে কোনো পার্থক্য থাকলে ইংরেজি লেখাই প্রযোজ্য। উন্নতির পরামর্শ খুবই স্বাগত: [কীভাবে সাহায্য করবেন](CONTRIBUTING.md#the-documentation)।

সাহায্য করতে চাওয়ার জন্য ধন্যবাদ! বাগ রিপোর্ট, ধারণা, অনুবাদ ও কোড, সবই স্বাগত।

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>বাগ রিপোর্ট করা বা কোনো ফিচার চাওয়া

একটি [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) খুলুন এবং মানানসই টেমপ্লেট বেছে নিন। অনুগ্রহ করে আপনার Tokenomics সংস্করণ লিখুন (বারটি `Tokenomics x.y.z` দিয়ে শুরু হয়)।

নিরাপত্তা সমস্যা [SECURITY.md](SECURITY.md)-এ বর্ণিত ব্যক্তিগত পথে যায়, সর্বজনীন issue-তে নয়।

## <a name="translations"></a>অনুবাদ

সেটআপ ও `/tokenomics-explain`-এর লেখা আছে `hooks/lang.ts` ও `hooks/explain.ts`-এ। মাতৃভাষীদের সংশোধন বিশেষভাবে স্বাগত। একটি নতুন ভাষার জন্য দরকার:

1. `hooks/lang.ts`-এ `LANGS`-এর একটি এন্ট্রি (নাম, বানান, প্রচলিত শব্দ, সেটআপের লেখা)
2. `hooks/explain.ts`-এ `TEXTS`-এর একটি এন্ট্রি

বারটি নিজে ইংরেজিতেই থাকে।

### <a name="the-documentation"></a>নথিপত্র

README, এই ফাইল, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ও উইকি আরও ১৫টি ভাষায় পাওয়া যায়: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski ও Nederlands। এগুলো AI-এর সাহায্যে অনুবাদ করা হয়েছে, এবং ইংরেজিই মূল সংস্করণ। নথিগুলোর অনুবাদ আছে [`translations/`](../../translations)-এ, প্রতিটি ভাষার একটি ফোল্ডার (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`), ইংরেজির মতোই ফাইলের নাম। কোনো ভাষার উইকি পেজ আছে `wiki/<code>/`-এ এবং সেগুলো সেই ভাষার কোড দিয়ে শেষ হয়, যেমন `FAQ-de`।

- এমন একটি pull request দিয়ে অনুবাদ ঠিক করুন যা শুধু সেই ফাইলটি বদলায়।
- প্রথম লাইন (`<!-- translation: … -->`), ভাষা বার ও লিংকগুলো যেমন আছে তেমন রাখুন।
- প্রথম লাইনে থাকে সেই ইংরেজি লেখার একটি চেকসাম, যা থেকে অনুবাদটি করা হয়েছে। ইংরেজি লেখা বদলালে `test/translations.test.ts` ততক্ষণ ব্যর্থ হয় যতক্ষণ না প্রতিটি অনুবাদ তার সঙ্গে তাল মেলায়, তাই এগুলো পিছিয়ে পড়তে পারে না। আপনি কোনো ইংরেজি নথি বা উইকি পেজ বদলালে আপনার pull request-এ তা উল্লেখ করুন; নিজে অনুবাদ করার দরকার নেই।
- Issue, আলোচনা ও pull request আপনার নিজের ভাষায় লেখা যায়।

## <a name="working-on-the-code"></a>কোড নিয়ে কাজ করা

### <a name="setup"></a>প্রস্তুতি

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

পরীক্ষাগুলো চালাতে আপনার [Node.js](https://nodejs.org/) 22.18 বা নতুনতর দরকার। কোনো প্যাকেজ ইনস্টল করতে হয় না।

### <a name="checks"></a>পরীক্ষা

প্রতিটি pull request-এর আগে এগুলো চালান:

```
node --test "test/*.test.ts"
```

কভারেজ রিপোর্টের জন্য `--experimental-test-coverage` যোগ করুন। একই পরীক্ষা GitHub-এ (Ubuntu ও Windows) প্রতিটি push ও pull request-এ স্বয়ংক্রিয়ভাবে চলে; `.github/workflows/ci.yml` দেখুন। নতুন প্রান্তিক ক্ষেত্রগুলো যায় `test/edge.test.ts`-এ।

### <a name="rules-that-matter"></a>গুরুত্বপূর্ণ নিয়ম

- **`$` শুধু ফাইলের শীর্ষ স্তরে ঘোষিত ফাংশনগুলোকে দিন।** যে মড `$` কোনো নেস্টেড ফাংশনকে দেয়, Claude Code তা প্রত্যাখ্যান করে, এবং পুরোনো সংস্করণ নীরবে চলতে থাকে।
- **নতুন কোনো নেটওয়ার্ক অ্যাক্সেস নয়, নতুন কোনো প্রোগ্রাম নয়।** Tokenomics ব্যবহারকারী সম্পর্কে কিছু পাঠায় না, অপ্ট-ইন দৈনিক ECB ডাউনলোড ও অপ্ট-ইন Fable সাপ্তাহিক সীমার অনুরোধ ছাড়া কোনো অনুরোধ করে না, এবং শুধু তিনটি নথিভুক্ত শুধু-পড়ার git কমান্ড চালায়। এর বাইরে যেকোনো কিছুর জন্য খুব ভালো কারণ এবং README-এর Privacy অংশ ও SECURITY.md হালনাগাদ করা দরকার।
- **বিশুদ্ধ লজিক যায় `hooks/format.ts`-এ**, যাতে সাধারণ Node দিয়ে পরীক্ষা করা যায়।
- **ডেটা না থাকলে অংশটি লুকিয়ে যায়।** কখনো কোনো মান আন্দাজ করবেন না বা বানাবেন না।
- কোড, মন্তব্য ও বারের জন্য **ইংরেজি**।

### <a name="versions"></a>সংস্করণ

রিলিজ স্বয়ংক্রিয়। নতুন সংস্করণ `main`-এ পৌঁছালে GitHub Actions পরীক্ষা চালায়, ট্যাগ `vX.Y.Z` তৈরি করে এবং `CHANGELOG.md`-এ সেই সংস্করণের অংশটিকে নোট হিসেবে নিয়ে রিলিজ তৈরি করে; অংশটি না থাকলে রিলিজ ব্যর্থ হয়। এগুলো সংস্করণটিকে GitHub Packages-এ npm প্যাকেজ `@rheinwolf/tokenomics-bar` হিসেবেও প্রকাশ করে, সঙ্গে এমন যেকোনো প্রকাশিত সংস্করণ যা সেখানে এখনো নেই। নতুন সংস্করণ ছাড়া `main`-এ push কিছুই রিলিজ করে না। Dependabot GitHub Actions হালনাগাদ রাখে।

প্রতিটি রিলিজ এই সব জায়গায় সংস্করণ বদলায়, এবং `test/version.test.ts` নিশ্চিত করে যে সেগুলো মেলে:

- `.claude-plugin/plugin.json` ও `.claude-plugin/marketplace.json`
- `hooks/explain.ts`-এ `VERSION`
- `README.md`-এ `**Version x.y.z**` লাইন ও উদাহরণ বার
- `wiki/Home.md`-এ উদাহরণ বার ও `wiki/What-the-bar-shows.md`-এর প্রথম সারি
- অনুবাদগুলোতে একই জায়গা: `translations/*/README.md`, `wiki/*/Home-*.md` ও `wiki/*/What-the-bar-shows-*.md`
- `CHANGELOG.md`-এর শীর্ষে একটি নতুন এন্ট্রি

### <a name="wiki"></a>উইকি

[উইকির](https://github.com/Rheinwolf/tokenomics/wiki/Home-bn) পেজগুলো থাকে `wiki/` ফোল্ডারে, তাদের অনুবাদ `wiki/<code>/`-এ। সেখানেই সম্পাদনা করুন, অন্য যেকোনো পরিবর্তনের মতো pull request-এ; `main`-এ প্রতিটি push ফোল্ডারটি উইকিতে কপি করে এবং সেখানে যা আছে তা প্রতিস্থাপন করে, তাই উইকির ওয়েব এডিটরে করা পরিবর্তন টেকে না।

Pull request-এ আপনি সংস্করণ যেমন আছে রেখে দিতে পারেন; রিলিজের সময় রক্ষণাবেক্ষণকারী তা সেট করেন।

## <a name="pull-requests"></a>Pull request

এগুলো ছোট ও একটি বিষয়ে কেন্দ্রীভূত রাখুন, কী বদলেছে ও কেন তা বর্ণনা করুন, এবং টেমপ্লেটের চেকলিস্ট পূরণ করুন।

প্রতিটি পরিবর্তন, রক্ষণাবেক্ষণকারীরটিও, ঠিক একটি কমিটসহ একটি pull request দিয়ে `main`-এ যায়, এবং প্রতিটি মার্জ হওয়া pull request নিজস্ব সংস্করণ নম্বরসহ একটি রিলিজে পরিণত হয়।

অবদান রেখে আপনি সম্মত হচ্ছেন যে আপনার কাজ প্রজেক্টের [MIT লাইসেন্সের](../../LICENSE) অধীনে প্রকাশিত হবে, এবং আপনি [আচরণবিধি](CODE_OF_CONDUCT.md) মেনে চলবেন।
