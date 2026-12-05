# Installation

<!-- languages -->
**English** · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

## Which way is right for you?

| You use Claude Code … | Install this way |
|---|---|
| only in the **Claude desktop app** (Code tab) | [A: desktop app](#a-desktop-app) |
| in a **terminal** (the `claude` command) | [B: terminal](#b-terminal), choose the **user** scope |
| in **both** | B with the **user** scope covers both, or A in the app |
| for a **team project**, so everyone in the repository gets it | [B](#b-terminal) with the **project** scope |
| to **work on Tokenomics itself** | [C: development](#c-development) |

Not sure? Open PowerShell (Windows) or Terminal (macOS/Linux) and type `claude --version`. If it prints a version, you have the terminal tool and can use B. If it says *not recognized* or *command not found*, use A.

## A: Desktop app

The desktop app has no `/plugin` command and needs no terminal.

1. Click **+** next to the prompt box.
2. Choose **Plugins** → **Add marketplace** and enter `Rheinwolf/tokenomics`.
3. Click **Install** (or **Add plugin**) next to `tokenomics-bar`.
4. Type `/tokenomics-setup` to choose what the bar shows.

## B: Terminal

This needs the Claude Code command-line tool (`claude`). To install it, follow [Anthropic's setup guide](https://code.claude.com/docs/en/setup).

Inside a Claude Code session in the terminal:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

or straight from the shell (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Answer `y` to add the marketplace, then choose a scope:

| Scope | Where the bar is active | Good for |
|---|---|---|
| **User** (recommended) | every session and every project on this computer, in the terminal and in the desktop app's Code tab | yourself |
| **Project** | only in this project, for everyone who uses the repository (saved in the project's settings) | teams |
| **Local** | only in this project, only for you | trying it out in one project |

## C: Development

To run Tokenomics from a folder while you change it:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Details in [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/CONTRIBUTING.md).

## Updating

Claude Code does not update plugins from marketplaces you added yourself unless auto-update is on for that marketplace, so an install can stay on an old version. The update script brings every Tokenomics install on the computer to the newest version: the user install, and project or local installs in their own folders. It only runs Claude Code's own plugin commands (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) and says plainly when something could not be updated, for example offline. On Windows it also finds the copy of Claude Code that comes with the desktop app; on macOS and Linux it needs the `claude` command.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS and Linux (needs the `claude` command):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Prefer to read it first? Download [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) or [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), look at it, and run it with its full path, e.g. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` or `sh ~/Downloads/update.sh`. Then restart the Claude app or start a new session; the bar starts with its version.

An install from before 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) cannot be updated in place; the script recognises it and prints the three commands that replace it.

To get future versions without the script, switch on auto-update for the `rheinwolf` marketplace in Claude Code's plugin manager (*Turn on auto-update*, under `/plugin` → Marketplaces in a terminal session), where your Claude Code offers it.

Without the script: in the desktop app via **+** → **Plugins**; in a terminal with

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## After installing

- Run `/tokenomics-setup` once. Your choices are saved and apply in every session and project. Until then everything is visible and only USD is shown.
- You can switch Tokenomics off any time in Claude Code's plugin management, also for single projects.
- To update, see [Updating](#updating). The bar always starts with its version (`Tokenomics x.y.z`). All versions: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## Common problems

| Problem | Cause and fix |
|---|---|
| *"claude" is not recognized* / *command not found* | The terminal tool is not installed. Use [A](#a-desktop-app), or install it via the setup guide. |
| `/plugin` does nothing or is "not available" in the desktop app | The desktop app has no `/plugin` command. Use the **+** menu ([A](#a-desktop-app)). |
| No scope question appeared | You probably installed in the desktop app, or only added the marketplace. Check that `tokenomics-bar` is listed as installed under **+** → **Plugins**. |
| The bar shows in one project only | It was installed with the **project** or **local** scope. Install again with **user**. |
| Installed, but no bar | See [[Troubleshooting]]. |

## Uninstalling

Remove `tokenomics-bar` in Claude Code's plugin management. Nothing is left behind except your saved setup choices in Claude Code's local plugin store.
