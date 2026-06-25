// Reasoning-based quiz bank keyed by module id. Each question has a prompt
// (`question`), an `options` array, and a numeric `answer` index.
export const quizBank = {
  "00-orientation": [
    {
      "question": "In the dorm-cold case, why does dropping the control group (the classmates who stayed healthy) break the causal claim that contact drove the spread?",
      "options": [
        "Without the healthy group you cannot tell whether contact caused the spread or whether everyone caught it from a shared source",
        "The virus replication mechanism stops working once you remove a comparison group",
        "Removing the control changes the scale of the observation from population to molecule"
      ],
      "answer": 0,
      "explanation": "The healthy classmates supply the comparison that separates contact-driven spread from a shared-source exposure. The tempting option 'The virus replication mechanism stops working once you remove a comparison group' fails because the mechanism can still operate while the causal evidence disappears."
    },
    {
      "question": "Why does the same cold get described as 'a virus binding receptors and replicating' at one point and 'who contacted whom' at another?",
      "options": [
        "The two descriptions contradict each other, so only one can be correct",
        "They describe the same event at different scales, each answering a different question about the spread",
        "The cell-scale description is always more accurate than the population-scale one"
      ],
      "answer": 1,
      "explanation": "The correct option is right because receptor binding and contact tracing are two scales for the same cold, each answering a different question. The tempting option 'The cell-scale description is always more accurate' fails because population-scale contact data is the right scale for transmission."
    },
    {
      "question": "A drug kills bacteria on a lab plate but fails to cure the infection in a patient. What does this show about extending a mechanism across scales?",
      "options": [
        "The plate result was measured incorrectly and should be discarded",
        "Bacteria behave differently in a lab, so cell-scale results are never useful",
        "A claim tested at the cell scale can stop explaining the organism scale, where immune response, dosing, and tissue barriers intervene"
      ],
      "answer": 2,
      "explanation": "The plate result can be true at the cell scale while failing at the organism scale, where dose, immunity, and tissues change the outcome. The tempting option 'The plate result was measured incorrectly' fails because a valid small-scale test can still overreach."
    },
    {
      "question": "In the caffeine mechanism, what role does the receptor play in linking the molecule to the delayed sleep?",
      "options": [
        "Caffeine fits the adenosine receptor and blocks the sleep-pressure signal, so the body keeps acting alert",
        "Caffeine destroys the receptor permanently, which is why tolerance builds",
        "The receptor produces caffeine inside the neuron when the body is tired"
      ],
      "answer": 0,
      "explanation": "Caffeine delays sleep by fitting adenosine receptors and blocking a sleep-pressure signal. The tempting option 'Caffeine destroys the receptor permanently' fails because tolerance changes receptor response without requiring permanent receptor destruction."
    },
    {
      "question": "Why does a habitual heavy coffee drinker show a smaller sleep delay from the same evening dose than a first-time drinker?",
      "options": [
        "Heavy drinkers absorb caffeine more slowly through the stomach",
        "Tolerance changes the population and receptor response, so the same mechanism produces a weaker effect",
        "The mechanism is different in heavy drinkers; caffeine no longer reaches the brain"
      ],
      "answer": 1,
      "explanation": "Tolerance changes how a population of receptors and cells responds to the same caffeine dose, so the effect shrinks. The tempting option 'Heavy drinkers absorb caffeine more slowly through the stomach' fails because the module's mechanism is receptor response, not stomach absorption."
    },
    {
      "question": "What does pairing a mechanism with a control let a biological claim earn that a bare observation cannot?",
      "options": [
        "A larger sample size automatically",
        "The right to be stated at every scale at once without testing",
        "The word 'because', since the control rules out alternative causes for the observed effect"
      ],
      "answer": 2,
      "explanation": "A control lets the claim say 'because' by ruling out rival causes for the observation. The tempting option 'A larger sample size automatically' fails because more observations do not replace a comparison that isolates the cause."
    },
    {
      "question": "In the self-experiment, why must a zero-dose night show no difference between the two conditions for the meter to be trustworthy?",
      "options": [
        "Zero dose is the limiting case where the mechanism predicts no effect, so a difference there signals an uncontrolled variable",
        "Zero dose proves caffeine has no biological effect at any dose",
        "A zero-dose night doubles the effective sample size of the experiment"
      ],
      "answer": 0,
      "explanation": "Zero dose is the limiting case where caffeine should produce no sleep-delay difference, so a difference there exposes an uncontrolled variable. The tempting option 'Zero dose proves caffeine has no biological effect at any dose' fails because it tests only the no-caffeine condition."
    }
  ],
  "01-cell-structure": [
    {
      "question": "Why does compartmentalizing reactions into separate organelles let one cell run digestion and protein folding at the same time?",
      "options": [
        "Each compartment holds the local conditions one reaction needs, so acidic digestion and neutral folding never share the same space",
        "Organelles run their reactions in a fixed time order, so the cell never folds and digests at once",
        "The reactions are chemically identical, so the cell only needs one set of conditions"
      ],
      "answer": 0,
      "explanation": "Separate organelles maintain different local conditions, so acidic digestion and neutral protein folding can run at the same time. The tempting option 'Organelles run their reactions in a fixed time order' fails because compartmentalization separates spaces, not a single queue."
    },
    {
      "question": "If you made the plasma membrane fully permeable so any molecule crossed freely, why would ATP synthesis stall?",
      "options": [
        "The ribosomes would float away once the membrane dissolved",
        "The cell could no longer hold the ion and proton gradients that ATP synthase needs to run",
        "Glucose could no longer enter, starving the cell of raw material"
      ],
      "answer": 1,
      "explanation": "ATP synthase needs a maintained ion or proton gradient, and a fully permeable membrane would leak that stored difference away. The tempting option 'Glucose could no longer enter' fails because full permeability would make entry easier while destroying the gradient."
    },
    {
      "question": "Oxygen crosses the plasma membrane without a transport protein but sodium ions do not. What property explains the difference?",
      "options": [
        "Oxygen is smaller than a sodium ion, and size alone decides what crosses",
        "Oxygen is small and nonpolar, so it slips through the hydrophobic bilayer, while a charged ion cannot",
        "Sodium is too heavy to diffuse, so it always needs to be pumped"
      ],
      "answer": 1,
      "explanation": "Oxygen crosses because it is small and nonpolar, while charged sodium cannot pass the hydrophobic bilayer unaided. The tempting option 'size alone decides what crosses' fails because charge and polarity dominate membrane permeability."
    },
    {
      "question": "A mature red blood cell carries oxygen with almost no organelles. What does this show about compartmentalization?",
      "options": [
        "Compartments are one workable solution for running many reactions, not a strict requirement for every cell",
        "Red blood cells are not truly alive because they lack organelles",
        "Organelles only matter in plant cells, never in animal cells"
      ],
      "answer": 0,
      "explanation": "A red blood cell shows that some specialized cells can do their job with few compartments, so organelles are a powerful solution rather than a universal requirement. The tempting option 'Red blood cells are not truly alive' fails because their oxygen-carrying function still depends on cell structure."
    },
    {
      "question": "Animal cells in pure distilled water swell and burst while plant cells swell and hold. What accounts for the difference?",
      "options": [
        "Plant cell membranes block water, so no osmosis occurs in plants",
        "The rigid plant cell wall pushes back as turgor pressure and halts the inflow, while the animal cell has no wall",
        "Animal cells pump the water back out faster than it enters"
      ],
      "answer": 1,
      "explanation": "The plant cell wall resists water inflow with turgor pressure, while an animal cell lacks that rigid counterforce and lyses. The tempting option 'Plant cell membranes block water' fails because plant cells still take up water by osmosis."
    },
    {
      "question": "What distinguishes active transport from passive diffusion across a membrane?",
      "options": [
        "Active transport moves solutes down their gradient while diffusion moves them up",
        "Active transport spends ATP to pump a solute against its gradient, while diffusion moves it down the gradient for free",
        "Only active transport uses proteins; diffusion never involves any protein"
      ],
      "answer": 1,
      "explanation": "Active transport spends ATP to move solutes against gradients, while passive diffusion follows gradients without that energy input. The tempting option 'Only active transport uses proteins' fails because facilitated diffusion can use channels or carriers passively."
    },
    {
      "question": "Cyanide blocks the mitochondrial electron transport chain. Tracing the membrane-to-gradient-to-function chain, why does ATP production collapse?",
      "options": [
        "Cyanide dissolves the plasma membrane, so the whole cell leaks",
        "Without the electron chain the inner membrane cannot build its proton gradient, so ATP synthase has nothing to drive it",
        "Cyanide directly binds ATP and breaks it apart in the cytosol"
      ],
      "answer": 1,
      "explanation": "Cyanide blocks the mitochondrial electron transport chain, so the inner membrane cannot build the proton gradient that drives ATP synthase. The tempting option 'Cyanide dissolves the plasma membrane' fails because the collapse happens at the mitochondrial membrane-to-gradient step."
    }
  ],
  "02-biochemistry": [
    {
      "question": "Why can hexokinase drive glucose phosphorylation (ΔG ≈ +13.8 kJ/mol) forward inside a cell even though the reaction is uphill on its own?",
      "options": [
        "The enzyme adds energy to the substrate by binding it tightly at the active site",
        "The step is coupled to ATP hydrolysis (≈ -30.5 kJ/mol), making the combined ΔG negative",
        "The enzyme reverses the sign of ΔG so the reaction becomes spontaneous"
      ],
      "answer": 1,
      "explanation": "ATP hydrolysis supplies enough negative free energy to make the coupled phosphorylation step favorable overall. The tempting option 'The enzyme adds energy to the substrate' fails because enzymes lower activation barriers rather than supplying free energy."
    },
    {
      "question": "An enzyme speeds a reaction without being consumed. Why is it wrong to call it a source of free energy?",
      "options": [
        "Because it only lowers the activation-energy barrier; the energy still comes from ATP or the substrate, and ΔG is unchanged",
        "Because enzymes are catalysts that supply a small fixed amount of energy each cycle",
        "Because the enzyme stores energy in its active site and releases it to the product"
      ],
      "answer": 0,
      "explanation": "An enzyme speeds a reaction by lowering the activation-energy barrier while leaving the reaction's ΔG unchanged. The tempting option 'enzymes are catalysts that supply a small fixed amount of energy' fails because catalysts are not consumed energy sources."
    },
    {
      "question": "Heating an enzyme past its optimum toward 60 C slows the reaction it catalyzes. What changes, and what does not?",
      "options": [
        "The ΔG of the reaction becomes positive, so the reaction can no longer run",
        "The active site loses its shape and stops binding substrate, while the reaction's ΔG stays the same",
        "The substrate is destroyed by heat, so there is nothing left to react"
      ],
      "answer": 1,
      "explanation": "Heat denatures the enzyme's active site, lowering catalysis, but the reaction's thermodynamic ΔG does not change for that reason. The tempting option 'The ΔG of the reaction becomes positive' fails because temperature damage affects protein shape, not the sign of free energy in this explanation."
    },
    {
      "question": "What does ΔG < 0 tell you about a reaction?",
      "options": [
        "The reaction releases heat and must be fast",
        "The reaction is spontaneous in the forward direction under those conditions",
        "The reaction requires an enzyme to proceed at all"
      ],
      "answer": 1,
      "explanation": "A negative ΔG means the forward reaction is thermodynamically favorable under the stated conditions. The tempting option 'releases heat and must be fast' fails because spontaneity does not guarantee speed or require heat release."
    },
    {
      "question": "Textbooks quote 38 ATP per glucose, but real cells bank closer to 30. Why is the lower number more accurate?",
      "options": [
        "The mitochondrion spends part of its proton gradient on transport and leaks, so the realized yield falls short of the ideal",
        "Glucose is never fully oxidized in a living cell",
        "The extra 8 ATP are consumed by the enzymes that catalyze glycolysis"
      ],
      "answer": 0,
      "explanation": "Real mitochondria spend and leak some proton-gradient energy, so ATP yield falls below the ideal accounting number. The tempting option 'Glucose is never fully oxidized' fails because the main loss is coupling efficiency, not failure to oxidize glucose."
    },
    {
      "question": "A lactose-intolerant person produces little lactase. Why does the dining-hall ice cream cause gas?",
      "options": [
        "The missing enzyme leaves lactose undigested, so gut bacteria ferment it into gas",
        "The ice cream lacks the nutrient needed to digest its own sugar",
        "Lactose is toxic and the body expels it as gas"
      ],
      "answer": 0,
      "explanation": "Low lactase leaves lactose intact, and gut bacteria ferment that undigested sugar into gas. The tempting option 'The ice cream lacks the nutrient needed to digest its own sugar' fails because digestion depends on the person's enzyme, not a nutrient inside the food."
    },
    {
      "question": "What distinguishes a competitive inhibitor's effect on an enzyme from raising the temperature past the optimum?",
      "options": [
        "Both permanently denature the protein and unfold its active site",
        "A competitive inhibitor occupies the active site reversibly, while heat unfolds the protein; neither changes ΔG",
        "A competitive inhibitor lowers ΔG, while heat raises it"
      ],
      "answer": 1,
      "explanation": "A competitive inhibitor reversibly competes at the active site, while excessive heat unfolds the enzyme; neither changes ΔG. The tempting option 'Both permanently denature the protein' fails because competitive inhibition does not require unfolding."
    }
  ],
  "03-genetics": [
    {
      "question": "Two brown-eyed parents have a blue-eyed child. What must be true about each parent's genotype for B (brown) dominant over b (blue)?",
      "options": [
        "At least one parent is homozygous BB",
        "Both parents are heterozygous Bb, each carrying a hidden recessive b allele",
        "Both parents are homozygous recessive bb"
      ],
      "answer": 1,
      "explanation": "A blue-eyed child must receive a b allele from each brown-eyed parent, so both parents must be Bb carriers. The tempting option 'At least one parent is homozygous BB' fails because a BB parent cannot pass a recessive b allele."
    },
    {
      "question": "In a Bb x Bb cross the phenotype ratio is 3:1 but the genotype ratio is 1:2:1. Why do the ratios differ?",
      "options": [
        "Full dominance makes BB and Bb look identical, collapsing two genotype classes into one phenotype",
        "Meiosis produces more dominant gametes than recessive ones",
        "The recessive allele mutates into the dominant form in some cells"
      ],
      "answer": 0,
      "explanation": "With full dominance, BB and Bb produce the same brown phenotype, so two genotype boxes collapse into one phenotype class. The tempting option 'Meiosis produces more dominant gametes' fails because segregation sends B and b into gametes equally from a Bb parent."
    },
    {
      "question": "You change one parent in a cross from heterozygous Bb to homozygous recessive bb. How does the fraction of offspring showing the recessive phenotype change?",
      "options": [
        "It stays at one in four because the other parent is unchanged",
        "It drops to zero because bb cannot pass a dominant allele",
        "It rises to one in two because every gamete from the bb parent already carries b"
      ],
      "answer": 2,
      "explanation": "The bb parent gives b to every child, so a Bb partner yields bb offspring half the time. The tempting option 'It stays at one in four because the other parent is unchanged' fails because changing one parent's gametes changes the Punnett square."
    },
    {
      "question": "Mendel's law of segregation is the assumption that makes a Punnett square valid. What does it state?",
      "options": [
        "The two alleles of a gene separate into different gametes, so each gamete carries one copy",
        "Dominant alleles are always more common in a population than recessive ones",
        "Alleles on different chromosomes are inherited together as a block"
      ],
      "answer": 0,
      "explanation": "Segregation says the two alleles of a gene separate so each gamete carries one copy, which is what a Punnett square lists. The tempting option 'Dominant alleles are always more common' fails because dominance describes heterozygote phenotype, not population frequency."
    },
    {
      "question": "A cross between two heterozygotes for a coat-color gene yields offspring in a clean 1:2:1 ratio of black, gray, and white instead of a 3:1 ratio. Which assumption of the simple model broke?",
      "options": [
        "Segregation failed, so gametes carried two alleles",
        "Full dominance failed: the heterozygote shows a blended intermediate phenotype (incomplete dominance)",
        "The trait is controlled by genes on the sex chromosome"
      ],
      "answer": 1,
      "explanation": "A 1:2:1 set of black, gray, and white phenotypes shows the heterozygote has its own blended phenotype, so full dominance failed. The tempting option 'Segregation failed' fails because the 1:2:1 ratio is exactly the genotype ratio expected from segregation."
    },
    {
      "question": "Two genes that a textbook treats as independent instead appear together in offspring far more often than a dihybrid cross predicts. What is the most likely cause?",
      "options": [
        "The two genes sit close together on the same chromosome and are linked",
        "One gene is dominant and the other is recessive",
        "The parents were both homozygous for both genes"
      ],
      "answer": 0,
      "explanation": "Genes inherited together more often than independent assortment predicts are likely linked on the same chromosome. The tempting option 'One gene is dominant and the other is recessive' fails because dominance affects phenotype display, not whether loci assort together."
    },
    {
      "question": "A student says 'dominant' means the allele is stronger and more common in the population. Why is this wrong?",
      "options": [
        "Dominant alleles are always rarer than recessive ones",
        "Dominant describes which phenotype shows in a heterozygote, not the allele's frequency or any physical strength",
        "Dominant and recessive are interchangeable labels with no real meaning"
      ],
      "answer": 1,
      "explanation": "Dominant means the heterozygote shows that phenotype; it says nothing about strength, benefit, or frequency. The tempting option 'Dominant alleles are always rarer' fails for the same reason, since frequency is a population fact separate from dominance."
    }
  ],
  "04-molecular-biology": [
    {
      "question": "Why must a DNA alphabet of only four bases use triplet codons to specify the twenty amino acids?",
      "options": [
        "Two-base codons give only 16 combinations, fewer than 20, while triplets give 64, enough to name all twenty amino acids plus stops",
        "Each amino acid physically binds exactly three DNA bases at once",
        "Triplets are required so that A always pairs with G inside the codon"
      ],
      "answer": 0,
      "explanation": "Triplet codons are needed because two-base words provide only 16 combinations, while three-base words provide 64, enough for amino acids and stop signals. The tempting option 'Each amino acid physically binds exactly three DNA bases' fails because codons are read through RNA and tRNA, not by amino acids directly binding DNA."
    },
    {
      "question": "Two cells in one person share identical DNA, yet a neuron and a skin cell make different proteins. What explains the difference?",
      "options": [
        "The DNA sequence mutates differently in each cell type",
        "Gene regulation transcribes a different subset of genes in each cell, so the same genome runs different proteins",
        "Neurons use RNA as their genetic material while skin cells use DNA"
      ],
      "answer": 1,
      "explanation": "A neuron and skin cell use different regulatory programs, so the same genome produces different mRNA and protein sets. The tempting option 'The DNA sequence mutates differently' fails because ordinary cell differentiation does not require each cell type to carry a different genome."
    },
    {
      "question": "A mutation changes one mRNA codon from GAA to GAG, but the protein is unchanged. Why does this happen?",
      "options": [
        "The ribosome skips any codon ending in G",
        "Both GAA and GAG specify the same amino acid, so the genetic code's redundancy makes the change silent",
        "GAG is a stop codon that the cell ignores at that position"
      ],
      "answer": 1,
      "explanation": "GAA and GAG both encode the same amino acid, so the base change is silent at the protein level. The tempting option 'GAG is a stop codon' fails because GAG codes for glutamate, not termination."
    },
    {
      "question": "What does the central dogma actually claim, and what does it NOT tell you?",
      "options": [
        "It fixes the direction of information flow from DNA to RNA to protein, but it does not tell you which genes a given cell expresses",
        "It guarantees every gene is transcribed in every cell at equal rates",
        "It states that proteins can rewrite the DNA sequence that encoded them"
      ],
      "answer": 0,
      "explanation": "The central dogma describes information flow from DNA to RNA to protein, while gene regulation decides which genes a cell expresses. The tempting option 'It guarantees every gene is transcribed in every cell' fails because expression is selective."
    },
    {
      "question": "An mRNA vaccine enters the central dogma at which step, and why does that matter?",
      "options": [
        "At transcription, because the vaccine carries a DNA template that must be copied first",
        "At translation, because the vaccine supplies ready-made mRNA that ribosomes read directly, skipping DNA entirely",
        "At replication, because the vaccine must integrate into the genome to work"
      ],
      "answer": 1,
      "explanation": "An mRNA vaccine supplies mRNA that ribosomes translate directly, so it enters after transcription and does not need DNA. The tempting option 'At transcription' fails because the vaccine is already RNA, not a DNA template to copy."
    },
    {
      "question": "Deleting one base near the start of a gene's coding region usually damages the protein far more than swapping one base. Why?",
      "options": [
        "A deletion shifts the reading frame, so every downstream codon is misread, whereas a single swap changes at most one amino acid",
        "A deletion removes an entire amino acid while a swap removes none",
        "Deletions always create a new promoter that silences the gene"
      ],
      "answer": 0,
      "explanation": "A one-base deletion shifts the reading frame, causing downstream codons to be read incorrectly. The tempting option 'A deletion removes an entire amino acid while a swap removes none' fails because a single-base deletion changes many codons rather than one clean amino-acid slot."
    },
    {
      "question": "Retroviruses copy RNA back into DNA using reverse transcriptase. What does this reveal about the DNA-to-RNA-to-protein arrow?",
      "options": [
        "The arrow is always two-way for every organism",
        "Information flow can run RNA to DNA in some systems, so the clean one-way arrow is an approximation, not an absolute law",
        "Reverse transcriptase translates protein directly back into DNA"
      ],
      "answer": 1,
      "explanation": "Reverse transcriptase shows that RNA can be copied into DNA in some systems, making the simple arrow an approximation. The tempting option 'The arrow is always two-way for every organism' fails because reverse transcription is a specific exception, not a universal rule."
    }
  ],
  "05-evolution": [
    {
      "question": "A bacterial population that one antibiotic wiped out last year now survives the same drug. What changed across the generations?",
      "options": [
        "Individual bacteria sensed the drug and learned to produce a resistance protein",
        "Resistant variants already present reproduced more while susceptible ones died, so the allele's frequency rose",
        "The antibiotic weakened over time and stopped killing any bacteria"
      ],
      "answer": 1,
      "explanation": "Drug pressure lets already resistant variants survive and reproduce, raising the resistance allele's frequency across generations. The tempting option 'Individual bacteria sensed the drug and learned' fails because evolution changes populations through heritable variation, not learned responses by individuals."
    },
    {
      "question": "What does fitness (w) actually measure for a genotype?",
      "options": [
        "Its physical strength or how long an individual organism lives",
        "Its relative reproductive success, meaning how many surviving offspring it leaves compared with other genotypes",
        "The total number of genes it carries"
      ],
      "answer": 1,
      "explanation": "Fitness measures relative reproductive success, so the genotype leaving more surviving offspring has higher w. The tempting option 'physical strength or how long an individual organism lives' fails because strength and lifespan matter only if they translate into offspring."
    },
    {
      "question": "You hand every bacterium in a population the resistance allele, erasing all variation for that trait. What happens under strong drug pressure?",
      "options": [
        "Selection still raises the resistance frequency because the drug is strong",
        "Allele frequencies hold steady because selection has no variation to sort",
        "The population evolves faster since every member is now resistant"
      ],
      "answer": 1,
      "explanation": "If every bacterium has the resistance allele, selection has no trait variation to sort and the allele frequency stays fixed. The tempting option 'Selection still raises the resistance frequency because the drug is strong' fails because selection requires differences among variants."
    },
    {
      "question": "A neutral allele rises to fixation in a small founder population. Why is calling this adaptation a mistake?",
      "options": [
        "Random genetic drift can fix a neutral allele by chance, with no fitness advantage involved",
        "Fixation is impossible without selection, so a fitness edge must exist",
        "Neutral alleles cannot change frequency at all"
      ],
      "answer": 0,
      "explanation": "Genetic drift can fix a neutral allele by chance in a small founder population, with no fitness advantage. The tempting option 'Fixation is impossible without selection' fails because random sampling can move allele frequencies to fixation."
    },
    {
      "question": "A population's genotype counts deviate from the Hardy-Weinberg prediction p² + 2pq + q² = 1. What does that deviation tell you?",
      "options": [
        "The equation was applied with the wrong total, since real populations always match it",
        "Some evolutionary force such as selection, drift, mutation, or migration is acting on the population",
        "The population has stopped evolving and reached equilibrium"
      ],
      "answer": 1,
      "explanation": "Hardy-Weinberg is a null expectation, so deviation points to forces such as selection, drift, mutation, or migration. The tempting option 'real populations always match it' fails because the match holds only when its assumptions hold."
    },
    {
      "question": "Why is it wrong to say an individual moth evolves when dark moths come to dominate soot-darkened bark?",
      "options": [
        "Each moth keeps its phenotype for life; what changes is the allele frequency across the population over generations",
        "Individual moths gradually darken their wings in response to the bark",
        "Evolution acts on single organisms, not on populations"
      ],
      "answer": 0,
      "explanation": "An individual moth keeps its phenotype during life; evolution is the change in allele frequencies across generations. The tempting option 'Individual moths gradually darken their wings' fails because the classic case sorts existing variation rather than recoloring individuals."
    },
    {
      "question": "Selection acting on abundant standing variation moves a trait quickly, but waiting on a brand-new beneficial mutation moves it slowly. Why?",
      "options": [
        "New mutations are always harmful, so selection removes them",
        "Standing variation is already present at usable frequency, while a new mutation must first arise and survive drift before selection can amplify it",
        "Mutation rate is faster than reproduction, so new mutations spread first"
      ],
      "answer": 1,
      "explanation": "Standing variation starts at a usable frequency, so selection can amplify it quickly, while a new mutation must first appear and survive drift. The tempting option 'New mutations are always harmful' fails because beneficial mutations exist but begin rare."
    }
  ],
  "06-ecology": [
    {
      "question": "Why do top predators like hawks stay rare while the oaks at the base of their food chain are common?",
      "options": [
        "Predators reproduce more slowly than plants by a fixed biological law",
        "Only about 10% of energy transfers to each higher trophic level, so far less energy remains to support predators",
        "Hawks deliberately limit their own numbers to avoid exhausting their prey"
      ],
      "answer": 1,
      "explanation": "Energy transfer is inefficient, so only a small fraction of producer energy reaches each higher trophic level, leaving little biomass for hawks. The tempting option 'Predators reproduce more slowly by a fixed biological law' fails because the module explains rarity through energy flow."
    },
    {
      "question": "In the logistic model dN/dt = rN(1 - N/K), what does the carrying capacity K represent?",
      "options": [
        "The fastest rate at which the population can possibly grow",
        "The maximum population size the environment can sustain, where growth flattens to zero",
        "The starting population at time zero"
      ],
      "answer": 1,
      "explanation": "K is the sustainable population size where the logistic growth term falls to zero. The tempting option 'The fastest rate at which the population can possibly grow' fails because that role belongs to growth rate, not carrying capacity."
    },
    {
      "question": "A population sits at N = 490 with K = 500 and r = 0.5. Why is its growth rate so much smaller than when N = 50?",
      "options": [
        "Because the (1 - N/K) term shrinks toward zero as N approaches K, throttling growth from crowding",
        "Because r drops automatically once a population gets large",
        "Because near K the population has reached its maximum intrinsic growth rate"
      ],
      "answer": 0,
      "explanation": "Near K, the factor (1 - N/K) is close to zero, so crowding throttles growth. The tempting option 'r drops automatically once a population gets large' fails because r is held fixed in the logistic equation."
    },
    {
      "question": "Two species' populations rise and fall together over several years. Why does this correlation fail to establish that one preys on the other?",
      "options": [
        "Correlation always proves causation in ecology, so the inference is actually valid",
        "They could compete, share a common predator, or both track the same weather, so the mechanism stays undetermined",
        "Populations can never be measured accurately enough to compare"
      ],
      "answer": 1,
      "explanation": "Synchronized population changes could come from competition, shared weather, or a common predator, so correlation alone does not identify predation. The tempting option 'Correlation always proves causation' fails because mechanism needs an isolating test."
    },
    {
      "question": "Why should the 10 percent energy transfer rule be read as an order-of-magnitude guide rather than an exact constant?",
      "options": [
        "Because energy is never actually lost between trophic levels",
        "Because measured transfer efficiency ranges from about 5 to 20 percent across real ecosystems",
        "Because the rule applies only to producers and not to consumers"
      ],
      "answer": 1,
      "explanation": "The 10 percent rule is a rough guide because real transfer efficiencies vary across ecosystems. The tempting option 'energy is never actually lost between trophic levels' fails because much energy is dissipated as heat and metabolism."
    },
    {
      "question": "Real populations often overshoot their carrying capacity and then crash. Which logistic assumption does this violate?",
      "options": [
        "The assumption that K is large compared to N",
        "The assumption of instant feedback, since births respond to last season's conditions, not the current density",
        "The assumption that r is a positive number"
      ],
      "answer": 1,
      "explanation": "Overshoot and crash reveal delayed density feedback, since births and deaths respond to earlier conditions. The tempting option 'The assumption that K is large compared to N' fails because the issue is response timing, not K's size."
    },
    {
      "question": "Removing the hawks from the campus ecosystem causes the squirrel population to climb and then crash. What drives the crash?",
      "options": [
        "The squirrels exhaust the oak food supply, pushing the population past what the habitat can feed",
        "The absence of predators directly lowers squirrel birth rates",
        "Nutrient cycling stops once a predator is removed"
      ],
      "answer": 0,
      "explanation": "Without hawks, squirrels can exceed the oak food supply and then crash from resource exhaustion. The tempting option 'The absence of predators directly lowers squirrel birth rates' fails because predator removal usually releases the prey before resources become limiting."
    }
  ],
  "07-physiology": [
    {
      "question": "Why does shivering switch off once core temperature climbs back to 37 degrees Celsius?",
      "options": [
        "Negative feedback drives the response in proportion to the error, so as the error nears zero the effector action fades",
        "The hypothalamus runs out of signaling capacity after sustained shivering",
        "Positive feedback amplifies the cold response until heat is generated"
      ],
      "answer": 0,
      "explanation": "Negative feedback reduces effector output as the temperature error approaches zero, so shivering fades at the set point. The tempting option 'The hypothalamus runs out of signaling capacity' fails because the shutoff is controlled correction, not exhaustion."
    },
    {
      "question": "What does the 'set point' represent in a homeostatic loop?",
      "options": [
        "The maximum safe value a variable can reach before damage",
        "The target value the control center defends, against which it measures error",
        "The rate at which effectors can change the variable"
      ],
      "answer": 1,
      "explanation": "The set point is the defended target value that the control center compares against the sensed variable. The tempting option 'maximum safe value' fails because damage thresholds are limits, not the value the loop tries to maintain."
    },
    {
      "question": "Insulin and glucagon push blood glucose in opposite directions. Why does the body need both rather than just one?",
      "options": [
        "Two hormones make the response faster than any single hormone could",
        "Correcting a loop in both directions lets effectors oppose either a rise or a fall back toward the set point",
        "Insulin handles short-term swings and glucagon handles long-term ones only"
      ],
      "answer": 1,
      "explanation": "Insulin and glucagon let the body correct glucose errors above and below the set point. The tempting option 'Two hormones make the response faster' fails because the key need is bidirectional control, not speed alone."
    },
    {
      "question": "Childbirth contractions intensify until delivery instead of settling. What does this reveal about the loop?",
      "options": [
        "It uses positive feedback, where the response amplifies the change until an external event ends it",
        "It is a negative-feedback loop with an unusually high set point",
        "Its sensor reads the variable but its control center is absent"
      ],
      "answer": 0,
      "explanation": "Childbirth uses positive feedback because contractions intensify the signal until delivery ends the loop. The tempting option 'negative feedback with an unusually high set point' fails because negative feedback would damp the contractions rather than amplify them."
    },
    {
      "question": "If a homeostatic loop has too much delay between sensing and responding, what changes in its behavior?",
      "options": [
        "The variable locks at the set point and stops responding",
        "The variable overshoots and oscillates instead of settling smoothly",
        "The loop converts to positive feedback"
      ],
      "answer": 1,
      "explanation": "A long sensing-response delay makes correction arrive late, causing overshoot and oscillation. The tempting option 'The variable locks at the set point' fails because delayed feedback destabilizes settling rather than freezing it."
    },
    {
      "question": "Writing the loop as effector action proportional to negative error captures which defining feature of negative feedback?",
      "options": [
        "The response grows without bound as the error grows",
        "The response opposes the deviation, so it shrinks the error toward zero",
        "The response is independent of the size of the error"
      ],
      "answer": 1,
      "explanation": "Negative error means the effector acts against the deviation and drives the variable back toward the set point. The tempting option 'response grows without bound' fails because unbounded amplification describes positive feedback."
    },
    {
      "question": "A fitter person's heart rate returns to resting faster after exercise. In feedback terms, what differs?",
      "options": [
        "Their resting set point is lower, so there is less error to correct",
        "Their loop closes the error faster, correcting the same deviation in less time",
        "Their sensors stop reading the variable sooner during recovery"
      ],
      "answer": 1,
      "explanation": "A fitter recovery loop reduces the same heart-rate error faster, returning to resting sooner. The tempting option 'Their resting set point is lower' fails because the question concerns the correction rate after exercise."
    }
  ],
  "08-lab-methods": [
    {
      "question": "Why does dropping the untreated control plate make a low treated colony count uninterpretable?",
      "options": [
        "Without the control you cannot tell whether the agent worked or few bacteria were ever present",
        "The control plate is what physically kills the bacteria on the treated plate",
        "A treated plate alone always overcounts colonies, so its number is too high to trust"
      ],
      "answer": 0,
      "explanation": "The untreated control plate establishes how many colonies would grow without the agent, so the low treated count can be interpreted. The tempting option 'The control plate is what physically kills the bacteria' fails because controls explain comparisons, not mechanisms on other plates."
    },
    {
      "question": "Replicates of the same condition spread by about 30 colonies, and treated-minus-control is 760. What does that comparison establish?",
      "options": [
        "Nothing, because effect size and replicate spread measure unrelated things",
        "The effect dwarfs the measurement noise, so the difference is real rather than wobble",
        "The result is inconclusive until the spread is larger than the effect"
      ],
      "answer": 1,
      "explanation": "A 760-colony effect is far larger than a 30-colony replicate spread, so the treatment difference is bigger than measurement wobble. The tempting option 'effect size and replicate spread measure unrelated things' fails because replicate spread is the noise floor for judging the effect."
    },
    {
      "question": "An assay reports a sample as 'not detected.' What does that result actually mean?",
      "options": [
        "The pathogen is confirmed absent from the sample",
        "The instrument failed and the run must be discarded",
        "The amount present fell below the detection limit of that assay, not necessarily zero"
      ],
      "answer": 2,
      "explanation": "Not detected means the amount is below that assay's detection limit, not proven absent. The tempting option 'The pathogen is confirmed absent' fails because low amounts can escape detection."
    },
    {
      "question": "On a rapid antigen cassette, why does a faint test line count as a positive only when the control line also appears?",
      "options": [
        "The control line confirms the assay ran correctly, so without it the test line is uninterpretable",
        "The control line is the actual result and the test line is decorative",
        "Two lines always mean a stronger infection than one line"
      ],
      "answer": 0,
      "explanation": "The control line shows the cassette ran correctly, making the faint test line interpretable as a positive. The tempting option 'The control line is the actual result' fails because the test line reports the analyte, while the control line validates the run."
    },
    {
      "question": "Treated plates average 40 colonies and untreated controls average 800. What kill rate does this support, and why?",
      "options": [
        "Zero percent, because both plates grew visible colonies",
        "Roughly 95 percent, because 1 minus treated over control is 1 minus 40 over 800",
        "Forty percent, because the treated count alone fixes the rate"
      ],
      "answer": 1,
      "explanation": "Kill rate is 1 - 40/800, so the treated plates support about 95 percent reduction relative to controls. The tempting option 'Forty percent, because the treated count alone fixes the rate' fails because the rate must compare treated to untreated growth."
    },
    {
      "question": "Why does a hidden batch effect shared across replicates break the controlled comparison?",
      "options": [
        "It increases the detection limit so small effects vanish",
        "It makes the replicate spread look smaller than the true uncertainty, so noise gets mistaken for a real effect",
        "It only matters when the control and treatment are identical"
      ],
      "answer": 1,
      "explanation": "A shared batch effect can make replicates agree with each other while all are biased, hiding true uncertainty. The tempting option 'It only matters when the control and treatment are identical' fails because batch bias can distort any controlled comparison."
    },
    {
      "question": "What is the role of the replicate, as distinct from the control, in a lab method?",
      "options": [
        "The replicate removes the tested variable to set the baseline",
        "The replicate converts a sample into a number with a known detection limit",
        "The replicate repeats the same condition so its spread reports the measurement noise"
      ],
      "answer": 2,
      "explanation": "Replicates repeat the same condition so their spread estimates measurement noise. The tempting option 'The replicate removes the tested variable to set the baseline' fails because removing the tested variable is the control's job."
    }
  ],
  "i0-genomics": [
    {
      "question": "A neuron and a liver cell in the same person carry identical DNA yet behave nothing alike. What accounts for the difference?",
      "options": [
        "Each cell type chooses a different subset of genes to transcribe, so its set of expressed proteins differs",
        "Each cell type carries a different genome sequence tuned to its function",
        "The liver cell has more total DNA than the neuron, giving it more genes"
      ],
      "answer": 0,
      "explanation": "Different cell types transcribe different gene subsets, producing different proteins from the same DNA. The tempting option 'Each cell type carries a different genome sequence' fails because a person's neuron and liver cell usually share the same genome."
    },
    {
      "question": "A gene shows high TPM in muscle and near-zero TPM in skin. What does this most directly tell you?",
      "options": [
        "The gene is deleted from the skin cell's genome",
        "Muscle cells transcribe that gene heavily while skin cells barely transcribe it; the gene reads as muscle-specific",
        "The muscle protein it codes for is more stable than the skin version"
      ],
      "answer": 1,
      "explanation": "High TPM in muscle and near-zero TPM in skin directly reports muscle-heavy transcription of that gene. The tempting option 'The gene is deleted from the skin cell's genome' fails because low expression does not mean the DNA is absent."
    },
    {
      "question": "You knock out a transcription factor that activates a target gene. What is the predicted chain of effects?",
      "options": [
        "The gene's mRNA count rises because removing a regulator releases the gene",
        "Nothing changes, because the gene is still present in the genome",
        "The gene's mRNA drops toward zero, its protein disappears, and any downstream gene needing that protein shifts too"
      ],
      "answer": 2,
      "explanation": "Removing an activating transcription factor reduces target-gene transcription, then protein, then downstream effects. The tempting option 'Nothing changes, because the gene is still present' fails because gene presence and gene expression are separate."
    },
    {
      "question": "In the lac operon, why do the lactose-digesting enzymes stay near zero when no lactose is present?",
      "options": [
        "A repressor protein binds the operator and blocks RNA polymerase from transcribing the operon",
        "The cell deletes the operon from its genome until lactose appears",
        "RNA polymerase transcribes the operon but the ribosome refuses to translate it"
      ],
      "answer": 0,
      "explanation": "With no lactose, the lac repressor blocks the operator and prevents transcription of the lactose-digesting enzymes. The tempting option 'The cell deletes the operon' fails because operon control is reversible regulation, not genome removal."
    },
    {
      "question": "An RNA-seq run reports a high mRNA count for a gene, but the corresponding protein is barely detectable. Why is this not a contradiction?",
      "options": [
        "RNA-seq must have miscounted, since mRNA level always equals protein level",
        "The cell can degrade the transcript fast, stall its translation, or destroy the protein after it forms, so mRNA predicts a trend, not a guaranteed protein level",
        "Protein assays cannot detect proteins made from high-TPM genes"
      ],
      "answer": 1,
      "explanation": "mRNA abundance can diverge from protein abundance because transcripts and proteins are translated, stalled, or degraded at different rates. The tempting option 'mRNA level always equals protein level' fails because regulation continues after transcription."
    },
    {
      "question": "Why does a careful expression study demand a baseline condition and replicates before trusting a TPM difference?",
      "options": [
        "Replicates increase the total TPM and make small genes visible",
        "A baseline forces RNA polymerase to transcribe more evenly across genes",
        "Without a control baseline and replicates, normal cell-to-cell variation can look like a real expression change"
      ],
      "answer": 2,
      "explanation": "A baseline and replicates distinguish a true TPM shift from ordinary cell-to-cell or run-to-run variation. The tempting option 'Replicates increase the total TPM' fails because replicates estimate variability rather than boosting expression."
    },
    {
      "question": "A mutation breaks a gene's promoter. What is the most likely effect on that gene?",
      "options": [
        "Transcription factors and RNA polymerase can no longer start transcription there, so the gene's mRNA and protein fall",
        "The protein is made normally because the promoter only affects translation",
        "The gene produces more mRNA because the promoter was limiting it"
      ],
      "answer": 0,
      "explanation": "A broken promoter prevents transcription factors and RNA polymerase from starting transcription, so mRNA and protein fall. The tempting option 'the promoter only affects translation' fails because promoters control transcription initiation."
    }
  ],
  "i1-biochemical-pathways": [
    {
      "question": "Why does the rate-limiting enzyme, not the average enzyme, set the flux of an entire pathway?",
      "options": [
        "Because material can move through the chain no faster than its slowest step, so the enzyme with the lowest V_max caps the throughput of every step downstream",
        "Because the rate-limiting enzyme is always the first enzyme in the pathway and controls how much substrate enters",
        "Because the rate-limiting enzyme has the highest K_m, which means it binds substrate most tightly"
      ],
      "answer": 0,
      "explanation": "Pathway flux cannot exceed the slowest throughput step, so the enzyme with the limiting Vmax caps downstream flow. The tempting option 'always the first enzyme' fails because a rate-limiting step can sit anywhere in the pathway."
    },
    {
      "question": "An enzyme has V_max = 100 and K_m = 5 mM. At [S] = 5 mM the rate is 50. Doubling [S] to 10 mM raises the rate only to about 67 rather than 100. What does this tell you about K_m and saturation?",
      "answer": 1,
      "options": [
        "K_m is the maximum rate, so once [S] exceeds K_m the rate can no longer increase at all",
        "K_m is the [S] giving half of V_max, and near and above K_m the curve flattens because active sites are increasingly occupied, so equal increases in [S] buy smaller gains in rate",
        "The rate should have doubled to 100; the calculation shows the enzyme is being noncompetitively inhibited"
      ],
      "explanation": "Km is the substrate concentration at half Vmax, and near saturation each extra substrate increment gives a smaller rate gain. The tempting option 'Km is the maximum rate' fails because Vmax, not Km, names the rate ceiling."
    },
    {
      "question": "A competitive inhibitor of phosphofructokinase looks crippling in a low-substrate dish but barely affects flux inside a cell with high glucose. Why?",
      "options": [
        "The cell destroys the inhibitor with a separate enzyme before it can bind",
        "A competitive inhibitor raises the apparent K_m but leaves V_max unchanged, so surplus substrate outcompetes it for the active site and the rate recovers",
        "High substrate denatures the inhibitor, permanently lowering its concentration"
      ],
      "answer": 1,
      "explanation": "Competitive inhibition raises apparent Km but leaves Vmax reachable when enough substrate outcompetes the inhibitor at the active site. The tempting option 'The cell destroys the inhibitor' fails because the recovery follows enzyme kinetics without requiring degradation."
    },
    {
      "question": "You add a noncompetitive inhibitor to the rate-limiting enzyme and then flood the system with substrate. Why does flux stay suppressed?",
      "answer": 2,
      "options": [
        "A noncompetitive inhibitor raises K_m, and added substrate cannot lower K_m back",
        "Flux always recovers with more substrate; the question describes an impossible result",
        "A noncompetitive inhibitor lowers V_max by acting away from the active site, so adding substrate cannot displace it and the ceiling on rate stays down"
      ],
      "explanation": "A noncompetitive inhibitor lowers Vmax away from the active site, so extra substrate cannot displace it or restore the rate ceiling. The tempting option 'A noncompetitive inhibitor raises Km' fails because that describes the competitive pattern, not this one."
    },
    {
      "question": "When ATP accumulates and binds phosphofructokinase to slow glycolysis, what is the cell accomplishing through this feedback inhibition?",
      "options": [
        "It matches sugar breakdown to energy demand by throttling the pathway once the end product of energy metabolism is already plentiful",
        "It permanently shuts glycolysis off so the enzyme can be recycled",
        "It speeds the pathway up so the cell can store the extra ATP as glucose"
      ],
      "answer": 0,
      "explanation": "ATP feedback throttles glycolysis when energy is already plentiful, matching sugar breakdown to demand. The tempting option 'permanently shuts glycolysis off' fails because feedback inhibition is a reversible control, not enzyme disposal."
    },
    {
      "question": "If you block the rate-limiting enzyme partway down a linear pathway, what happens to the intermediates on each side of the block?",
      "answer": 0,
      "options": [
        "The substrate just before the blocked step accumulates while the products after it fall, because material can no longer pass that step",
        "Both the upstream substrate and the downstream products rise together as the pathway backs up at both ends",
        "Nothing changes because other enzymes in the chain compensate for the blocked step"
      ],
      "explanation": "Blocking a step backs up the substrate before it and starves the products after it. The tempting option 'Both upstream substrate and downstream products rise together' fails because material cannot pass the blocked enzyme to raise downstream intermediates."
    },
    {
      "question": "To prove that a particular enzyme is the rate-limiting one for a pathway, which experiment gives the cleanest evidence?",
      "options": [
        "Show that this enzyme has the largest molecular weight of any enzyme in the chain",
        "Add more of this enzyme and see flux rise, while adding more of the other enzymes leaves flux unchanged",
        "Show that this enzyme is the first enzyme the substrate encounters in the pathway"
      ],
      "answer": 1,
      "explanation": "If adding this enzyme alone raises flux while adding others does not, it identifies the limiting step experimentally. The tempting option 'this enzyme is the first enzyme' fails because position alone does not prove control over pathway flux."
    }
  ],
  "i2-population-genetics": [
    {
      "question": "A class measures 36 non-tasters of PTC out of 200 students. Why does dividing 36 by 200 give q-squared rather than q itself?",
      "options": [
        "Non-tasters are recessive homozygotes, and under random mating their frequency is the recessive allele frequency multiplied by itself, q times q.",
        "The phenotype count always equals the allele frequency directly, so the fraction is q.",
        "Non-tasters carry one recessive and one dominant allele, so the fraction is 2pq."
      ],
      "answer": 0,
      "explanation": "PTC non-tasters show the recessive phenotype only when they are homozygous, so their frequency is q squared under Hardy-Weinberg. The tempting option 'The phenotype count always equals the allele frequency directly' fails because the visible recessive phenotype counts genotypes, not alleles."
    },
    {
      "question": "In the expansion p-squared + 2pq + q-squared = 1, what does the middle term 2pq count?",
      "options": [
        "The recessive homozygotes that show the recessive phenotype.",
        "The heterozygous carriers, who carry one dominant and one recessive allele.",
        "The total of all dominant alleles in the population."
      ],
      "answer": 1,
      "explanation": "The 2pq term counts heterozygous carriers with one dominant and one recessive allele. The tempting option 'recessive homozygotes' fails because that class is q squared."
    },
    {
      "question": "Why does the factor of 2 appear in front of pq for heterozygotes but not in front of p-squared or q-squared?",
      "options": [
        "Because heterozygotes are twice as common as either homozygote in every population.",
        "Because a heterozygote can form two ways, p then q or q then p, while each homozygote forms only one way.",
        "Because heterozygotes carry two alleles while homozygotes carry one."
      ],
      "answer": 1,
      "explanation": "Heterozygotes can form in two allele orders, p then q or q then p, while each homozygote has one order. The tempting option 'heterozygotes are twice as common as either homozygote in every population' fails because actual frequencies depend on p and q."
    },
    {
      "question": "A small island is founded by 20 breeders and q drifts toward 1 within a few generations. Which Hardy-Weinberg assumption was violated?",
      "options": [
        "Infinite (large) population size, since a small pool lets sampling error swing allele frequencies by chance.",
        "No mutation, since 20 individuals mutate faster.",
        "Random mating, since small groups always mate selectively."
      ],
      "answer": 0,
      "explanation": "A founder group of 20 violates the large-population assumption, letting drift swing q by chance. The tempting option 'No mutation, since 20 individuals mutate faster' fails because small size mainly increases sampling error, not mutation rate."
    },
    {
      "question": "Observed genotype counts in a population differ sharply from the p-squared, 2pq, q-squared prediction. What does that gap tell you?",
      "options": [
        "The Hardy-Weinberg equations were applied incorrectly and the alleles must be recounted.",
        "Some force such as selection, migration, non-random mating, or drift is acting, because equilibrium predicts the match.",
        "The trait must be dominant rather than recessive."
      ],
      "answer": 1,
      "explanation": "A sharp gap from p squared, 2pq, q squared indicates a force such as selection, migration, nonrandom mating, or drift. The tempting option 'the equations were applied incorrectly' fails because deviation can be the biological signal the model is meant to reveal."
    },
    {
      "question": "If a recessive allele frequency q is 0 in a population, what does the model predict for recessive homozygotes and carriers?",
      "options": [
        "Half the population are carriers because 2pq stays positive.",
        "Zero recessive homozygotes and zero carriers, since both q-squared and 2pq become 0 when q is 0.",
        "All individuals are recessive homozygotes because p drops out."
      ],
      "answer": 1,
      "explanation": "If q is zero, q squared and 2pq are both zero, so there are no recessive homozygotes or carriers. The tempting option 'Half the population are carriers' fails because carriers require the recessive allele to exist."
    },
    {
      "question": "Migration brings new individuals carrying mostly the dominant allele into a population. What happens to p and the equilibrium prediction?",
      "options": [
        "p rises toward the migrant value, and the genotype frequencies must be recomputed from the new p and q.",
        "p stays fixed because migration does not change allele frequencies.",
        "q rises because new individuals always increase recessive alleles."
      ],
      "answer": 0,
      "explanation": "Migrants carrying mostly dominant alleles raise p, so genotype predictions must be recomputed with the new allele frequencies. The tempting option 'p stays fixed because migration does not change allele frequencies' fails because gene flow is one way allele frequencies change."
    }
  ],
  "i3-systems-biology": [
    {
      "question": "Two genetically identical bacteria share a flask, yet one switches on a stress program and the other does not. Why can the same genome give two outcomes?",
      "options": [
        "A mutation must have altered one cell's stress gene, since identical genomes cannot behave differently.",
        "A feedback loop in the regulatory network allows more than one stable state, so the two cells settle into different states from the same wiring.",
        "The flask is not actually uniform, so one cell simply received more nutrients than the other."
      ],
      "answer": 1,
      "explanation": "A regulatory feedback network can have multiple stable states, so identical genomes can settle into different expression programs. The tempting option 'A mutation must have altered one cell's stress gene' fails because network state can change without DNA sequence change."
    },
    {
      "question": "What does the net sign of a feedback loop tell you about a node's behavior?",
      "options": [
        "A negative loop pulls the node back toward a set point, while a positive loop can lock it into one extreme.",
        "The sign sets the node's absolute concentration but says nothing about whether it holds steady.",
        "Loop sign only matters for genes, not for proteins or metabolites."
      ],
      "answer": 0,
      "explanation": "Loop sign predicts behavior: negative loops stabilize toward a set point, while positive loops can lock in extremes. The tempting option 'The sign sets the node's absolute concentration' fails because rates and strengths set amounts."
    },
    {
      "question": "In the rate equation dX/dt = production - degradation, what does a steady state require?",
      "options": [
        "That production reaches its maximum possible value for the node.",
        "That dX/dt = 0, so production exactly balances degradation and the concentration stops changing.",
        "That degradation falls to zero so the protein stops being removed."
      ],
      "answer": 1,
      "explanation": "Steady state requires dX/dt to equal zero, meaning production exactly balances degradation. The tempting option 'production reaches its maximum' fails because a stable concentration can occur at many production levels if degradation matches."
    },
    {
      "question": "You cut the single repressor edge in a one-gene autorepression circuit. What happens to the protein?",
      "options": [
        "It climbs without a brake, because production no longer falls as the protein rises.",
        "It drops to zero, because removing an edge always silences the gene.",
        "It stays at the same steady state, because one edge cannot change the outcome."
      ],
      "answer": 0,
      "explanation": "Removing autorepression releases the brake, so protein rises as production no longer falls with protein level. The tempting option 'removing an edge always silences the gene' fails because the sign of the removed edge matters."
    },
    {
      "question": "Why does reading a circuit's parts list fail to predict its output?",
      "options": [
        "Because parts lists leave out the gene sequences needed to compute behavior.",
        "Because the loops the edges form, not the individual edges, decide whether the system holds steady, toggles, or oscillates.",
        "Because biological parts are too numerous to list completely."
      ],
      "answer": 1,
      "explanation": "Circuit output depends on the loops formed by edges, which decide stability, toggling, or oscillation. The tempting option 'parts lists leave out the gene sequences' fails because even named parts need interaction structure and dynamics to predict output."
    },
    {
      "question": "The circadian clock runs on a transcription-translation feedback loop. Why does an all-nighter shift your sleep timing for days afterward?",
      "options": [
        "The disruption phase-shifts the loop, and the loop takes several cycles to settle back to its prior timing.",
        "Lost sleep permanently lowers the clock proteins, so the cycle restarts from scratch each night.",
        "The clock genes mutate under sleep loss and need days to repair."
      ],
      "answer": 0,
      "explanation": "An all-nighter shifts the phase of the circadian feedback loop, and the loop takes cycles to resettle. The tempting option 'clock genes mutate under sleep loss' fails because sleep disruption changes network timing, not DNA sequence."
    },
    {
      "question": "Why can reading network topology without the edge rates give the wrong steady state?",
      "options": [
        "Topology already encodes the rates, so the rates add no information.",
        "Edge strengths shift with cell type, nutrient state, and temperature, so a loop that holds steady in one condition can oscillate in another.",
        "Steady states depend only on the number of nodes, not on the edges at all."
      ],
      "answer": 1,
      "explanation": "Topology shows who connects to whom, but edge rates and strengths determine the steady state in a given condition. The tempting option 'Topology already encodes the rates' fails because the same wiring can behave differently with different kinetic values."
    }
  ],
  "i4-immunology": [
    {
      "question": "Why can the adaptive immune system recognize a pathogen it has never encountered, without a prebuilt list of every possible invader?",
      "options": [
        "The body sequences the pathogen's DNA on contact and synthesizes a custom receptor to fit it",
        "A huge pool of lymphocytes each carries one randomly shaped receptor, and the antigen selects whichever cells already happen to fit",
        "The first antibody made is generic and binds any foreign molecule equally well"
      ],
      "answer": 1,
      "explanation": "The immune system starts with a vast random receptor repertoire, and a new antigen selects the rare lymphocytes that already fit. The tempting option 'synthesizes a custom receptor to fit it' fails because clonal selection amplifies preexisting matches."
    },
    {
      "question": "What does the clonal selection principle predict will happen on a second exposure to the same antigen, compared with the first?",
      "options": [
        "The response is slower, because memory cells must be rebuilt from scratch each time",
        "The response is faster and stronger, because the matching memory pool already has an elevated precursor frequency",
        "The response is identical, since antibody production does not depend on prior exposure"
      ],
      "answer": 1,
      "explanation": "Memory cells from the first exposure make the matching precursor pool larger, so the second response is faster and stronger. The tempting option 'memory cells must be rebuilt from scratch' fails because memory is what persists after the first response."
    },
    {
      "question": "In this module, what is an antigen?",
      "options": [
        "A molecular shape the body flags as foreign and that a lymphocyte receptor can bind",
        "An immune cell that engulfs and digests bacteria",
        "A signaling protein that raises body temperature during fever"
      ],
      "answer": 0,
      "explanation": "An antigen is the molecular shape that a lymphocyte receptor can bind and flag as foreign. The tempting option 'An immune cell that engulfs bacteria' fails because that describes a cell type, not the target shape."
    },
    {
      "question": "How does the same matching rule that drives clonal selection also produce self-tolerance?",
      "options": [
        "Self antigens are chemically invisible, so no receptor can ever bind them",
        "Lymphocytes whose receptors bind the body's own antigens are deleted or silenced during development",
        "Antibodies actively avoid any shape made by the host's own cells"
      ],
      "answer": 1,
      "explanation": "Self-tolerance uses the same binding test to delete or silence lymphocytes that bind the body's own antigens. The tempting option 'Self antigens are chemically invisible' fails because self molecules can be bound, which is why tolerance is needed."
    },
    {
      "question": "A flu strain mutates its surface antigens between seasons. Why might last year's immunity fail to protect you?",
      "options": [
        "Memory cells expire after a few months, so all immunity is lost by the next season",
        "The drifted surface shapes no longer match the filed receptors, so memory cells bind weakly and the response runs near-primary",
        "A mutated virus replicates too fast for any immune response to matter"
      ],
      "answer": 1,
      "explanation": "Antigenic drift changes the viral surface shape, so last year's memory receptors bind poorly. The tempting option 'Memory cells expire after a few months' fails because memory can persist while specificity no longer matches the changed flu antigen."
    },
    {
      "question": "What is the relationship between an antibody and a lymphocyte's receptor in this model?",
      "options": [
        "They are unrelated molecules that happen to bind the same antigen by coincidence",
        "The antibody is the secreted form of the receptor's binding shape, so it inherits the same antigen specificity",
        "The antibody binds the lymphocyte itself rather than the antigen"
      ],
      "answer": 1,
      "explanation": "An antibody is the secreted version of the selected receptor's binding specificity, so it recognizes the same antigen. The tempting option 'unrelated molecules that happen to bind the same antigen' fails because both come from the same selected lymphocyte clone."
    },
    {
      "question": "A booster shot produces higher antibody titers than the first dose of the same vaccine. Which mechanism explains this?",
      "options": [
        "The booster contains a larger quantity of antigen than the first dose by design",
        "The first dose left an enlarged memory pool whose matching cells expand quickly on the second exposure",
        "The booster uses a different antigen that the body finds easier to recognize"
      ],
      "answer": 1,
      "explanation": "A booster activates an enlarged memory pool from the first dose, causing rapid clonal expansion and higher antibody titers. The tempting option 'The booster contains a larger quantity of antigen' fails because the mechanism is memory, not necessarily antigen dose."
    }
  ],
  "i5-neuroscience": [
    {
      "question": "Why does a stronger stimulus on a sensory neuron raise the firing rate instead of producing a taller spike?",
      "options": [
        "Because the action potential is all-or-none, so spike size is fixed and intensity is encoded by how often the neuron fires",
        "Because sodium channels let in more current per spike when the stimulus is larger",
        "Because a stronger stimulus lowers the threshold so the spike overshoots higher"
      ],
      "answer": 0,
      "explanation": "Action potentials are all-or-none, so intensity is encoded by spike frequency and recruited neurons rather than taller spikes. The tempting option 'sodium channels let in more current per spike' fails because spike amplitude is constrained once threshold is crossed."
    },
    {
      "question": "A local anesthetic blocks voltage-gated sodium channels. Why does the axon fall silent even though the dendrites still receive inputs?",
      "options": [
        "The dendrites stop receiving any signal once sodium channels close",
        "Without sodium influx the membrane cannot cross threshold into the self-amplifying upstroke, so no action potential forms",
        "Potassium leak alone reverses the resting potential and cancels the inputs"
      ],
      "answer": 1,
      "explanation": "Blocking voltage-gated sodium channels prevents the self-amplifying upstroke, so dendritic inputs cannot become an axonal action potential. The tempting option 'The dendrites stop receiving any signal' fails because inputs can arrive even when spike initiation fails."
    },
    {
      "question": "What does the resting potential of about -70 mV actually represent?",
      "options": [
        "The voltage at which the neuron is firing continuously",
        "A charge separation across the membrane maintained by ion gradients and the sodium-potassium pump",
        "The threshold the membrane must reach before sodium channels open"
      ],
      "answer": 1,
      "explanation": "Resting potential is a membrane charge separation maintained by ion gradients and the sodium-potassium pump. The tempting option 'the voltage at which the neuron is firing continuously' fails because resting state is below threshold."
    },
    {
      "question": "Repeated paired firing strengthens a synapse through long-term potentiation. What does this tell you about how learning is encoded?",
      "options": [
        "Learning makes each spike larger so the same input carries more charge",
        "Learning is stored in changing synaptic strength, not in the fixed all-or-none spike",
        "Learning lowers the resting potential so neurons fire more spikes"
      ],
      "answer": 1,
      "explanation": "Long-term potentiation stores learning by changing synaptic strength, while the individual spike remains all-or-none. The tempting option 'Learning makes each spike larger' fails because spike size is not the storage variable."
    },
    {
      "question": "Caffeine blocks adenosine receptors to keep you alert. Why does blocking those receptors increase neuron excitability?",
      "options": [
        "Adenosine normally dampens neuron firing, so blocking its receptors removes that brake and leaves neurons more excitable",
        "Caffeine adds extra sodium that depolarizes neurons past threshold",
        "Adenosine normally excites neurons, so blocking it raises the threshold"
      ],
      "answer": 0,
      "explanation": "Adenosine normally dampens firing, so caffeine increases excitability by blocking that brake. The tempting option 'Caffeine adds extra sodium' fails because caffeine acts through receptor signaling, not as an ion source."
    },
    {
      "question": "Why does reading signal strength from spike size mislead you about how neurons encode stimulus intensity?",
      "options": [
        "Spike size shrinks as the stimulus grows, inverting the relationship",
        "Every spike is the same all-or-none size, so intensity lives in firing rate and in how many neurons fire together",
        "Spike size only reflects the resting potential, which never changes"
      ],
      "answer": 1,
      "explanation": "Stimulus intensity is represented by firing rate and the number of active neurons because every spike has the same basic size. The tempting option 'Spike size shrinks as the stimulus grows' fails because spike amplitude does not carry intensity that way."
    },
    {
      "question": "In the Hodgkin-Huxley picture, what makes the action potential upstroke self-amplifying once threshold is reached?",
      "options": [
        "Potassium efflux pulls more potassium in, raising the voltage further",
        "Depolarization opens voltage-gated sodium channels, whose influx depolarizes further and opens still more channels",
        "The sodium-potassium pump speeds up and pushes the voltage past threshold"
      ],
      "answer": 1,
      "explanation": "Depolarization opens voltage-gated sodium channels, sodium influx depolarizes further, and more channels open. The tempting option 'The sodium-potassium pump speeds up' fails because the pump maintains gradients slowly rather than driving the rapid upstroke."
    }
  ],
  "i6-plant-biology": [
    {
      "question": "Why does water rise from the roots to the leaves of a plant with no pump?",
      "options": [
        "Roots pressurize the xylem and push the water column upward against gravity",
        "Evaporation at the leaf pores creates tension that pulls the cohesive water column up",
        "Hormones actively transport each water molecule cell by cell toward the leaf"
      ],
      "answer": 1,
      "explanation": "Evaporation from leaf pores creates tension that pulls a cohesive water column upward through xylem. The tempting option 'Roots pressurize the xylem and push' fails because the module's mechanism is leaf-driven pull without a pump."
    },
    {
      "question": "On a hot midday with intense light, photosynthesis can stall. What changed assumption explains this?",
      "options": [
        "Light becomes too strong and damages chloroplasts, halting sugar assembly",
        "Stomata close to conserve water, which cuts off CO2 intake even though light is abundant",
        "Xylem tension reverses and water drains back to the roots, starving the leaf"
      ],
      "answer": 1,
      "explanation": "Hot midday conditions can close stomata to conserve water, cutting CO2 entry even when light is abundant. The tempting option 'Light becomes too strong and damages chloroplasts' fails for this case because the changed assumption is stomatal CO2 limitation."
    },
    {
      "question": "A stem bends toward a window. What does the auxin gradient tell you about the cells?",
      "options": [
        "Auxin pools on the shaded side and makes those cells elongate more, curving the stem toward light",
        "Auxin pools on the lit side and shrinks those cells, pulling the stem toward light",
        "Auxin spreads evenly, so the bend comes from differential water loss, not the hormone"
      ],
      "answer": 0,
      "explanation": "Auxin accumulates on the shaded side, where it promotes elongation and bends the stem toward light. The tempting option 'Auxin pools on the lit side and shrinks those cells' fails because auxin-driven elongation occurs on the shaded side in this model."
    },
    {
      "question": "In the equation 6 CO2 + 6 H2O + light -> C6H12O6 + 6 O2, where do the released oxygen atoms originate?",
      "options": [
        "From the carbon dioxide taken in through the stomata",
        "From the water molecules split during the light reactions",
        "From the sugar molecule as it is assembled from carbon"
      ],
      "answer": 1,
      "explanation": "The oxygen released by photosynthesis comes from splitting water during the light reactions. The tempting option 'From the carbon dioxide' fails because CO2 supplies carbon for sugar, not the released O2."
    },
    {
      "question": "A plant wilts even though its soil is fully soaked. Which mechanism best explains the failure?",
      "options": [
        "The roots ran out of water to push upward, so the column collapsed",
        "An air bubble or blocked pores broke the transpiration pull, so cohesion-tension could not lift water",
        "Photosynthesis stopped, so the plant no longer needed to move any water"
      ],
      "answer": 1,
      "explanation": "An air bubble or blocked pores can break transpiration pull, so water movement fails even with soaked soil. The tempting option 'The roots ran out of water to push upward' fails because the soil is wet and roots are not the main pump."
    },
    {
      "question": "Why does the cohesion-tension model strain in the tallest trees but hold in a short herb?",
      "options": [
        "Tall trees have weaker hormone gradients, so growth signals cannot reach the top",
        "As column height grows, the water nears its breaking tension and a single air bubble can snap it (cavitation)",
        "Tall trees transpire less, so there is not enough pull to lift water that high"
      ],
      "answer": 1,
      "explanation": "Tall trees push the water column close to its breaking tension, so cavitation can snap the pull. The tempting option 'Tall trees have weaker hormone gradients' fails because the limit here is xylem water physics, not growth signaling."
    },
    {
      "question": "You coat a leaf's pores with petroleum jelly so they cannot release water vapor. What follows?",
      "options": [
        "Transpiration stops, the pulling tension disappears, and water delivery to the leaf stalls even with wet roots",
        "Water delivery speeds up because the leaf retains all its moisture and stays turgid",
        "Photosynthesis rises because sealing the pores traps more CO2 inside the leaf"
      ],
      "answer": 0,
      "explanation": "Sealing stomata stops transpiration, removing the tension that pulls water to the leaf. The tempting option 'Photosynthesis rises because sealing the pores traps more CO2' fails because closed pores also block CO2 entry and stop the water-loss pull."
    }
  ],
  "i7-conservation": [
    {
      "question": "The species-area relationship is S = c·A^z. What does the exponent z control?",
      "options": [
        "How steeply species count falls as habitat area shrinks",
        "The total number of species that can ever exist in the region",
        "How fast extinction debt is paid off after a habitat is cut"
      ],
      "answer": 0,
      "explanation": "The exponent z sets the slope of species loss as area changes, so larger z means a steeper response. The tempting option 'the total number of species that can ever exist' fails because that also depends on c and area."
    },
    {
      "question": "Why does halving a patch's area remove fewer than half its species?",
      "options": [
        "Because surviving species reproduce faster to refill the empty area",
        "Because the kept fraction is (A'/A)^z with z below 1, so 0.5^z stays above 0.5",
        "Because half the species migrate into the remaining patch from outside"
      ],
      "answer": 1,
      "explanation": "With z below 1, the kept species fraction is 0.5^z, which remains above 0.5 after halving area. The tempting option 'surviving species reproduce faster' fails because the prediction comes from the species-area equation, not compensatory reproduction."
    },
    {
      "question": "A survey taken right after a forest is fragmented still counts nearly the original number of species. Why is this count misleading?",
      "options": [
        "The surveyor double-counts species that move between fragments",
        "Fragmentation temporarily raises richness before the decline begins",
        "Extinction debt means doomed species persist for years before the count settles to the new equilibrium"
      ],
      "answer": 2,
      "explanation": "Extinction debt means species can persist briefly after fragmentation before the count falls to the new equilibrium. The tempting option 'Fragmentation temporarily raises richness' fails because the issue is delayed loss, not a real richness boost."
    },
    {
      "question": "An island habitat has z near 0.35 while comparable mainland habitat has z near 0.25. What does the higher island exponent predict for the same proportional area loss?",
      "options": [
        "A steeper loss, because a larger z makes the kept fraction (A'/A)^z smaller",
        "A gentler loss, because islands start with fewer species to lose",
        "No difference, because both lose the same proportion of area"
      ],
      "answer": 0,
      "explanation": "For the same proportional area loss, a higher z makes (A'/A)^z smaller and predicts more species loss. The tempting option 'islands start with fewer species to lose' fails because the question asks about proportional loss controlled by the exponent."
    },
    {
      "question": "A reserve of 1000 ha holds 200 species and a proposal cuts it to 250 ha. With z = 0.25, why does the model predict about 142 species rather than 50?",
      "options": [
        "Because 250 ha is a quarter of the area, and a quarter of 200 is 50, but rounding raises it",
        "Because the kept fraction is 0.25^0.25 = 0.71, and 200 × 0.71 ≈ 142",
        "Because corridors automatically recover the missing species"
      ],
      "answer": 1,
      "explanation": "The model uses a nonlinear kept fraction, so 0.25^0.25 is about 0.71 and 200 times that is about 142. The tempting option 'a quarter of 200 is 50' fails because species do not scale linearly with area when z is below 1."
    },
    {
      "question": "Connecting two half-sized fragments with a corridor raises the predicted species count above what the two isolated halves hold. Which primitive of the model explains this?",
      "options": [
        "The corridor lowers the exponent z toward zero",
        "The corridor raises the constant c without changing area",
        "The corridor raises the effective area toward a single large patch, and S rises with A"
      ],
      "answer": 2,
      "explanation": "A corridor raises effective connected area, and S rises with A in the species-area relationship. The tempting option 'The corridor lowers z toward zero' fails because the model change here is connectivity and effective area, not changing the exponent."
    },
    {
      "question": "A fresh fragment is observed to hold fewer species than S = c·A^z predicts. Besides sampling error, what mechanism best explains a count below the curve?",
      "options": [
        "Edge effects and loss of wide-ranging top predators push the count below equilibrium",
        "Extinction debt, which always inflates rather than deflates the count",
        "The exponent z must be negative for that habitat"
      ],
      "answer": 0,
      "explanation": "Edge effects and loss of wide-ranging predators can depress species counts below the area-only prediction. The tempting option 'Extinction debt' fails because extinction debt usually makes fresh counts too high, not too low."
    }
  ],
  "i8-biostatistics": [
    {
      "question": "Holding the 30 ms gap between two groups fixed, you raise the sample from 12 per group to 200 per group. Why does the p-value drop?",
      "options": [
        "The effect size grows as you add subjects, so the gap becomes larger.",
        "The standard error shrinks with the square root of sample size, so the same gap now spans more standard errors.",
        "A larger sample makes the two population means converge, forcing significance."
      ],
      "answer": 1,
      "explanation": "With the gap fixed, a larger sample lowers the standard error, so the same 30 ms difference spans more standard errors and the p-value drops. The tempting option 'The effect size grows' fails because the premise holds the gap constant."
    },
    {
      "question": "A drug trial with 100,000 patients reports p < 0.001 for a blood-pressure drop of half a point. Why might a clinician still ignore the result?",
      "options": [
        "A p-value reports whether an effect exists, not whether its magnitude is large enough to matter.",
        "A p-value below 0.001 is statistically invalid and should be recomputed.",
        "Large samples always produce false positives, so the effect is probably noise."
      ],
      "answer": 0,
      "explanation": "A p-value can show a tiny effect is statistically detectable without showing it matters clinically. The tempting option 'p below 0.001 is statistically invalid' fails because the p-value can be valid while the effect size is trivial."
    },
    {
      "question": "In the two-sample t-ratio t = (mean_A - mean_B) / SE_difference, what does the denominator represent?",
      "options": [
        "The raw size of the treatment effect in biological units.",
        "The noise floor set by the within-group spread and the sample size.",
        "The probability that chance alone produced the observed gap."
      ],
      "answer": 1,
      "explanation": "The denominator is the standard error of the difference, the noise floor created by within-group spread and sample size. The tempting option 'the probability that chance alone produced the observed gap' fails because that probability is inferred after forming the t-ratio."
    },
    {
      "question": "Why must the spread you compare a treatment gap against come from within-group (untreated) variation rather than the difference between groups?",
      "options": [
        "Within-group scatter measures the chance wobble present without any treatment, which is the baseline the gap must beat.",
        "Between-group spread is always zero, so it cannot serve as a denominator.",
        "Using within-group spread is a convention with no effect on the conclusion."
      ],
      "answer": 0,
      "explanation": "Within-group scatter estimates the chance wobble present without treatment, giving the baseline noise the gap must beat. The tempting option 'Between-group spread is always zero' fails because between-group difference is the effect being tested, not the noise denominator."
    },
    {
      "question": "Two groups of 12 differ by 30 ms with each group's SD at 40 ms, giving SE of the difference near 16 ms and t near 1.9. Why is this result called fragile?",
      "options": [
        "The effect size of 30 ms is too small to be biologically real.",
        "A t near 1.9 sits at the edge of significance, so a small shift in the data could flip the conclusion.",
        "A standard deviation of 40 ms is impossible for reaction times."
      ],
      "answer": 1,
      "explanation": "A t near 1.9 sits near the significance boundary, so small data changes can flip the conclusion. The tempting option 'The effect size of 30 ms is too small to be biologically real' fails because fragility here is statistical relative to noise."
    },
    {
      "question": "A classmate compresses one specific run of measurements and claims a non-significant effect proves the treatment does nothing. What is the flaw?",
      "options": [
        "A non-significant result with a small sample may reflect too little power, not the absence of a real effect.",
        "Non-significance always proves the null hypothesis is true.",
        "The treatment must have worked, since every treatment changes the mean."
      ],
      "answer": 0,
      "explanation": "A non-significant small study may lack power, so it cannot prove the treatment has no effect. The tempting option 'Non-significance always proves the null hypothesis is true' fails because absence of significance is not proof of absence."
    },
    {
      "question": "Why does doubling the sample size cut the standard error by a factor of sqrt(2) rather than by 2?",
      "options": [
        "Because the standard error scales with the spread divided by the square root of the sample size.",
        "Because the spread itself halves when the sample doubles.",
        "Because the effect size is divided by the sample size directly."
      ],
      "answer": 0,
      "explanation": "Standard error scales as spread divided by sqrt(n), so doubling n divides it by sqrt(2). The tempting option 'the spread itself halves when the sample doubles' fails because adding subjects does not automatically halve the population spread."
    }
  ],
  "a0-reading-playbook": [
    {
      "question": "A paper claims an added gut bacterium improves memory in mice. Why is a germ-free control group, rather than ordinary mice, needed to support the claim?",
      "options": [
        "Germ-free mice run mazes faster, which makes the effect easier to see",
        "Only a germ-free baseline isolates the added bacterium from the mix of microbes ordinary mice already carry",
        "Germ-free mice have larger sample sizes, which lowers the p-value"
      ],
      "answer": 1,
      "explanation": "A germ-free control isolates the added bacterium from the microbes ordinary mice already have, so the claim has a clean baseline. The tempting option 'Germ-free mice run mazes faster' fails because the issue is isolating the microbial treatment, not assuming better performance."
    },
    {
      "question": "A figure shows treated plants 2 cm taller than controls, with error bars of 3 cm and n = 4. What should you conclude about the growth claim?",
      "options": [
        "The difference clears the noise, so the claim is supported",
        "The height difference does not exceed the error bars, so this figure does not yet support the claim",
        "The claim is supported because the treated mean is higher than the control mean"
      ],
      "answer": 1,
      "explanation": "A 2 cm mean difference with 3 cm error bars and n = 4 does not clear the figure's noise. The tempting option 'the treated mean is higher' fails because a higher point estimate alone does not support the claim."
    },
    {
      "question": "A study reports p < 0.05 for a difference but gives no effect size, drawn from a very large sample. What does this leave you unable to judge?",
      "options": [
        "Whether the difference is large enough to matter biologically",
        "Whether the authors used the correct statistical test",
        "Whether the control group existed at all"
      ],
      "answer": 0,
      "explanation": "Without effect size, a significant result from a huge sample does not tell you whether the difference matters biologically. The tempting option 'whether the authors used the correct statistical test' fails because p < 0.05 itself does not report magnitude."
    },
    {
      "question": "Why does the choice of model organism limit which claims a paper can support?",
      "options": [
        "Larger organisms always produce more reliable data than smaller ones",
        "An organism can only carry a claim about systems it actually shares with the target of the claim, so a yeast screen cannot directly settle a human disease conclusion",
        "The model organism determines the p-value threshold the journal will accept"
      ],
      "answer": 1,
      "explanation": "A model organism supports claims only about systems it shares with the target, so yeast cannot directly settle every human disease claim. The tempting option 'Larger organisms always produce more reliable data' fails because relevance depends on shared mechanism, not size."
    },
    {
      "question": "What does the controlled comparison, read against its statistics, let you decide?",
      "options": [
        "Whether the treated and control groups differ by more than the error bars and sample size support",
        "Whether the paper was peer reviewed before publication",
        "Whether the figure uses color or grayscale"
      ],
      "answer": 0,
      "explanation": "The controlled comparison and statistics show whether the treatment-control gap is large enough relative to error and sample size. The tempting option 'whether the paper was peer reviewed' fails because peer review is not read from the figure's comparison."
    },
    {
      "question": "A control group exists but already shares the treatment's effect at baseline. Why is this worse than a missing control?",
      "options": [
        "It is not worse; any control is equally good",
        "It looks rigorous yet proves nothing, because the baseline no longer isolates the manipulated variable",
        "It automatically raises the p-value above 0.05"
      ],
      "answer": 1,
      "explanation": "A control that already has the treatment effect at baseline cannot isolate the manipulated variable, even though it looks rigorous. The tempting option 'any control is equally good' fails because controls must set the right counterfactual baseline."
    },
    {
      "question": "When auditing a figure, why check whether the y-axis starts at zero?",
      "options": [
        "A y-axis that does not start at zero can make a small difference look large, inflating the apparent effect",
        "The y-axis starting point changes the sample size",
        "Journals reject any figure whose axis does not start at zero"
      ],
      "answer": 0,
      "explanation": "A truncated y-axis can visually exaggerate a small effect, so checking zero helps audit the figure's apparent size. The tempting option 'The y-axis starting point changes the sample size' fails because the display changes perception, not n."
    }
  ],
  "a1-wet-lab-design": [
    {
      "question": "Why does an experiment need a control group rather than just measuring the treated group before and after?",
      "options": [
        "The control group rules out changes from time, expectation, or an easy measure that would also move a treated-only group",
        "The control group doubles the sample size and therefore halves the noise",
        "The control group is only required when the treatment has side effects"
      ],
      "answer": 0,
      "explanation": "A control group separates the treatment effect from time, expectation, or measurement drift that would affect both groups. The tempting option 'doubles the sample size and therefore halves the noise' fails because the control's main role is causal comparison, not arithmetic sample growth."
    },
    {
      "question": "What does randomly assigning subjects to treatment and control actually buy you?",
      "options": [
        "It guarantees the two groups have identical means before treatment",
        "It spreads unmeasured traits evenly in expectation, so the group difference estimates the treatment's causal effect",
        "It removes the need for a control group entirely"
      ],
      "answer": 1,
      "explanation": "Random assignment balances unmeasured traits in expectation, making the treatment-control difference a causal estimate. The tempting option 'guarantees identical means before treatment' fails because randomization reduces bias probabilistically, not perfectly in every sample."
    },
    {
      "question": "In the formula effect = mean(treated) - mean(control), why does this difference estimate a causal effect only after randomization?",
      "options": [
        "Because subtraction always cancels measurement error",
        "Because randomization makes the groups exchangeable, so anything other than the treatment cancels in the difference",
        "Because the means are larger than the individual values"
      ],
      "answer": 1,
      "explanation": "After randomization the groups are exchangeable, so subtracting control from treated cancels non-treatment causes in expectation. The tempting option 'subtraction always cancels measurement error' fails because biased or confounded measurements can survive subtraction."
    },
    {
      "question": "A grow-light plant group is taller than a windowsill group, but the grow-light shelf also sat near a heating vent. Why does this break the conclusion?",
      "options": [
        "Temperature now tracks light, so the height gap blends two causes and no longer isolates light",
        "Plants cannot be used in controlled experiments",
        "The sample of plants was too large to randomize"
      ],
      "answer": 0,
      "explanation": "The heating vent makes temperature track the grow-light condition, so the height gap no longer isolates light. The tempting option 'Plants cannot be used in controlled experiments' fails because plants are valid subjects when variables are controlled."
    },
    {
      "question": "What specific bias does blinding the person who scores the outcome remove?",
      "options": [
        "It removes the cost of running replicates",
        "It stops the scorer's expectation from tilting borderline measurements toward the hoped-for result",
        "It guarantees the treatment and control groups start equal"
      ],
      "answer": 1,
      "explanation": "Blinding keeps the scorer's expectations from shifting borderline measurements toward the desired result. The tempting option 'It removes the cost of running replicates' fails because blinding controls observer bias, not replication cost."
    },
    {
      "question": "You double the number of subjects per group. What happens to your ability to detect a small effect?",
      "options": [
        "The standard error s/sqrt(n) shrinks, so smaller true effects become detectable above the noise",
        "Nothing, because the effect size mean(treated) - mean(control) stays the same",
        "The effect grows because more subjects amplify the treatment"
      ],
      "answer": 0,
      "explanation": "Increasing subjects shrinks the standard error, making smaller true effects easier to distinguish from noise. The tempting option 'Nothing, because the effect size stays the same' fails because detectability can improve even when the true effect size does not grow."
    },
    {
      "question": "A study reports treated patients recovered faster, but treated patients were also younger on average. What is the flaw?",
      "options": [
        "Age is an uncontrolled variable that tracks the treatment, so the recovery gap is confounded",
        "The study used too many controls",
        "Recovery time cannot be measured in a blinded way"
      ],
      "answer": 0,
      "explanation": "Age is a confounder because it differs with treatment and can affect recovery time, blending two causes. The tempting option 'The study used too many controls' fails because the problem is an uncontrolled variable, not excess control."
    }
  ],
  "a2-data-analysis": [
    {
      "question": "Sample A shows 200 reads of gene X in 2 million total reads; sample B shows 400 reads in 8 million total. After CPM normalization, which sample expresses gene X more?",
      "options": [
        "Sample B, because it has more raw reads of the gene",
        "Sample A, because 100 CPM beats B's 50 CPM once depth is corrected",
        "They are equal, because normalization removes all differences"
      ],
      "answer": 1,
      "explanation": "Sample A has 200 reads per 2 million, or 100 CPM, while sample B has 50 CPM after depth correction. The tempting option 'Sample B, because it has more raw reads' fails because raw counts ignore library size."
    },
    {
      "question": "Why does dividing each count by its library size make two samples comparable?",
      "options": [
        "It removes biological variation between replicates",
        "It puts every count on a per-sample-total scale, so differences in sequencing depth no longer masquerade as expression changes",
        "It guarantees the two samples have identical means"
      ],
      "answer": 1,
      "explanation": "Dividing by library size puts counts on the same per-total scale, preventing sequencing depth from masquerading as expression. The tempting option 'It removes biological variation' fails because normalization corrects depth, not real replicate differences."
    },
    {
      "question": "You strip the metadata that records which samples were treated and which were controls. What happens to your normalized values?",
      "options": [
        "The numbers stay the same, but a measured difference loses meaning because no value can be tied to a condition",
        "The numbers change because metadata feeds into the normalization formula",
        "Nothing changes, since metadata is only documentation"
      ],
      "answer": 0,
      "explanation": "Normalization values stay numerically the same, but without treatment-control metadata the difference cannot be interpreted biologically. The tempting option 'The numbers change because metadata feeds into the formula' fails because CPM does not use condition labels."
    },
    {
      "question": "CPM normalization can mislead when a few genes dominate one condition. Why?",
      "options": [
        "Dominant genes lower the total read count and shrink the others",
        "Dominant genes inflate the library size, so every other gene's normalized value is pushed down even if it did not change",
        "CPM ignores the highest-count genes entirely"
      ],
      "answer": 1,
      "explanation": "Highly expressed genes inflate one sample's library size and push other CPM values down even if those genes did not change. The tempting option 'Dominant genes lower the total read count' fails because dominant genes increase the denominator."
    },
    {
      "question": "A 95% interval is reported as mean ± 1.96·sd/sqrt(n). What does increasing the number of replicates n do to the interval?",
      "options": [
        "It widens the interval because more data adds more spread",
        "It narrows the interval because the standard error shrinks as sqrt(n) grows",
        "It has no effect on the interval, only on the mean"
      ],
      "answer": 1,
      "explanation": "More replicates shrink the standard error term sd/sqrt(n), narrowing the interval. The tempting option 'It widens the interval because more data adds more spread' fails because added n tightens the mean estimate unless spread rises sharply."
    },
    {
      "question": "Two single normalized values differ, but their replicate intervals overlap and both straddle zero difference. What is the right conclusion?",
      "options": [
        "The difference is real because the point values differ",
        "You cannot claim a real effect, because the variation across replicates is large enough to explain the gap",
        "Normalization failed and must be redone"
      ],
      "answer": 1,
      "explanation": "Overlapping intervals that straddle zero mean replicate variation can explain the observed point gap. The tempting option 'The difference is real because the point values differ' fails because point estimates need uncertainty."
    },
    {
      "question": "After normalization your numbers look tidy and the interval is narrow, but you forgot to include a control group. What does the clean output tell you about the biology?",
      "options": [
        "Nothing reliable, because normalization corrects sampling depth but inherits every flaw in the experimental design",
        "That the experiment succeeded, since the math returned a confident interval",
        "That the missing control does not matter once data is normalized"
      ],
      "answer": 0,
      "explanation": "Clean normalized output cannot rescue a missing control, because design flaws pass through the analysis. The tempting option 'the experiment succeeded, since the math returned a confident interval' fails because confidence in numbers is not evidence of causality."
    }
  ],
  "a3-bioinformatics": [
    {
      "question": "Why does a variant caller need both high read depth and a clear allele fraction before trusting a base that differs from the reference?",
      "options": [
        "Because depth confirms many independent reads vote for the difference, and the allele fraction distinguishes a heterozygous site from an error",
        "Because higher depth always lowers the alignment score, which the caller requires",
        "Because the allele fraction sets the read length used during alignment"
      ],
      "answer": 0,
      "explanation": "High depth gives repeated read support, and allele fraction separates heterozygous signal from likely sequencing noise. The tempting option 'higher depth always lowers the alignment score' fails because depth supports confidence rather than lowering alignment quality."
    },
    {
      "question": "You shorten reads from 150 bases to 30 bases before aligning to a repetitive genome. What happens to variant calls in the repeats?",
      "options": [
        "Calls improve because shorter reads align faster and more precisely",
        "More false positives appear because short reads map ambiguously to many repeat copies, lowering mapping confidence",
        "Nothing changes, since variant calling ignores read length entirely"
      ],
      "answer": 1,
      "explanation": "Short reads in repeats map to many possible locations, so variant calls there become less confident and more error-prone. The tempting option 'Calls improve because shorter reads align faster' fails because speed does not equal unique placement."
    },
    {
      "question": "At one position, 4 of 5 reads match the reference base C and 1 reads T. Why is T most likely an error rather than a variant?",
      "options": [
        "Because T can never be a real base in DNA",
        "Because a 20 percent allele fraction at depth 5 is consistent with a single sequencing error, not a real allele",
        "Because the reference base is always correct by definition"
      ],
      "answer": 1,
      "explanation": "One T among five reads is a 20 percent allele fraction at low depth, a pattern consistent with a single sequencing error. The tempting option 'the reference base is always correct' fails because references can be wrong, but this evidence is too weak for a variant call."
    },
    {
      "question": "In the dynamic-programming alignment recurrence, each cell takes the maximum of the diagonal move plus a match or mismatch score and the up or left moves plus a gap penalty. What does the traceback path through the filled matrix represent?",
      "options": [
        "The optimal alignment of the two sequences, whose disagreements are the candidate variants",
        "The total number of reads covering the genome",
        "The random order in which reads left the sequencer"
      ],
      "answer": 0,
      "explanation": "The traceback path is the optimal alignment, and mismatches or gaps along that path become candidate variants. The tempting option 'The total number of reads covering the genome' fails because this dynamic-programming matrix aligns sequences, not coverage depth."
    },
    {
      "question": "A read covering a base shows the variant at 50 percent allele fraction across 40 reads in a single human sample. What does that most directly indicate?",
      "options": [
        "A sequencing error, since only half the reads agree",
        "A heterozygous genotype, with one of two chromosome copies carrying the variant",
        "That the reference genome is wrong at every position"
      ],
      "answer": 1,
      "explanation": "A 50 percent allele fraction across 40 reads in a diploid human sample fits one chromosome copy carrying the variant. The tempting option 'A sequencing error, since only half the reads agree' fails because a true heterozygote should appear in about half the reads."
    },
    {
      "question": "A pipeline runs reads through alignment and then variant calling, with each step feeding the next. Why does a read misplaced during alignment threaten the final call?",
      "options": [
        "Because variant calling re-aligns every read from scratch and ignores upstream output",
        "Because the variant caller reads disagreements from the aligned positions, so a misplaced read injects a false or missed difference downstream",
        "Because misplacement only affects read length, not the call"
      ],
      "answer": 1,
      "explanation": "Variant callers interpret disagreements at aligned positions, so a misplaced read can create false differences or hide real ones. The tempting option 'variant calling re-aligns every read from scratch' fails because the pipeline depends on upstream alignment output."
    },
    {
      "question": "Why can aligning to a single linear reference hide a real variant inside a large insertion that the reference lacks?",
      "options": [
        "Reads from the insertion have nowhere to map, so the region shows low coverage and the variant looks like missing data instead of a difference",
        "The aligner deletes any read longer than the reference",
        "Insertions raise the allele fraction above 1.0, which the caller rejects"
      ],
      "answer": 0,
      "explanation": "Reads from an insertion absent from a linear reference may fail to map cleanly, turning a real variant into low coverage or missing data. The tempting option 'The aligner deletes any read longer than the reference' fails because the main issue is absent reference sequence, not read deletion."
    }
  ],
  "a4-ethics": [
    {
      "question": "Why must a protocol clear all three gates in order rather than passing on the strength of consent alone?",
      "options": [
        "A subject cannot consent away a risk-to-benefit ratio the board rejects, so consent does not substitute for the other gates",
        "Consent is the only gate that legally matters; the other two are advisory",
        "The gates are independent, so clearing any one of them is enough to begin"
      ],
      "answer": 0,
      "explanation": "Consent cannot override a risk-to-benefit problem or stewardship duty, so the protocol must clear all gates. The tempting option 'Consent is the only gate that legally matters' fails because ethical review weighs risk and downstream responsibilities too."
    },
    {
      "question": "A study switches its subjects from consenting adults to children who cannot legally consent. What changes in the framework?",
      "options": [
        "Nothing changes, because the same consent form covers any subject",
        "The consent gate now needs a guardian's permission plus the child's assent, and the risk threshold tightens",
        "The study skips the consent gate entirely since children cannot consent"
      ],
      "answer": 1,
      "explanation": "Children require guardian permission, child assent when possible, and stricter risk limits because they cannot legally consent as adults. The tempting option 'the same consent form covers any subject' fails because subject capacity changes the consent gate."
    },
    {
      "question": "What does the risk-to-benefit gate actually weigh?",
      "options": [
        "The total cost of the equipment against the funding available",
        "The number of subjects enrolled against the number who withdraw",
        "The expected benefit of the study against the harm it could cause to subjects and systems"
      ],
      "answer": 2,
      "explanation": "The risk-to-benefit gate weighs expected knowledge or benefit against harm to subjects and systems. The tempting option 'equipment cost against funding' fails because budget is not the ethical risk calculation."
    },
    {
      "question": "A team anonymizes a dataset and concludes privacy risk is now zero. Why does the boundary case warn against this?",
      "options": [
        "Anonymized data can still re-identify people when rare traits combine, so privacy survives past the consent step",
        "Anonymization is illegal under the Belmont principles",
        "Removing names always raises risk because the data becomes harder to audit"
      ],
      "answer": 0,
      "explanation": "Rare combinations can re-identify people even after names are removed, so anonymization lowers but does not erase privacy risk. The tempting option 'Anonymization is illegal under the Belmont principles' fails because anonymization is allowed but imperfect."
    },
    {
      "question": "The Belmont principle of justice governs which decision in a protocol?",
      "options": [
        "How leftover saliva samples are physically disposed of",
        "Whether subjects are selected fairly rather than burdening one vulnerable group",
        "How many bits of information the consent form must contain"
      ],
      "answer": 1,
      "explanation": "Justice asks whether subject selection is fair and whether one vulnerable group carries the burden. The tempting option 'How leftover saliva samples are disposed of' fails because disposal belongs to stewardship and biosafety."
    },
    {
      "question": "Why does the stewardship gate extend review beyond the human subjects themselves?",
      "options": [
        "Because human subjects are never actually at risk in campus studies",
        "Because the IRB only reviews living organisms, not people",
        "Because living cultures, tissue, and the surrounding ecosystem must be accounted for from collection to disposal"
      ],
      "answer": 2,
      "explanation": "Stewardship covers living cultures, tissue, and ecosystem effects from collection through disposal. The tempting option 'The IRB only reviews living organisms, not people' fails because human-subject protection is central, and stewardship adds biological materials."
    },
    {
      "question": "A protocol produces results that could be misused to engineer a pathogen. Which feature of the framework responds to this?",
      "options": [
        "A dual-use consideration that may withhold details from publication when results could be misused",
        "The informed-consent form, which the pathogen itself must sign",
        "Nothing, because once a study clears the risk gate its results are unrestricted"
      ],
      "answer": 0,
      "explanation": "Dual-use review addresses results that could be misused, including limiting details when needed. The tempting option 'the informed-consent form, which the pathogen itself must sign' fails because misuse risk is not handled by subject consent."
    }
  ],
  "a5-translational": [
    {
      "question": "Why does a lab correlation between a stress protein and burnout not yet justify clinical use?",
      "options": [
        "The correlation must first be reproduced in a fresh group of patients and shown to change a decision, since a discovery sample alone can fit noise",
        "Lab correlations are always weaker than clinical ones, so they need to be remeasured with better equipment",
        "Any correlation above 0.5 automatically qualifies a biomarker for the clinic"
      ],
      "answer": 0,
      "explanation": "A discovery correlation must replicate in new patients and improve a decision before it belongs in clinic. The tempting option 'remeasured with better equipment' fails because the missing evidence is validation and clinical utility, not instrument quality alone."
    },
    {
      "question": "If you lower the cutoff that calls a biomarker positive, what happens to sensitivity and specificity?",
      "options": [
        "Both rise together, because a lower cutoff makes the test more accurate overall",
        "Sensitivity rises and specificity falls, because more true cases are flagged but so are more healthy people",
        "Sensitivity falls and specificity rises, because fewer people test positive"
      ],
      "answer": 1,
      "explanation": "Lowering the positive cutoff catches more true cases, raising sensitivity, but also flags more healthy people, lowering specificity. The tempting option 'Both rise together' fails because cutoff moves create a tradeoff."
    },
    {
      "question": "What does area under the ROC curve measure?",
      "options": [
        "The fraction of patients the test diagnoses correctly at the chosen cutoff",
        "How well the marker separates cases from controls across all cutoffs, where 0.5 is chance and 1.0 is perfect",
        "The total cost of implementing the test in a clinic"
      ],
      "answer": 1,
      "explanation": "AUC summarizes how well the marker separates cases from controls across every cutoff, with 0.5 as chance. The tempting option 'fraction diagnosed correctly at the chosen cutoff' fails because that is a single-threshold accuracy, not AUC."
    },
    {
      "question": "A biomarker with sensitivity 0.90 and specificity 0.90 is applied where the disease has a 2 percent base rate. Why might most positive results still be false?",
      "options": [
        "High specificity guarantees few false positives regardless of base rate",
        "Because the few percent of true cases are vastly outnumbered by the healthy majority, so even a small false-positive rate produces more false alarms than true hits",
        "Because sensitivity and specificity both need to exceed 0.95 to be useful"
      ],
      "answer": 1,
      "explanation": "At a 2 percent base rate, healthy people vastly outnumber true cases, so even a 10 percent false-positive rate can dominate positives. The tempting option 'High specificity guarantees few false positives regardless of base rate' fails because base rate controls how many false alarms accumulate."
    },
    {
      "question": "What does the implementation stage of translation add beyond a validated biomarker?",
      "options": [
        "It puts the surviving test into the clinical workflow so it changes routine decisions, not just research conclusions",
        "It re-runs the original lab discovery to confirm the molecule exists",
        "It replaces the trial with a larger correlation study"
      ],
      "answer": 0,
      "explanation": "Implementation tests whether the validated biomarker fits clinical workflow and changes routine decisions. The tempting option 're-runs the original lab discovery' fails because translation has already moved beyond discovery."
    },
    {
      "question": "A test validated in a high-prevalence hospital is moved to a low-prevalence student clinic. What is the main risk?",
      "options": [
        "The test's sensitivity drops because students are younger",
        "The positive predictive value falls, so a positive result now means a true case far less often even though sensitivity and specificity are unchanged",
        "The ROC curve area increases, making the test look better than it is"
      ],
      "answer": 1,
      "explanation": "Sensitivity and specificity can remain unchanged while positive predictive value drops in a low-prevalence clinic. The tempting option 'sensitivity drops because students are younger' fails because the main risk is base-rate shift, not altered test mechanics."
    },
    {
      "question": "Why does each stage of the pipeline discarding failed candidates make the final test trustworthy?",
      "options": [
        "Discarding candidates speeds up the trial so results arrive sooner",
        "Survivors have passed independent checks against patient outcomes, so the evidence behind a positive result has been filtered rather than assumed",
        "Fewer candidates means the clinic spends less money on equipment"
      ],
      "answer": 1,
      "explanation": "Each stage filters candidates through independent evidence against patient outcomes, so surviving tests are less likely to be noise. The tempting option 'Discarding candidates speeds up the trial' fails because trust comes from validation, not speed."
    }
  ],
  "a6-final-project": [
    {
      "question": "Why does a biology project compare a treatment group against a matched control instead of just measuring the treatment group?",
      "options": [
        "The control averages out random measurement error in the treatment group",
        "The control holds everything else fixed so any outcome difference traces to the one changed variable",
        "The control increases the sample size, which always makes the result significant"
      ],
      "answer": 1,
      "explanation": "A matched control holds other conditions fixed, so the treatment-control difference can be assigned to the changed variable. The tempting option 'The control averages out random measurement error' fails because the control's main job is isolating the cause."
    },
    {
      "question": "In the basil experiment, the window group also runs warmer and drier than the shelf group. Why does this break the single-variable claim?",
      "options": [
        "Temperature and humidity track light, so two causes move together and the gap can no longer be assigned to light alone",
        "Warmer air speeds photosynthesis, so the light effect is automatically doubled",
        "Humidity has no effect on plants, so the comparison is still valid as stated"
      ],
      "answer": 0,
      "explanation": "Temperature and humidity covary with window light, so the basil gap blends multiple causes. The tempting option 'Warmer air speeds photosynthesis, so the light effect is automatically doubled' fails because a confound prevents assigning the effect to light."
    },
    {
      "question": "What does the 'defense' stage of a project add beyond reporting that the treatment and control groups differ?",
      "options": [
        "It restates the numerical gap with more decimal places",
        "It names the mechanism that explains why the changed variable produces that outcome",
        "It guarantees the result will replicate in every other setting"
      ],
      "answer": 1,
      "explanation": "The defense stage connects the observed difference to the biological mechanism that would produce it. The tempting option 'restates the numerical gap with more decimal places' fails because precision is not a mechanistic explanation."
    },
    {
      "question": "The basil result shows light drives growth across the tested intensities. Why is reading this as a universal law an overreach?",
      "options": [
        "Plant growth is too random to ever support a general claim",
        "Beyond light saturation more light stops adding growth and can bleach leaves, so the claim is bounded by its conditions",
        "A single experiment can only describe the exact plants used, never any mechanism"
      ],
      "answer": 1,
      "explanation": "Light supports growth only within tested bounds, and saturation or leaf bleaching can break the trend. The tempting option 'A single experiment can only describe the exact plants used' fails because mechanisms can generalize, but only within justified conditions."
    },
    {
      "question": "Why does comparing the between-group gap to the spread within each group matter for trusting an effect?",
      "options": [
        "A gap that is small relative to the within-group variation could just be noise, not a real effect",
        "The within-group spread sets the maximum possible size of any true effect",
        "Replicates are only needed when the two group averages are exactly equal"
      ],
      "answer": 0,
      "explanation": "A between-group gap smaller than within-group scatter can be noise rather than a real treatment effect. The tempting option 'The within-group spread sets the maximum possible size of any true effect' fails because spread is a noise baseline, not a ceiling on effects."
    },
    {
      "question": "When you sanity-check a design with a limiting case where the variable does nothing, what should the treatment and control groups do?",
      "options": [
        "The treatment group should still lead, proving the measurement works",
        "The two groups should overlap, since with no real cause there is no gap to find",
        "The control group should drop to zero to confirm the baseline"
      ],
      "answer": 1,
      "explanation": "If the variable truly does nothing, treatment and control should overlap in the limiting case. The tempting option 'The treatment group should still lead' fails because that would signal bias or another cause."
    },
    {
      "question": "A student logs sleep only on late-caffeine nights and finds short sleep. Why is this weak evidence that late caffeine shortens sleep?",
      "options": [
        "Two weeks is too short a window for any caffeine study",
        "Without early-caffeine nights to compare against, stress and screen time ride along and no single cause is isolated",
        "Self-reported sleep is always more accurate than the underlying mechanism"
      ],
      "answer": 1,
      "explanation": "Late-caffeine-only sleep logs lack early-caffeine comparison nights, so stress and screen time can explain the short sleep. The tempting option 'Two weeks is too short' fails because the central weakness is missing control, not calendar length."
    }
  ]
};
