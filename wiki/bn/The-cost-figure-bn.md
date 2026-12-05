<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>খরচের সংখ্যা

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · **বাংলা** · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> এই পৃষ্ঠাটি AI-এর সাহায্যে ইংরেজি থেকে অনুবাদ করা হয়েছে। [ইংরেজি সংস্করণটিই](The-cost-figure) প্রামাণ্য; অনুবাদে কোনো পার্থক্য থাকলে ইংরেজি লেখাই প্রযোজ্য। উন্নতির পরামর্শ খুবই স্বাগত: [কীভাবে সাহায্য করবেন](Translations-bn#documentation-and-wiki)।

Claude Code সবসময় API তালিকা মূল্যে হিসাব করে একটি সেশনের খরচ কত, সাবস্ক্রিপশনেও। Tokenomics সেই সংখ্যাটি দেখায় এবং আপনি কীভাবে টাকা দেন সেই অনুযায়ী এর নাম দেয়।

## <a name="on-a-subscription"></a>সাবস্ক্রিপশনে

```
API value this session: $4.37 · covered by subscription
```

Tokenomics জানে যে আপনি সাবস্ক্রিপশনে আছেন, কারণ Claude Code ৫ ঘণ্টা বা ৭ দিনের সীমা জানায়।

সংখ্যাটি হলো API তালিকা মূল্যে এই সেশনের **যা খরচ হতো**। এর জন্য বিল **হয় না**। আপনার প্ল্যানের দাম বাদ দেওয়া হয় না, এবং সংখ্যাটি শুধু এই সেশনের, তাই এটি **কোনো সাশ্রয় নয়**।

## <a name="on-api-billing"></a>API বিলিংয়ে

```
API cost this session: $4.37
```

তালিকা মূল্যে ক্লায়েন্টের দিক থেকে একটি অনুমান। চূড়ান্ত প্রমাণ আপনার বিল।

## <a name="a-trailing-"></a>শেষে একটি `*`

`$4.37*` মানে, যে মডেলের দাম জানা ছিল না, তাকে অন্য একটি মডেলের হারে গোনা হয়েছে।

## <a name="second-currency"></a>দ্বিতীয় মুদ্রা

[[সেটআপ|Setup-bn]]-এ একটি সেট করলে, রূপান্তরিত মান আপনার নির্দিষ্ট হার ব্যবহার করে, অথবা আপনি অপ্ট-ইন করলে ইউরোপীয় কেন্দ্রীয় ব্যাংকের দৈনিক রেফারেন্স হার।

Claude Code-এর ভেতরে আপনার সেটআপ-ভাষায় এই ব্যাখ্যা পেতে `/tokenomics-explain` টাইপ করুন।
