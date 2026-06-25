export const labDefinitions = [
  {
    "id": "pacing",
    "title": "Speaking Pace",
    "description": "Compute your words-per-minute from a recorded passage so you can find a comfortable, intelligible pace.",
    "scenario": "You recorded a two-minute section of your talk and counted the words in the transcript.",
    "experiment": [
      "Calculate WPM for your default recording.",
      "Cut the word count by 10 percent while holding minutes fixed and watch the pace drop into the ideal band.",
      "Try the same words in less time to feel how a rushed delivery reads as a higher WPM."
    ],
    "reflectionPrompts": [
      "Where in your talk does pace climb fastest, and is that a nervous spot?",
      "Would slowing down cost clarity, or buy it?"
    ],
    "realWorld": "Used to rehearse keynotes, podcasts, lectures, voiceovers, and timed conference talks.",
    "inputs": [
      {
        "id": "words",
        "label": "Words spoken",
        "unit": "words",
        "min": 1,
        "max": 100000,
        "value": 280
      },
      {
        "id": "minutes",
        "label": "Minutes spoken",
        "unit": "min",
        "min": 0.1,
        "max": 600,
        "value": 2
      }
    ],
    "outputs": [
      {
        "label": "Speaking pace",
        "formula": "words/minutes",
        "unit": "WPM"
      }
    ],
    "metaphor": "Like the tempo of a song: too fast and the words blur, too slow and attention wanders.",
    "insight": "Most audiences follow best around 130-150 words per minute. Far above that and listeners drop words; well below and energy sags. Watch the recording, not just the number.",
    "tryNext": [
      "Re-record the same passage aiming for 140 WPM and compare how it feels.",
      "Mark the one sentence where you sped up and ask why.",
      "Add a deliberate pause and recompute; note how pace and clarity trade off."
    ]
  },
  {
    "id": "filler-rate",
    "title": "Filler-Word Rate",
    "description": "Measure how many filler words ('um', 'uh', 'like', 'you know') you use per minute.",
    "scenario": "You watched your recording back and tallied every filler word over a timed stretch.",
    "experiment": [
      "Calculate your filler rate for the default recording.",
      "Halve the filler count and see how much cleaner the per-minute rate becomes.",
      "Stretch the same fillers over a longer talk and notice the rate fall without any real improvement."
    ],
    "reflectionPrompts": [
      "Do fillers cluster at transitions or when you lose your place?",
      "Would a silent pause serve better than the filler you reach for?"
    ],
    "realWorld": "Used in interview prep, debate, broadcast training, and rehearsal for high-stakes talks.",
    "inputs": [
      {
        "id": "fillers",
        "label": "Filler words counted",
        "unit": "fillers",
        "min": 0,
        "max": 10000,
        "value": 12
      },
      {
        "id": "minutes",
        "label": "Minutes spoken",
        "unit": "min",
        "min": 0.1,
        "max": 600,
        "value": 3
      }
    ],
    "outputs": [
      {
        "label": "Filler rate",
        "formula": "fillers/minutes",
        "unit": "fillers/min"
      }
    ],
    "metaphor": "Like static on a radio: a little is tolerable, but past a point it drowns the signal.",
    "insight": "Under about one filler per minute reads as polished; several per minute starts to distract. Replacing fillers with short silent pauses usually lowers the rate fastest.",
    "tryNext": [
      "Re-record one paragraph and replace every 'um' with a pause.",
      "Identify your single most common filler and target only it.",
      "Recompute after a week of practice and compare the rates."
    ]
  },
  {
    "id": "pause-budget",
    "title": "Pause Budget",
    "description": "See how much actual speaking time is left in a slot once you spend time on deliberate pauses.",
    "scenario": "You have a fixed time slot and you want to use intentional pauses without running over.",
    "experiment": [
      "Calculate speaking time left for your default plan.",
      "Add more pauses and watch the remaining speaking time shrink.",
      "Lengthen each pause and see how quickly a generous pause budget eats the slot."
    ],
    "reflectionPrompts": [
      "Are your pauses placed for emphasis, or are they accidental stumbles?",
      "If speaking time runs short, do you cut content or shorten pauses?"
    ],
    "realWorld": "Used to plan timed talks, award speeches, sermons, and tightly scheduled conference slots.",
    "inputs": [
      {
        "id": "talk_seconds",
        "label": "Total slot length",
        "unit": "s",
        "min": 1,
        "max": 7200,
        "value": 300
      },
      {
        "id": "pauses",
        "label": "Number of pauses",
        "unit": "pauses",
        "min": 0,
        "max": 500,
        "value": 8
      },
      {
        "id": "avg_pause_seconds",
        "label": "Average pause length",
        "unit": "s",
        "min": 0,
        "max": 60,
        "value": 2
      }
    ],
    "outputs": [
      {
        "label": "Speaking time left",
        "formula": "talk_seconds - pauses*avg_pause_seconds",
        "unit": "s"
      }
    ],
    "metaphor": "Like a budget: every pause is a purchase, and silence is not free time.",
    "insight": "Well-placed pauses cost time but buy emphasis and comprehension. Plan them in deliberately so they land on your key lines instead of leaving you scrambling at the end.",
    "tryNext": [
      "Move pauses to land only after your three most important sentences.",
      "Trim each pause by half a second and see how much speaking time you recover.",
      "If the result goes negative, decide what content to cut."
    ]
  },
  {
    "id": "slide-density",
    "title": "Slide Density",
    "description": "Estimate how many words per second of stage time a slide forces the audience to read.",
    "scenario": "You have a text-heavy slide and you know roughly how long it stays on screen.",
    "experiment": [
      "Calculate the reading load for your default slide.",
      "Cut the words on the slide in half and watch the density drop.",
      "Leave the slide up longer and see how more dwell time eases the reading load."
    ],
    "reflectionPrompts": [
      "Is the audience reading your slide or listening to you? Can they do both?",
      "Which words on the slide could become a single image or headline?"
    ],
    "realWorld": "Used in deck design for pitches, lectures, product demos, and technical talks.",
    "inputs": [
      {
        "id": "words_on_slide",
        "label": "Words on the slide",
        "unit": "words",
        "min": 0,
        "max": 2000,
        "value": 40
      },
      {
        "id": "seconds_on_slide",
        "label": "Seconds slide is shown",
        "unit": "s",
        "min": 0.1,
        "max": 600,
        "value": 20
      }
    ],
    "outputs": [
      {
        "label": "Reading load",
        "formula": "words_on_slide/seconds_on_slide",
        "unit": "words/s"
      }
    ],
    "metaphor": "Like a billboard on a highway: if drivers can't read it in a glance, the message is lost.",
    "insight": "People read silently far faster than you speak, but a slide above roughly 2-3 words per second of dwell time pulls attention off you and onto the screen. Fewer words or longer dwell keeps eyes where you want them.",
    "tryNext": [
      "Rewrite the slide as one six-word headline and recompute.",
      "Split a dense slide into two and halve the words on each.",
      "Time how long you actually talk over the slide and use that for dwell."
    ]
  }
];
