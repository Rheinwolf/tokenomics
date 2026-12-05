<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Dépannage

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · **Français** · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](Troubleshooting) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](Translations-fr#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>La barre ne s'affiche pas

- Vérifiez que `tokenomics-bar` est installé et activé dans la gestion des plugins de Claude Code.
- Cherchez dans le chat une **ligne grise** qui commence par `tokenomics-bar`, par exemple `reload failed: …` ou `hooks module did not load: …`. Elle nomme le problème. Collez-la dans un [rapport de bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- La barre se masque tant que Claude Code ne fournit encore aucun chiffre. Envoyez un message et elle apparaît.
- Si la bande au-dessus du champ de saisie est repliée, dépliez-la.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>La barre a disparu après une mise à jour de Claude Code

Tokenomics repose sur l'interface de mods de Claude Code, que Claude Code présente comme un accès anticipé (Early Access) : elle peut changer d'une version de Claude Code à l'autre sans préavis. Si la barre a disparu juste après une mise à jour :

- Cherchez la **ligne grise** décrite ci-dessus et collez-la dans un [rapport de bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose), avec votre version de Claude Code.
- Mettez Tokenomics à jour (voir [[Installation|Installation-fr]]) ; un correctif est peut-être déjà sorti.

## <a name="a-command-is-missing-from-the--list"></a>Une commande manque dans la liste `/`

Claude Code lit la liste des commandes au démarrage d'une session. Ouvrez une nouvelle session. D'ici là, les mêmes fonctions marchent avec une espace : `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>Pas de limites 5h / 7d

Les limites n'existent qu'avec un abonnement, et seulement après la première réponse d'une session. Avec la facturation API, elles sont omises volontairement.

## <a name="no-project-or-branch"></a>Pas de projet ni de branche

Le dossier n'est pas un dépôt git, git n'est pas installé, ou vous avez répondu *Non* à projet + git dans `/tokenomics-setup`.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git est absent, lent, ou le dossier est inhabituel

Tokenomics n'attend jamais git et n'affiche jamais d'erreur à son sujet :

- **Git non installé** ou le dossier n'est pas un dépôt : le projet, la branche et les lignes modifiées sont simplement omis. Le reste de la barre fonctionne normalement.
- **Git est lent** (très gros dépôts) : chaque commande git est arrêtée au bout de 5 secondes. La branche et les lignes modifiées sont alors omises jusqu'à la prochaine actualisation, qui réessaie.
- **Sortie inhabituelle** (lignes tronquées, noms de fichiers étranges) : les lignes que Tokenomics ne peut pas lire sont ignorées, jamais devinées. Les noms de fichiers avec trémas ou autres lettres non anglaises s'affichent tels quels.

## <a name="offline-or-the-ecb-is-unreachable"></a>Hors ligne ou BCE injoignable

Avec le taux BCE quotidien activé, Tokenomics interroge la BCE au plus une fois par jour. Si ce téléchargement échoue, la valeur convertie garde le dernier taux connu ; s'il n'y en a aucun, seuls les dollars sont affichés. Rien ne bloque la barre. Le prochain essai a lieu le lendemain, ou immédiatement quand vous relancez `/tokenomics-setup`.

La BCE publie environ 30 devises. Pour une devise qu'elle ne publie pas, la configuration le signale à la fin ; choisissez plutôt un taux fixe.

## <a name="odd-numbers-from-claude-code"></a>Chiffres étranges venant de Claude Code

Les chiffres négatifs, manquants ou invalides sont masqués, jamais affichés comme `NaN` ou `-1%`. Les limites au-delà de 100 % restent rouges avec `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>Le coût diffère de ma facture

Le chiffre est une estimation côté client aux prix catalogue. Voir [[Le chiffre du coût|The-cost-figure-fr]].

## <a name="other-chats-still-show-an-old-version"></a>D'autres chats affichent encore une ancienne version

Claude Code ne met pas à jour les plugins des marketplaces que vous avez ajoutées, sauf si la mise à jour automatique est activée pour elles. Lancez le script de mise à jour, une ligne dans PowerShell ou un terminal, depuis [Installation → Mise à jour](Installation-fr#updating), puis redémarrez l'application Claude ou ouvrez une nouvelle session. La barre commence par sa version, vous voyez donc laquelle tourne.

## <a name="my-setup-was-reset-after-an-update"></a>Ma configuration a été réinitialisée après une mise à jour

La version 0.11.0 a changé le nom d'installation en `tokenomics-bar`, les choix enregistrés sont donc repartis de zéro une fois. Relancez `/tokenomics-setup`.
