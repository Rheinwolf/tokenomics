<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>সমস্যা সমাধান

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · **বাংলা** · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> এই পৃষ্ঠাটি AI-এর সাহায্যে ইংরেজি থেকে অনুবাদ করা হয়েছে। [ইংরেজি সংস্করণটিই](Troubleshooting) প্রামাণ্য; অনুবাদে কোনো পার্থক্য থাকলে ইংরেজি লেখাই প্রযোজ্য। উন্নতির পরামর্শ খুবই স্বাগত: [কীভাবে সাহায্য করবেন](Translations-bn#documentation-and-wiki)।

## <a name="the-bar-does-not-show"></a>বার দেখা যাচ্ছে না

- Claude Code-এর প্লাগইন ব্যবস্থাপনায় `tokenomics-bar` ইনস্টল ও চালু আছে কিনা দেখুন।
- চ্যাটে `tokenomics-bar` দিয়ে শুরু হওয়া একটি **ধূসর লাইন** খুঁজুন, যেমন `reload failed: …` বা `hooks module did not load: …`। এটি সমস্যার নাম বলে দেয়। অনুগ্রহ করে এটি একটি [বাগ রিপোর্টে](https://github.com/Rheinwolf/tokenomics/issues/new/choose) পেস্ট করুন।
- Claude Code যতক্ষণ কোনো সংখ্যা জানায় না, ততক্ষণ বার নিজেকে লুকিয়ে রাখে। একটি বার্তা পাঠান, তাহলেই এটি দেখা যাবে।
- প্রম্পটের ওপরের ব্যান্ডটি গুটিয়ে থাকলে আবার খুলে দিন।

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Claude Code আপডেটের পরে বার অদৃশ্য হয়ে গেছে

Tokenomics তৈরি হয়েছে Claude Code-এর মড ইন্টারফেসের ওপর, যাকে Claude Code আর্লি অ্যাক্সেস হিসেবে চিহ্নিত করে: Claude Code-এর সংস্করণগুলোর মধ্যে এটি কোনো নোটিশ ছাড়াই বদলে যেতে পারে। কোনো আপডেটের ঠিক পরে বার উধাও হয়ে গেলে:

- ওপরে বর্ণিত **ধূসর লাইনটি** খুঁজুন এবং আপনার Claude Code সংস্করণসহ এটি একটি [বাগ রিপোর্টে](https://github.com/Rheinwolf/tokenomics/issues/new/choose) পেস্ট করুন।
- Tokenomics আপডেট করুন ([[ইনস্টল|Installation-bn]] দেখুন); হয়তো সমাধান আগেই বেরিয়ে গেছে।

## <a name="a-command-is-missing-from-the--list"></a>`/` তালিকায় একটি কমান্ড নেই

Claude Code সেশন শুরুর সময় কমান্ডের তালিকা পড়ে। একটি নতুন সেশন শুরু করুন। ততক্ষণ একই কাজগুলো ফাঁকা জায়গা দিয়ে চলে: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`।

## <a name="no-5h--7d-limits"></a>5h / 7d সীমা নেই

সীমা শুধু সাবস্ক্রিপশনে থাকে, এবং শুধু সেশনের প্রথম উত্তরের পরে। API বিলিংয়ে এগুলো ইচ্ছে করেই বাদ দেওয়া হয়।

## <a name="no-project-or-branch"></a>প্রজেক্ট বা ব্রাঞ্চ নেই

ফোল্ডারটি কোনো git রিপোজিটরি নয়, git ইনস্টল করা নেই, অথবা আপনি `/tokenomics-setup`-এ প্রজেক্ট + git-এ *No* উত্তর দিয়েছেন।

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>git নেই, ধীর, বা ফোল্ডারটি অস্বাভাবিক

Tokenomics কখনো git-এর জন্য অপেক্ষা করে না এবং এর জন্য কখনো কোনো ত্রুটি দেখায় না:

- **git ইনস্টল করা নেই** বা ফোল্ডারটি রিপোজিটরি নয়: প্রজেক্ট, ব্রাঞ্চ ও পরিবর্তিত লাইন কেবল বাদ দেওয়া হয়। বারের বাকি অংশ স্বাভাবিকভাবে কাজ করে।
- **git ধীর** (খুব বড় রিপোজিটরি): প্রতিটি git কমান্ড 5 সেকেন্ড পরে থামিয়ে দেওয়া হয়। তখন ব্রাঞ্চ ও পরিবর্তিত লাইন পরের রিফ্রেশ পর্যন্ত বাদ থাকে, যা আবার চেষ্টা করে।
- **অস্বাভাবিক আউটপুট** (কাটা লাইন, অদ্ভুত ফাইলের নাম): যে লাইন Tokenomics পড়তে পারে না, সেগুলো এড়িয়ে যাওয়া হয়, কখনো আন্দাজ করা হয় না। উমলাউট বা অন্য অ-ইংরেজি অক্ষরযুক্ত ফাইলের নাম যেমন আছে তেমনই দেখায়।

## <a name="offline-or-the-ecb-is-unreachable"></a>অফলাইন, বা ECB-তে পৌঁছানো যাচ্ছে না

দৈনিক ECB হার চালু থাকলে Tokenomics দিনে বড়জোর একবার ECB-কে জিজ্ঞেস করে। সেই ডাউনলোড ব্যর্থ হলে রূপান্তরিত মান তার কাছে থাকা শেষ হারটি রাখে; কোনোটি না থাকলে শুধু ডলার দেখানো হয়। কিছুই বারকে আটকায় না। পরের চেষ্টা পরের দিন, অথবা সঙ্গে সঙ্গে, যখন আপনি আবার `/tokenomics-setup` চালান।

ECB প্রায় 30টি মুদ্রার তালিকা রাখে। তালিকায় নেই এমন মুদ্রার ক্ষেত্রে সেটআপ শেষে তা জানিয়ে দেয়; তার বদলে নির্দিষ্ট হার বেছে নিন।

## <a name="odd-numbers-from-claude-code"></a>Claude Code থেকে অদ্ভুত সংখ্যা

ঋণাত্মক, অনুপস্থিত বা অবৈধ সংখ্যা লুকিয়ে রাখা হয়, কখনো `NaN` বা `-1%` হিসেবে দেখানো হয় না। 100 %-এর বেশি সীমা `▲`-সহ লাল থাকে।

## <a name="the-cost-looks-different-from-my-invoice"></a>খরচ আমার বিল থেকে আলাদা দেখাচ্ছে

সংখ্যাটি তালিকা মূল্যে ক্লায়েন্টের দিক থেকে একটি অনুমান। [[খরচের সংখ্যা|The-cost-figure-bn]] দেখুন।

## <a name="other-chats-still-show-an-old-version"></a>অন্য চ্যাটে এখনও পুরোনো সংস্করণ দেখাচ্ছে

আপনার যোগ করা মার্কেটপ্লেসের প্লাগইন Claude Code ততক্ষণ আপডেট করে না, যতক্ষণ না সেগুলোর জন্য অটো-আপডেট চালু থাকে। আপডেট স্ক্রিপ্টটি চালান, PowerShell বা টার্মিনালে একটি লাইন, [ইনস্টল → আপডেট](Installation-bn#updating) থেকে, তারপর Claude অ্যাপ রিস্টার্ট করুন বা নতুন সেশন শুরু করুন। বার তার সংস্করণ দিয়ে শুরু হয়, তাই কোনটি চলছে তা আপনি দেখতে পান।

## <a name="my-setup-was-reset-after-an-update"></a>আপডেটের পরে আমার সেটআপ রিসেট হয়ে গেছে

সংস্করণ 0.11.0 ইনস্টলের নাম বদলে `tokenomics-bar` করেছে, তাই সংরক্ষিত পছন্দগুলো একবার নতুন করে শুরু হয়েছে। আবার `/tokenomics-setup` চালান।
