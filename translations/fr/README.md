<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Icône de Tokenomics">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · **Français** · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · [Italiano](../it/README.md) · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](../../README.md) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](CONTRIBUTING.md#the-documentation).

**Version 0.29.0** · Licence MIT · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-fr) · [Journal des modifications](../../CHANGELOG.md) · [Sécurité](SECURITY.md) · [Contribuer](CONTRIBUTING.md) · [Accessibilité](ACCESSIBILITY.md)

*Token + economics (jetons + économie) :* une barre calme et lisible au-dessus du champ de saisie de Claude Code (application de bureau et terminal) qui montre ce que coûte la session en cours et quelle part de vos limites elle utilise :

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Accès anticipé :** Tokenomics repose sur l'interface de mods de Claude Code, que Claude Code lui-même présente comme un accès anticipé (Early Access) : elle peut changer d'une version de Claude Code à l'autre sans préavis. Si la barre disparaît après une mise à jour de Claude Code, consultez [Dépannage](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-fr#the-bar-disappeared-after-a-claude-code-update) et merci de [le signaler](https://github.com/Rheinwolf/tokenomics/issues/new/choose).

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>Ce qu'elle affiche

| Segment | Exemple | Source |
|---|---|---|
| Coût / valeur API | `API cost this session: $4.37` | `$.session.usage().cost` |
| Limite de 5 heures + réinitialisation | `5h limit 41% · resets in 1h59m` | `rateLimits` (abonnement uniquement) |
| Limite de 7 jours + réinitialisation | `7d limit 17% · resets in 3d11h` | `rateLimits` (abonnement uniquement) |
| Remplissage du contexte | `context 38%` | `context.percent` |
| Modèle | `Opus 5.5` | `$.session.model()` |
| Limite hebdomadaire Fable | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | après le nom du modèle, uniquement quand Fable est le modèle ; sur option, d'après la réponse d'utilisation d'Anthropic (voir [Confidentialité](#privacy)) |
| Projet · branche · non commité | `LottoLabor · main ✗` | racine du projet + git |
| Lignes | `+120 / −30 lines` | git diff non commité par rapport à `HEAD` ; par fichier dans le [panneau des modifications](#changes-pane) |
| Coût par ligne | `$0.02 / line` | coût de la session ÷ lignes modifiées |
| Aujourd'hui | `today $12.40` | ce que toutes les sessions de cet ordinateur ont ajouté aujourd'hui ; affiché quand cela diffère du coût de cette session |
| Durée | `1h30m` | heure de début de la session |

Toute valeur que l'application ne fournit pas est simplement omise. Rien n'est deviné.

### <a name="traffic-light"></a>Feu tricolore
La couleur n'est jamais le seul signal, un symbole est toujours ajouté :

Les limites (5h / 7d, et la limite hebdomadaire Fable après le nom du modèle) et le contexte utilisent le même feu tricolore :

- jusqu'à 50 % : vert
- jusqu'à 75 % : jaune + `△`
- au-delà de 75 % : rouge + `▲`

Avec une **alerte de coût** définie dans `/tokenomics-setup`, le coût utilise les mêmes signaux : jaune `△` au premier montant, rouge `▲` au second. Un **avis de limite** apparaît une fois quand une limite dépasse 75 %.

## <a name="the-cost-figure"></a>Le chiffre du coût

Claude Code calcule toujours le coût d'une session aux prix catalogue de l'API, même avec un abonnement. Tokenomics détecte lui-même le mode de facturation :

- **Abonnement** (détecté parce que des données de limites 5h/7d sont présentes) :
  `API value this session: $4.37 · covered by subscription`
  C'est ce que la session *coûterait* aux prix de l'API. Ce n'est pas facturé, le prix de votre forfait n'est **pas** déduit, et cela ne concerne que cette session. Ce n'est donc pas une « économie ».
- **Facturation API :** `API cost this session: $4.37`
  Une estimation côté client. Votre facture fait foi.
- Un `*` final signifie qu'un modèle sans prix connu a été compté aux tarifs d'un autre modèle.

Tapez `/tokenomics-explain` pour retrouver cette explication dans l'application.

## <a name="install"></a>Installation

### <a name="which-way-is-right-for-you"></a>Quelle méthode vous convient ?

| Vous utilisez Claude Code … | Installez-le ainsi |
|---|---|
| uniquement dans l'**application de bureau Claude** (onglet Code) | [A : application de bureau](#a-desktop-app) |
| dans un **terminal** (la commande `claude`) | [B : terminal](#b-terminal), choisissez la portée **user** |
| dans **les deux** | B avec la portée **user** couvre les deux, ou A dans l'application |
| pour un **projet d'équipe**, afin que tout le dépôt l'ait | [B](#b-terminal) avec la portée **project** |
| pour **travailler sur Tokenomics lui-même** | [C : développement](#c-development) |

### <a name="a-desktop-app"></a>A : Application de bureau

L'application de bureau n'a pas de commande `/plugin` et n'a pas besoin de terminal :

1. Cliquez sur **+** à côté du champ de saisie.
2. Choisissez **Plugins** → **Add marketplace** et saisissez `Rheinwolf/tokenomics`.
3. Cliquez sur **Install** (ou **Add plugin**) à côté de `tokenomics-bar`.
4. Tapez `/tokenomics-setup` pour choisir ce que la barre affiche.

### <a name="b-terminal"></a>B : Terminal

Il faut l'outil en ligne de commande de Claude Code, c'est-à-dire la commande `claude`. Si votre terminal répond *"claude" is not recognized* (ou *command not found*), il n'est pas installé : utilisez [A](#a-desktop-app), ou installez-le d'abord en suivant le [guide d'installation d'Anthropic](https://code.claude.com/docs/en/setup).

Dans une session Claude Code dans le terminal :

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

ou directement depuis le shell (PowerShell, bash, zsh) :

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Répondez `y` pour ajouter la marketplace, puis choisissez une portée :

| Portée | Où la barre est active | Idéal pour |
|---|---|---|
| **User** (recommandé) | chaque session et chaque projet sur cet ordinateur, dans le terminal et dans l'onglet Code de l'application de bureau | vous-même |
| **Project** | uniquement dans ce projet, pour tous ceux qui utilisent le dépôt (enregistré dans les paramètres du projet) | les équipes |
| **Local** | uniquement dans ce projet, uniquement pour vous | l'essayer dans un projet |

### <a name="c-development"></a>C : Développement

Pour lancer Tokenomics depuis un dossier pendant que vous le modifiez, voir [CONTRIBUTING.md](CONTRIBUTING.md) :

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Mise à jour

Claude Code ne met pas à jour les plugins des marketplaces que vous avez ajoutées vous-même, sauf si la mise à jour automatique est activée pour cette marketplace ; une installation peut donc rester sur une ancienne version. Le script de mise à jour amène chaque installation de Tokenomics de l'ordinateur à la dernière version : l'installation utilisateur, et les installations de projet ou locales dans leurs propres dossiers. Il n'exécute que les commandes de plugins de Claude Code lui-même (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) et dit clairement quand quelque chose n'a pas pu être mis à jour, par exemple hors ligne. Sous Windows, il trouve aussi la copie de Claude Code fournie avec l'application de bureau ; sous macOS et Linux, il a besoin de la commande `claude`.

Windows (PowerShell) :

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS et Linux (nécessite la commande `claude`) :

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Vous préférez le lire d'abord ? Téléchargez [`update.ps1`](../../update.ps1) ou [`update.sh`](../../update.sh), lisez-le et lancez-le avec son chemin complet, par ex. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` ou `sh ~/Downloads/update.sh`. Redémarrez ensuite l'application Claude ou ouvrez une nouvelle session ; la barre commence par sa version.

Une installation antérieure à 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) ne peut pas être mise à jour sur place ; le script la reconnaît et affiche les trois commandes qui la remplacent.

Pour recevoir les futures versions sans le script, activez la mise à jour automatique de la marketplace `rheinwolf` dans le gestionnaire de plugins de Claude Code (*Turn on auto-update*, sous `/plugin` → Marketplaces dans une session de terminal), si votre Claude Code le propose.

Sans le script : dans l'application de bureau via **+** → **Plugins** ; dans un terminal avec

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Après l'installation

- Vos choix de configuration (langue, éléments affichés, devise) sont enregistrés une fois et s'appliquent dans chaque session et chaque projet.
- Vous pouvez désactiver Tokenomics à tout moment dans la gestion des plugins de Claude Code, y compris pour certains projets.
- Pour mettre à jour, voir [Mise à jour](#updating). La barre commence toujours par sa version, `Tokenomics x.y.z`.

Chaque version est aussi publiée sur GitHub Packages sous forme du paquet npm `@rheinwolf/tokenomics-bar` (voir *Packages* sur la page du dépôt), comme archive de cette version. Claude Code n'installe pas de plugins depuis cet endroit : utilisez l'une des méthodes ci-dessus.

## <a name="setup"></a>Configuration

Après l'installation, tapez :

```
/tokenomics-setup
```

Une courte configuration guidée s'ouvre dans la boîte de dialogue de questions de Claude et demande, étape par étape :

0. **Langue** : English est toujours proposé, ainsi que la langue détectée dans vos messages récents. Vous pouvez aussi taper n'importe quelle langue, en anglais ou dans votre langue ("French" ou "Français"). Les textes de configuration existent en English, Deutsch, Français, Español, Italiano, Polski, Nederlands et Português ; les autres langues basculent sur l'anglais.
1. **Une question par élément, chacune avec une courte explication**, à laquelle on répond par *Oui* ou *Non* :
   - limites d'utilisation (5h / 7d)
   - heures de réinitialisation (`resets in 1h59m`)
   - remplissage du contexte
   - modèle
   - projet + branche git
   - lignes modifiées (`+120 / −30 lines`), demandé seulement si projet + git est *Oui*
   - coût par ligne modifiée (`$0.02 / line`), demandé seulement si lignes modifiées est *Oui*
   - total du jour (`today $12.40`), toutes les sessions du jour sur cet ordinateur
   - durée de la session

   Le chiffre du coût est toujours affiché.
2. **Alerte de coût** : le coût passe au jaune `△` et au rouge `▲` à deux montants en USD. Suggestion `$10 / $25`, *Pas d'avertissement*, ou tapez les vôtres (par ex. `5/20`).
3. **Avis de limite** : un court avis quand une limite de 5h, de 7d ou hebdomadaire Fable dépasse 75 %, une fois par limite et par période de réinitialisation. Demandé seulement si les limites sont affichées.
4. **Limite hebdomadaire Fable** (sur option) : affiche `7d limit 42%` après le nom du modèle quand vous utilisez Fable. Nécessite une petite requête à Anthropic, voir [Confidentialité](#privacy). Demandé seulement si les limites et le modèle sont affichés ; seul un *Oui* explicite l'active.
5. **Deuxième devise** (facultative) : par ex. EUR, GBP, CHF ou tout code que vous tapez
6. **Taux** pour cette devise : soit un **taux fixe** que vous tapez (par ex. `0.92`), soit, sur option, le **taux de référence quotidien de la Banque centrale européenne** (une requête par jour vers ecb.europa.eu, voir [Confidentialité](#privacy)). Le taux ou `ECB <date>` s'affiche à côté de la valeur convertie.

Vos choix sont enregistrés et s'appliquent à chaque session. Tant que vous n'avez pas lancé la configuration, tout est visible et seul l'USD est affiché.

### <a name="commands"></a>Commandes

| Commande | Ce qu'elle fait |
|---|---|
| `/tokenomics-setup` | configuration guidée (aussi `/tokenomics setup`) |
| `/tokenomics` | bascule rapide : compacte (coût, limites, contexte) ↔ votre propre sélection |
| `/tokenomics compact` · `full` | passer en compact ou revenir à votre sélection |
| `/tokenomics-explain` | explique le chiffre du coût |
| `/tokenomics-changes` | ouvre ou ferme le [panneau des modifications](#changes-pane) |
| `/tokenomics-reset` | revient aux valeurs par défaut (garde votre langue de configuration) |

### <a name="changes-pane"></a>Panneau des modifications

`/tokenomics-changes` ouvre à côté du chat un panneau qui liste chaque fichier modifié depuis le dernier commit, avec les lignes ajoutées et supprimées par fichier, les nouveaux fichiers marqués `new` et le total en haut. Il se met à jour après chaque tour et se souvient s'il était ouvert. Relancez la commande pour le fermer.

## <a name="privacy"></a>Confidentialité

**Tokenomics n'envoie rien vous concernant nulle part** et n'a aucune télémétrie. Par défaut, il ne fait **aucune requête réseau** ; tout reste sur votre ordinateur.

Il y a deux exceptions, toutes deux **sur option**. La première : si vous choisissez *Taux BCE quotidien* dans `/tokenomics-setup`, Tokenomics télécharge au plus une fois par jour les taux de référence publics de la Banque centrale européenne depuis `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. C'est un simple téléchargement d'un fichier public : pas de compte, pas de clé, aucune donnée vous concernant dans la requête (le serveur de la BCE voit votre adresse IP, comme pour n'importe quel site web). Le résultat est mis en cache pour la journée dans le stockage local des plugins de Claude Code. Un téléchargement qui échoue (pas d'internet, ou une devise que la BCE ne publie pas) compte aussi comme la requête du jour ; le prochain essai a lieu le lendemain, ou quand vous relancez `/tokenomics-setup`. Avec un taux fixe ou l'USD seul, aucune requête n'est jamais faite. Si une valeur manque ou qu'un appel échoue, ce segment est masqué et l'application n'est jamais perturbée.

**Deuxième exception, également sur option :** si vous choisissez *Oui* pour la **limite hebdomadaire Fable** dans `/tokenomics-setup`, Tokenomics la demande à Anthropic, car Claude Code ne transmet pas cette limite aux plugins. C'est la même requête en lecture seule que Claude Code fait pour `/usage` : `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. Claude Code ajoute lui-même votre connexion à la requête ; Tokenomics ne détient qu'un identifiant opaque (`$.session.authorize()`) et ne voit jamais votre jeton. La requête ne contient rien sur votre travail, et seule la ligne Fable de la réponse est conservée. Une requête n'est faite que lorsque Fable est le modèle et que le modèle est affiché (limites et modèle activés, pas en mode compact), uniquement avec un abonnement Claude (où Claude Code indique les limites 5h/7d) avec une connexion bearer, et seulement après un tour terminé, au début de la session ou quand vous terminez `/tokenomics-setup` par *Oui* (si le minuteur le permet), jamais quand vous êtes inactif. Toutes les sessions partagent un minuteur de 5 minutes, il y a donc au plus environ une requête toutes les 5 minutes ; une requête échouée n'est pas répétée plus tôt. La désactiver dans une session l'arrête dans toutes, et une réponse qui arrive après la désactivation est jetée. Avec `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` défini, Claude Code refuse la requête.

### <a name="what-it-reads"></a>Ce qu'il lit

| Donnée | Pourquoi | Comment |
|---|---|---|
| Coût de la session, limites 5h/7d, remplissage du contexte, heure de début | les chiffres de la barre | `$.session.usage()`, en local dans Claude Code |
| Nom du modèle | le segment du modèle | `$.session.model()` |
| Limite hebdomadaire Fable (sur option) | `7d limit 42%` après le nom du modèle | la réponse d'utilisation d'Anthropic (`limits`, la ligne `weekly_scoped` de Fable), voir ci-dessus |
| Dossier du projet | son nom pour le segment du projet | `$.session.root()` |
| Branche git et modifications non commitées | le segment `project · branch ✗` et `+/− lines` | trois commandes git en lecture seule exécutées localement dans le dossier du projet, listées ci-dessous |
| Vos derniers messages du chat (texte seulement) | **seulement pendant `/tokenomics-setup`**, pour deviner votre langue pour l'option présélectionnée ; comptés en local, jamais stockés ni envoyés | `$.session.messages()` |

### <a name="programs-it-runs"></a>Programmes qu'il exécute

Tokenomics lance exactement un programme : **`git`**, et seulement ces trois commandes en lecture seule, écrites en texte fixe dans `hooks/register.ts` (fonction `refreshRepo`) :

| Commande | Pourquoi |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | le nom de la branche actuelle (par ex. `main`) |
| `git status --porcelain --untracked-files=all` | s'il y a des modifications non commitées (le `✗`), et les nouveaux fichiers pour le panneau des modifications |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | combien de lignes ont été ajoutées et supprimées, par fichier (`+120 / −30 lines` et le panneau des modifications) |

Chacune commence par `git -c core.quotePath=false -c core.fsmonitor=false`. Le premier réglage fait afficher par git les noms de fichiers avec trémas et autres lettres non anglaises tels quels. Le second, avec `--no-ext-diff` et `--no-textconv`, empêche git de lancer des programmes auxiliaires que la configuration git propre à un dépôt pourrait désigner.

- Elles s'exécutent dans le dossier du projet de la session en cours, au début de la session et après chaque tour, avec un délai maximal de 5 secondes.
- Elles ne font que lire. Elles ne modifient rien, ne contactent aucun serveur (pas de `fetch`, `pull` ni `push`) et leur sortie ne sert qu'à dessiner la barre.
- Si git n'est pas installé ou si le dossier n'est pas un dépôt git, le segment du projet affiche simplement le nom du dossier.
- Pour les éviter complètement, répondez *Non* à **projet + git** dans `/tokenomics-setup` et gardez le panneau des modifications fermé.

### <a name="what-it-stores"></a>Ce qu'il enregistre

Seulement vos choix de configuration (langue, éléments affichés, bascule compacte, alerte de coût, avis de limite, devise et taux, ouverture du panneau des modifications, limite hebdomadaire Fable activée ou non), les coûts des sessions du jour pour le total quotidien (deux nombres par session : ce qu'elle a ajouté aujourd'hui et son total jusqu'ici ; conservés jusqu'au lendemain), les périodes de limite déjà signalées, et, si vous l'avez activé, le taux BCE du jour pour votre devise et la dernière lecture hebdomadaire Fable (pourcentage et heure de réinitialisation) ; une fois activé, aussi l'heure de la dernière requête Fable avec un identifiant de réservation aléatoire (le minuteur partagé de 5 minutes), supprimé quand vous le désactivez. Le tout dans le stockage local des plugins de Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>Ce que fait chaque hook

| Hook | Ce qu'il fait |
|---|---|
| `session.start` | enregistre les cinq commandes `/tokenomics…`, charge votre configuration enregistrée, lit les infos git, récupère le taux BCE quotidien si vous l'avez activé, charge la dernière lecture hebdomadaire Fable et, si vous l'avez activé et que c'est le moment, en demande une nouvelle, rouvre le panneau des modifications s'il était ouvert |
| `command.run` | ne répond qu'aux cinq commandes `/tokenomics…` ; ne touche à aucune autre commande |
| `session.measure` | redessine la barre quand le coût, les limites ou le contexte changent |
| `turn.complete` | actualise les infos git (et, si activés, le taux BCE du jour et, au plus toutes les 5 minutes tant que Fable est le modèle, la limite hebdomadaire Fable) après chaque tour et redessine la barre |
| `ui.render` (`AbovePrompt`) | dessine la barre au-dessus du champ de saisie |
| `ui.render` (`Pane`) | dessine le panneau des modifications (`/tokenomics-changes`) |

Tokenomics n'utilise aucun autre plugin et n'appelle rien en dehors de l'interface de plugins de Claude Code.

Vous avez trouvé un problème de sécurité ? Merci de le signaler en privé, voir [SECURITY.md](SECURITY.md).

## <a name="development"></a>Développement

```
node --test "test/*.test.ts"
```

exécute toutes les vérifications de `test/` avec le lanceur de tests intégré de Node : le formateur sur des données d'exemple (abonnement, facturation API, valeurs manquantes, chemins Windows), les cas limites (sortie git cassée, NaN et valeurs négatives, limites au-delà de 100 %, noms Unicode, données BCE incomplètes), les traductions, une vérification de syntaxe et la vérification de version. GitHub Actions exécute la même chose sous Ubuntu et Windows à chaque push et pull request (voir `.github/workflows/ci.yml`).

## <a name="contributing"></a>Contribuer

Les rapports de bugs, les idées et les traductions sont les bienvenus : voir [CONTRIBUTING.md](CONTRIBUTING.md) et le [Code de conduite](CODE_OF_CONDUCT.md). Ce README, les autres documents et le wiki existent aussi dans 15 autres langues (les liens en haut) ; ils ont été traduits avec l'aide de l'IA, et l'anglais reste la version principale. La façon dont Tokenomics prend en compte le daltonisme et d'autres besoins est décrite dans [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Licence

MIT, voir [LICENSE](../../LICENSE).
