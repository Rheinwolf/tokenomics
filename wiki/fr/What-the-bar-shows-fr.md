<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>Ce que montre la barre

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · **Français** · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](What-the-bar-shows) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](Translations-fr#documentation-and-wiki).

De gauche à droite :

| Segment | Exemple | Remarques |
|---|---|---|
| Nom et version | `Tokenomics 0.29.0` | toujours en premier |
| Durée de la session | `1h30m` | depuis le début de la session (une session reprise compte depuis son premier démarrage) |
| Coût ou valeur | `API value this session: $4.37` | voir [[Le chiffre du coût|The-cost-figure-fr]] |
| Limite de 5 heures | `5h limit 41% · resets in 1h59m` | abonnements uniquement |
| Limite de 7 jours | `7d limit 17% · resets in 3d11h` | abonnements uniquement |
| Contexte | `context 38%` | à quel point la fenêtre de contexte du modèle est remplie |
| Modèle | `Opus 5.5` | avec la **limite hebdomadaire Fable** activée et Fable comme modèle : `Fable 5.2 · 7d limit 42% · resets in 3d11h`, aux couleurs du [[feu tricolore|Traffic-light-fr]] ; tout autre modèle n'affiche que son nom |
| Projet et git | `my-project · main ✗` | nom du dossier, branche, `✗` = modifications non commitées |
| Lignes | `+120 / −30 lines` | lignes non commitées par rapport au dernier commit ; par fichier dans le panneau des modifications (`/tokenomics-changes`) |
| Coût par ligne | `$0.02 / line` | coût de la session divisé par les lignes modifiées ; juste pour s'amuser, pas une mesure de qualité |
| Aujourd'hui | `today $12.40` | ce que toutes les sessions de cet ordinateur ont ajouté aujourd'hui (coût ou valeur API) ; affiché quand cela diffère du coût de cette session. Une session qui passe minuit n'ajoute que ce qui vient après |

Les limites et le contexte utilisent le [[feu tricolore|Traffic-light-fr]]. Avec une alerte de coût définie dans la [[configuration|Setup-fr]], le coût aussi : `△` au premier montant, `▲` au second.

Avec l'**avis de limite** activé, un court avis comme `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` apparaît une fois quand une limite dépasse 75 %, puis seulement après la réinitialisation de cette limite. Avec la limite hebdomadaire Fable activée, il indique `▲ Fable 7d limit 78%`.

**Rien n'est deviné.** Si Claude Code ne fournit pas une valeur (par exemple les limites avec la facturation API, ou le contexte avant la première réponse), ce segment est simplement omis.
