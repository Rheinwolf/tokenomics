<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>Le chiffre du coût

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · **Français** · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](The-cost-figure) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](Translations-fr#documentation-and-wiki).

Claude Code calcule toujours ce que coûte une session aux prix catalogue de l'API, même avec un abonnement. Tokenomics affiche ce nombre et l'étiquette selon votre façon de payer.

## <a name="on-a-subscription"></a>Avec un abonnement

```
API value this session: $4.37 · covered by subscription
```

Tokenomics sait que vous avez un abonnement parce que Claude Code indique des limites de 5 heures ou de 7 jours.

Le chiffre correspond à ce que cette session **coûterait** aux prix catalogue de l'API. Il n'est **pas** facturé. Le prix de votre forfait n'est pas déduit, et le chiffre ne concerne que cette session : ce n'est donc **pas une économie**.

## <a name="on-api-billing"></a>Avec la facturation API

```
API cost this session: $4.37
```

Une estimation côté client aux prix catalogue. Votre facture fait foi.

## <a name="a-trailing-"></a>Un `*` final

`$4.37*` signifie qu'un modèle sans prix connu a été compté aux tarifs d'un autre modèle.

## <a name="second-currency"></a>Deuxième devise

Si vous en avez défini une dans la [[configuration|Setup-fr]], la valeur convertie utilise votre taux fixe ou, si vous l'avez activé, le taux de référence quotidien de la Banque centrale européenne.

Tapez `/tokenomics-explain` pour retrouver cette explication dans Claude Code, dans votre langue de configuration.
