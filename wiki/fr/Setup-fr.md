<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>Configuration

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · **Français** · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](Setup) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](Translations-fr#documentation-and-wiki).

```
/tokenomics-setup
```

La configuration se déroule dans la boîte de dialogue de questions de Claude Code, une question à la fois, chacune avec une courte explication. Vous pouvez annuler à n'importe quelle question ; rien ne change alors.

## <a name="language"></a>Langue

*Which language do you speak?* English est toujours proposé. La deuxième option est la langue que Tokenomics détecte dans vos messages récents, par ex. `Français (detected)`. Vous pouvez aussi taper n'importe quelle langue sous **Other**, en anglais ou dans votre langue : `French`, `Français` et `I speak French` fonctionnent tous.

Les textes de configuration et d'explication existent en English, Deutsch, Français, Español, Italiano, Polski, Nederlands et Português. Les autres langues basculent sur l'anglais. Voir [[Traductions|Translations-fr]].

## <a name="one-question-per-item"></a>Une question par élément

Chaque élément est demandé séparément, avec un exemple, et on y répond par **Oui** ou **Non** :

| Élément | Exemple | Remarque |
|---|---|---|
| Limites d'utilisation | `5h limit 41%` | limites de 5 heures et de 7 jours, abonnements uniquement, couleurs du [[feu tricolore|Traffic-light-fr]] |
| Heures de réinitialisation | `resets in 1h59m` | affichées après chaque limite |
| Contexte | `context 38%` | à quel point la fenêtre de contexte est remplie |
| Modèle | `Opus 5.5` | |
| Projet + git | `my-project · main ✗` | exécute localement trois commandes git en lecture seule ; *Non* n'en exécute aucune |
| Lignes modifiées | `+120 / −30 lines` | demandé seulement si projet + git est *Oui* |
| Coût par ligne | `$0.02 / line` | demandé seulement si lignes modifiées est *Oui* |
| Total du jour | `today $12.40` | toutes les sessions du jour sur cet ordinateur, enregistré en local |
| Durée de la session | `1h30m` | |

Le chiffre du coût est toujours affiché. Pour changer une seule réponse plus tard, relancez simplement la configuration.

## <a name="cost-warning"></a>Alerte de coût

Le coût passe au jaune `△` au premier montant et au rouge `▲` au second, en USD. Choisissez `$10 / $25`, **Pas d'avertissement**, ou tapez les vôtres sous **Other** : `5/20`, `$5 - $20` ou un seul montant comme `8` (jaune seulement).

## <a name="limit-notice"></a>Avis de limite

*Oui* affiche un court avis quand une limite de 5h, de 7d ou hebdomadaire Fable dépasse 75 %, une fois par limite et par période de réinitialisation. Demandé seulement si les limites d'utilisation sont affichées.

## <a name="fable-weekly-limit"></a>Limite hebdomadaire Fable

*Oui* affiche votre limite hebdomadaire Fable après le nom du modèle, par ex. `Fable 5.2 · 7d limit 42%`, uniquement tant que Fable est le modèle. Claude Code ne transmet pas cette limite aux plugins, donc Tokenomics la demande à Anthropic : la même requête que fait `/usage`, au plus environ toutes les 5 minutes, uniquement avec un abonnement Claude et pas en mode compact, avec votre connexion ajoutée par Claude Code (Tokenomics ne voit jamais le jeton). Voir [[Confidentialité et sécurité|Privacy-and-security-fr]]. Demandé seulement si les limites et le modèle sont affichés ; toute réponse autre qu'un *Oui* explicite la laisse désactivée.

## <a name="second-currency"></a>Deuxième devise

Les dollars restent toujours. Vous pouvez ajouter EUR, GBP, CHF ou tout code de devise que vous tapez.

## <a name="rate"></a>Taux

Deux choix :

- **Taux BCE quotidien (Internet)** : sur option. Une fois par jour, Tokenomics télécharge les taux de référence publics de la Banque centrale européenne (environ 30 devises). La barre affiche la date : `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Voir [[Confidentialité et sécurité|Privacy-and-security-fr]].
- **Taux fixe** : tapez sous **Other** combien vaut 1 USD dans votre devise, par ex. `0.92`. Aucun accès à internet. La barre affiche le taux : `$4.37 (≈ 4.02 EUR @ 0.92)`.

Si la BCE n'a pas de taux pour votre devise, ou si vous êtes hors ligne, la valeur convertie est omise (le dernier taux connu de la journée est conservé).

## <a name="quick-switch"></a>Bascule rapide

`/tokenomics` alterne entre une barre **compacte** (coût, limites et contexte, sans heures de réinitialisation) et **votre propre sélection** issue de la configuration.

## <a name="saved-for-every-session"></a>Enregistré pour chaque session

Vos choix sont stockés dans le stockage local des plugins de Claude Code et s'appliquent à chaque session. `/tokenomics-reset` revient aux valeurs par défaut (tout visible, USD seulement, pas d'alerte de coût, avis de limite activé, pas de limite hebdomadaire Fable) et garde votre langue.
