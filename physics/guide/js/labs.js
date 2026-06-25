export const labDefinitions = [
  {
    "id": "kinematics",
    "title": "Kinematics Explorer",
    "description": "Compute velocity and displacement for constant acceleration.",
    "scenario": "A phone sensor records a cart rolling up a ramp and slowing under nearly constant acceleration.",
    "experiment": [
      "Start with the default values and calculate the cart position after 2 seconds.",
      "Change acceleration from -9.8 to -1 and notice how final velocity and displacement separate.",
      "Find one setting where the cart is still moving forward but displacement has started to shrink."
    ],
    "reflectionPrompts": [
      "Which output changes linearly with time, and which one bends because time is squared?",
      "What assumption would fail if air resistance or changing slope mattered?"
    ],
    "realWorld": "Used in motion capture, braking-distance estimates, ramp experiments, and robotics safety checks.",
    "inputs": [
      {
        "id": "v0",
        "label": "Initial velocity",
        "unit": "m/s",
        "min": -100,
        "max": 100,
        "value": 12
      },
      {
        "id": "a",
        "label": "Acceleration",
        "unit": "m/s^2",
        "min": -50,
        "max": 50,
        "value": -9.8
      },
      {
        "id": "t",
        "label": "Time",
        "unit": "s",
        "min": 0.01,
        "max": 100,
        "value": 2
      }
    ],
    "outputs": [
      {
        "label": "Final velocity",
        "formula": "v0 + a * t",
        "unit": "m/s"
      },
      {
        "label": "Displacement",
        "formula": "v0 * t + 0.5 * a * t * t",
        "unit": "m"
      }
    ],
    "metaphor": "Like reviewing frame-by-frame video: the starting speed sets the early motion, while acceleration changes each later frame.",
    "insight": "Velocity changes linearly with time, while displacement bends because time is squared. Compare both outputs before treating one number as the whole motion.",
    "tryNext": [
      "Double the time while holding v0 and a fixed; decide which output changed linearly and which changed quadratically.",
      "Set acceleration near zero and confirm the displacement reduces to nearly v0 times t.",
      "Name one ramp or falling-object situation where changing acceleration would break the constant-a model."
    ]
  },
  {
    "id": "coulomb",
    "title": "Coulomb Force",
    "description": "Estimate the magnitude of an electrostatic force.",
    "scenario": "Two charged particles or dust grains sit near each other in an electrostatic experiment.",
    "experiment": [
      "Calculate the default force, then double one charge and compare the result.",
      "Double the separation and check whether the force halves or quarters.",
      "Try a very small separation and decide whether the ideal point-charge model is still believable."
    ],
    "reflectionPrompts": [
      "Which input gives proportional change, and which input creates inverse-square change?",
      "Where would material shape, humidity, or charge leakage break this model?"
    ],
    "realWorld": "Useful for understanding sensors, electrophoresis, static discharge, and charged-particle instruments.",
    "inputs": [
      {
        "id": "q1",
        "label": "Charge 1",
        "unit": "C",
        "min": 1e-9,
        "max": 0.001,
        "value": 0.000001
      },
      {
        "id": "q2",
        "label": "Charge 2",
        "unit": "C",
        "min": 1e-9,
        "max": 0.001,
        "value": 0.000002
      },
      {
        "id": "r",
        "label": "Separation",
        "unit": "m",
        "min": 0.001,
        "max": 10,
        "value": 0.25
      }
    ],
    "outputs": [
      {
        "label": "Force magnitude",
        "formula": "8.9875517923e9 * Math.abs(q1 * q2) / (r * r)",
        "unit": "N"
      }
    ],
    "metaphor": "Like moving a lamp away from a wall: spreading the same source over more distance weakens the effect by area, not by plain distance.",
    "insight": "Charge changes the force in direct proportion, while separation changes it by an inverse square. Test both before trusting an electrostatic estimate.",
    "tryNext": [
      "Double one charge while holding separation fixed and check for a doubled force.",
      "Double the separation while holding both charges fixed and check for one-quarter force.",
      "Name one small-distance or humid-air situation where point charges would mislead you."
    ]
  },
  {
    "id": "photon",
    "title": "Photon Energy",
    "description": "Convert frequency into photon energy.",
    "scenario": "A detector compares red, green, and ultraviolet photons striking a semiconductor surface.",
    "experiment": [
      "Calculate the default visible-light photon energy.",
      "Lower frequency toward red light and then raise it toward ultraviolet.",
      "Look for the frequency where electron volts cross a rough material threshold."
    ],
    "reflectionPrompts": [
      "Why does brightness not change the energy of one photon?",
      "What extra information would you need to predict whether electrons are emitted?"
    ],
    "realWorld": "Shows up in LEDs, solar cells, spectroscopy, cameras, and photoelectric-effect measurements.",
    "inputs": [
      {
        "id": "f",
        "label": "Frequency",
        "unit": "Hz",
        "min": 1000000000,
        "max": 100000000000000000000,
        "value": 500000000000000
      }
    ],
    "outputs": [
      {
        "label": "Energy",
        "formula": "6.62607015e-34 * f",
        "unit": "J"
      },
      {
        "label": "Electron volts",
        "formula": "6.62607015e-34 * f / 1.602176634e-19",
        "unit": "eV"
      }
    ],
    "metaphor": "Like tuning a single note higher: one photon carries more energy when its frequency rises, independent of how many photons arrive.",
    "insight": "Photon energy tracks frequency one-to-one. Compare joules and electron volts, then decide whether one photon clears a material threshold.",
    "tryNext": [
      "Double the frequency and confirm both joules and electron volts double.",
      "Find the frequency that gives 1 eV and compare it with visible-light frequencies.",
      "Name one detector or material case where intensity alone cannot overcome a per-photon energy threshold."
    ]
  }
];
