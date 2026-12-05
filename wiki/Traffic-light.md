# Traffic light

<!-- languages -->
**English** · [简体中文](Traffic-light-zh-Hans) · [हिन्दी](Traffic-light-hi) · [Español](Traffic-light-es) · [العربية](Traffic-light-ar) · [Français](Traffic-light-fr) · [বাংলা](Traffic-light-bn) · [Português](Traffic-light-pt) · [Русский](Traffic-light-ru) · [Bahasa Indonesia](Traffic-light-id) · [اردو](Traffic-light-ur) · [Deutsch](Traffic-light-de) · [日本語](Traffic-light-ja) · [Italiano](Traffic-light-it) · [Polski](Traffic-light-pl) · [Nederlands](Traffic-light-nl)
<!-- /languages -->

The 5-hour limit, the 7-day limit, the Fable weekly limit (behind the model name, if switched on) and the context fill use the same thresholds:

| Used | Colour | Symbol |
|---|---|---|
| up to 50 % | green | none |
| 50 – 75 % | yellow | `△` |
| above 75 % | red | `▲` |

Colour is never the only signal: yellow and red always have a symbol, and every value is written as a number. This works with red-green colour blindness. Everything that cannot run out (cost, model, project, time) stays muted; the model only takes the colour of the Fable weekly limit when it carries it.

The colours are Claude Code's own theme colours for success, warning and error, so they follow your light or dark theme. More in [ACCESSIBILITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/ACCESSIBILITY.md).
