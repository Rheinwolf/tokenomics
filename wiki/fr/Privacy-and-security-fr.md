<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Confidentialité et sécurité

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · **Français** · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](Privacy-and-security) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](Translations-fr#documentation-and-wiki).

**Tokenomics n'envoie rien vous concernant nulle part.** Aucune télémétrie. Par défaut, aucune requête réseau.

## <a name="the-two-network-requests-both-opt-in"></a>Les deux requêtes réseau (toutes deux sur option)

### <a name="daily-ecb-rate"></a>Taux BCE quotidien

Uniquement si vous choisissez *Taux BCE quotidien* dans `/tokenomics-setup` : au plus une fois par jour, Tokenomics télécharge les taux de référence publics de la Banque centrale européenne depuis `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Pas de compte, pas de clé, aucune donnée vous concernant dans la requête (le serveur de la BCE voit votre adresse IP, comme pour n'importe quel site web). Le résultat est mis en cache pour la journée. Un téléchargement qui échoue (pas d'internet, ou une devise que la BCE ne publie pas) compte aussi comme la requête du jour. Avec un taux fixe ou l'USD seul, aucune requête n'est faite.

### <a name="fable-weekly-limit"></a>Limite hebdomadaire Fable

Uniquement si vous répondez *Oui* à la limite hebdomadaire Fable dans `/tokenomics-setup`. Claude Code ne transmet pas cette limite aux plugins, donc Tokenomics la demande à Anthropic avec la même requête en lecture seule que Claude Code fait pour `/usage` : `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- Claude Code ajoute lui-même votre connexion à la requête. Tokenomics ne détient qu'un identifiant opaque et ne voit jamais votre jeton.
- La requête ne contient rien sur votre travail. De la réponse, seule la ligne Fable (pourcentage et heure de réinitialisation) est conservée.
- Seulement tant que Fable est le modèle et que le modèle est affiché (limites et modèle activés, pas en mode compact), uniquement avec un abonnement Claude (où Claude Code indique les limites 5h/7d) avec une connexion bearer.
- Seulement après un tour terminé, au début de la session ou quand vous terminez `/tokenomics-setup` par *Oui* (si le minuteur le permet), jamais quand vous êtes inactif. Toutes les sessions partagent un minuteur de 5 minutes, il y a donc au plus environ une requête toutes les 5 minutes. Une requête échouée n'est pas répétée plus tôt.
- La désactiver dans une session l'arrête dans toutes ; une réponse qui arrive après est jetée.
- Avec `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` défini, Claude Code refuse la requête.

## <a name="what-it-reads"></a>Ce qu'il lit

- Les chiffres de la session depuis l'interface de plugins de Claude Code : coût, limites, contexte, heure de début, modèle, dossier du projet
- Vos messages récents du chat, **seulement pendant `/tokenomics-setup`**, pour deviner votre langue ; comptés en local, jamais stockés ni envoyés
- Si vous avez activé la limite hebdomadaire Fable : la réponse d'utilisation d'Anthropic, dont seule la ligne Fable est conservée

## <a name="the-only-program-it-runs"></a>Le seul programme qu'il exécute

`git`, avec trois commandes fixes en lecture seule dans le dossier de votre projet (délai maximal de 5 secondes) :

| Commande | Pour |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | le nom de la branche |
| `git status --porcelain --untracked-files=all` | le `✗` des modifications non commitées, les nouveaux fichiers pour le panneau des modifications |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Chacune commence par `git -c core.quotePath=false -c core.fsmonitor=false` : les noms de fichiers avec des lettres non anglaises s'affichent tels quels, et git ne lance aucun programme auxiliaire que la configuration git propre à un dépôt pourrait désigner.

Elles ne modifient rien et ne contactent aucun serveur. Répondez *Non* à projet + git dans `/tokenomics-setup` et gardez le panneau des modifications fermé, et aucune ne s'exécute.

## <a name="what-it-stores"></a>Ce qu'il enregistre

Dans le stockage local des plugins de Claude Code, uniquement sur votre ordinateur :

- vos choix de configuration
- les coûts des sessions du jour pour le total quotidien : deux nombres par session (ce qu'elle a ajouté aujourd'hui et son total jusqu'ici), indexés par son heure de début, conservés jusqu'au lendemain
- les périodes de limite déjà signalées, pour que l'avis de limite n'apparaisse qu'une fois
- si vous l'avez activé, le taux BCE du jour pour votre devise
- si vous l'avez activée, la dernière lecture hebdomadaire Fable (pourcentage et heure de réinitialisation), et l'heure de la dernière requête Fable (le minuteur partagé de 5 minutes), supprimées quand vous la désactivez

## <a name="reporting-a-security-problem"></a>Signaler un problème de sécurité

En privé, via l'[onglet Security](https://github.com/Rheinwolf/tokenomics/security) du dépôt → **Report a vulnerability**. Détails dans [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/fr/SECURITY.md).
