# Sound audition page template

An original, dependency-free page for the [sound audition workflow](../../docs/sound-audition.md).
Open `index.html` straight from disk; no server, network or install is needed.

1. Copy this folder into your survivor project's **git-ignored** working area,
   one folder per round (for example `artifacts/audio/audition/round-01/`).
2. Put processed takes under `takes/` and the clips that play in game today
   under `current/`.
3. Edit `catalog.js`: one entry per sound with `who`, `when`, `feel`, the
   `now` clips, an `aim` note and the option `sets`. Record each set's prompt
   so a liked take can seed the next round. Mark a sound `kind: "existing"`
   when its takes are already in game and only need Keep or Drop.
4. Change `key` for each round so picks from an earlier round don't carry over.
5. Open the page, flag the current sound Keep or Replace, mark options Use or
   Drop, press **Copy picks** and paste the list back to whoever wires sounds.

Picks are stored only in this browser. The sample catalog points at files that
don't exist, so its play buttons show "no file" until you add your own audio.
