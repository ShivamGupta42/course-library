export const labDefinitions = [
  {
    "id": "molarity",
    "title": "Molarity Calculator",
    "description": "Convert moles and volume into concentration.",
    "scenario": "A lab tech prepares a stock solution and must hit a target concentration before dilution.",
    "experiment": [
      "Calculate the default concentration.",
      "Double the volume while keeping moles fixed and compare the molarity.",
      "Find two different mole-volume pairs that produce the same concentration."
    ],
    "reflectionPrompts": [
      "Which quantity is extensive, and which one is a ratio?",
      "What measurement errors would dominate when the volume is very small?"
    ],
    "realWorld": "Core to buffers, titrations, IV fluids, reagent prep, and analytical chemistry workflows.",
    "inputs": [
      {
        "id": "moles",
        "label": "Solute amount",
        "unit": "mol",
        "min": 0.000001,
        "max": 100,
        "value": 0.25
      },
      {
        "id": "volume",
        "label": "Solution volume",
        "unit": "L",
        "min": 0.000001,
        "max": 1000,
        "value": 0.5
      }
    ],
    "outputs": [
      {
        "label": "Molarity",
        "formula": "moles / volume",
        "unit": "M"
      }
    ],
    "metaphor": "Like labeling a stock bottle by how many moles sit in each liter, not by the total scoop alone.",
    "insight": "Molarity is an intensive ratio: doubling moles and volume together leaves it unchanged, while changing either one alone shifts every dilution and titration calculation.",
    "tryNext": [
      "Double moles while volume is fixed; explain why the stock becomes twice as concentrated.",
      "Double volume while moles are fixed; connect the halved concentration to a dilution.",
      "Name a case where volume contraction or an impure solute would make moles divided by volume misleading."
    ]
  },
  {
    "id": "ideal-gas",
    "title": "Ideal Gas Pressure",
    "description": "Use PV = nRT with R in L atm mol^-1 K^-1.",
    "scenario": "A sealed gas syringe warms on a bench, and pressure must be estimated before a demonstration.",
    "experiment": [
      "Calculate pressure at room temperature.",
      "Keep moles fixed and halve the volume.",
      "Raise temperature and decide whether pressure changes additively or proportionally."
    ],
    "reflectionPrompts": [
      "Which changes are linear because particles are assumed independent?",
      "When would real-gas attractions make this estimate too simple?"
    ],
    "realWorld": "Used when estimating pressure in a gas syringe, sealed reaction vessel, carbon dioxide cartridge, or electrochemical-cell headspace where n, T, and V are measured.",
    "inputs": [
      {
        "id": "n",
        "label": "Moles",
        "unit": "mol",
        "min": 0.000001,
        "max": 100,
        "value": 1
      },
      {
        "id": "T",
        "label": "Temperature",
        "unit": "K",
        "min": 1,
        "max": 2000,
        "value": 298
      },
      {
        "id": "V",
        "label": "Volume",
        "unit": "L",
        "min": 0.000001,
        "max": 1000,
        "value": 24.5
      }
    ],
    "outputs": [
      {
        "label": "Pressure",
        "formula": "n * 0.082057 * T / V",
        "unit": "atm"
      }
    ],
    "metaphor": "Like commuters packed into a shuttle: more riders or hotter motion raises wall hits, while more cabin space lowers them.",
    "insight": "The ideal gas model ties pressure to collision frequency: P changes proportionally with n and T and inversely with V until high pressure or low temperature makes attractions matter.",
    "tryNext": [
      "Halve volume at fixed n and T; explain why pressure doubles.",
      "Raise T from 298 K to 596 K; use Kelvin proportionality, not Celsius intuition.",
      "Name a sealed-vessel case where attractions or condensation would make PV = nRT overpredict pressure."
    ]
  },
  {
    "id": "ph",
    "title": "pH from Hydronium",
    "description": "Convert hydronium concentration into pH.",
    "scenario": "A water-quality sample is tested after acid contamination, and the log scale must be interpreted.",
    "experiment": [
      "Calculate pH for the default hydronium concentration.",
      "Increase hydronium by a factor of ten and observe the pH shift.",
      "Try values near neutral water and explain why small concentration numbers matter."
    ],
    "reflectionPrompts": [
      "Why does a tenfold concentration change move pH by one unit?",
      "What chemistry is hidden when activity, buffering, or temperature changes?"
    ],
    "realWorld": "Used in water treatment, physiology, soil science, acid-base titration, and food safety.",
    "inputs": [
      {
        "id": "H",
        "label": "Hydronium concentration",
        "unit": "M",
        "min": 1e-14,
        "max": 10,
        "value": 0.000001
      }
    ],
    "outputs": [
      {
        "label": "pH",
        "formula": "-Math.log10(H)",
        "unit": ""
      },
      {
        "label": "pOH at 25 C",
        "formula": "14 + Math.log10(H)",
        "unit": ""
      }
    ],
    "metaphor": "Like earthquake magnitude for acid: each one-unit pH drop is a tenfold jump in hydronium, not a one-step subtraction.",
    "insight": "The log scale compresses concentration: a pH change of 1 means ten times the hydronium, while buffers or activity effects can decouple measured pH from the simple formula.",
    "tryNext": [
      "Increase hydronium tenfold; explain the one-unit pH decrease.",
      "Try 1e-7 M and 1e-9 M; decide when water autoionization makes the simple formula incomplete.",
      "Name a buffered sample where added acid changes capacity before it visibly changes pH."
    ]
  }
];
