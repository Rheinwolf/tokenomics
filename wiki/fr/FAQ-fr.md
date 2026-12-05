<!-- translation: FAQ 32a4ad001c5b3d21 -->
# FAQ

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · **Français** · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · [Italiano](FAQ-it) · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](FAQ) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](Translations-fr#documentation-and-wiki).

**Tokenomics coûte-t-il quelque chose ?**
Non. Il est gratuit et open source sous licence MIT, et il ne fait aucun appel de modèle de lui-même.

**La « API value » est-elle de l'argent économisé ?**
Non. C'est ce que la session coûterait aux prix catalogue de l'API ; le prix de votre forfait n'est pas déduit. Voir [[Le chiffre du coût|The-cost-figure-fr]].

**Pourquoi la barre est-elle en anglais ?**
Pour qu'elle se lise de la même façon pour tout le monde et reste courte. La configuration, `/tokenomics-explain`, la documentation et ce wiki sont traduits ; voir [[Traductions|Translations-fr]].

**Tokenomics est-il dans le répertoire officiel des plugins d'Anthropic ?**
Pas encore. Le répertoire n'accepte pour l'instant les plugins avec leur propre code (mods) que d'organisations vérifiées. Tokenomics s'installe donc depuis sa propre marketplace GitHub, voir [[Installation|Installation-fr]].

**Tokenomics pourrait-il être une simple skill ?**
Non. Une skill est un ensemble d'instructions textuelles pour Claude. Elle ne peut pas dessiner une barre permanente, et Claude lui-même ne voit ni le coût ni les limites de la session. Seul du code qui s'exécute dans Claude Code le peut.

**Est-ce que cela ralentit Claude Code ?**
Aucun effet notable. Il lit des chiffres dont Claude Code dispose déjà et exécute trois courtes commandes git au début de la session et après chaque tour.

**Pourquoi le nom tokenomics-bar ?**
Le nom `tokenomics` était déjà utilisé par un autre plugin. La barre et les commandes s'appellent toujours Tokenomics.
