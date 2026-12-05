# FAQ

**Does Tokenomics cost anything?**
No. It is free and open source under the MIT license, and it makes no model calls of its own.

**Is "API value" money I saved?**
No. It is what the session would cost at API list prices; your plan price is not subtracted. See [[The cost figure]].

**Why is the bar in English?**
So it reads the same for everyone and stays short. The setup and `/tokenomics-explain` are translated; see [[Translations]].

**Is Tokenomics in Anthropic's official plugin directory?**
Not yet. The directory currently accepts plugins with their own code (mods) only from verified organizations. Tokenomics is installed from its own GitHub marketplace instead, see [[Installation]].

**Could Tokenomics be a plain skill instead?**
No. A skill is text instructions for Claude. It cannot draw a permanent bar, and Claude itself cannot see the session's cost or limits. Only code that runs inside Claude Code can.

**Does it slow Claude Code down?**
No noticeable effect. It reads figures Claude Code already has, and runs three short git commands at session start and after each turn.

**Why the name tokenomics-bar?**
The name `tokenomics` was already used by another plugin. The bar and the commands are still called Tokenomics.
