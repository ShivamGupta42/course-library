export const labDefinitions = [
  {
    "id": "joint-torque",
    "title": "Joint Torque and Moment Arm",
    "description": "Estimate how load and distance change the rotational demand on a joint.",
    "scenario": "A learner holds a dumbbell while the arm angle and distance from the joint change. The same mass can feel very different because torque depends on moment arm.",
    "experiment": [
      "Start with 10 kg at 0.30 m and calculate joint torque.",
      "Double the distance while keeping the mass fixed and notice the torque response.",
      "Compare a close-to-body carry with an outstretched hold and name which tissue region feels loaded."
    ],
    "reflectionPrompts": [
      "Why can a light object feel heavy when held far from the body?",
      "What information is missing if you wanted to estimate actual muscle force instead of joint torque?"
    ],
    "realWorld": "Useful for lifting technique, shoulder raises, carrying groceries, ergonomic setup, and explaining why leverage matters more than weight alone.",
    "inputs": [
      {
        "id": "mass",
        "label": "External mass",
        "unit": "kg",
        "min": 0.1,
        "max": 80,
        "value": 10
      },
      {
        "id": "distance",
        "label": "Moment arm distance",
        "unit": "m",
        "min": 0.01,
        "max": 1.2,
        "value": 0.3
      },
      {
        "id": "reps",
        "label": "Repetitions",
        "unit": "count",
        "min": 1,
        "max": 50,
        "value": 8
      }
    ],
    "outputs": [
      {
        "label": "Joint torque per rep",
        "formula": "mass * 9.81 * distance",
        "unit": "N*m"
      },
      {
        "label": "Simple torque exposure",
        "formula": "mass * 9.81 * distance * reps",
        "unit": "N*m-reps"
      }
    ],
    "metaphor": "Like opening a heavy door from the handle instead of near the hinge: the same push creates a larger turning effect when distance grows.",
    "insight": "The useful comparison is not the object weight alone. Keep mass fixed, move the moment arm, and explain why torque and tissue demand rise together.",
    "tryNext": [
      "Hold mass fixed and double distance; describe why torque doubles.",
      "Hold distance fixed and halve mass; decide whether exposure changes by the same ratio.",
      "Name a case where torque misses the full story, such as pain sensitivity or a red flag symptom."
    ]
  },
  {
    "id": "load-progression",
    "title": "Load Progression Planner",
    "description": "Compare weekly training load changes and flag jumps that may exceed adaptation.",
    "scenario": "A person returns to training after a break and wants to increase weight or volume without assuming soreness means progress.",
    "experiment": [
      "Enter last week and this week load to calculate the percent jump.",
      "Try a 5-10% increase, then try a 40% jump and compare the warning score.",
      "Add soreness days and decide whether the next week should build, hold, or deload."
    ],
    "reflectionPrompts": [
      "Why do tendons and joints often object to sudden volume jumps even when muscles feel strong?",
      "What non-numeric signs would change the plan, such as sleep, swelling, fear, or sharp pain?"
    ],
    "realWorld": "Useful for strength training, running mileage, rehab exercises, workplace lifting, and return-to-sport progressions.",
    "inputs": [
      {
        "id": "previous",
        "label": "Previous weekly load",
        "unit": "sets*kg or minutes",
        "min": 1,
        "max": 10000,
        "value": 100
      },
      {
        "id": "current",
        "label": "Current weekly load",
        "unit": "same unit",
        "min": 1,
        "max": 15000,
        "value": 115
      },
      {
        "id": "soreness",
        "label": "Soreness lasting",
        "unit": "days",
        "min": 0,
        "max": 14,
        "value": 1
      }
    ],
    "outputs": [
      {
        "label": "Load increase",
        "formula": "(current - previous) / previous * 100",
        "unit": "%"
      },
      {
        "label": "Irritation score",
        "formula": "Math.max(0, (current - previous) / previous * 100 - 10) + soreness * 5",
        "unit": "points"
      }
    ],
    "metaphor": "Like adding plates before the scaffold has been bolted down: the frame may hold today, but the slow connectors need time to catch up.",
    "insight": "A weekly load number only helps when paired with recovery. Compare a small increase with a jump and explain whether the repair window can keep pace.",
    "tryNext": [
      "Raise current load by ten percent and note whether the irritation score stays controlled.",
      "Keep current load fixed but add soreness days; explain why the plan should hold or deload.",
      "Name a non-load factor, such as poor sleep or swelling, that would override the percent increase."
    ]
  },
  {
    "id": "cramp-pattern",
    "title": "Cramp and Pain Pattern Triage",
    "description": "Educational pattern check for cramps, tension, soreness, and warning signs.",
    "scenario": "A learner has a tight calf after exercise and wants to separate a common cramp pattern from signs that deserve professional assessment.",
    "experiment": [
      "Set red flags to 0 and compare short-duration cramp patterns after exercise.",
      "Raise duration and severity to see why persistent or severe symptoms need a different response.",
      "Turn red flags on and notice that the output stops being a self-management question."
    ],
    "reflectionPrompts": [
      "Why is this not a diagnosis even when the pattern looks familiar?",
      "Which details would a clinician ask for: onset, weakness, swelling, medication changes, fever, injury, or neurologic symptoms?"
    ],
    "realWorld": "Useful for deciding whether to rest, hydrate, gently stretch, monitor, or seek professional care when symptoms are unusual, severe, persistent, or linked to medical warning signs.",
    "inputs": [
      {
        "id": "duration",
        "label": "Symptom duration",
        "unit": "hours",
        "min": 0,
        "max": 720,
        "value": 1
      },
      {
        "id": "severity",
        "label": "Pain severity",
        "unit": "0-10",
        "min": 0,
        "max": 10,
        "value": 4
      },
      {
        "id": "redFlags",
        "label": "Red flags present",
        "unit": "0 no, 1 yes",
        "min": 0,
        "max": 1,
        "value": 0
      }
    ],
    "outputs": [
      {
        "label": "Concern index",
        "formula": "redFlags * 100 + severity * 7 + Math.min(duration, 72) / 2",
        "unit": "education points"
      },
      {
        "label": "Self-management fit",
        "formula": "Math.max(0, 100 - (redFlags * 100 + severity * 7 + Math.min(duration, 72) / 2))",
        "unit": "points"
      }
    ],
    "metaphor": "Like a campus fire alarm panel: a local sensor can clear quickly, but a spreading alarm changes the response from reset to inspection.",
    "insight": "The key comparison is symptom behavior. A short exercise cramp that clears with rest is different from persistent severe pain or red flags, even if both feel intense.",
    "tryNext": [
      "Set red flags to zero and shorten duration; explain why self-management fit rises.",
      "Increase severity and duration together; decide when monitoring stops being enough.",
      "Turn red flags on and state why the output becomes an assessment question rather than a cramp label."
    ]
  }
];
