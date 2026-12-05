<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Contribuer à Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · **Français** · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Cette page a été traduite de l'anglais avec l'aide de l'IA. La [version anglaise](../../CONTRIBUTING.md) fait foi ; en cas de différence, c'est le texte anglais qui s'applique. Les améliorations sont les bienvenues : [comment aider](CONTRIBUTING.md#the-documentation).

Merci de vouloir aider ! Les rapports de bugs, les idées, les traductions et le code sont tous les bienvenus.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Signaler un bug ou demander une fonctionnalité

Ouvrez une [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) et choisissez le modèle adapté. Indiquez votre version de Tokenomics (la barre commence par `Tokenomics x.y.z`).

Les problèmes de sécurité passent par la voie privée décrite dans [SECURITY.md](SECURITY.md), pas par une issue publique.

## <a name="translations"></a>Traductions

Les textes de la configuration et de `/tokenomics-explain` se trouvent dans `hooks/lang.ts` et `hooks/explain.ts`. Les corrections de locuteurs natifs sont particulièrement bienvenues. Une nouvelle langue nécessite :

1. une entrée dans `LANGS` dans `hooks/lang.ts` (nom, graphies, mots fréquents, textes de configuration)
2. une entrée dans `TEXTS` dans `hooks/explain.ts`

La barre elle-même reste en anglais.

### <a name="the-documentation"></a>La documentation

Le README, ce fichier, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) et le wiki existent dans 15 autres langues : 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski et Nederlands. Ils ont été traduits avec l'aide de l'IA, et l'anglais reste la version principale. Les traductions des documents se trouvent dans [`translations/`](../../translations), un dossier par langue (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) avec les mêmes noms de fichiers qu'en anglais. Les pages du wiki d'une langue se trouvent dans `wiki/<code>/` et se terminent par son code, par exemple `FAQ-de`.

- Corrigez une traduction avec une pull request qui ne modifie que ce fichier.
- Laissez tels quels la première ligne (`<!-- translation: … -->`), la barre des langues et les liens.
- La première ligne contient une somme de contrôle du texte anglais à partir duquel la traduction a été faite. Quand le texte anglais change, `test/translations.test.ts` échoue jusqu'à ce que chaque traduction suive, elles ne peuvent donc pas prendre de retard. Si vous modifiez un document ou une page du wiki en anglais, signalez-le dans votre pull request ; vous n'avez pas à le traduire vous-même.
- Les issues, discussions et pull requests peuvent être rédigées dans votre propre langue.

## <a name="working-on-the-code"></a>Travailler sur le code

### <a name="setup"></a>Préparation

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Il vous faut [Node.js](https://nodejs.org/) 22.18 ou plus récent pour lancer les vérifications. Il n'y a aucun paquet à installer.

### <a name="checks"></a>Vérifications

Lancez-les avant chaque pull request :

```
node --test "test/*.test.ts"
```

Pour un rapport de couverture, ajoutez `--experimental-test-coverage`. Les mêmes vérifications tournent automatiquement sur GitHub (Ubuntu et Windows) à chaque push et pull request ; voir `.github/workflows/ci.yml`. Les nouveaux cas limites vont dans `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Règles importantes

- **Ne passez `$` qu'à des fonctions déclarées au niveau supérieur du fichier.** Claude Code refuse un mod qui transmet `$` à une fonction imbriquée, et l'ancienne version continue de tourner sans rien dire.
- **Aucun nouvel accès réseau, aucun nouveau programme.** Tokenomics n'envoie rien sur l'utilisateur, ne fait aucune requête hormis le téléchargement quotidien BCE sur option et la requête de limite hebdomadaire Fable sur option, et n'exécute que les trois commandes git documentées en lecture seule. Tout le reste nécessite une très bonne raison et une mise à jour de la section Privacy du README et de SECURITY.md.
- **La logique pure va dans `hooks/format.ts`**, pour pouvoir la tester avec Node tout simplement.
- **Une donnée manquante masque le segment.** Ne devinez ni n'inventez jamais une valeur.
- **L'anglais** pour le code, les commentaires et la barre.

### Versions

Les publications sont automatiques. Quand une nouvelle version arrive sur `main`, GitHub Actions lance les vérifications, crée le tag `vX.Y.Z` et la release avec la section de cette version de `CHANGELOG.md` comme notes ; une section manquante fait échouer la release. Elles publient aussi la version comme paquet npm `@rheinwolf/tokenomics-bar` sur GitHub Packages, avec toute version publiée qui y manque encore. Un push sur `main` sans nouvelle version ne publie rien. Dependabot maintient les GitHub Actions à jour.

Chaque version change le numéro dans tous ces endroits, et `test/version.test.ts` vérifie qu'ils concordent :

- `.claude-plugin/plugin.json` et `.claude-plugin/marketplace.json`
- `VERSION` dans `hooks/explain.ts`
- la ligne `**Version x.y.z**` et la barre d'exemple dans `README.md`
- la barre d'exemple dans `wiki/Home.md` et la première ligne de `wiki/What-the-bar-shows.md`
- les mêmes endroits dans les traductions : `translations/*/README.md`, `wiki/*/Home-*.md` et `wiki/*/What-the-bar-shows-*.md`
- une nouvelle entrée en haut de `CHANGELOG.md`

### Wiki

Les pages du [wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-fr) se trouvent dans le dossier `wiki/`, leurs traductions dans `wiki/<code>/`. Modifiez-les là, dans une pull request comme tout autre changement ; chaque push sur `main` copie le dossier dans le wiki et remplace ce qui s'y trouve, donc les modifications faites dans l'éditeur web du wiki ne durent pas.

Dans une pull request, vous pouvez laisser la version telle quelle ; le mainteneur la fixe lors de la publication.

## Pull requests

Gardez-les petites et centrées sur une seule chose, décrivez ce qui a changé et pourquoi, et remplissez la liste de contrôle du modèle.

Chaque changement, ceux du mainteneur compris, entre dans `main` par une pull request d'exactement un commit, et chaque pull request fusionnée devient une version avec son propre numéro.

En contribuant, vous acceptez que votre travail soit publié sous la [licence MIT](../../LICENSE) du projet, et vous respectez le [Code de conduite](CODE_OF_CONDUCT.md).
