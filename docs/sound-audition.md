# Sound audition workflow

Recommended loop for generating, choosing and wiring survivor sound effects.
It came out of the Hollow Saint sound passes, where one shared five-note
family covered banking, gathering, spending and charge tiers for several
abilities. In play it wore thin fast. The fix was not one better sound but a
repeatable way to make a few options per sound, hear them next to what ships
today, and wire in only what the human picked.

The workbench does not call any generator, download anything or edit a sound
bank. This is a manual procedure plus an original
[audition page template](../examples/sound-audition/README.md).

## 1. List every sound before generating

Write one row per sound the kit needs. Most weak audio comes from one cue
quietly doing several jobs, and the list makes that visible.

| Field | Example |
|---|---|
| Who | Which skill, passive, body part or prop makes it |
| When | The exact moment: gather step, release, impact, footstep, idle loop |
| Feel | Two or three words on character and loudness: "tiny, bright, quiet" |
| Now | What plays today, or "silent" |
| Variation | Pitch tiers (does pitch carry information, such as a charge count?), size tiers, take count |
| Length | Target seconds and where the peak should land against the animation |

Look for one sound shared across many jobs, sounds that repeat many times a
minute (these need the most variation), and casts whose animation has no
matching sound. Then pick a **small first batch**, led by what the playtester
hears most and likes least.

## 2. Generate 3 or 4 takes per sound, in batches

Write a short, concrete prompt per sound: the source ("static charge", "plate
armour"), the motion ("rushing out", "settling into a ring"), the texture
("crackle", "thump"), and production notes such as "close-mic, dry, quiet".
Ask for mono, 48 kHz, dry sounds with no music or reverb, and set a duration
close to the target length.

Generate 3 or 4 takes of each sound in one batch. Several distinct
**directions** for an important sound (for example "rush into a crackle",
"ringing release", "deep surge") are worth more than many takes of one prompt.
Record each take's prompt, generator settings and batch id next to the file so
a liked take can seed the next round.

With ElevenLabs sound effects in particular:

- Sound effects are text-to-sound. There is no audio-in "improve this sound"
  for effects; its audio-input tools are voice tools. To refine a cue, describe
  it closely in the prompt and layer or level locally.
- Generated files are served from `elevenlabsusercontent.com`. A sandboxed or
  cloud agent can generate but **cannot download** until that host is allowed
  in its network policy. Allow it before the first batch, or the session
  stalls with nothing on disk.
- Download links are signed and expire. Fetch fresh links when you download
  rather than saving old ones.
- Costs are small per second of audio. Track the credits spent per round in the
  round notes so the human can see the budget.

## 3. Process takes into a consistent set

Trim silence, cut to the target length, and normalize each set to a common
loudness so the human compares character, not volume. Size tiers can be set by
loudness, for example a small, medium and large spend at about -31, -27 and
-23 dB RMS. When pitch carries information, build each pitch step from the
same take (for example a 1-to-5 ladder) and audition the whole ladder as one
option, because a single step cannot show whether the climb reads.

Keep raw downloads and processed takes in a **git-ignored** folder (see
[local hygiene](local-hygiene.md)). Only the takes that get wired in are
committed, as bank sources.

## 4. Audition on a local page, grouped by sound

Build one static page per round that opens from disk. Each sound gets one
card that reads top to bottom:

1. **Now in game.** Play buttons for what ships today, with a flag:
   **Keep** or **Replace** (or "Leave silent" / "Add one" when nothing
   plays today). Say when these are raw source files, because in-game volume
   differs.
2. **Aiming for.** One or two sentences on what the new sound should do
   better than the current one.
3. **Options.** The new takes, grouped by direction, each with a play button
   and **Use** or **Drop**. The card header shows the current decision, such
   as "Replacing with Gaze spend A 2".

Sounds already in game can list their existing takes as Keep or Drop, plus a
"make new options next round" flag. A side list shows decisions so far, and
picks persist in the browser between reloads.

A **Copy picks** button writes a plain list the human pastes back to the
agent, for example:

```text
Gaze spend: Replace it
  Use: Gaze spend A 2 (GazeSpendA_2)
  Use: Gaze spend C 1 (GazeSpendC_1)
  Drop: Gaze spend B 3 (GazeSpendB_3)
Bank tick: Make new options next round
  Drop: Bank tick A set 1 (BankTickA_set1)
Armour rustle: Add one
  Use: Armour rustle 2 (ArmourRustle_2)
```

Each line carries a readable label and the exact take id, so the agent never
has to guess which file was meant.

## 5. Wire in only the Use takes

- Wire **only** Use and Keep takes. Dropped takes never reach the bank.
- Give each sound a sensible level against its neighbours: a tick heard many
  times a minute sits well under a release or cast.
- Add **random variation** so repeats differ: a random container over the Use
  takes with no immediate repeat, plus small pitch and volume randomization
  where pitch does not carry information. Where pitch does carry information,
  keep the steps exact and vary the take instead.
- Rebuild the bank and check that every untouched sound is byte-identical to
  the previous build, so the change is limited to what was picked.
- Make a short before/after listening file (old cues, then new cues) for the
  human to hear outside the game, then build and stage for a playtest (see
  [local hygiene](local-hygiene.md) for staging backups).

## 6. Liked takes seed the next round

- A **Use** on a new take seeds the next round: generate variations from that
  take's prompt (same wording with small changes in texture or length).
- When **every** option for a sound is dropped, try a new direction instead of
  more takes of the same prompt.
- Sounds flagged "make new options" go into the next batch even if nothing was
  replaced.
- Every later batch goes through the same page, with a new round folder, so
  earlier rounds stay available for comparison.

## Rights and provenance

Record the generator, plan, prompt, date and license terms for every
generated sound that ships, the same as any other asset in `files`. AI
generation does not by itself establish rights; check the generator's terms
for your plan before publishing.
