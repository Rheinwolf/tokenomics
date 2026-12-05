<!-- translation: Installation ddf8a98085f0293e -->
# Installation

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · **Français** · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](Installation) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](Translations-fr#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Quelle méthode vous convient ?

| Vous utilisez Claude Code … | Installez-le ainsi |
|---|---|
| uniquement dans l'**application de bureau Claude** (onglet Code) | [A : application de bureau](#a-desktop-app) |
| dans un **terminal** (la commande `claude`) | [B : terminal](#b-terminal), choisissez la portée **user** |
| dans **les deux** | B avec la portée **user** couvre les deux, ou A dans l'application |
| pour un **projet d'équipe**, afin que tout le dépôt l'ait | [B](#b-terminal) avec la portée **project** |
| pour **travailler sur Tokenomics lui-même** | [C : développement](#c-development) |

Pas sûr ? Ouvrez PowerShell (Windows) ou Terminal (macOS/Linux) et tapez `claude --version`. S'il affiche une version, vous avez l'outil du terminal et pouvez utiliser B. S'il répond *not recognized* ou *command not found*, utilisez A.

## <a name="a-desktop-app"></a>A : Application de bureau

L'application de bureau n'a pas de commande `/plugin` et n'a pas besoin de terminal.

1. Cliquez sur **+** à côté du champ de saisie.
2. Choisissez **Plugins** → **Add marketplace** et saisissez `Rheinwolf/tokenomics`.
3. Cliquez sur **Install** (ou **Add plugin**) à côté de `tokenomics-bar`.
4. Tapez `/tokenomics-setup` pour choisir ce que la barre affiche.

## <a name="b-terminal"></a>B : Terminal

Il faut l'outil en ligne de commande de Claude Code (`claude`). Pour l'installer, suivez le [guide d'installation d'Anthropic](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C : Développement

Pour lancer Tokenomics depuis un dossier pendant que vous le modifiez :

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Détails dans [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/fr/CONTRIBUTING.md).

## <a name="updating"></a>Mise à jour

Claude Code ne met pas à jour les plugins des marketplaces que vous avez ajoutées vous-même, sauf si la mise à jour automatique est activée pour cette marketplace ; une installation peut donc rester sur une ancienne version. Le script de mise à jour amène chaque installation de Tokenomics de l'ordinateur à la dernière version : l'installation utilisateur, et les installations de projet ou locales dans leurs propres dossiers. Il n'exécute que les commandes de plugins de Claude Code lui-même (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) et dit clairement quand quelque chose n'a pas pu être mis à jour, par exemple hors ligne. Sous Windows, il trouve aussi la copie de Claude Code fournie avec l'application de bureau ; sous macOS et Linux, il a besoin de la commande `claude`.

Windows (PowerShell) :

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS et Linux (nécessite la commande `claude`) :

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Vous préférez le lire d'abord ? Téléchargez [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) ou [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), lisez-le et lancez-le avec son chemin complet, par ex. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` ou `sh ~/Downloads/update.sh`. Redémarrez ensuite l'application Claude ou ouvrez une nouvelle session ; la barre commence par sa version.

Une installation antérieure à 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) ne peut pas être mise à jour sur place ; le script la reconnaît et affiche les trois commandes qui la remplacent.

Pour recevoir les futures versions sans le script, activez la mise à jour automatique de la marketplace `rheinwolf` dans le gestionnaire de plugins de Claude Code (*Turn on auto-update*, sous `/plugin` → Marketplaces dans une session de terminal), si votre Claude Code le propose.

Sans le script : dans l'application de bureau via **+** → **Plugins** ; dans un terminal avec

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Après l'installation

- Lancez `/tokenomics-setup` une fois. Vos choix sont enregistrés et s'appliquent dans chaque session et chaque projet. D'ici là, tout est visible et seul l'USD est affiché.
- Vous pouvez désactiver Tokenomics à tout moment dans la gestion des plugins de Claude Code, y compris pour certains projets.
- Pour mettre à jour, voir [Mise à jour](#updating). La barre commence toujours par sa version (`Tokenomics x.y.z`). Toutes les versions : [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Problèmes fréquents

| Problème | Cause et solution |
|---|---|
| *"claude" is not recognized* / *command not found* | L'outil du terminal n'est pas installé. Utilisez [A](#a-desktop-app), ou installez-le via le guide d'installation. |
| `/plugin` ne fait rien ou indique « not available » dans l'application de bureau | L'application de bureau n'a pas de commande `/plugin`. Utilisez le menu **+** ([A](#a-desktop-app)). |
| Aucune question sur la portée n'est apparue | Vous avez probablement installé dans l'application de bureau, ou seulement ajouté la marketplace. Vérifiez que `tokenomics-bar` apparaît comme installé sous **+** → **Plugins**. |
| La barre ne s'affiche que dans un projet | Elle a été installée avec la portée **project** ou **local**. Réinstallez avec **user**. |
| Installé, mais pas de barre | Voir [[Dépannage|Troubleshooting-fr]]. |

## <a name="uninstalling"></a>Désinstallation

Supprimez `tokenomics-bar` dans la gestion des plugins de Claude Code. Rien ne reste, sauf vos choix de configuration enregistrés dans le stockage local des plugins de Claude Code.
