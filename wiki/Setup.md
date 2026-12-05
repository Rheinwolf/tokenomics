# Setup

<!-- languages -->
**English** · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

```
/tokenomics-setup
```

The setup runs in Claude Code's own question dialog, one question at a time, each with a short explanation. You can cancel at any question; nothing changes then.

## Language

*Which language do you speak?* English is always offered. The second option is the language Tokenomics detects from your recent messages, e.g. `Deutsch (detected)`. You can also type any language under **Other**, in English or in your own language: `German`, `Deutsch` and `I speak German` all work.

Setup and explain texts exist in English, Deutsch, Français, Español, Italiano, Polski, Nederlands and Português. Other languages fall back to English. See [[Translations]].

## One question per item

Each item is asked on its own, with an example, and answered with **Yes** or **No**:

| Item | Example | Note |
|---|---|---|
| Usage limits | `5h limit 41%` | 5-hour and 7-day limits, subscriptions only, [[Traffic light]] colours |
| Reset times | `resets in 1h59m` | shown behind each limit |
| Context | `context 38%` | how full the context window is |
| Model | `Opus 5.5` | |
| Project + git | `my-project · main ✗` | runs three read-only git commands locally; *No* runs none |
| Changed lines | `+120 / −30 lines` | only asked if project + git is *Yes* |
| Cost per line | `$0.02 / line` | only asked if changed lines is *Yes* |
| Today's total | `today $12.40` | all sessions today on this computer, stored locally |
| Session time | `1h30m` | |

The cost figure always shows. To change a single answer later, simply run the setup again.

## Cost warning

The cost turns yellow `△` at the first amount and red `▲` at the second, in USD. Choose `$10 / $25`, **No warning**, or type your own under **Other**: `5/20`, `$5 - $20` or a single amount like `8` (yellow only).

## Limit notice

*Yes* shows a short notice when a 5h, 7d or Fable weekly limit goes above 75 %, once per limit and reset period. Only asked if usage limits are shown.

## Fable weekly limit

*Yes* shows your Fable weekly limit behind the model name, e.g. `Fable 5.2 · 7d limit 42%`, only while Fable is the model. Claude Code does not pass this limit to plugins, so Tokenomics asks Anthropic for it: the same request `/usage` makes, at most about every 5 minutes, only on a Claude subscription and not in compact mode, with your login added by Claude Code (Tokenomics never sees the token). See [[Privacy and security]]. Only asked if limits and model are shown; anything but an explicit *Yes* leaves it off.

## Second currency

Dollars always stay. Optionally add EUR, GBP, CHF or any currency code you type.

## Rate

Two choices:

- **Daily ECB rate (internet)**: opt-in. Once per day Tokenomics downloads the European Central Bank's public reference rates (about 30 currencies). The bar shows the date: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. See [[Privacy and security]].
- **Fixed rate**: type how much 1 USD is in your currency under **Other**, e.g. `0.92`. No internet at all. The bar shows the rate: `$4.37 (≈ 4.02 EUR @ 0.92)`.

If the ECB has no rate for your currency, or you are offline, the converted value is left out (the last known rate of the day is kept).

## Quick switch

`/tokenomics` switches between a **compact** bar (cost, limits and context, no reset times) and **your own selection** from the setup.

## Saved for every session

Your choices are stored in Claude Code's local plugin store and apply to every session. `/tokenomics-reset` goes back to the defaults (everything visible, USD only, no cost warning, limit notice on, no Fable weekly limit) and keeps your language.
