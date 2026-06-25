export const labDefinitions = [
  {
    "id": "hardy-weinberg",
    "title": "Hardy-Weinberg Genotypes",
    "description": "Estimate genotype frequencies from allele frequency p.",
    "scenario": "A population genetics survey estimates one allele frequency and needs expected genotype frequencies.",
    "experiment": [
      "Calculate frequencies for p = 0.6.",
      "Move p toward 0.5 and observe heterozygosity.",
      "Move p near 0 or 1 and explain why rare alleles mostly hide in carriers."
    ],
    "reflectionPrompts": [
      "At which allele frequency is 2pq largest?",
      "Which assumptions break under selection, migration, drift, or nonrandom mating?"
    ],
    "realWorld": "Used in carrier screening, conservation genetics, evolution labs, and genotype expectation checks.",
    "inputs": [
      {
        "id": "p",
        "label": "Dominant allele frequency",
        "unit": "",
        "min": 0,
        "max": 1,
        "value": 0.6
      }
    ],
    "outputs": [
      {
        "label": "q",
        "formula": "1 - p",
        "unit": ""
      },
      {
        "label": "p^2",
        "formula": "p * p",
        "unit": ""
      },
      {
        "label": "2pq",
        "formula": "2 * p * (1 - p)",
        "unit": ""
      },
      {
        "label": "q^2",
        "formula": "(1 - p) * (1 - p)",
        "unit": ""
      }
    ],
    "metaphor": "Like sorting dorm mail into allele-pair mailboxes: one p label and one q label combine into visible genotypes, while carriers hide one recessive label.",
    "insight": "Compare p = 0.5 with p near 0 or 1. Heterozygosity peaks when both alleles are common, and recessive homozygotes disappear quickly when q is rare.",
    "tryNext": [
      "Set p to 0.5 and explain why 2pq is larger than either homozygote class.",
      "Move p to 0.95 and name where the recessive allele is mostly hidden.",
      "Name one Hardy-Weinberg assumption that a real campus sample could violate."
    ]
  },
  {
    "id": "growth",
    "title": "Population Growth",
    "description": "Model exponential growth over time.",
    "scenario": "A microbial culture or invasive population grows while resources are temporarily abundant.",
    "experiment": [
      "Calculate population after the default time.",
      "Double time and notice whether final population doubles.",
      "Set r negative and interpret decline instead of growth."
    ],
    "reflectionPrompts": [
      "Why does exponential growth make time the dangerous variable?",
      "What environmental limits would require a logistic or agent-based model?"
    ],
    "realWorld": "Used for outbreak intuition, cell culture planning, ecology, and population-risk forecasting.",
    "inputs": [
      {
        "id": "n0",
        "label": "Initial population",
        "unit": "",
        "min": 1,
        "max": 1000000000,
        "value": 1000
      },
      {
        "id": "r",
        "label": "Growth rate",
        "unit": "per time",
        "min": -5,
        "max": 5,
        "value": 0.15
      },
      {
        "id": "t",
        "label": "Time",
        "unit": "",
        "min": 0,
        "max": 100,
        "value": 12
      }
    ],
    "outputs": [
      {
        "label": "Population",
        "formula": "n0 * Math.exp(r * t)",
        "unit": ""
      }
    ],
    "metaphor": "Like an invite chain where every new student can invite more students, so time multiplies the number of inviters instead of adding one fixed amount.",
    "insight": "Change r and t separately. The rate sets the steepness, but time compounds through the exponent, so doubling time can more than double the final population.",
    "tryNext": [
      "Double t while holding r fixed and decide whether the population doubled or compounded.",
      "Set r below zero and explain why the same equation now describes decline.",
      "Name the resource limit that would force you to switch from exponential to logistic growth."
    ]
  },
  {
    "id": "gc-content",
    "title": "DNA GC Content",
    "description": "Compute GC percentage from nucleotide counts.",
    "scenario": "A sequencing run is checked for GC bias before downstream analysis.",
    "experiment": [
      "Calculate GC content for the default read counts.",
      "Increase G and C together and watch the percentage shift.",
      "Make the total count very small and decide whether the percentage is trustworthy."
    ],
    "reflectionPrompts": [
      "Why can the same percentage mean different confidence at different read depths?",
      "What biological or technical causes could create high or low GC content?"
    ],
    "realWorld": "Used in sequencing quality control, genome annotation, primer design, and metagenomics.",
    "inputs": [
      {
        "id": "g",
        "label": "G count",
        "unit": "",
        "min": 0,
        "max": 1000000,
        "value": 32
      },
      {
        "id": "c",
        "label": "C count",
        "unit": "",
        "min": 0,
        "max": 1000000,
        "value": 28
      },
      {
        "id": "a",
        "label": "A count",
        "unit": "",
        "min": 0,
        "max": 1000000,
        "value": 21
      },
      {
        "id": "t",
        "label": "T count",
        "unit": "",
        "min": 0,
        "max": 1000000,
        "value": 19
      }
    ],
    "outputs": [
      {
        "label": "GC content",
        "formula": "(g + c) / (a + t + g + c) * 100",
        "unit": "%"
      }
    ],
    "metaphor": "Like judging a playlist by the fraction of tracks in two genres: adding more total songs changes the percentage only if the added mix differs.",
    "insight": "Change G and C together, then change the total read depth. The percentage tracks composition, while low counts make the same percentage much less trustworthy.",
    "tryNext": [
      "Double G and C while holding A and T fixed and explain why GC percentage rises.",
      "Double all four bases and explain why the percentage stays the same but confidence improves.",
      "Name one sequencing-bias case where GC content would reflect the method instead of the genome."
    ]
  }
];
