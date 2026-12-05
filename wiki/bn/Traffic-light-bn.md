<!-- translation: Traffic-light 06abfbdc59dbbdee -->
# <a name="traffic-light"></a>ট্রাফিক লাইট

<!-- languages -->
[English](Traffic-light) · [简体中文](Traffic-light-zh-Hans) · [हिन्दी](Traffic-light-hi) · [Español](Traffic-light-es) · [العربية](Traffic-light-ar) · [Français](Traffic-light-fr) · **বাংলা** · [Português](Traffic-light-pt) · [Русский](Traffic-light-ru) · [Bahasa Indonesia](Traffic-light-id) · [اردو](Traffic-light-ur) · [Deutsch](Traffic-light-de) · [日本語](Traffic-light-ja) · [Italiano](Traffic-light-it) · [Polski](Traffic-light-pl) · [Nederlands](Traffic-light-nl)
<!-- /languages -->

> [!NOTE]
> এই পৃষ্ঠাটি AI-এর সাহায্যে ইংরেজি থেকে অনুবাদ করা হয়েছে। [ইংরেজি সংস্করণটিই](Traffic-light) প্রামাণ্য; অনুবাদে কোনো পার্থক্য থাকলে ইংরেজি লেখাই প্রযোজ্য। উন্নতির পরামর্শ খুবই স্বাগত: [কীভাবে সাহায্য করবেন](Translations-bn#documentation-and-wiki)।

৫ ঘণ্টার সীমা, ৭ দিনের সীমা, Fable সাপ্তাহিক সীমা (মডেলের নামের পরে, চালু থাকলে) এবং কনটেক্সটের পূর্ণতা একই সীমারেখা ব্যবহার করে:

| ব্যবহৃত | রং | চিহ্ন |
|---|---|---|
| 50 % পর্যন্ত | সবুজ | নেই |
| 50 – 75 % | হলুদ | `△` |
| 75 %-এর বেশি | লাল | `▲` |

রং কখনোই একমাত্র সংকেত নয়: হলুদ ও লালের সঙ্গে সবসময় একটি চিহ্ন থাকে, এবং প্রতিটি মান সংখ্যায় লেখা থাকে। লাল-সবুজ বর্ণান্ধতাতেও এটি কাজ করে। যা কখনো ফুরোয় না (খরচ, মডেল, প্রজেক্ট, সময়), তা ম্লান থাকে; মডেলটি শুধু তখনই Fable সাপ্তাহিক সীমার রং নেয়, যখন সেটি তার সঙ্গে থাকে।

রংগুলো সাফল্য, সতর্কতা ও ত্রুটির জন্য Claude Code-এর নিজস্ব থিমের রং, তাই এগুলো আপনার লাইট বা ডার্ক থিম অনুসরণ করে। আরও জানতে [ACCESSIBILITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/bn/ACCESSIBILITY.md)।
