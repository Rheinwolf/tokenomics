<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>বার কী দেখায়

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · **বাংলা** · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> এই পৃষ্ঠাটি AI-এর সাহায্যে ইংরেজি থেকে অনুবাদ করা হয়েছে। [ইংরেজি সংস্করণটিই](What-the-bar-shows) প্রামাণ্য; অনুবাদে কোনো পার্থক্য থাকলে ইংরেজি লেখাই প্রযোজ্য। উন্নতির পরামর্শ খুবই স্বাগত: [কীভাবে সাহায্য করবেন](Translations-bn#documentation-and-wiki)।

বাঁ থেকে ডানে:

| অংশ | উদাহরণ | মন্তব্য |
|---|---|---|
| নাম ও সংস্করণ | `Tokenomics 0.29.0` | সবসময় প্রথমে |
| সেশনের সময় | `1h30m` | সেশন শুরু হওয়ার পর থেকে (আবার চালু করা সেশন তার প্রথম শুরু থেকে গোনে) |
| খরচ বা মূল্য | `API value this session: $4.37` | [[খরচের সংখ্যা|The-cost-figure-bn]] দেখুন |
| ৫ ঘণ্টার সীমা | `5h limit 41% · resets in 1h59m` | শুধু সাবস্ক্রিপশনে |
| ৭ দিনের সীমা | `7d limit 17% · resets in 3d11h` | শুধু সাবস্ক্রিপশনে |
| কনটেক্সট | `context 38%` | মডেলের কনটেক্সট উইন্ডো কতটা ভরা |
| মডেল | `Opus 5.5` | **Fable সাপ্তাহিক সীমা** চালু থাকলে এবং মডেল Fable হলে: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, [[ট্রাফিক লাইট|Traffic-light-bn]]-এর রঙে; অন্য যেকোনো মডেল শুধু তার নাম দেখায় |
| প্রজেক্ট ও git | `my-project · main ✗` | ফোল্ডারের নাম, ব্রাঞ্চ, `✗` = কমিট না-করা পরিবর্তন |
| লাইন | `+120 / −30 lines` | শেষ কমিটের তুলনায় কমিট না-করা লাইন; প্রতিটি ফাইলের জন্য পরিবর্তন প্যানেলে (`/tokenomics-changes`) |
| প্রতি লাইনে খরচ | `$0.02 / line` | সেশনের খরচ ভাগ পরিবর্তিত লাইন; শুধু মজার জন্য, মানের কোনো মাপকাঠি নয় |
| আজ | `today $12.40` | এই কম্পিউটারের সব সেশন আজ কত যোগ করেছে (খরচ বা API মূল্য); এই সেশনের খরচ থেকে আলাদা হলে দেখানো হয়। যে সেশন মধ্যরাত পেরিয়ে চলে, সেটি শুধু তার পরের অংশটুকু যোগ করে |

সীমা ও কনটেক্সট [[ট্রাফিক লাইট|Traffic-light-bn]] ব্যবহার করে। [[সেটআপ|Setup-bn]]-এ খরচ সতর্কতা সেট করা থাকলে খরচও তা ব্যবহার করে: প্রথম অঙ্কে `△`, দ্বিতীয়টিতে `▲`।

**সীমা বিজ্ঞপ্তি** চালু থাকলে, কোনো সীমা 75 % ছাড়ালে `Tokenomics: ▲ 5h limit 78% · resets in 1h20m`-এর মতো একটি ছোট বিজ্ঞপ্তি একবার দেখা যায়, এবং আবার শুধু সেই সীমা রিসেট হওয়ার পরে। Fable সাপ্তাহিক সীমা চালু থাকলে এটি হয় `▲ Fable 7d limit 78%`।

**কিছুই আন্দাজে বসানো হয় না।** Claude Code কোনো মান না দিলে (যেমন API বিলিংয়ে সীমা, বা প্রথম উত্তরের আগে কনটেক্সট), সেই অংশটি কেবল বাদ দেওয়া হয়।
