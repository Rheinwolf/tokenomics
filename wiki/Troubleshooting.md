# Troubleshooting

<!-- languages -->
**English** · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

## The bar does not show

- Check that `tokenomics-bar` is installed and enabled in Claude Code's plugin management.
- Look for a **grey line** in the chat that starts with `tokenomics-bar`, for example `reload failed: …` or `hooks module did not load: …`. It names the problem. Please paste it into a [bug report](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- The bar hides itself while Claude Code reports no figures yet. Send one message and it appears.
- If the band above the prompt is collapsed, expand it again.

## The bar disappeared after a Claude Code update

Tokenomics is built on Claude Code's mod interface, which Claude Code marks as Early Access: it may change between Claude Code releases without notice. If the bar is gone right after an update:

- Look for the **grey line** described above and paste it into a [bug report](https://github.com/Rheinwolf/tokenomics/issues/new/choose), together with your Claude Code version.
- Update Tokenomics (see [[Installation]]); a fix may already be out.

## A command is missing from the `/` list

Claude Code reads the command list when a session starts. Start a new session. Until then the same functions work with a space: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## No 5h / 7d limits

Limits only exist on subscriptions, and only after the first answer in a session. On API billing they are left out on purpose.

## No project or branch

The folder is not a git repository, git is not installed, or you answered *No* to project + git in `/tokenomics-setup`.

## Git is missing, slow or the folder is unusual

Tokenomics never waits for git and never shows an error for it:

- **Git not installed** or the folder is not a repository: project, branch and changed lines are simply left out. The rest of the bar works as usual.
- **Git is slow** (very large repositories): each git command is stopped after 5 seconds. Branch and changed lines are then left out until the next refresh, which tries again.
- **Unusual output** (cut-off lines, odd file names): lines Tokenomics cannot read are skipped, never guessed. File names with umlauts or other non-English letters show as they are.

## Offline or the ECB is unreachable

With the daily ECB rate switched on, Tokenomics asks the ECB at most once per day. If that download fails, the converted value keeps the last rate it has; if there is none, only dollars are shown. Nothing blocks the bar. The next try is the following day, or right away when you run `/tokenomics-setup` again.

The ECB lists about 30 currencies. For one it does not list, the setup says so at the end; choose a fixed rate instead.

## Odd numbers from Claude Code

Negative, missing or invalid figures are hidden, never shown as `NaN` or `-1%`. Limits above 100 % stay red with `▲`.

## The cost looks different from my invoice

The figure is a client-side estimate at list prices. See [[The cost figure]].

## Other chats still show an old version

Claude Code does not update plugins from marketplaces you added unless auto-update is on for them. Run the update script, one line in PowerShell or a terminal, from [Installation → Updating](Installation#updating), then restart the Claude app or start a new session. The bar starts with its version, so you can see which one is running.

## My setup was reset after an update

Version 0.11.0 changed the install name to `tokenomics-bar`, so saved choices started fresh once. Run `/tokenomics-setup` again.
