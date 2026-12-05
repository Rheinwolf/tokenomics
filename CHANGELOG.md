# Changelog

## 0.29.0
- No change to the bar itself
- Every commit now has its own version, so the numbers changed. The old 0.1.0 is now 0.3.0, 0.2.0 is 0.4.0, 0.3.0 is 0.8.0, 0.4.0 to 0.4.8 are 0.9.0 to 0.17.0, 0.5.0 is 0.18.0, 0.6.0 is 0.19.0, 0.6.1 is 0.20.0, 0.7.0 is 0.21.0, 0.7.1 is 0.24.0, 0.7.2 is 0.25.0, 0.7.3 is 0.27.0, 0.7.4 is 0.28.0, and this release, called 0.7.5 until now, is 0.29.0. The commits in between got the numbers in between, each with its own section below
- The README, CONTRIBUTING, SECURITY, ACCESSIBILITY, the Code of Conduct and every wiki page are now available in 16 languages: English, 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski and Nederlands. A language bar at the top of each page switches between them. They were translated with the help of AI, say so at the top, and the English text stays the main version
- Translated docs live in `translations/<code>/`, translated wiki pages in `wiki/<code>/`; the release now copies these language folders to the GitHub wiki as well
- New check `test/translations.test.ts`: every translation is there and nothing else, each was made from the current English text (a checksum in its first line), language bars are complete, headings and code blocks match the English, and bold or italic markers render. The version check covers the translations too
- Every release is now also published to GitHub Packages as the npm package `@rheinwolf/tokenomics-bar`, and the first run adds all earlier releases from 0.1.0 on. It is an archive of each version; Claude Code installs the plugin from the marketplace as before

## 0.28.0
- No change to the bar itself
- Releases are automatic: when a new version reaches `main`, GitHub Actions create the tag and the release with the notes from this changelog. A push without a new version releases nothing
- The wiki pages now live in the repository (`wiki/`) and are copied to the GitHub wiki on every push to `main`; the version check also covers the examples in the wiki
- README and wiki (Troubleshooting): Claude Code's mod interface is Early Access and may change with a Claude Code update, and what to do if the bar disappears afterwards

## 0.27.0
- Update scripts: `update.ps1` (Windows) and `update.sh` (macOS, Linux) bring every installed Tokenomics to the newest version with one line copied from the README, project and local installs included. They only run Claude Code's own plugin commands, say plainly when an update did not happen (for example offline), and recognise installs from before 0.11.0. `update.ps1` also finds the copy of Claude Code that comes with the desktop app
- SECURITY.md: the supported version is the latest release

## 0.26.0
- No change to the bar itself
- CI tests on Ubuntu and Windows; macOS left out, because GitHub's macOS runners kept not picking the jobs up

## 0.25.0
- Fable weekly limit (opt-in): while Fable is the model, the bar shows `Fable 5.2 · 7d limit 42% · resets in 3d11h` behind the model name, in traffic-light colours with △ / ▲. Any other model shows only its name
- Claude Code does not pass this limit to plugins, so Tokenomics asks Anthropic's usage endpoint for it, the request /usage makes: at most about every 5 minutes (one timer for all sessions), only while Fable is the model on a Claude subscription, with your login added by Claude Code (Tokenomics never sees the token). Off by default; `/tokenomics-setup` asks, and only an explicit *Yes* switches it on
- The limit notice also covers the Fable weekly limit
- `/tokenomics-explain` mentions it in all 8 languages
- Commands now start from the saved choices instead of the copy from when the session started, so they no longer undo a choice made in another session. Open sessions pick up choices made elsewhere at their next turn; the compact switch and the changes pane stay per session

## 0.24.0
- Fixed: today's total counted a session's whole cost when it ran past midnight or was continued from an earlier day. It now adds only what was spent today, and shows whenever it differs from this session's cost
- Fixed: with the daily ECB rate on, a failed download (offline, or a currency the ECB does not list) was repeated after every turn. It now counts as that day's one request; the setup tells you when no rate is available
- Fixed: file names with umlauts or other non-English letters showed as escape codes in the changes pane; new folders now list their files
- Git commands hardened: file-system monitor, external diff programs and text converters are switched off, so a repository's own git configuration cannot start another program
- Limit notice no longer repeats when the reported reset time moves by a few seconds
- `/tokenomics-explain` now covers the cost warning, today's total, cost per line and the limit notice, in all 8 languages
- Setup: a second currency must be a three-letter code; the rate question's title is translated
- The "type /tokenomics-setup" hint shows once instead of at every session start
- A checked-out commit without a branch shows as `detached`

## 0.23.0
- No change to the bar itself
- GitHub Actions: `actions/setup-node` updated from v5 to v7 (Dependabot, pull request #2)

## 0.22.0
- No change to the bar itself
- GitHub Actions: `actions/checkout` updated from v5 to v7 (Dependabot, pull request #1)

## 0.21.0
- Cost warning: the cost turns yellow △ and red ▲ at two amounts you choose in `/tokenomics-setup` (suggested $10 / $25, or type your own like `5/20`)
- Today's total: `today $12.40` adds up all sessions today on this computer, shown once there is more than one. Stored locally, one number per session, replaced the next day
- Limit notice: a short notice when a 5h or 7d limit goes above 75 %, once per limit and reset period
- Cost per changed line: `$0.02 / line`, just for fun
- Setup asks about the new items one by one, in all 8 languages
- GitHub Actions updated to v5, kept current by Dependabot; pushing a version tag now creates the GitHub release from CHANGELOG.md automatically

## 0.20.0
- Negative cost, limit or context values from Claude Code are now hidden instead of shown as `$-1.00` or `-1%`
- An empty line in git's status output no longer adds a nameless entry to the changes pane
- Tests run with Node's built-in test runner (`node --test "test/*.test.ts"`), with new edge-case tests: broken git output, NaN and negative values, limits above 100 %, Unicode names, incomplete ECB data
- GitHub Actions runs all tests on Ubuntu, Windows and macOS for every push and pull request
- Troubleshooting explains what happens when git is missing or slow, or you are offline

## 0.19.0
- `/tokenomics-setup` now asks about every item on its own, with an explanation and an example, answered with Yes or No: usage limits, reset times, context, model, project + git, changed lines and session time. Replaces the detail levels and the multi-select step
- `/tokenomics` is now a quick switch between a compact bar and your own selection (`/tokenomics compact` · `full`)
- Reset times and changed lines can be switched off separately
- Git commands run only if project + git or changed lines are shown, or the changes pane is open
- An earlier "compact" choice carries over; other old detail levels become your full selection

## 0.18.0
- New `/tokenomics-changes`: a pane beside the chat listing every file changed since the last commit, with +/− lines per file and new files marked
- Changed lines (`+/− lines`) now show in normal mode too; full mode additionally shows the exchange rate used
- Opt-in daily exchange rate from the European Central Bank: chosen in step 4 of `/tokenomics-setup`, at most one request per day to ecb.europa.eu, cached locally, nothing about you is sent. Without opting in, Tokenomics still makes no network request at all
- README, SECURITY.md, CONTRIBUTING.md, wiki and all setup/explain translations updated accordingly

## 0.17.0
- README and wiki: clearer installation guide: which way fits which use (desktop app, terminal, team project, development), the three scopes, and what to do when `claude` is not recognized

## 0.16.0
- README links to the new [wiki](https://github.com/Rheinwolf/tokenomics/wiki): installation, setup, commands, the cost figure, traffic light, privacy, troubleshooting, FAQ and translations

## 0.15.0
- Community files: Code of Conduct, contributing guide, accessibility statement
- Issue forms for bug reports and feature requests, a security contact link, and a pull request template

## 0.14.0
- Added a security policy (SECURITY.md): supported versions, private reporting through GitHub, what counts as a security issue, security design

## 0.13.0
- Changelog no longer names the icon's file path (the plugin directory flagged it)

## 0.12.0
- README: new section "Programs it runs" listing the three read-only git commands and why
- With Project + git switched off in the setup, no git command runs at all
- Removed the `icon` field from the manifest (Claude Code does not read it); the icon file itself stays

## 0.11.0
- Install name is now `tokenomics-bar` (the name `tokenomics` was already taken in the plugin directory); the bar and the `/tokenomics…` commands are unchanged
- Git info now comes from three read-only local git commands instead of an experimental interface
- Author and icon in the manifest
- README: privacy section (what is read, what is stored, what each hook does; nothing is sent)
- Note: your saved setup starts fresh once because of the new name; run `/tokenomics-setup` again

## 0.10.0
- The bar now starts with "Tokenomics <version>", followed by the session time
- Removed the extra cost footnote in full mode (the same text is in `/tokenomics-explain`)

## 0.9.0
- Traffic-light colours for limits and context: up to 50 % green, up to 75 % yellow (△), above red (▲)
- `/tokenomics-explain` in all eight setup languages
- Version number shown in `/tokenomics-explain`; version check across all files

## 0.8.0
- New command `/tokenomics-reset`: back to the defaults, keeps your setup language

## 0.7.0
- No change to the bar itself
- License: MIT, copyright Rheinwolf

## 0.6.0
- Fixed: a syntax error in 0.5.0 kept Tokenomics from loading
- New command `/tokenomics-explain`: explains the cost figure
- Syntax check for all hooks files

## 0.5.0
- New command `/tokenomics-setup`
- Setup asks for your language first (detected from your messages, any spelling); setup texts in 8 languages

## 0.4.0
- Guided setup in Claude's own question dialog; choices saved for every session

## 0.3.0
- Renamed from Session Bar to Tokenomics: plugin, marketplace, command, README and license

## 0.2.0
- No change to the bar itself
- README: install lines for the repository under its first name, `Rheinwolf/session-bar`

## 0.1.0
- First release, still called Session Bar: API cost / API value, 5h and 7d limits, context, model, project + git, session time
