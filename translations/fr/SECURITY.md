<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Politique de sécurité

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · **Français** · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](../../SECURITY.md) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Versions prises en charge

Seule la dernière version reçoit des correctifs de sécurité. Merci de mettre à jour avant de signaler (voir *Mise à jour* dans le README).

| Version | Prise en charge |
|---|---|
| la dernière version | ✅ |
| les plus anciennes | ❌ |

## <a name="reporting-a-vulnerability"></a>Signaler une vulnérabilité

**Merci de ne pas ouvrir d'issue publique pour des problèmes de sécurité.**

Signalez-le plutôt en privé via GitHub :

1. Ouvrez l'[onglet Security](https://github.com/Rheinwolf/tokenomics/security) de ce dépôt.
2. Cliquez sur **Report a vulnerability**.
3. Décrivez ce que vous avez trouvé, comment le reproduire et quelle version vous utilisiez.

Seuls vous et le mainteneur pouvez voir le signalement. Tokenomics est un projet personnel maintenu par une seule personne, les réponses se font donc au mieux : généralement sous une semaine. Une fois un correctif publié, vous serez remercié dans les notes de version, sauf si vous préférez que non.

## <a name="what-counts-as-a-security-issue"></a>Ce qui compte comme problème de sécurité

Par exemple :

- Tokenomics qui envoie la moindre donnée vous concernant où que ce soit (il est conçu pour ne rien envoyer)
- Tokenomics qui fait une requête réseau autre que le téléchargement quotidien BCE sur option et la requête de limite hebdomadaire Fable sur option, ou qui en fait une sans que vous l'ayez choisie
- Tokenomics qui exécute autre chose que les trois commandes git documentées en lecture seule
- Tokenomics qui lit des données au-delà de ce que liste le README, ou qui les enregistre
- Un moyen de faire exécuter à Tokenomics du code ou des commandes fournis par quelqu'un d'autre

Les problèmes d'affichage, les chiffres erronés ou les erreurs de traduction sont des bugs ordinaires : ouvrez une issue normale pour ceux-là.

## <a name="security-design"></a>Conception de la sécurité

Ce que fait et ne fait pas Tokenomics, pour que vous puissiez le vérifier vous-même dans `hooks/` :

- **Aucun accès réseau par défaut.** Aucune télémétrie. Deux requêtes existent, toutes deux sur option : les taux de référence quotidiens publics de la BCE (`ecb.europa.eu`), au plus une fois par jour (un téléchargement échoué compte aussi), sans aucune donnée vous concernant ; et la limite hebdomadaire Fable depuis le point d'accès d'utilisation d'Anthropic (`api.anthropic.com/api/oauth/usage`), au plus environ toutes les 5 minutes, seulement quand Fable est le modèle avec un abonnement Claude. Pour celle-ci, Claude Code ajoute lui-même votre connexion ; Tokenomics ne détient qu'un identifiant opaque, jamais le jeton, et n'envoie rien sur votre travail.
- **Un seul programme, en lecture seule.** Il n'exécute que `git`, avec trois commandes fixes en lecture seule (`rev-parse`, `status`, `diff --numstat`), localement dans le dossier du projet, avec un délai maximal de 5 secondes. Elles désactivent le moniteur de système de fichiers de git, les programmes de diff externes et les convertisseurs de texte, pour que la configuration git propre à un dépôt ne puisse pas leur faire lancer un autre programme. Avec *Non* pour projet + git dans `/tokenomics-setup` et le panneau des modifications fermé, il n'en exécute aucune.
- **Lecture minimale.** Les chiffres de la session depuis l'interface de plugins de Claude Code ; vos messages récents du chat seulement pendant `/tokenomics-setup`, pour deviner votre langue, jamais stockés ni envoyés ; si activé, la ligne Fable de la réponse d'utilisation d'Anthropic.
- **Stockage minimal.** Seulement vos choix de configuration, les coûts des sessions du jour (deux nombres par session, conservés jusqu'au lendemain) et les périodes de limite déjà signalées, et, si activés, le dernier taux BCE, la dernière lecture hebdomadaire Fable et l'heure de la dernière requête Fable (supprimée quand vous la désactivez), dans le stockage local des plugins de Claude Code.
- **Aucune dépendance.** Aucun paquet de npm ni d'ailleurs ; tout le code est dans ce dépôt.

Voir la section **Confidentialité** du [README](README.md) pour la liste complète.
