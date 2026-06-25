export const labDefinitions = [
  {
    "id": "expected-payoff",
    "title": "2x2 Expected Payoff",
    "description": "Compute expected payoff for Row when Row plays Top with probability p and Column plays Left with probability q.",
    "scenario": "A platform chooses between two pricing moves while a competitor chooses between two responses.",
    "experiment": [
      "Calculate the default expected payoff.",
      "Move p toward 1 and ask when commitment helps or hurts.",
      "Change one payoff cell and see which strategic probability becomes more valuable."
    ],
    "reflectionPrompts": [
      "Which payoff cell matters most under the current mixed strategies?",
      "How would risk, repeated play, or incomplete information change the decision?"
    ],
    "realWorld": "Used in pricing, product strategy, security choices, market entry, and negotiation planning.",
    "inputs": [
      {
        "id": "p",
        "label": "Row probability of Top",
        "unit": "",
        "min": 0,
        "max": 1,
        "value": 0.6
      },
      {
        "id": "q",
        "label": "Column probability of Left",
        "unit": "",
        "min": 0,
        "max": 1,
        "value": 0.4
      },
      {
        "id": "a",
        "label": "Payoff Top/Left",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 3
      },
      {
        "id": "b",
        "label": "Payoff Top/Right",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 0
      },
      {
        "id": "c",
        "label": "Payoff Bottom/Left",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 1
      },
      {
        "id": "d",
        "label": "Payoff Bottom/Right",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 2
      }
    ],
    "outputs": [
      {
        "label": "Expected payoff",
        "formula": "p*q*a + p*(1-q)*b + (1-p)*q*c + (1-p)*(1-q)*d",
        "unit": ""
      }
    ],
    "metaphor": "Like a product team and competitor each choosing a move before either sees the other's plan.",
    "insight": "Expected payoff is a weighted average over all four cells. Change p or q to see which branch of the strategic uncertainty carries more weight, then explain why the number moved.",
    "tryNext": [
      "Raise q while holding p fixed; name which column now drives Row's payoff more.",
      "Change the Top/Right payoff from 0 to a loss and explain when Top becomes unattractive.",
      "Name one case where a one-shot payoff average misses reputation, learning, or hidden information."
    ]
  },
  {
    "id": "mixed-indifference",
    "title": "Mixed Strategy Indifference",
    "description": "Find the Column-left probability q that makes Row indifferent between Top and Bottom.",
    "scenario": "A security team randomizes inspections so an adversary cannot exploit a predictable pattern.",
    "experiment": [
      "Calculate the default indifference probability.",
      "Raise the Top/Left payoff and observe how q moves.",
      "Create a payoff set where q is outside 0 to 1 and explain why no interior mix exists."
    ],
    "reflectionPrompts": [
      "What does it mean to make the other player indifferent?",
      "Which payoff changes remove the need for randomization?"
    ],
    "realWorld": "Used in patrol scheduling, compliance audits, sports tactics, and adversarial platform design.",
    "inputs": [
      {
        "id": "a",
        "label": "Top/Left payoff",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 3
      },
      {
        "id": "b",
        "label": "Top/Right payoff",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 0
      },
      {
        "id": "c",
        "label": "Bottom/Left payoff",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 1
      },
      {
        "id": "d",
        "label": "Bottom/Right payoff",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 2
      }
    ],
    "outputs": [
      {
        "label": "Indifference q",
        "formula": "(d - b) / (a - b - c + d)",
        "unit": ""
      },
      {
        "label": "Top payoff at q",
        "formula": "((d - b) / (a - b - c + d))*a + (1 - ((d - b) / (a - b - c + d)))*b",
        "unit": ""
      }
    ],
    "metaphor": "Like a security guard varying patrol routes until a trespasser gains no edge from choosing either door.",
    "insight": "The indifference probability is chosen to flatten Row's payoff difference between Top and Bottom. If q falls outside 0 to 1, the guessed interior mix is not a real equilibrium.",
    "tryNext": [
      "Raise Top/Left and predict whether Column must choose Left more or less often to preserve indifference.",
      "Set Bottom/Right very high and explain why the interior q may leave the feasible range.",
      "Name a patrol, audit, or sports case where predictability would create a profitable exploit."
    ]
  },
  {
    "id": "first-price-auction",
    "title": "First-Price Auction Surplus",
    "description": "Estimate expected surplus for a bid b against n-1 uniform private-value bidders.",
    "scenario": "A bidder in a procurement or ad auction must balance winning probability against overpaying.",
    "experiment": [
      "Calculate expected surplus for the default bid.",
      "Raise the bid and watch win probability and surplus move in opposite directions.",
      "Increase bidder count and find how much more aggressive bidding becomes."
    ],
    "reflectionPrompts": [
      "Where is the tradeoff between winning often and keeping surplus?",
      "What changes if values are not uniform or bidders learn from repeated auctions?"
    ],
    "realWorld": "Used in ad auctions, procurement, spectrum sales, marketplace design, and competitive bidding.",
    "inputs": [
      {
        "id": "v",
        "label": "Your value",
        "unit": "",
        "min": 0,
        "max": 1,
        "value": 0.8
      },
      {
        "id": "b",
        "label": "Your bid",
        "unit": "",
        "min": 0,
        "max": 1,
        "value": 0.55
      },
      {
        "id": "n",
        "label": "Number of bidders",
        "unit": "",
        "min": 2,
        "max": 50,
        "value": 4
      }
    ],
    "outputs": [
      {
        "label": "Win probability",
        "formula": "Math.pow(b, n - 1)",
        "unit": ""
      },
      {
        "label": "Expected surplus",
        "formula": "(v - b) * Math.pow(b, n - 1)",
        "unit": ""
      }
    ],
    "metaphor": "Like bidding for a concert ticket where a higher bid buys more chance of winning but eats the surplus you keep.",
    "insight": "A first-price bid balances win probability against margin. More bidders make the win-probability curve steeper, so the surplus-maximizing bid moves closer to value.",
    "tryNext": [
      "Increase n from 2 to 8 and explain why the same bid wins far less often.",
      "Move b above v and identify why expected surplus turns negative even if win probability rises.",
      "Name an auction where common values or bidder collusion would make this private-value model mislead."
    ]
  }
];
