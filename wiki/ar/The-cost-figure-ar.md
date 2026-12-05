<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>رقم التكلفة

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · **العربية** · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> تُرجمت هذه الصفحة من الإنجليزية بمساعدة الذكاء الاصطناعي. [النسخة الإنجليزية](The-cost-figure) هي المرجع؛ وإذا اختلفت الترجمة عنها فالنص الإنجليزي هو المعتمد. نرحّب كثيرًا بالتحسينات: [كيف تساعد](Translations-ar#documentation-and-wiki).

يحسب Claude Code دائمًا كم تكلّف الجلسة بأسعار قائمة API، حتى مع الاشتراك. يعرض Tokenomics هذا الرقم ويضع عليه تسمية بحسب طريقة دفعك.

## <a name="on-a-subscription"></a>مع الاشتراك

```
API value this session: $4.37 · covered by subscription
```

يعرف Tokenomics أنك مشترك لأن Claude Code يبلّغ عن حدود الخمس ساعات أو السبعة أيام.

الرقم هو ما **كانت** ستكلّفه هذه الجلسة بأسعار قائمة API. و**لا** تصدر به فاتورة. لا يُطرح منه سعر خطتك، ويخص هذه الجلسة فقط، لذا فهو **ليس توفيرًا**.

## <a name="on-api-billing"></a>مع فوترة API

```
API cost this session: $4.37
```

تقدير من جهة العميل بأسعار القائمة. فاتورتك هي المرجع النهائي.

## <a name="a-trailing-"></a>علامة `*` في النهاية

`$4.37*` تعني أن نموذجًا بلا سعر معروف حُسب بأسعار نموذج آخر.

## <a name="second-currency"></a>عملة ثانية

إذا ضبطت واحدة في [[الإعداد|Setup-ar]]، تستخدم القيمة المحوَّلة سعرك الثابت، أو، إذا اخترت ذلك، السعر المرجعي اليومي للبنك المركزي الأوروبي.

اكتب `/tokenomics-explain` لرؤية هذا الشرح داخل Claude Code، بلغة الإعداد لديك.
