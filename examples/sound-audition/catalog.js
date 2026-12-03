// Audition catalog for one round. Loaded as a script so the page works from
// file:// without a server. Replace the sample entries with your own sounds;
// `file` paths are relative to index.html. Missing files show "no file".
window.AUDITION = {
  title: "Example survivor sound audition, round 1",
  key: "example-round-01", // browser storage key; change it for each round
  intro: "For each sound, flag what plays now, then mark each option Use or Drop. " +
    "Copy picks and paste the list back. Only Use and Keep takes get wired in. " +
    "'Now in game' clips are raw source files, so in-game volume differs.",
  sounds: [
    {
      id: "charge-spend",
      title: "Charge spend",
      who: "Primary special",
      when: "Stored charges are released into the attack",
      feel: "clear, satisfying release, still subtle",
      now: [{ label: "Shared spend (medium)", file: "current/spend_medium.wav" }],
      aim: "A release unique to this skill, instead of the generic spend every ability shares.",
      sets: [
        {
          title: "Direction A: rush that snaps into a crackle",
          prompt: "Stored static charge rushing out, quick rising electric whoosh that snaps into a bright crackle, close-mic, dry",
          takes: [
            { id: "SpendA_1", label: "Spend A 1", file: "takes/SpendA_1.wav" },
            { id: "SpendA_2", label: "Spend A 2", file: "takes/SpendA_2.wav" },
            { id: "SpendA_3", label: "Spend A 3", file: "takes/SpendA_3.wav" }
          ]
        },
        {
          title: "Direction B: ringing release",
          prompt: "Electric hum released all at once, bright metallic ring with a soft crackling bloom, short, dry",
          takes: [
            { id: "SpendB_1", label: "Spend B 1", file: "takes/SpendB_1.wav" },
            { id: "SpendB_2", label: "Spend B 2", file: "takes/SpendB_2.wav" }
          ]
        }
      ]
    },
    {
      id: "armour-rustle",
      title: "Armour rustle",
      who: "Body, during cast leans",
      when: "Torso leans back or folds forward on a cast",
      feel: "very quiet plate and cloth",
      now: [], // nothing plays today: the flags become "Leave silent" / "Add one"
      aim: "A barely-there movement detail so casts feel physical.",
      sets: [
        {
          title: "Plate and cloth",
          prompt: "Very quiet plate armour and heavy cloth shifting, short, close-mic, dry",
          takes: [
            { id: "Rustle_1", label: "Armour rustle 1", file: "takes/Rustle_1.wav" },
            { id: "Rustle_2", label: "Armour rustle 2", file: "takes/Rustle_2.wav" }
          ]
        }
      ]
    },
    {
      id: "bank-tick",
      title: "Bank tick (1 to 5 ladder)",
      who: "Charge meter",
      when: "Each charge is banked; pitch rises with the count",
      feel: "tiny, bright, quiet",
      kind: "existing", // already in game: takes read Keep/Drop, plus a "new options" flag
      now: [{ label: "Current ladder 1-5", file: "current/tick_ladder.wav" }],
      aim: "Each option plays the whole 1-to-5 climb, so you can judge whether the count reads.",
      sets: [
        {
          title: "Current takes",
          takes: [
            { id: "Tick_set1", label: "Tick set 1", file: "takes/Tick_set1.wav" },
            { id: "Tick_set2", label: "Tick set 2", file: "takes/Tick_set2.wav" }
          ]
        }
      ]
    }
  ]
};
