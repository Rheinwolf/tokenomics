<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Accessibilité

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · **Français** · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](../../ACCESSIBILITY.md) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](CONTRIBUTING.md#the-documentation).

Tokenomics doit être lisible par tout le monde, y compris les personnes daltoniennes ou malvoyantes.

## <a name="what-we-do"></a>Ce que nous faisons

- **La couleur n'est jamais le seul signal.** Le jaune est toujours accompagné de `△`, le rouge de `▲`, et chaque valeur est aussi écrite en chiffres (`context 82%`). Le feu tricolore fonctionne avec un daltonisme rouge-vert.
- **Texte uniquement.** La barre est du texte brut dessiné par Claude Code lui-même ; elle suit donc votre thème Claude Code (clair ou sombre), la taille de police et tout zoom que vous utilisez.
- **Calme par défaut.** Seules les valeurs qui peuvent s'épuiser sont colorées ; tout le reste reste discret. Rien ne clignote ni ne bouge.
- **Quantité d'informations réglable.** `/tokenomics-setup` pose une question pour chaque élément, une à une, avec une explication, et `/tokenomics` passe à une barre compacte et revient.
- **Votre langue pour la configuration et l'aide.** `/tokenomics-setup` et `/tokenomics-explain` existent en 8 langues ; la configuration demande d'abord la langue et accepte n'importe quelle graphie de son nom. La documentation et le wiki existent en 16 langues, avec une barre des langues en haut de chaque page.
- **Clavier uniquement.** Tout fonctionne par commandes slash et par la boîte de dialogue de questions de Claude Code ; aucune souris n'est nécessaire.

## <a name="supported-environments"></a>Environnements pris en charge

- Application de bureau Claude Code (onglet Code) sous Windows et macOS
- Claude Code dans le terminal

Testé par le mainteneur sous Windows 11 avec l'application de bureau, thème sombre.

## <a name="known-limitations"></a>Limites connues

- **Lecteurs d'écran :** la barre est du texte brut, mais la façon dont elle est annoncée dépend de Claude Code et de votre lecteur d'écran. Cela n'a pas encore été testé.
- **La barre elle-même est en anglais** (libellés comme `context`, `limit`, `resets in`). Seuls les textes de configuration et d'explication sont traduits.
- Les **traductions** autres que l'anglais et l'allemand n'ont pas encore été relues par des locuteurs natifs. Les documents et pages du wiki traduits ont été faits avec l'aide de l'IA ; en cas de différence, le texte anglais fait foi.
- Les **couleurs** sont celles du thème de Claude Code pour succès, avertissement et erreur ; Tokenomics ne peut pas les changer.

## <a name="reporting-a-barrier"></a>Signaler un obstacle

Si quelque chose est difficile à lire ou à utiliser pour vous, ouvrez une [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) et décrivez ce que vous utilisez (par ex. lecteur d'écran, contraste élevé, zoom). Les problèmes d'accessibilité sont traités comme des bugs.
