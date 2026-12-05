# Contributing to Tokenomics

<!-- languages -->
**English** · [简体中文](translations/zh-Hans/CONTRIBUTING.md) · [हिन्दी](translations/hi/CONTRIBUTING.md) · [Español](translations/es/CONTRIBUTING.md) · [العربية](translations/ar/CONTRIBUTING.md) · [Français](translations/fr/CONTRIBUTING.md) · [বাংলা](translations/bn/CONTRIBUTING.md) · [Português](translations/pt/CONTRIBUTING.md) · [Русский](translations/ru/CONTRIBUTING.md) · [Bahasa Indonesia](translations/id/CONTRIBUTING.md) · [اردو](translations/ur/CONTRIBUTING.md) · [Deutsch](translations/de/CONTRIBUTING.md) · [日本語](translations/ja/CONTRIBUTING.md) · [Italiano](translations/it/CONTRIBUTING.md) · [Polski](translations/pl/CONTRIBUTING.md) · [Nederlands](translations/nl/CONTRIBUTING.md)
<!-- /languages -->

Thanks for wanting to help! Bug reports, ideas, translations and code are all welcome.

## Reporting a bug or asking for a feature

Open an [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) and pick the matching template. Please include your Tokenomics version (the bar starts with `Tokenomics x.y.z`).

Security problems go through the private route in [SECURITY.md](SECURITY.md), not a public issue.

## Translations

The setup and `/tokenomics-explain` texts live in `hooks/lang.ts` and `hooks/explain.ts`. Corrections from native speakers are especially welcome. A new language needs:

1. an entry in `LANGS` in `hooks/lang.ts` (name, spellings, frequent words, setup texts)
2. an entry in `TEXTS` in `hooks/explain.ts`

The bar itself stays in English.

### The documentation

The README, this file, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and the wiki are available in 15 more languages: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski and Nederlands. They were translated with AI help, and English stays the main version. The translations of the docs are in [`translations/`](translations), one folder per language (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) with the same file names as in English. The wiki pages of a language are in `wiki/<code>/` and end with its code, for example `FAQ-de`.

- Fix a translation with a pull request that changes only that file.
- Keep the first line (`<!-- translation: … -->`), the language bar and the links as they are.
- The first line holds a checksum of the English text the translation was made from. When the English text changes, `test/translations.test.ts` fails until every translation follows, so they cannot fall behind. If you change an English doc or wiki page, say so in your pull request; you don't have to translate it yourself.
- Issues, discussions and pull requests may be written in your own language.

## Working on the code

### Setup

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

You need [Node.js](https://nodejs.org/) 22.18 or newer to run the checks. There are no packages to install.

### Checks

Run them before every pull request:

```
node --test "test/*.test.ts"
```

For a coverage report add `--experimental-test-coverage`. The same checks run automatically on GitHub (Ubuntu and Windows) for every push and pull request; see `.github/workflows/ci.yml`. New edge cases belong in `test/edge.test.ts`.

### Rules that matter

- **Pass `$` only to functions declared at the top of the file.** Claude Code refuses a mod that hands `$` to a nested function, and the old version keeps running silently.
- **No new network access, no new programs.** Tokenomics sends nothing about the user, makes no request except the opt-in daily ECB download and the opt-in Fable weekly limit request, and runs only the three documented read-only git commands. Anything else needs a very good reason and an update to the README's Privacy section and SECURITY.md.
- **Pure logic goes in `hooks/format.ts`**, so it can be tested with plain Node.
- **Missing data hides a segment.** Never guess or invent a value.
- **English** for code, comments and the bar.

### Versions

Releases are automatic. When a new version reaches `main`, GitHub Actions run the checks, create the tag `vX.Y.Z` and the release with that version's section from `CHANGELOG.md` as notes; a missing section fails the release. They also publish the version as the npm package `@rheinwolf/tokenomics-bar` on GitHub Packages, together with any released version that is still missing there. A push to `main` without a new version releases nothing. Dependabot keeps the GitHub Actions up to date.

Every release changes the version in all of these, and `test/version.test.ts` makes sure they match:

- `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`
- `VERSION` in `hooks/explain.ts`
- the `**Version x.y.z**` line and the example bar in `README.md`
- the example bar in `wiki/Home.md` and the first row in `wiki/What-the-bar-shows.md`
- the same places in the translations: `translations/*/README.md`, `wiki/*/Home-*.md` and `wiki/*/What-the-bar-shows-*.md`
- a new entry at the top of `CHANGELOG.md`

### Wiki

The pages of the [wiki](https://github.com/Rheinwolf/tokenomics/wiki) live in the `wiki/` folder, their translations in `wiki/<code>/`. Edit them there, in a pull request like any other change; every push to `main` copies the folder to the wiki and replaces what is there, so changes made in the wiki's web editor do not last.

In a pull request you may leave the version alone; the maintainer sets it when releasing.

## Pull requests

Keep them small and focused on one thing, describe what changed and why, and fill in the checklist in the template.

Every change, the maintainer's too, goes into `main` through a pull request as exactly one commit, and every merged pull request becomes a release with its own version number.

By contributing, you agree that your work is published under the project's [MIT license](LICENSE), and you follow the [Code of Conduct](CODE_OF_CONDUCT.md).
