export const labDefinitions = [
  {
    "id": "sentence-length",
    "title": "Sentence Length and Readability",
    "description": "Measure average words per sentence in a piece of speech or writing to judge how easy it is to follow.",
    "scenario": "You transcribe a minute of your own speaking and want to know if your sentences are easy for a listener to follow.",
    "experiment": [
      "Count the words and sentences in a short transcript and read the average.",
      "Lower the sentence count while keeping the same words and watch the average climb past the clear range.",
      "Split one long sentence into two and recount to see the average drop back toward 15-20."
    ],
    "reflectionPrompts": [
      "Does your average fall inside the 15-20 words per sentence range that listeners follow easily?",
      "Which long sentences could you break in two without losing meaning?"
    ],
    "realWorld": "Used in speech coaching, presentation prep, writing for clarity, and editing transcripts for readability.",
    "inputs": [
      {
        "id": "words",
        "label": "Total words",
        "unit": "words",
        "min": 0,
        "max": 2000,
        "value": 120
      },
      {
        "id": "sentences",
        "label": "Total sentences",
        "unit": "sentences",
        "min": 1,
        "max": 200,
        "value": 8
      }
    ],
    "outputs": [
      {
        "label": "Average words per sentence",
        "formula": "words / sentences",
        "unit": "words/sentence"
      }
    ],
    "metaphor": "Like the length of a musical phrase: too long and the listener loses the tune before you reach the end.",
    "insight": "Around 15-20 words per sentence is clear for speech. Longer averages strain the listener; run the count on two samples and explain the direction of change before trusting the number.",
    "tryNext": [
      "Double the transcript word count while keeping the sentence count fixed; explain why the listener now has to hold longer chunks.",
      "Halve the sentence count; decide whether the average changed linearly or nonlinearly.",
      "Name one situation where a high words-per-sentence number would still be fine."
    ]
  },
  {
    "id": "error-density",
    "title": "Error Density",
    "description": "Measure how many grammar errors appear per sentence so you can track whether your accuracy is improving.",
    "scenario": "You mark every grammar slip in a transcript of your speech and want a single number to compare against last week.",
    "experiment": [
      "Count errors and sentences and read the errors per sentence.",
      "Hold the error count and add more sentences to watch the density fall.",
      "Fix half the errors and recount to see how much the density drops."
    ],
    "reflectionPrompts": [
      "Is your error density trending down across practice sessions?",
      "Which single error type accounts for most of your count?"
    ],
    "realWorld": "Used in language assessment, self-tracking progress, tutoring feedback, and editing review.",
    "inputs": [
      {
        "id": "errors",
        "label": "Total errors marked",
        "unit": "errors",
        "min": 0,
        "max": 500,
        "value": 6
      },
      {
        "id": "sentences",
        "label": "Total sentences",
        "unit": "sentences",
        "min": 1,
        "max": 200,
        "value": 8
      }
    ],
    "outputs": [
      {
        "label": "Errors per sentence",
        "formula": "errors / sentences",
        "unit": "errors/sentence"
      }
    ],
    "metaphor": "Like wrong notes per bar of music: a few are forgivable, but a steady rate breaks the flow.",
    "insight": "Density matters more than raw count because longer samples naturally hold more errors. Compare two samples of different length and explain the change before trusting the number.",
    "tryNext": [
      "Double the number of marked grammar slips while keeping the same transcript length; explain why raw error count and density now move together.",
      "Halve the error count; decide whether the result changed linearly or nonlinearly.",
      "Name one situation where a low error density could still hide a serious problem."
    ]
  },
  {
    "id": "clause-load",
    "title": "Clause Load",
    "description": "Measure clauses per sentence to see how much subordination you pack into each spoken sentence.",
    "scenario": "You suspect your sentences carry too many subordinate clauses for a listener to track in real time.",
    "experiment": [
      "Count clauses and sentences and read the clauses per sentence.",
      "Raise the clause count while holding sentences fixed and watch the load rise.",
      "Break a heavily subordinated sentence into two and recount to see the load ease."
    ],
    "reflectionPrompts": [
      "Are your sentences carrying more clauses than a listener can hold at once?",
      "Where could a subordinate clause become its own short sentence?"
    ],
    "realWorld": "Used in readability analysis, plain-language editing, public speaking coaching, and syntax study.",
    "inputs": [
      {
        "id": "clauses",
        "label": "Total clauses",
        "unit": "clauses",
        "min": 0,
        "max": 600,
        "value": 14
      },
      {
        "id": "sentences",
        "label": "Total sentences",
        "unit": "sentences",
        "min": 1,
        "max": 200,
        "value": 8
      }
    ],
    "outputs": [
      {
        "label": "Clauses per sentence",
        "formula": "clauses / sentences",
        "unit": "clauses/sentence"
      }
    ],
    "metaphor": "Like stacking chords on one beat: a little richness adds depth, too much turns to noise.",
    "insight": "A clause load near 1 is simple; much above 2 strains spoken comprehension. Run two samples and explain the direction of change before trusting the number.",
    "tryNext": [
      "Double the clause count while keeping the sentence count fixed; explain why the same number of sentences now feels harder to follow aloud.",
      "Halve the clause count; decide whether the result changed linearly or nonlinearly.",
      "Name one situation where a high clause load is actually appropriate."
    ]
  },
  {
    "id": "tense-consistency",
    "title": "Tense Consistency",
    "description": "Measure unwanted tense shifts per sentence to catch accidental jumps between past, present, and future.",
    "scenario": "You notice you sometimes slide from past to present mid-story and want to measure how often it happens.",
    "experiment": [
      "Count unwanted shifts and sentences and read the shifts per sentence.",
      "Hold the shift count and add sentences to watch the rate drop.",
      "Remove half the shifts by fixing verbs and recount to see the rate fall."
    ],
    "reflectionPrompts": [
      "How many sentences contain a tense shift you did not intend?",
      "Which kind of switch (past to present, present to past) happens most?"
    ],
    "realWorld": "Used in narrative editing, fluency coaching, writing review, and language assessment.",
    "inputs": [
      {
        "id": "shifts",
        "label": "Unwanted tense shifts",
        "unit": "shifts",
        "min": 0,
        "max": 500,
        "value": 3
      },
      {
        "id": "sentences",
        "label": "Total sentences",
        "unit": "sentences",
        "min": 1,
        "max": 200,
        "value": 8
      }
    ],
    "outputs": [
      {
        "label": "Shifts per sentence",
        "formula": "shifts / sentences",
        "unit": "shifts/sentence"
      }
    ],
    "metaphor": "Like changing key mid-song without meaning to: the listener feels the jolt even if they cannot name it.",
    "insight": "Aim for a rate near zero; any steady shift rate signals a tense control gap. Compare two samples and explain the change before trusting the number.",
    "tryNext": [
      "Double the unwanted tense shifts while keeping the same story length; explain why the listener loses the timeline faster.",
      "Halve the shift count; decide whether the result changed linearly or nonlinearly.",
      "Name one situation where a deliberate tense shift is correct, not an error."
    ]
  }
];
