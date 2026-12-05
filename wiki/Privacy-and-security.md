# Privacy and security

<!-- languages -->
**English** · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

**Tokenomics sends nothing about you anywhere.** No telemetry. By default no network requests at all.

## The two network requests (both opt-in)

### Daily ECB rate

Only if you choose *Daily ECB rate* in `/tokenomics-setup`: at most once per day Tokenomics downloads the public reference rates of the European Central Bank from `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. No account, no key, no data about you in the request (the ECB's server sees your IP address, as with any website). The result is cached for the day. A download that fails (no internet, or a currency the ECB does not list) counts as that day's request too. With a fixed rate or USD only, no request is made.

### Fable weekly limit

Only if you answer *Yes* to the Fable weekly limit in `/tokenomics-setup`. Claude Code does not pass this limit to plugins, so Tokenomics asks Anthropic for it with the same read-only request Claude Code makes for `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- Claude Code adds your login to the request itself. Tokenomics holds only an opaque handle and never sees your token.
- The request carries nothing about your work. Of the answer, only the Fable row (percent and reset time) is kept.
- Only while Fable is the model and the model is shown (limits and model switched on, not in compact mode), only on a Claude subscription (where Claude Code reports the 5h/7d limits) with a bearer login.
- Only after a finished turn, at session start or when you finish `/tokenomics-setup` with *Yes* (if the timer allows), never while you are idle. All sessions share one 5-minute timer, so there is at most about one request every 5 minutes. A failed request is not repeated sooner.
- Switching it off in one session stops it in all of them; an answer that arrives after that is thrown away.
- With `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` set, Claude Code refuses the request.

## What it reads

- Session figures from Claude Code's plugin interface: cost, limits, context, start time, model, project folder
- Your recent chat messages, **only during `/tokenomics-setup`**, to guess your language; counted locally, never stored or sent
- If you opted in to the Fable weekly limit: Anthropic's usage answer, of which only the Fable row is kept

## The only program it runs

`git`, with three fixed read-only commands in your project folder (5-second timeout):

| Command | For |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | branch name |
| `git status --porcelain --untracked-files=all` | the `✗` for uncommitted changes, new files for the changes pane |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Each one starts with `git -c core.quotePath=false -c core.fsmonitor=false`: file names with non-English letters are printed as they are, and git starts no helper program that a repository's own git configuration could name.

They change nothing and contact no server. Answer *No* to project + git in `/tokenomics-setup` and keep the changes pane closed, and none of them runs.

## What it stores

In Claude Code's local plugin store, on your computer only:

- your setup choices
- today's session costs for the daily total: two numbers per session (what it added today and its total so far), keyed by its start time, kept until the day after
- which limit periods were already announced, so the limit notice shows only once
- if you opted in, the day's ECB rate for your currency
- if you opted in, the last Fable weekly reading (percent and reset time), and the time of the last Fable request (the shared 5-minute timer), deleted when you switch it off

## Reporting a security problem

Privately, through the repository's [Security tab](https://github.com/Rheinwolf/tokenomics/security) → **Report a vulnerability**. Details in [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/SECURITY.md).
