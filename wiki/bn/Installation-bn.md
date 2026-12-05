<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>ইনস্টল

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · **বাংলা** · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> এই পৃষ্ঠাটি AI-এর সাহায্যে ইংরেজি থেকে অনুবাদ করা হয়েছে। [ইংরেজি সংস্করণটিই](Installation) প্রামাণ্য; অনুবাদে কোনো পার্থক্য থাকলে ইংরেজি লেখাই প্রযোজ্য। উন্নতির পরামর্শ খুবই স্বাগত: [কীভাবে সাহায্য করবেন](Translations-bn#documentation-and-wiki)।

## <a name="which-way-is-right-for-you"></a>আপনার জন্য কোন উপায়টি ঠিক?

| আপনি Claude Code ব্যবহার করেন … | এভাবে ইনস্টল করুন |
|---|---|
| শুধু **Claude ডেস্কটপ অ্যাপে** (Code ট্যাব) | [A: ডেস্কটপ অ্যাপ](#a-desktop-app) |
| **টার্মিনালে** (`claude` কমান্ড) | [B: টার্মিনাল](#b-terminal), **user** স্কোপ বেছে নিন |
| **দুটোতেই** | **user** স্কোপসহ B দুটোই কভার করে, অথবা অ্যাপে A |
| কোনো **টিম প্রজেক্টের** জন্য, যাতে রিপোজিটরির সবাই পায় | **project** স্কোপসহ [B](#b-terminal) |
| **Tokenomics নিয়েই কাজ** করতে | [C: ডেভেলপমেন্ট](#c-development) |

নিশ্চিত নন? PowerShell (Windows) বা Terminal (macOS/Linux) খুলুন এবং `claude --version` টাইপ করুন। এটি কোনো সংস্করণ দেখালে আপনার কাছে টার্মিনাল টুল আছে এবং আপনি B ব্যবহার করতে পারেন। এটি *not recognized* বা *command not found* বললে A ব্যবহার করুন।

## <a name="a-desktop-app"></a>A: ডেস্কটপ অ্যাপ

ডেস্কটপ অ্যাপে `/plugin` কমান্ড নেই এবং এর জন্য টার্মিনাল লাগে না।

1. প্রম্পট বক্সের পাশে **+** ক্লিক করুন।
2. **Plugins** → **Add marketplace** বেছে নিন এবং `Rheinwolf/tokenomics` লিখুন।
3. `tokenomics-bar`-এর পাশে **Install** (বা **Add plugin**) ক্লিক করুন।
4. বারে কী দেখাবে তা বেছে নিতে `/tokenomics-setup` টাইপ করুন।

## <a name="b-terminal"></a>B: টার্মিনাল

এর জন্য Claude Code-এর কমান্ড-লাইন টুল (`claude`) লাগে। এটি ইনস্টল করতে [Anthropic-এর সেটআপ গাইড](https://code.claude.com/docs/en/setup) অনুসরণ করুন।

টার্মিনালে একটি Claude Code সেশনের ভেতরে:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

অথবা সরাসরি শেল থেকে (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

মার্কেটপ্লেস যোগ করতে `y` উত্তর দিন, তারপর একটি স্কোপ বেছে নিন:

| স্কোপ | বার কোথায় সক্রিয় | কার জন্য ভালো |
|---|---|---|
| **User** (প্রস্তাবিত) | এই কম্পিউটারের প্রতিটি সেশন ও প্রতিটি প্রজেক্টে, টার্মিনালে এবং ডেস্কটপ অ্যাপের Code ট্যাবে | আপনার নিজের জন্য |
| **Project** | শুধু এই প্রজেক্টে, রিপোজিটরি ব্যবহারকারী সবার জন্য (প্রজেক্টের সেটিংসে সংরক্ষিত) | টিমের জন্য |
| **Local** | শুধু এই প্রজেক্টে, শুধু আপনার জন্য | একটি প্রজেক্টে পরখ করে দেখতে |

## <a name="c-development"></a>C: ডেভেলপমেন্ট

পরিবর্তন করতে করতে একটি ফোল্ডার থেকে Tokenomics চালাতে:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

বিস্তারিত [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/bn/CONTRIBUTING.md)-এ।

## <a name="updating"></a>আপডেট

আপনি নিজে যে মার্কেটপ্লেস যোগ করেছেন, সেগুলোর প্লাগইন Claude Code ততক্ষণ আপডেট করে না যতক্ষণ না সেই মার্কেটপ্লেসের জন্য অটো-আপডেট চালু থাকে, তাই কোনো ইনস্টল পুরোনো সংস্করণে আটকে থাকতে পারে। আপডেট স্ক্রিপ্ট কম্পিউটারের প্রতিটি Tokenomics ইনস্টলকে সর্বশেষ সংস্করণে নিয়ে আসে: user ইনস্টল, এবং নিজ নিজ ফোল্ডারে project বা local ইনস্টল। এটি শুধু Claude Code-এর নিজস্ব প্লাগইন কমান্ড চালায় (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) এবং কিছু আপডেট না হলে তা স্পষ্ট করে জানায়, যেমন অফলাইনে। Windows-এ এটি ডেস্কটপ অ্যাপের সঙ্গে আসা Claude Code-এর কপিও খুঁজে নেয়; macOS ও Linux-এ এর জন্য `claude` কমান্ড লাগে।

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS ও Linux (`claude` কমান্ড লাগে):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

আগে পড়ে নিতে চান? [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) বা [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh) ডাউনলোড করুন, দেখে নিন, এবং পুরো পাথ দিয়ে চালান, যেমন `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` বা `sh ~/Downloads/update.sh`। তারপর Claude অ্যাপ রিস্টার্ট করুন বা নতুন সেশন শুরু করুন; বার তার সংস্করণ দিয়ে শুরু হয়।

0.11.0-এর আগের কোনো ইনস্টল (প্লাগইন `tokenomics`, মার্কেটপ্লেস `tokenomics`) জায়গায় থেকেই আপডেট করা যায় না; স্ক্রিপ্ট এটি চিনে নেয় এবং এর বদলে বসানোর তিনটি কমান্ড দেখায়।

স্ক্রিপ্ট ছাড়াই ভবিষ্যতের সংস্করণ পেতে, Claude Code-এর প্লাগইন ম্যানেজারে `rheinwolf` মার্কেটপ্লেসের জন্য অটো-আপডেট চালু করুন (*Turn on auto-update*, টার্মিনাল সেশনে `/plugin` → Marketplaces-এর নিচে), যেখানে আপনার Claude Code এটি দেয়।

স্ক্রিপ্ট ছাড়া: ডেস্কটপ অ্যাপে **+** → **Plugins** দিয়ে; টার্মিনালে এগুলো দিয়ে

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>ইনস্টলের পরে

- একবার `/tokenomics-setup` চালান। আপনার পছন্দগুলো সংরক্ষিত হয় এবং প্রতিটি সেশন ও প্রজেক্টে প্রযোজ্য হয়। ততক্ষণ সবকিছু দৃশ্যমান থাকে এবং শুধু USD দেখানো হয়।
- Claude Code-এর প্লাগইন ব্যবস্থাপনায় আপনি যেকোনো সময় Tokenomics বন্ধ করতে পারেন, আলাদা আলাদা প্রজেক্টের জন্যও।
- আপডেট করতে [আপডেট](#updating) দেখুন। বার সবসময় তার সংস্করণ দিয়ে শুরু হয় (`Tokenomics x.y.z`)। সব সংস্করণ: [Releases](https://github.com/Rheinwolf/tokenomics/releases)।

## <a name="common-problems"></a>সাধারণ সমস্যা

| সমস্যা | কারণ ও সমাধান |
|---|---|
| *"claude" is not recognized* / *command not found* | টার্মিনাল টুল ইনস্টল করা নেই। [A](#a-desktop-app) ব্যবহার করুন, অথবা সেটআপ গাইড দেখে এটি ইনস্টল করুন। |
| ডেস্কটপ অ্যাপে `/plugin` কিছুই করে না বা "not available" দেখায় | ডেস্কটপ অ্যাপে `/plugin` কমান্ড নেই। **+** মেনু ব্যবহার করুন ([A](#a-desktop-app))। |
| স্কোপের প্রশ্ন আসেনি | সম্ভবত আপনি ডেস্কটপ অ্যাপে ইনস্টল করেছেন, বা শুধু মার্কেটপ্লেস যোগ করেছেন। **+** → **Plugins**-এর নিচে `tokenomics-bar` ইনস্টল করা হিসেবে দেখাচ্ছে কিনা দেখুন। |
| বার শুধু একটি প্রজেক্টে দেখা যায় | এটি **project** বা **local** স্কোপে ইনস্টল করা হয়েছিল। **user** দিয়ে আবার ইনস্টল করুন। |
| ইনস্টল করা আছে, কিন্তু বার নেই | [[সমস্যা সমাধান|Troubleshooting-bn]] দেখুন। |

## <a name="uninstalling"></a>আনইনস্টল

Claude Code-এর প্লাগইন ব্যবস্থাপনায় `tokenomics-bar` সরিয়ে দিন। Claude Code-এর লোকাল প্লাগইন স্টোরে আপনার সংরক্ষিত সেটআপ পছন্দগুলো ছাড়া আর কিছুই থেকে যায় না।
