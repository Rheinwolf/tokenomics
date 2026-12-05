# What the bar shows

<!-- languages -->
**English** · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

From left to right:

| Segment | Example | Notes |
|---|---|---|
| Name and version | `Tokenomics 0.29.0` | always first |
| Session time | `1h30m` | since the session started (a resumed session counts from its first start) |
| Cost or value | `API value this session: $4.37` | see [[The cost figure]] |
| 5-hour limit | `5h limit 41% · resets in 1h59m` | subscriptions only |
| 7-day limit | `7d limit 17% · resets in 3d11h` | subscriptions only |
| Context | `context 38%` | how full the model's context window is |
| Model | `Opus 5.5` | with the **Fable weekly limit** switched on and Fable as the model: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, in the [[Traffic light]]; any other model shows only its name |
| Project and git | `my-project · main ✗` | folder name, branch, `✗` = uncommitted changes |
| Lines | `+120 / −30 lines` | uncommitted lines against the last commit; per file in the changes pane (`/tokenomics-changes`) |
| Cost per line | `$0.02 / line` | session cost divided by the changed lines; just for fun, not a measure of quality |
| Today | `today $12.40` | what all sessions on this computer added today (cost or API value); shown when it differs from this session's cost. A session that runs past midnight only adds what comes after |

Limits and context use the [[Traffic light]]. With a cost warning set in [[Setup]], the cost does too: `△` at the first amount, `▲` at the second.

With the **limit notice** on, a short notice like `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` appears once when a limit goes above 75 %, and again only after that limit has reset. With the Fable weekly limit on, it reads `▲ Fable 7d limit 78%`.

**Nothing is guessed.** If Claude Code does not provide a value (for example limits on API billing, or context before the first answer), that segment is simply left out.
