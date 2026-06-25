export const course = {
  "title": "Game Theory",
  "slug": "game-theory",
  "audience": "students learning strategic reasoning across economics, politics, biology, computer science, and social systems",
  "promise": "turn strategic situations into payoff models, equilibrium arguments, incentive designs, and institution-level critiques.",
  "bigQuestion": "How do rational, bounded, or evolving agents make decisions when each outcome depends on what others do?",
  "habits": [
    "Name players, actions, information, timing, and payoffs before solving",
    "Separate equilibrium prediction from welfare judgment",
    "Check incentives after every proposed rule or mechanism",
    "Ask what beliefs, commitments, or repeated interaction change"
  ],
  "tracks": [
    {
      "id": "beginner",
      "title": "Strategic Foundations",
      "modules": [
        {
          "id": "00-orientation",
          "title": "Game Theory Learning System",
          "summary": "set up a strategic modeling notebook and equilibrium workflow",
          "file": "00-orientation.html",
          "concepts": [
            "players",
            "actions",
            "payoffs"
          ]
        },
        {
          "id": "01-normal-form",
          "title": "Normal-Form Games",
          "summary": "represent simultaneous decisions with payoff matrices",
          "file": "01-normal-form.html",
          "concepts": [
            "strategy",
            "payoff matrix",
            "outcome"
          ]
        },
        {
          "id": "02-dominance-best-response",
          "title": "Dominance and Best Response",
          "summary": "eliminate dominated strategies and map best responses",
          "file": "02-dominance-best-response.html",
          "concepts": [
            "dominance",
            "best response",
            "rationalizability"
          ]
        },
        {
          "id": "03-nash-equilibrium",
          "title": "Pure Nash Equilibrium",
          "summary": "identify stable strategy profiles in finite games",
          "file": "03-nash-equilibrium.html",
          "concepts": [
            "Nash equilibrium",
            "deviation",
            "stability"
          ]
        },
        {
          "id": "04-mixed-strategies",
          "title": "Mixed Strategies",
          "summary": "use indifference to solve randomized equilibrium behavior",
          "file": "04-mixed-strategies.html",
          "concepts": [
            "mixed strategy",
            "expected payoff",
            "support"
          ]
        },
        {
          "id": "05-extensive-form",
          "title": "Sequential Games and Backward Induction",
          "summary": "model timing, information sets, and credible sequential reasoning",
          "file": "05-extensive-form.html",
          "concepts": [
            "game tree",
            "subgame",
            "backward induction"
          ]
        },
        {
          "id": "06-repeated-games",
          "title": "Repeated Games",
          "summary": "explain cooperation, punishment, and reputation over time",
          "file": "06-repeated-games.html",
          "concepts": [
            "discount factor",
            "trigger strategy",
            "folk theorem"
          ]
        },
        {
          "id": "07-bargaining-cooperation",
          "title": "Bargaining and Cooperation",
          "summary": "compare threats, surplus division, and cooperative solution ideas",
          "file": "07-bargaining-cooperation.html",
          "concepts": [
            "bargaining power",
            "surplus",
            "commitment"
          ]
        },
        {
          "id": "08-auctions-basics",
          "title": "Auctions and Mechanism Basics",
          "summary": "analyze bidding incentives and allocation rules",
          "file": "08-auctions-basics.html",
          "concepts": [
            "private value",
            "bid shading",
            "allocation"
          ]
        }
      ]
    },
    {
      "id": "intermediate",
      "title": "Information, Markets, Mechanisms",
      "modules": [
        {
          "id": "i0-decision-uncertainty",
          "title": "Decision Theory Under Uncertainty",
          "summary": "separate risk, beliefs, expected utility, and value of information",
          "file": "i0-decision-uncertainty.html",
          "concepts": [
            "belief",
            "utility",
            "Bayes rule"
          ]
        },
        {
          "id": "i1-zero-sum-minimax",
          "title": "Zero-Sum Games and Minimax",
          "summary": "solve adversarial games with value and saddle-point logic",
          "file": "i1-zero-sum-minimax.html",
          "concepts": [
            "zero-sum",
            "minimax",
            "value of the game"
          ]
        },
        {
          "id": "i2-bayesian-games",
          "title": "Bayesian Games",
          "summary": "model private information, types, and Bayesian Nash equilibrium",
          "file": "i2-bayesian-games.html",
          "concepts": [
            "type",
            "prior",
            "Bayesian Nash equilibrium"
          ]
        },
        {
          "id": "i3-signaling-screening",
          "title": "Signaling and Screening",
          "summary": "analyze strategic information transmission and self-selection",
          "file": "i3-signaling-screening.html",
          "concepts": [
            "signal",
            "screening",
            "separating equilibrium"
          ]
        },
        {
          "id": "i4-mechanism-design",
          "title": "Mechanism Design",
          "summary": "design rules that align private incentives with social goals",
          "file": "i4-mechanism-design.html",
          "concepts": [
            "incentive compatibility",
            "truthfulness",
            "participation"
          ]
        },
        {
          "id": "i5-evolutionary-games",
          "title": "Evolutionary Game Theory",
          "summary": "study strategies as population dynamics rather than deliberate calculation",
          "file": "i5-evolutionary-games.html",
          "concepts": [
            "fitness",
            "ESS",
            "replicator dynamics"
          ]
        },
        {
          "id": "i6-matching-markets",
          "title": "Matching Markets",
          "summary": "assign agents to partners, schools, jobs, or organs under preferences",
          "file": "i6-matching-markets.html",
          "concepts": [
            "stable matching",
            "deferred acceptance",
            "preference list"
          ]
        },
        {
          "id": "i7-social-choice",
          "title": "Social Choice and Voting",
          "summary": "evaluate aggregation rules, impossibility results, and strategic voting",
          "file": "i7-social-choice.html",
          "concepts": [
            "preference aggregation",
            "Condorcet",
            "Arrow theorem"
          ]
        },
        {
          "id": "i8-networks-congestion",
          "title": "Networks and Congestion Games",
          "summary": "model strategic use of shared resources and externalities",
          "file": "i8-networks-congestion.html",
          "concepts": [
            "externality",
            "Wardrop equilibrium",
            "price of anarchy"
          ]
        }
      ]
    },
    {
      "id": "advanced",
      "title": "Research and Design Projects",
      "modules": [
        {
          "id": "a0-reading-playbook",
          "title": "Game Theory Paper Reading Playbook",
          "summary": "extract players, equilibrium concept, comparative statics, and welfare claims from papers",
          "file": "a0-reading-playbook.html",
          "concepts": [
            "model primitives",
            "equilibrium concept",
            "welfare"
          ]
        },
        {
          "id": "a1-equilibrium-computation",
          "title": "Equilibrium Computation Project",
          "summary": "compute equilibria and sensitivity for finite games",
          "file": "a1-equilibrium-computation.html",
          "concepts": [
            "support enumeration",
            "fixed point",
            "sensitivity"
          ]
        },
        {
          "id": "a2-auction-design",
          "title": "Auction Design Project",
          "summary": "design and stress-test an auction under bidder incentives",
          "file": "a2-auction-design.html",
          "concepts": [
            "revenue equivalence",
            "reserve price",
            "collusion"
          ]
        },
        {
          "id": "a3-mechanism-audit",
          "title": "Mechanism Audit",
          "summary": "audit a real rule system for incentives, manipulation, and distributional effects",
          "file": "a3-mechanism-audit.html",
          "concepts": [
            "gaming",
            "constraint",
            "fairness"
          ]
        },
        {
          "id": "a4-behavioral-experimental",
          "title": "Behavioral and Experimental Game Theory",
          "summary": "compare equilibrium predictions with bounded rationality and lab evidence",
          "file": "a4-behavioral-experimental.html",
          "concepts": [
            "bounded rationality",
            "level-k",
            "experiment"
          ]
        },
        {
          "id": "a5-platform-market-case",
          "title": "Platform and Market Design Case Study",
          "summary": "analyze two-sided markets, matching, pricing, and governance",
          "file": "a5-platform-market-case.html",
          "concepts": [
            "network effect",
            "market thickness",
            "governance"
          ]
        },
        {
          "id": "a6-final-project",
          "title": "Game Theory Final Project",
          "summary": "produce a model, mechanism design, empirical critique, or strategic case study",
          "file": "a6-final-project.html",
          "concepts": [
            "proposal",
            "model",
            "defense"
          ]
        }
      ]
    }
  ]
};
