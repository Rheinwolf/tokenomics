# Security Policy

<!-- languages -->
**English** · [简体中文](translations/zh-Hans/SECURITY.md) · [हिन्दी](translations/hi/SECURITY.md) · [Español](translations/es/SECURITY.md) · [العربية](translations/ar/SECURITY.md) · [Français](translations/fr/SECURITY.md) · [বাংলা](translations/bn/SECURITY.md) · [Português](translations/pt/SECURITY.md) · [Русский](translations/ru/SECURITY.md) · [Bahasa Indonesia](translations/id/SECURITY.md) · [اردو](translations/ur/SECURITY.md) · [Deutsch](translations/de/SECURITY.md) · [日本語](translations/ja/SECURITY.md) · [Italiano](translations/it/SECURITY.md) · [Polski](translations/pl/SECURITY.md) · [Nederlands](translations/nl/SECURITY.md)
<!-- /languages -->

## Supported versions

Only the latest release gets security fixes. Please update before reporting (see *Updating* in the README).

| Version | Supported |
|---|---|
| the latest release | ✅ |
| older | ❌ |

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Report it privately through GitHub instead:

1. Open the [Security tab](https://github.com/Rheinwolf/tokenomics/security) of this repository.
2. Click **Report a vulnerability**.
3. Describe what you found, how to reproduce it, and which version you used.

Only you and the maintainer can see the report. Tokenomics is a hobby project maintained by one person, so replies are best effort: usually within a week. Once a fix is released, you will be credited in the release notes unless you prefer not to be.

## What counts as a security issue

For example:

- Tokenomics sending any data about you anywhere (it is designed to send nothing)
- Tokenomics making any network request other than the opt-in daily ECB download and the opt-in Fable weekly limit request, or making one when you did not choose it
- Tokenomics running anything other than the three documented read-only git commands
- Tokenomics reading data beyond what the README lists, or storing it
- A way to make Tokenomics run code or commands supplied by someone else

Display glitches, wrong numbers or translation mistakes are normal bugs: please open a regular issue for those.

## Security design

What Tokenomics does and does not do, so you can check it yourself in `hooks/`:

- **No network access by default.** No telemetry. Two requests exist, both opt-in: the public daily ECB reference rates (`ecb.europa.eu`), at most once per day (a failed download counts too), without any data about you; and the Fable weekly limit from Anthropic's usage endpoint (`api.anthropic.com/api/oauth/usage`), at most about every 5 minutes, only while Fable is the model on a Claude subscription. For that one Claude Code adds your login itself; Tokenomics holds only an opaque handle, never the token, and sends nothing about your work.
- **One program, read-only.** It runs only `git`, with three fixed read-only commands (`rev-parse`, `status`, `diff --numstat`), locally in the project folder, with a 5-second timeout. They switch off git's file-system monitor, external diff programs and text converters, so a repository's own git configuration cannot make them start another program. With *No* to project + git in `/tokenomics-setup` and the changes pane closed, it runs none.
- **Minimal reading.** Session figures from Claude Code's plugin interface; your recent chat messages only during `/tokenomics-setup`, to guess your language, never stored or sent; if opted in, the Fable row of Anthropic's usage answer.
- **Minimal storage.** Only your setup choices, today's session costs (two numbers per session, kept until the day after) and which limit periods were already announced, and, if opted in, the last ECB rate, the last Fable weekly reading and the time of the last Fable request (deleted when you switch it off), in Claude Code's local plugin store.
- **No dependencies.** No packages from npm or anywhere else; all code is in this repository.

See the **Privacy** section of the [README](README.md) for the full list.
