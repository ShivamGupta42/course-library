export const quizBank = {
  "00-orientation": [
    {
      "question": "In the roommate game, why do both players end up at Slack/Slack with payoffs 2, 2 rather than Clean/Clean with 3, 3?",
      "options": [
        "Slack is a best reply to either of the other player's actions, so each player gains by slacking no matter what the other does",
        "Clean/Clean is impossible because the payoffs are not equal across the two players",
        "Players always pick the outcome with the lowest total payoff"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Slack is a best reply to either of the other player's actions, so each player gains by slacking no matter what the other does; it applies the roommate Nash check: hold the other player fixed and ask whether one player can improve. The tempting wrong option \"Clean/Clean is impossible because the payoffs are not equal across the two players\" fails because it treats equality or fairness as the criterion, but the roommate Nash check: hold the other player fixed and ask whether one player can improve uses the model's payoff and incentive checks."
    },
    {
      "question": "What does it mean for a strategy profile to be a Nash equilibrium?",
      "options": [
        "Every player earns the highest payoff available anywhere in the matrix",
        "No player can raise their own payoff by changing only their own action while the others hold fixed",
        "The combined payoff of all players is maximized"
      ],
      "answer": 1,
      "explanation": "The correct option is right because No player can raise their own payoff by changing only their own action while the others hold fixed; it applies the roommate Nash check: hold the other player fixed and ask whether one player can improve. The tempting wrong option \"The combined payoff of all players is maximized\" fails because it swaps in an aggregate objective, while the roommate Nash check: hold the other player fixed and ask whether one player can improve is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Both Clean/Clean (3, 3) beats Slack/Slack (2, 2), yet Slack/Slack is the equilibrium. What does this reveal about Nash equilibrium?",
      "options": [
        "The equilibrium prediction is wrong whenever a better outcome exists for everyone",
        "An equilibrium guarantees stability against single deviations, not the outcome that is best for the group",
        "Nash equilibria only exist when they coincide with the group-best outcome"
      ],
      "answer": 1,
      "explanation": "The correct option is right because An equilibrium guarantees stability against single deviations, not the outcome that is best for the group; it applies the roommate Nash check: hold the other player fixed and ask whether one player can improve. The tempting wrong option \"Nash equilibria only exist when they coincide with the group-best outcome\" fails because it swaps in an aggregate objective, while the roommate Nash check: hold the other player fixed and ask whether one player can improve is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Raise the joint-cleaning reward to 5 each and fine a lone slacker so Slack against a cleaner pays less than 5. What changes about the equilibria?",
      "options": [
        "Clean becomes a best reply when the partner cleans, so Clean/Clean becomes a second equilibrium",
        "The game loses all equilibria because two best replies cannot coexist",
        "Slack/Slack becomes the only equilibrium even more strongly"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Clean becomes a best reply when the partner cleans, so Clean/Clean becomes a second equilibrium; it applies the roommate Nash check: hold the other player fixed and ask whether one player can improve. The tempting wrong option \"The game loses all equilibria because two best replies cannot coexist\" fails because it overstates the result; the roommate Nash check: hold the other player fixed and ask whether one player can improve holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In the single-shot game both players slack. Why can repeating the game support both players cleaning instead?",
      "options": [
        "Repetition changes the payoff numbers in every individual cell",
        "The threat of future punishment for slacking can make cleaning a best reply today, sustaining cooperation",
        "Repetition removes each player's ability to choose Slack"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The threat of future punishment for slacking can make cleaning a best reply today, sustaining cooperation; it applies the roommate Nash check: hold the other player fixed and ask whether one player can improve. The tempting wrong option \"Repetition changes the payoff numbers in every individual cell\" fails because it skips the roommate matrix's one-player deviation test."
    },
    {
      "question": "When you read the equilibrium by checking one player at a time, what are you holding fixed?",
      "options": [
        "That player's own action, while varying every other player's action",
        "Every other player's action, while testing whether that one player would switch",
        "All payoffs in the matrix, while changing the number of players"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Every other player's action, while testing whether that one player would switch; it applies the roommate Nash check: hold the other player fixed and ask whether one player can improve. The tempting wrong option \"All payoffs in the matrix, while changing the number of players\" fails because it relies on labels or outside rules rather than the roommate Nash check: hold the other player fixed and ask whether one player can improve."
    },
    {
      "question": "The matrix lists the payoff pair (1, 4) in the cell where A cleans and B slacks. What does the 4 represent?",
      "options": [
        "The total welfare produced by that outcome",
        "B's payoff from that outcome, where B free-rides on A's cleaning",
        "The number of actions B has available"
      ],
      "answer": 1,
      "explanation": "The correct option is right because B's payoff from that outcome, where B free-rides on A's cleaning; it applies the roommate Nash check: hold the other player fixed and ask whether one player can improve. The tempting wrong option \"The total welfare produced by that outcome\" fails because it swaps in an aggregate objective, while the roommate Nash check: hold the other player fixed and ask whether one player can improve is driven by the relevant private incentives or constraints."
    }
  ],
  "01-normal-form": [
    {
      "question": "In the dishes game, both players prefer a clean kitchen, yet the equilibrium leaves it dirty. Why does the matrix predict (Skip, Skip)?",
      "options": [
        "Because the players cannot communicate, so they pick at random and dirty is more likely.",
        "Because for each player, Skip pays at least as much as Wash in every column, so neither gains by washing alone.",
        "Because a clean kitchen has lower total payoff than a dirty one."
      ],
      "answer": 1,
      "explanation": "The correct option is right because for each player, Skip pays at least as much as Wash in every column, so neither gains by washing alone; it applies normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons. The tempting wrong option \"Because a clean kitchen has lower total payoff than a dirty one.\" fails because it swaps in an aggregate objective, while normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons is driven by the relevant private incentives or constraints."
    },
    {
      "question": "What does it mean for action a_i to be a best response to the other player's action?",
      "options": [
        "It gives player i at least as high a payoff as any other action of player i, holding the other player's action fixed.",
        "It gives the highest combined payoff to both players.",
        "It is the action the other player most wants player i to take."
      ],
      "answer": 0,
      "explanation": "The correct option is right because It gives player i at least as high a payoff as any other action of player i, holding the other player's action fixed; it applies normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons. The tempting wrong option \"It gives the highest combined payoff to both players.\" fails because it swaps in an aggregate objective, while normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Reading down a single column of a two-player payoff matrix holds what fixed, and what does it let you compare?",
      "options": [
        "It holds your own action fixed and compares the other player's payoffs.",
        "It holds the other player's action fixed and compares your payoffs across your rows.",
        "It holds both payoffs fixed and compares only the row labels."
      ],
      "answer": 1,
      "explanation": "The correct option is right because It holds the other player's action fixed and compares your payoffs across your rows; it applies normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons. The tempting wrong option \"It holds both payoffs fixed and compares only the row labels.\" fails because it relies on labels or outside rules rather than normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons."
    },
    {
      "question": "In the dishes game effort costs 2 and a clean kitchen is worth 3. If the clean-kitchen value rises to 6 while the cost stays 2, what happens to the equilibrium?",
      "options": [
        "Nothing changes, because there are still two players and two actions.",
        "Washing becomes a best response regardless of the other's choice, so the stable outcome shifts toward washing.",
        "Both players now strictly prefer to skip, making the kitchen certainly dirty."
      ],
      "answer": 1,
      "explanation": "The correct option is right because Washing becomes a best response regardless of the other's choice, so the stable outcome shifts toward washing; it applies normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons. The tempting wrong option \"Nothing changes, because there are still two players and two actions.\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons."
    },
    {
      "question": "Why does a normal-form game include no notion of timing or who moves first?",
      "options": [
        "Because timing is captured separately inside the payoff numbers.",
        "Because all players are assumed to choose simultaneously without observing each other's choice.",
        "Because normal-form games only ever have one player."
      ],
      "answer": 1,
      "explanation": "The correct option is right because all players are assumed to choose simultaneously without observing each other's choice; it applies normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons. The tempting wrong option \"Because normal-form games only ever have one player.\" fails because it overstates the result; normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "Two study groups repeatedly choosing whether to post notes cooperate in practice, though the one-shot matrix predicts both keep notes private. What does this reveal about the matrix?",
      "options": [
        "The one-shot equilibrium holds only when players choose once with no commitment; repetition is a different game that can support cooperation.",
        "The matrix was filled in with the wrong payoffs.",
        "Nash equilibrium does not apply to study groups."
      ],
      "answer": 0,
      "explanation": "The correct option is right because The one-shot equilibrium holds only when players choose once with no commitment; repetition is a different game that can support cooperation; it applies normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons. The tempting wrong option \"The matrix was filled in with the wrong payoffs.\" fails because it confuses the payoff function with timing, communication, or labels outside the simultaneous matrix."
    },
    {
      "question": "A normal-form game is written as the triple (N, {A_i}, {u_i}). What is u_i?",
      "options": [
        "The single action that player i should always choose.",
        "A payoff function mapping each full action profile to a number for player i.",
        "The set of all players other than i."
      ],
      "answer": 1,
      "explanation": "The correct option is right because A payoff function mapping each full action profile to a number for player i; it applies normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons. The tempting wrong option \"The single action that player i should always choose.\" fails because it overstates the result; normal-form play: simultaneous actions feed a payoff matrix and best responses are column or row comparisons holds only under the stated payoffs, information, and timing."
    }
  ],
  "02-dominance-best-response": [
    {
      "question": "What makes a strategy strictly dominated?",
      "options": [
        "It earns a lower payoff than some other strategy of yours against every possible opponent action",
        "It earns a lower payoff than some other strategy against at least one opponent action",
        "It is the action you personally least prefer to play"
      ],
      "answer": 0,
      "explanation": "The correct option is right because It earns a lower payoff than some other strategy of yours against every possible opponent action; it applies dominance logic: one strategy must beat another against every opponent action before it can be deleted. The tempting wrong option \"It earns a lower payoff than some other strategy against at least one opponent action\" fails because it weakens the every-column dominance test into a one-case or preference-based claim."
    },
    {
      "question": "Why can a rational player delete a strictly dominated strategy without forming any belief about the opponent?",
      "options": [
        "Because the dominating strategy pays more no matter which action the opponent chooses, so beliefs about the opponent never change the ranking",
        "Because dominated strategies always lead to the worst outcome for both players jointly",
        "Because the opponent is assumed to play the same strategy as you"
      ],
      "answer": 0,
      "explanation": "The correct option is right because the dominating strategy pays more no matter which action the opponent chooses, so beliefs about the opponent never change the ranking; it applies dominance logic: one strategy must beat another against every opponent action before it can be deleted. The tempting wrong option \"Because dominated strategies always lead to the worst outcome for both players jointly\" fails because it overstates the result; dominance logic: one strategy must beat another against every opponent action before it can be deleted holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In the Prisoner's Dilemma, both players confess even though both staying silent pays each of them more. Why does dominance still predict confessing?",
      "options": [
        "Confess strictly dominates Stay silent for each player, so each deletes Stay silent before considering the joint outcome",
        "Confessing maximizes the combined payoff of both players",
        "Staying silent is a best response only when the opponent confesses"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Confess strictly dominates Stay silent for each player, so each deletes Stay silent before considering the joint outcome; it applies dominance logic: one strategy must beat another against every opponent action before it can be deleted. The tempting wrong option \"Confessing maximizes the combined payoff of both players\" fails because it swaps in an aggregate objective, while dominance logic: one strategy must beat another against every opponent action before it can be deleted is driven by the relevant private incentives or constraints."
    },
    {
      "question": "What does the rationalizable set, what survives iterated deletion of strictly dominated strategies, represent?",
      "options": [
        "The strategies a rational player can justify under some belief that opponents are also rational",
        "The single strategy profile that maximizes total welfare",
        "The strategies that are best responses regardless of payoffs"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The strategies a rational player can justify under some belief that opponents are also rational; it applies dominance logic: one strategy must beat another against every opponent action before it can be deleted. The tempting wrong option \"The single strategy profile that maximizes total welfare\" fails because it swaps in an aggregate objective, while dominance logic: one strategy must beat another against every opponent action before it can be deleted is driven by the relevant private incentives or constraints."
    },
    {
      "question": "You shrink the payoff cost of a dirty dorm until a clean room is worth less than the effort of cleaning. What happens to the dominance of Clean over Slack?",
      "options": [
        "Dominance disappears because Slack now beats Clean in at least one column, so your best response depends on what your roommate does",
        "Dominance strengthens because the payoffs are now smaller overall",
        "Nothing changes, since dominance depends only on the number of actions"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Dominance disappears because Slack now beats Clean in at least one column, so your best response depends on what your roommate does; it applies dominance logic: one strategy must beat another against every opponent action before it can be deleted. The tempting wrong option \"Nothing changes, since dominance depends only on the number of actions\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in dominance logic: one strategy must beat another against every opponent action before it can be deleted."
    },
    {
      "question": "A coordination game where two friends pick which dining hall to meet at has no dominated strategy. What does iterated deletion predict there?",
      "options": [
        "Nothing is removed, so deletion leaves the full action set and a richer concept is needed to call the outcome",
        "Both players meeting at the larger dining hall, by dominance",
        "The friend who decides first always wins"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Nothing is removed, so deletion leaves the full action set and a richer concept is needed to call the outcome; it applies dominance logic: one strategy must beat another against every opponent action before it can be deleted. The tempting wrong option \"The friend who decides first always wins\" fails because it overstates the result; dominance logic: one strategy must beat another against every opponent action before it can be deleted holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "How does a best response differ from a dominant strategy?",
      "options": [
        "A best response maximizes payoff against one fixed belief about the opponent, while a dominant strategy beats the alternative against every opponent action",
        "A best response beats every opponent action, while a dominant strategy depends on a fixed belief",
        "They are identical terms for the payoff-maximizing action"
      ],
      "answer": 0,
      "explanation": "The correct option is right because A best response maximizes payoff against one fixed belief about the opponent, while a dominant strategy beats the alternative against every opponent action; it applies dominance logic: one strategy must beat another against every opponent action before it can be deleted. The tempting wrong option \"They are identical terms for the payoff-maximizing action\" fails because it treats equality or fairness as the criterion, but dominance logic: one strategy must beat another against every opponent action before it can be deleted uses the model's payoff and incentive checks."
    }
  ],
  "03-nash-equilibrium": [
    {
      "question": "Why do you check a pure Nash equilibrium one player at a time, holding all other players' actions fixed?",
      "options": [
        "Because equilibrium requires that no single player can improve their own payoff by deviating alone, which is exactly a per-player best-response test",
        "Because checking all players changing at once would always find a better outcome",
        "Because only one player's payoff matters in a finite game"
      ],
      "answer": 0,
      "explanation": "The correct option is right because equilibrium requires that no single player can improve their own payoff by deviating alone, which is exactly a per-player best-response test; it applies pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation. The tempting wrong option \"Because checking all players changing at once would always find a better outcome\" fails because it overstates the result; pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In the cleaning game (both-clean pays 3 each, clean-alone pays 1 to the cleaner and 4 to the free-rider, neither pays 0), why is 'neither cleans' not a pure Nash equilibrium?",
      "options": [
        "Because 0 payoffs are never allowed in an equilibrium",
        "Because a roommate who switches to cleaning alone moves from 0 to 1, so a profitable unilateral deviation exists",
        "Because both players prefer to clean together"
      ],
      "answer": 1,
      "explanation": "The correct option is right because a roommate who switches to cleaning alone moves from 0 to 1, so a profitable unilateral deviation exists; it applies pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation. The tempting wrong option \"Because 0 payoffs are never allowed in an equilibrium\" fails because it overstates the result; pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does the best-response condition u_i(a*_i, a*_-i) >= u_i(a_i, a*_-i) for every player i actually require?",
      "options": [
        "That every player earns the same payoff at the equilibrium",
        "That the total payoff summed across players is maximized",
        "That each player's chosen action is at least as good as any alternative, given what everyone else plays"
      ],
      "answer": 2,
      "explanation": "The correct option is right because That each player's chosen action is at least as good as any alternative, given what everyone else plays; it applies pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation. The tempting wrong option \"That every player earns the same payoff at the equilibrium\" fails because it treats equality or fairness as the criterion, but pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation uses the model's payoff and incentive checks."
    },
    {
      "question": "Matching Pennies, where one player wants to match and the other wants to mismatch, has no pure Nash equilibrium. Why does the best-response check fail in every cell?",
      "options": [
        "Because in each cell exactly one player can improve by switching, so no cell survives the deviation test for both players at once",
        "Because the payoffs are negative for one player",
        "Because both players always have the same best response"
      ],
      "answer": 0,
      "explanation": "The correct option is right because in each cell exactly one player can improve by switching, so no cell survives the deviation test for both players at once; it applies pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation. The tempting wrong option \"Because both players always have the same best response\" fails because it overstates the result; pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "A pure Nash equilibrium can leave both roommates worse off than the both-clean outcome. What does this reveal about the concept?",
      "options": [
        "That equilibria are always the fairest outcome available",
        "That equilibrium guarantees stability against one-player deviations, not joint efficiency",
        "That the payoff numbers must have been assigned incorrectly"
      ],
      "answer": 1,
      "explanation": "The correct option is right because That equilibrium guarantees stability against one-player deviations, not joint efficiency; it applies pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation. The tempting wrong option \"That equilibria are always the fairest outcome available\" fails because it overstates the result; pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "Raise the free-rider payoff in the cleaning game from 4 down to 1 so cleaning together beats free-riding. What happens to the set of pure Nash equilibria?",
      "options": [
        "The game keeps the same two single-cleaner equilibria",
        "All four cells become equilibria because payoffs are now closer",
        "The single-cleaner cells stop being equilibria and 'both clean' becomes the stable profile, since the free-rider now gains by also cleaning"
      ],
      "answer": 2,
      "explanation": "The correct option is right because The single-cleaner cells stop being equilibria and 'both clean' becomes the stable profile, since the free-rider now gains by also cleaning; it applies pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation. The tempting wrong option \"The game keeps the same two single-cleaner equilibria\" fails because it replaces the unilateral-deviation test with a fairness or efficiency judgment."
    },
    {
      "question": "If one action strictly dominates for both players, what does the best-response check return?",
      "options": [
        "Exactly one pure Nash equilibrium, at the cell where both players play their dominant action",
        "No pure Nash equilibrium, because dominance removes stability",
        "Two equilibria, one for each player's dominant action"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Exactly one pure Nash equilibrium, at the cell where both players play their dominant action; it applies pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation. The tempting wrong option \"Two equilibria, one for each player's dominant action\" fails because it chooses the attractive-looking action globally instead of applying pure Nash logic: a cell is stable only when no player has a profitable unilateral deviation."
    }
  ],
  "04-mixed-strategies": [
    {
      "question": "In a mixed-strategy equilibrium, why does a player assign positive probability only to actions that share the same expected payoff?",
      "options": [
        "Because equal payoffs make the game fair for both players",
        "Because any payoff gap would push all probability onto the better action, so a player only randomizes when the mixed actions tie",
        "Because the support must always contain every available action"
      ],
      "answer": 1,
      "explanation": "The correct option is right because any payoff gap would push all probability onto the better action, so a player only randomizes when the mixed actions tie; it applies mixed-strategy logic: randomization is sustained by expected-payoff indifference. The tempting wrong option \"Because equal payoffs make the game fair for both players\" fails because it treats equality or fairness as the criterion, but mixed-strategy logic: randomization is sustained by expected-payoff indifference uses the model's payoff and incentive checks."
    },
    {
      "question": "You raise Player 1's payoff from one of its actions. Whose equilibrium mixing probability changes?",
      "options": [
        "Player 1's mix shifts toward that action",
        "Player 2's mix shifts, while Player 1's equilibrium mix stays the same",
        "Both players' mixes shift by equal amounts"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Player 2's mix shifts, while Player 1's equilibrium mix stays the same; it applies mixed-strategy logic: randomization is sustained by expected-payoff indifference. The tempting wrong option \"Both players' mixes shift by equal amounts\" fails because it treats equality or fairness as the criterion, but mixed-strategy logic: randomization is sustained by expected-payoff indifference uses the model's payoff and incentive checks."
    },
    {
      "question": "What does the indifference condition actually solve for when you set Player 2's two expected payoffs equal?",
      "options": [
        "Player 1's mixing probability, since Player 1's mix is what holds Player 2 indifferent",
        "Player 2's own mixing probability",
        "The total welfare of the game"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Player 1's mixing probability, since Player 1's mix is what holds Player 2 indifferent; it applies mixed-strategy logic: randomization is sustained by expected-payoff indifference. The tempting wrong option \"The total welfare of the game\" fails because it swaps in an aggregate objective, while mixed-strategy logic: randomization is sustained by expected-payoff indifference is driven by the relevant private incentives or constraints."
    },
    {
      "question": "A mixed equilibrium gives a 0.5 probability of Heads. What does that number describe?",
      "options": [
        "A forecast that the next single play will be Heads",
        "The long-run frequency that keeps the opponent indifferent, not a prediction of any one play",
        "The probability that the game has no pure equilibrium"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The long-run frequency that keeps the opponent indifferent, not a prediction of any one play; it applies mixed-strategy logic: randomization is sustained by expected-payoff indifference. The tempting wrong option \"A forecast that the next single play will be Heads\" fails because it assigns probability from preference instead of solving the opponent's indifference condition."
    },
    {
      "question": "Why does Matching Pennies have no pure-strategy equilibrium?",
      "options": [
        "Because the payoffs are negative for one player",
        "Because whatever one player commits to, the other strictly prefers to deviate, so best replies cycle and only randomizing is stable",
        "Because both players always prefer the same action"
      ],
      "answer": 1,
      "explanation": "The correct option is right because whatever one player commits to, the other strictly prefers to deviate, so best replies cycle and only randomizing is stable; it applies mixed-strategy logic: randomization is sustained by expected-payoff indifference. The tempting wrong option \"Because both players always prefer the same action\" fails because it overstates the result; mixed-strategy logic: randomization is sustained by expected-payoff indifference holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What must you verify after solving the indifference equations to confirm a valid mixed equilibrium?",
      "options": [
        "That the probabilities lie between 0 and 1 and no pure action gives a strictly higher payoff than the mix",
        "That both players earn a positive expected payoff",
        "That the payoff matrix is symmetric"
      ],
      "answer": 0,
      "explanation": "The correct option is right because That the probabilities lie between 0 and 1 and no pure action gives a strictly higher payoff than the mix; it applies mixed-strategy logic: randomization is sustained by expected-payoff indifference. The tempting wrong option \"That both players earn a positive expected payoff\" fails because it treats equality or fairness as the criterion, but mixed-strategy logic: randomization is sustained by expected-payoff indifference uses the model's payoff and incentive checks."
    },
    {
      "question": "A player's support is the set of actions used with positive probability. What characterizes every action in the support?",
      "options": [
        "Each yields a strictly higher expected payoff than actions outside the support, and they all tie with one another",
        "Each yields a different expected payoff",
        "Each is chosen with probability exactly 0.5"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Each yields a strictly higher expected payoff than actions outside the support, and they all tie with one another; it applies mixed-strategy logic: randomization is sustained by expected-payoff indifference. The tempting wrong option \"Each is chosen with probability exactly 0.5\" fails because it treats probability as a shortcut, but mixed-strategy logic: randomization is sustained by expected-payoff indifference derives probabilities from indifference, beliefs, or weighted payoffs."
    }
  ],
  "05-extensive-form": [
    {
      "question": "In the cook-then-clean tree, leaf payoffs (Alex, Sam) are Cook-Wash (2,1), Cook-Leave (-1,2), Skip (0,0). Why does backward induction predict Alex skips cooking?",
      "options": [
        "Because Sam's best last move is Leave (2 > 1), so Alex foresees -1 from cooking and prefers 0 from skipping",
        "Because (2,1) is the highest total payoff, so both players coordinate on Cook then Wash",
        "Because Alex moves first and first movers always have the advantage"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Sam's best last move is Leave (2 > 1), so Alex foresees -1 from cooking and prefers 0 from skipping; it applies backward induction: solve later decision nodes first and keep only credible continuation actions. The tempting wrong option \"Because (2,1) is the highest total payoff, so both players coordinate on Cook then Wash\" fails because it swaps in an aggregate objective, while backward induction: solve later decision nodes first and keep only credible continuation actions is driven by the relevant private incentives or constraints."
    },
    {
      "question": "What makes a threat in a game tree 'not credible' under backward induction?",
      "options": [
        "The threat would not be the threatening player's best action once that decision node is actually reached",
        "The threat lowers total welfare across both players",
        "The threat was never written down in the payoff table"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The threat would not be the threatening player's best action once that decision node is actually reached; it applies backward induction: solve later decision nodes first and keep only credible continuation actions. The tempting wrong option \"The threat lowers total welfare across both players\" fails because it swaps in an aggregate objective, while backward induction: solve later decision nodes first and keep only credible continuation actions is driven by the relevant private incentives or constraints."
    },
    {
      "question": "A subgame perfect equilibrium is stronger than a plain Nash equilibrium of a sequential game because it requires that the strategy profile is a Nash equilibrium where?",
      "options": [
        "In every subgame, including nodes that the equilibrium path never reaches",
        "Only at the root node where the first player moves",
        "Only at leaves that the predicted path actually reaches"
      ],
      "answer": 0,
      "explanation": "The correct option is right because In every subgame, including nodes that the equilibrium path never reaches; it applies backward induction: solve later decision nodes first and keep only credible continuation actions. The tempting wrong option \"Only at the root node where the first player moves\" fails because it trusts a written path without checking the mover's optimal continuation payoff at that node."
    },
    {
      "question": "You change Sam's payoffs so Cook-Wash gives Sam 3 and Cook-Leave gives Sam 2. What does backward induction now predict, and why?",
      "options": [
        "Alex cooks, because Sam's best last move becomes Wash, raising Alex's cooking payoff to 2 above the 0 from skipping",
        "Nothing changes, because the number of outcomes is still the same",
        "Sam still leaves, because second movers always avoid effort"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Alex cooks, because Sam's best last move becomes Wash, raising Alex's cooking payoff to 2 above the 0 from skipping; it applies backward induction: solve later decision nodes first and keep only credible continuation actions. The tempting wrong option \"Nothing changes, because the number of outcomes is still the same\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in backward induction: solve later decision nodes first and keep only credible continuation actions."
    },
    {
      "question": "Why can backward induction give the wrong prediction when the same two roommates share a kitchen all semester instead of one night?",
      "options": [
        "Repetition lets reputation make a costly threat credible, sustaining cooperation the one-shot fold-up rules out",
        "The payoffs at each leaf shrink toward zero as the game repeats",
        "Repeated games have no leaves, so backward induction cannot start"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Repetition lets reputation make a costly threat credible, sustaining cooperation the one-shot fold-up rules out; it applies backward induction: solve later decision nodes first and keep only credible continuation actions. The tempting wrong option \"Repeated games have no leaves, so backward induction cannot start\" fails because it overstates the result; backward induction: solve later decision nodes first and keep only credible continuation actions holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In a sequential game, what does a player's 'strategy' have to specify?",
      "options": [
        "An action at every node that player owns, including nodes the game may never actually reach",
        "Only the single action the player takes on the predicted equilibrium path",
        "A probability for each opponent's move rather than the player's own moves"
      ],
      "answer": 0,
      "explanation": "The correct option is right because An action at every node that player owns, including nodes the game may never actually reach; it applies backward induction: solve later decision nodes first and keep only credible continuation actions. The tempting wrong option \"Only the single action the player takes on the predicted equilibrium path\" fails because it trusts a written path without checking the mover's optimal continuation payoff at that node."
    },
    {
      "question": "What does ability to commit in advance do to the standard backward-induction prediction?",
      "options": [
        "It can change the outcome, because a binding commitment removes a future best response the fold-up otherwise assumes",
        "Nothing, because commitment is just another word for the first mover's action",
        "It always lowers both players' payoffs relative to no commitment"
      ],
      "answer": 0,
      "explanation": "The correct option is right because It can change the outcome, because a binding commitment removes a future best response the fold-up otherwise assumes; it applies backward induction: solve later decision nodes first and keep only credible continuation actions. The tempting wrong option \"It always lowers both players' payoffs relative to no commitment\" fails because it overstates the result; backward induction: solve later decision nodes first and keep only credible continuation actions holds only under the stated payoffs, information, and timing."
    }
  ],
  "06-repeated-games": [
    {
      "question": "Why can an infinitely repeated Prisoner's Dilemma sustain cooperation when the one-shot game cannot?",
      "options": [
        "Repetition changes the stage-game payoffs so defection no longer dominates",
        "A future punishment threat can make the discounted loss from defecting exceed the one-shot gain",
        "Players forget past defections, so cooperation restarts each round"
      ],
      "answer": 1,
      "explanation": "The correct option is right because A future punishment threat can make the discounted loss from defecting exceed the one-shot gain; it applies repeated-game logic: today's temptation is weighed against discounted future punishment. The tempting wrong option \"Repetition changes the stage-game payoffs so defection no longer dominates\" fails because it omits the discount factor or the final-round logic that makes punishment credible or not."
    },
    {
      "question": "What does the discount factor delta represent in a repeated game?",
      "options": [
        "The probability that a player defects in any given round",
        "The exchange rate converting a next-round payoff into present value",
        "The fixed number of rounds the game will be played"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The exchange rate converting a next-round payoff into present value; it applies repeated-game logic: today's temptation is weighed against discounted future punishment. The tempting wrong option \"The probability that a player defects in any given round\" fails because it omits the discount factor or the final-round logic that makes punishment credible or not."
    },
    {
      "question": "In a trigger-strategy equilibrium with one-shot gain g and per-round punishment loss L, cooperation holds when g <= delta*L/(1-delta). What happens as delta falls toward 0?",
      "options": [
        "The future stream of losses shrinks until the one-shot gain wins and cooperation breaks",
        "The critical threshold rises above 1, making cooperation easier",
        "Nothing changes, since delta only scales both sides equally"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The future stream of losses shrinks until the one-shot gain wins and cooperation breaks; it applies repeated-game logic: today's temptation is weighed against discounted future punishment. The tempting wrong option \"Nothing changes, since delta only scales both sides equally\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in repeated-game logic: today's temptation is weighed against discounted future punishment."
    },
    {
      "question": "Why does backward induction predict defection in a Prisoner's Dilemma repeated a known finite number of times?",
      "options": [
        "The last round is effectively one-shot, so both defect, which unravels every earlier round",
        "Finite repetition removes the discount factor from the payoffs",
        "Players run out of punishment strategies before the final round"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The last round is effectively one-shot, so both defect, which unravels every earlier round; it applies repeated-game logic: today's temptation is weighed against discounted future punishment. The tempting wrong option \"Finite repetition removes the discount factor from the payoffs\" fails because it relies on labels or outside rules rather than repeated-game logic: today's temptation is weighed against discounted future punishment."
    },
    {
      "question": "For the stage game with mutual cooperation paying 3, mutual defection paying 1, and defecting on a cooperator paying 5, the critical discount factor is delta-star = 0.5. What does delta-star = 0.5 mean?",
      "options": [
        "Players must cooperate in exactly half of all rounds",
        "Cooperation is sustainable as a trigger-strategy equilibrium only when delta is at least 0.5",
        "The game ends with probability 0.5 each round"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Cooperation is sustainable as a trigger-strategy equilibrium only when delta is at least 0.5; it applies repeated-game logic: today's temptation is weighed against discounted future punishment. The tempting wrong option \"Players must cooperate in exactly half of all rounds\" fails because it treats probability as a shortcut, but repeated-game logic: today's temptation is weighed against discounted future punishment derives probabilities from indifference, beliefs, or weighted payoffs."
    },
    {
      "question": "The folk theorem says that with a high enough discount factor, a wide range of outcomes can be supported as equilibria. What is the core mechanism behind this result?",
      "options": [
        "High delta lets credible future punishments deter deviation from many different payoff profiles",
        "High delta forces players to randomize equally over all actions",
        "The folk theorem replaces self-interest with an enforced cooperation rule"
      ],
      "answer": 0,
      "explanation": "The correct option is right because High delta lets credible future punishments deter deviation from many different payoff profiles; it applies repeated-game logic: today's temptation is weighed against discounted future punishment. The tempting wrong option \"High delta forces players to randomize equally over all actions\" fails because it treats probability as a shortcut, but repeated-game logic: today's temptation is weighed against discounted future punishment derives probabilities from indifference, beliefs, or weighted payoffs."
    },
    {
      "question": "If each round ends the game with probability (1-p), how does that change the cooperation condition?",
      "options": [
        "It has no effect because the discount factor already captures the future",
        "It replaces delta with the effective factor delta*p, raising the bar cooperation must clear",
        "It guarantees cooperation since the horizon is now infinite"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It replaces delta with the effective factor delta*p, raising the bar cooperation must clear; it applies repeated-game logic: today's temptation is weighed against discounted future punishment. The tempting wrong option \"It has no effect because the discount factor already captures the future\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in repeated-game logic: today's temptation is weighed against discounted future punishment."
    }
  ],
  "07-bargaining-cooperation": [
    {
      "question": "Why does the Nash bargaining solution divide the surplus measured above the disagreement point rather than the whole pie?",
      "options": [
        "Because a player will only sign a deal that beats their walk-away payoff, so only the gain above both floors is actually up for negotiation",
        "Because the whole pie is always split evenly regardless of outside options",
        "Because the disagreement point has no effect once a deal is reached"
      ],
      "answer": 0,
      "explanation": "The correct option is right because a player will only sign a deal that beats their walk-away payoff, so only the gain above both floors is actually up for negotiation; it applies Nash bargaining: credible disagreement points set floors and only surplus above them is divided. The tempting wrong option \"Because the disagreement point has no effect once a deal is reached\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in Nash bargaining: credible disagreement points set floors and only surplus above them is divided."
    },
    {
      "question": "A player's outside option improves while the total value of the deal stays fixed. What happens to the predicted split?",
      "options": [
        "Nothing changes, since the surplus is unchanged",
        "Surplus shifts toward that player, because their floor rises and they claim more of the gain above it",
        "The other player gains, because a stronger outside option weakens the player who holds it"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Surplus shifts toward that player, because their floor rises and they claim more of the gain above it; it applies Nash bargaining: credible disagreement points set floors and only surplus above them is divided. The tempting wrong option \"Nothing changes, since the surplus is unchanged\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in Nash bargaining: credible disagreement points set floors and only surplus above them is divided."
    },
    {
      "question": "What does the surplus S = total - d1 - d2 measure?",
      "options": [
        "The total value of the deal before any outside options are considered",
        "The extra value a deal creates over both players walking away, which must be positive for a deal to be worth signing",
        "Each player's payoff if the talks collapse"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The extra value a deal creates over both players walking away, which must be positive for a deal to be worth signing; it applies Nash bargaining: credible disagreement points set floors and only surplus above them is divided. The tempting wrong option \"The total value of the deal before any outside options are considered\" fails because it swaps in an aggregate objective, while Nash bargaining: credible disagreement points set floors and only surplus above them is divided is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Two roommates split a deal where d1 = 30, d2 = 10, and the total is 140. Under equal-power Nash, what does player 1 receive?",
      "options": [
        "70, half of the total",
        "80, their floor of 30 plus half of the 100 surplus",
        "30, just their outside option"
      ],
      "answer": 1,
      "explanation": "The correct option is right because 80, their floor of 30 plus half of the 100 surplus; it applies Nash bargaining: credible disagreement points set floors and only surplus above them is divided. The tempting wrong option \"70, half of the total\" fails because it swaps in an aggregate objective, while Nash bargaining: credible disagreement points set floors and only surplus above them is divided is driven by the relevant private incentives or constraints."
    },
    {
      "question": "A tenant threatens to move out but has signed no other lease. Why might this fail to raise their share in the rent bargain?",
      "options": [
        "Because outside options never affect bargaining power",
        "Because the threat is not credible, so the landlord discounts it and the tenant's effective disagreement point reverts",
        "Because the landlord always has more bargaining power than a tenant"
      ],
      "answer": 1,
      "explanation": "The correct option is right because the threat is not credible, so the landlord discounts it and the tenant's effective disagreement point reverts; it applies Nash bargaining: credible disagreement points set floors and only surplus above them is divided. The tempting wrong option \"Because outside options never affect bargaining power\" fails because it overstates the result; Nash bargaining: credible disagreement points set floors and only surplus above them is divided holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In the weighted Nash product (u1 - d1)^α (u2 - d2)^(1-α), what does a larger α represent?",
      "options": [
        "Player 1 has more bargaining power, so more of the surplus is pulled toward player 1",
        "The total surplus is larger",
        "Player 1's outside option is worse"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Player 1 has more bargaining power, so more of the surplus is pulled toward player 1; it applies Nash bargaining: credible disagreement points set floors and only surplus above them is divided. The tempting wrong option \"The total surplus is larger\" fails because it swaps in an aggregate objective, while Nash bargaining: credible disagreement points set floors and only surplus above them is divided is driven by the relevant private incentives or constraints."
    },
    {
      "question": "If one player's outside option equals the entire value of the deal, what does the model predict?",
      "options": [
        "That player captures all of the surplus",
        "The surplus drops to zero, so no agreement beats walking away and there is nothing to divide",
        "The split is exactly even"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The surplus drops to zero, so no agreement beats walking away and there is nothing to divide; it applies Nash bargaining: credible disagreement points set floors and only surplus above them is divided. The tempting wrong option \"The split is exactly even\" fails because it treats equality or fairness as the criterion, but Nash bargaining: credible disagreement points set floors and only surplus above them is divided uses the model's payoff and incentive checks."
    }
  ],
  "08-auctions-basics": [
    {
      "question": "In a first-price sealed-bid auction with values uniform on [0,1] and n bidders, why does a bidder submit b(v) = v(n-1)/n instead of its full value v?",
      "options": [
        "Because bidding full value would win every time and violate the auction rules",
        "Because the bidder trades a lower win probability for positive surplus when it wins, and the optimal balance leaves margin below v",
        "Because the auctioneer caps bids at a fraction of the stated value"
      ],
      "answer": 1,
      "explanation": "The correct option is right because the bidder trades a lower win probability for positive surplus when it wins, and the optimal balance leaves margin below v; it applies auction logic: the payment rule and value model determine whether bids shade or reveal value. The tempting wrong option \"Because bidding full value would win every time and violate the auction rules\" fails because it chooses the attractive-looking action globally instead of applying auction logic: the payment rule and value model determine whether bids shade or reveal value."
    },
    {
      "question": "Why is bidding your true value a dominant strategy in a second-price (private-value) auction?",
      "options": [
        "Because the price you pay is set by the runner-up bid, so your own bid only affects whether you win, never what you pay",
        "Because the auctioneer rewards honesty with a discount",
        "Because second-price auctions always raise more revenue than first-price ones"
      ],
      "answer": 0,
      "explanation": "The correct option is right because the price you pay is set by the runner-up bid, so your own bid only affects whether you win, never what you pay; it applies auction logic: the payment rule and value model determine whether bids shade or reveal value. The tempting wrong option \"Because second-price auctions always raise more revenue than first-price ones\" fails because it overstates the result; auction logic: the payment rule and value model determine whether bids shade or reveal value holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "As the number of bidders n grows large in a first-price auction, what happens to the shading factor (n-1)/n?",
      "options": [
        "It falls toward zero, so bidders shade more aggressively",
        "It approaches 1, so bids climb toward the true value and shading nearly vanishes",
        "It stays fixed at one half regardless of n"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It approaches 1, so bids climb toward the true value and shading nearly vanishes; it applies auction logic: the payment rule and value model determine whether bids shade or reveal value. The tempting wrong option \"It stays fixed at one half regardless of n\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in auction logic: the payment rule and value model determine whether bids shade or reveal value."
    },
    {
      "question": "What does 'private value' mean in this auction model?",
      "options": [
        "A value the auctioneer keeps secret from all bidders",
        "Each bidder's own worth for the item, drawn from a known distribution and independent of rivals' valuations",
        "The lowest bid that still wins the item"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Each bidder's own worth for the item, drawn from a known distribution and independent of rivals' valuations; it applies auction logic: the payment rule and value model determine whether bids shade or reveal value. The tempting wrong option \"A value the auctioneer keeps secret from all bidders\" fails because it applies the wrong payment rule or ignores the private-value versus common-value distinction."
    },
    {
      "question": "Why does truthful bidding break in a common-value auction even under the second-price rule?",
      "options": [
        "Because winning means your estimate was the most optimistic, so the win itself is evidence you overpaid",
        "Because common-value auctions forbid sealed bids",
        "Because the runner-up bid is hidden in common-value settings"
      ],
      "answer": 0,
      "explanation": "The correct option is right because winning means your estimate was the most optimistic, so the win itself is evidence you overpaid; it applies auction logic: the payment rule and value model determine whether bids shade or reveal value. The tempting wrong option \"Because common-value auctions forbid sealed bids\" fails because it relies on labels or outside rules rather than auction logic: the payment rule and value model determine whether bids shade or reveal value."
    },
    {
      "question": "Revenue equivalence says the first-price and second-price auctions yield the same expected revenue here. How is that consistent with first-price bids being lower than second-price bids?",
      "options": [
        "It is not consistent; one of the two rules must raise more on average",
        "First-price bidders bid less but the winner pays its own bid, while second-price bidders bid full value but pay only the runner-up bid, and the two effects cancel in expectation",
        "Revenue equivalence only holds when there is a single bidder"
      ],
      "answer": 1,
      "explanation": "The correct option is right because First-price bidders bid less but the winner pays its own bid, while second-price bidders bid full value but pay only the runner-up bid, and the two effects cancel in expectation; it applies auction logic: the payment rule and value model determine whether bids shade or reveal value. The tempting wrong option \"It is not consistent; one of the two rules must raise more on average\" fails because it applies the wrong payment rule or ignores the private-value versus common-value distinction."
    },
    {
      "question": "What is the correct response to the winner's curse in a common-value auction?",
      "options": [
        "Raise your bid to guarantee you win before rivals catch on",
        "Bid your raw estimate, since the curse only affects the seller",
        "Condition your estimate on the event that you win and shade your bid down by the expected overestimate"
      ],
      "answer": 2,
      "explanation": "The correct option is right because Condition your estimate on the event that you win and shade your bid down by the expected overestimate; it applies auction logic: the payment rule and value model determine whether bids shade or reveal value. The tempting wrong option \"Raise your bid to guarantee you win before rivals catch on\" fails because it applies the wrong payment rule or ignores the private-value versus common-value distinction."
    }
  ],
  "i0-decision-uncertainty": [
    {
      "question": "Why can expected utility pick an action that is not the best one in the most likely state?",
      "options": [
        "Because it weights every state by its probability, so a large loss in an unlikely state can outweigh a small win in the likely one",
        "Because it always ignores the most likely state and rewards rare outcomes",
        "Because it picks the action with the smallest worst-case loss regardless of probabilities"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it weights every state by its probability, so a large loss in an unlikely state can outweigh a small win in the likely one; it applies expected-utility logic: every state is probability-weighted before actions are ranked. The tempting wrong option \"Because it always ignores the most likely state and rewards rare outcomes\" fails because it overstates the result; expected-utility logic: every state is probability-weighted before actions are ranked holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does the score EU(a) = Σ p(s) u(a,s) actually measure for an action a?",
      "options": [
        "The payoff of the action in its single most probable state",
        "The probability-weighted average of the action's payoffs across all states",
        "The largest payoff the action can reach in any state"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The probability-weighted average of the action's payoffs across all states; it applies expected-utility logic: every state is probability-weighted before actions are ranked. The tempting wrong option \"The largest payoff the action can reach in any state\" fails because it chooses the attractive-looking action globally instead of applying expected-utility logic: every state is probability-weighted before actions are ranked."
    },
    {
      "question": "A signal arrives and you update p(s) to the posterior p(s|signal) before re-scoring. What is the value of that information?",
      "options": [
        "The cost you paid to obtain the signal",
        "The expected-utility gain from acting on the posterior instead of the prior",
        "The change in the probability of the most likely state"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The expected-utility gain from acting on the posterior instead of the prior; it applies expected-utility logic: every state is probability-weighted before actions are ranked. The tempting wrong option \"The change in the probability of the most likely state\" fails because it chooses the attractive-looking action globally instead of applying expected-utility logic: every state is probability-weighted before actions are ranked."
    },
    {
      "question": "Two actions have the same expected utility but different payoff spreads. Why might a risk-averse chooser still prefer one over the other?",
      "options": [
        "Expected utility ranks only by the mean, so risk attitude must be encoded in the curve of the utility function",
        "Expected utility already penalizes spread, so the chooser is indifferent",
        "The action with the wider spread always has the higher expected utility"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Expected utility ranks only by the mean, so risk attitude must be encoded in the curve of the utility function; it applies expected-utility logic: every state is probability-weighted before actions are ranked. The tempting wrong option \"The action with the wider spread always has the higher expected utility\" fails because it overstates the result; expected-utility logic: every state is probability-weighted before actions are ranked holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In the rain-or-dry case with p(rain)=0.3, biking pays 10 dry and -20 in rain while the bus pays 4 in both. What changes if you raise the soaked penalty from -20 to -40 while keeping p(rain)=0.3?",
      "options": [
        "Nothing changes because the probabilities are unchanged",
        "EU(bike) falls from 1 to -5, so the bus's lead over biking widens",
        "EU(bus) falls because the bus shares the higher penalty"
      ],
      "answer": 1,
      "explanation": "The correct option is right because EU(bike) falls from 1 to -5, so the bus's lead over biking widens; it applies expected-utility logic: every state is probability-weighted before actions are ranked. The tempting wrong option \"Nothing changes because the probabilities are unchanged\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in expected-utility logic: every state is probability-weighted before actions are ranked."
    },
    {
      "question": "What does it mean operationally when probabilities in a decision table are required to sum to one?",
      "options": [
        "The chooser is risk-neutral about every outcome",
        "The listed states form a complete set of mutually exclusive possibilities, so the weighting is a true average",
        "Each action must have the same expected utility"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The listed states form a complete set of mutually exclusive possibilities, so the weighting is a true average; it applies expected-utility logic: every state is probability-weighted before actions are ranked. The tempting wrong option \"The chooser is risk-neutral about every outcome\" fails because it drops part of the probability-weighted payoff table."
    },
    {
      "question": "If you set one state's probability to 1 and the rest to 0, what does expected utility reduce to?",
      "options": [
        "The average payoff across all states",
        "The payoff of each action in that certain state, so the action best there is chosen",
        "Zero, because the other states drop out"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The payoff of each action in that certain state, so the action best there is chosen; it applies expected-utility logic: every state is probability-weighted before actions are ranked. The tempting wrong option \"The average payoff across all states\" fails because it drops part of the probability-weighted payoff table."
    }
  ],
  "i1-zero-sum-minimax": [
    {
      "question": "Why can the row player's maximin never exceed the column player's minimax in a zero-sum game?",
      "options": [
        "Because the row player always has more actions than the column player",
        "Because the value a player can guarantee against the worst case is bounded by the value the opponent can hold them to",
        "Because zero-sum payoffs are always positive"
      ],
      "answer": 1,
      "explanation": "The correct option is right because the value a player can guarantee against the worst case is bounded by the value the opponent can hold them to; it applies minimax logic: in a constant-sum game each player secures a worst-case guarantee. The tempting wrong option \"Because the row player always has more actions than the column player\" fails because it overstates the result; minimax logic: in a constant-sum game each player secures a worst-case guarantee holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does the value of the game represent?",
      "options": [
        "The payoff both players can guarantee, where the row player's maximin meets the column player's minimax",
        "The largest payoff in the entire matrix",
        "The average of all cell payoffs in the matrix"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The payoff both players can guarantee, where the row player's maximin meets the column player's minimax; it applies minimax logic: in a constant-sum game each player secures a worst-case guarantee. The tempting wrong option \"The largest payoff in the entire matrix\" fails because it chooses the attractive-looking action globally instead of applying minimax logic: in a constant-sum game each player secures a worst-case guarantee."
    },
    {
      "question": "A cell is both the smallest payoff in its row and the largest in its column. What does this tell you?",
      "options": [
        "The matrix has no solution and needs randomization",
        "It is a saddle point, so the value of the game is reached in pure strategies at that cell",
        "The game is not actually zero-sum"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It is a saddle point, so the value of the game is reached in pure strategies at that cell; it applies minimax logic: in a constant-sum game each player secures a worst-case guarantee. The tempting wrong option \"The matrix has no solution and needs randomization\" fails because it treats probability as a shortcut, but minimax logic: in a constant-sum game each player secures a worst-case guarantee derives probabilities from indifference, beliefs, or weighted payoffs."
    },
    {
      "question": "When a zero-sum game has no pure saddle point, what guarantees a solution exists?",
      "options": [
        "The minimax theorem, which guarantees a value in mixed strategies where each player randomizes to make the opponent indifferent",
        "The dominance principle, which always removes enough rows to leave one cell",
        "There is no guarantee; some zero-sum games simply have no value"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The minimax theorem, which guarantees a value in mixed strategies where each player randomizes to make the opponent indifferent; it applies minimax logic: in a constant-sum game each player secures a worst-case guarantee. The tempting wrong option \"The dominance principle, which always removes enough rows to leave one cell\" fails because it overstates the result; minimax logic: in a constant-sum game each player secures a worst-case guarantee holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "Your opponent stops playing adversarially and instead picks columns at random. Why might your maximin choice now be sub-optimal?",
      "options": [
        "Random play makes the game non-zero-sum, so payoffs no longer oppose",
        "Maximin defends against the worst case; against a non-adversarial opponent a best response can earn more than the guaranteed floor",
        "Random play forces the value to zero regardless of payoffs"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Maximin defends against the worst case; against a non-adversarial opponent a best response can earn more than the guaranteed floor; it applies minimax logic: in a constant-sum game each player secures a worst-case guarantee. The tempting wrong option \"Random play makes the game non-zero-sum, so payoffs no longer oppose\" fails because it treats probability as a shortcut, but minimax logic: in a constant-sum game each player secures a worst-case guarantee derives probabilities from indifference, beliefs, or weighted payoffs."
    },
    {
      "question": "What is the defining test that a game is truly zero-sum?",
      "options": [
        "Both players have the same number of actions",
        "In every cell, the two players' payoffs sum to a constant, so one player's gain equals the other's loss",
        "At least one player can guarantee a positive payoff"
      ],
      "answer": 1,
      "explanation": "The correct option is right because In every cell, the two players' payoffs sum to a constant, so one player's gain equals the other's loss; it applies minimax logic: in a constant-sum game each player secures a worst-case guarantee. The tempting wrong option \"Both players have the same number of actions\" fails because it relies on labels or outside rules rather than minimax logic: in a constant-sum game each player secures a worst-case guarantee."
    },
    {
      "question": "In a 2x2 game, maximin equals 1 and minimax equals 2. What does the gap between them imply?",
      "options": [
        "There is no pure-strategy saddle point, so the value lies in a mixed strategy between 1 and 2",
        "The row player has already won with a guaranteed payoff of 2",
        "The matrix was filled in incorrectly because the bounds must always be equal"
      ],
      "answer": 0,
      "explanation": "The correct option is right because There is no pure-strategy saddle point, so the value lies in a mixed strategy between 1 and 2; it applies minimax logic: in a constant-sum game each player secures a worst-case guarantee. The tempting wrong option \"The matrix was filled in incorrectly because the bounds must always be equal\" fails because it treats equality or fairness as the criterion, but minimax logic: in a constant-sum game each player secures a worst-case guarantee uses the model's payoff and incentive checks."
    }
  ],
  "i2-bayesian-games": [
    {
      "question": "In a Bayesian game, why does a player take an expectation over the other players' types when choosing an action?",
      "options": [
        "Because the player must commit to one action per own type before learning the rivals' actual types, so it optimizes against the average opponent the prior describes",
        "Because expectations make the payoffs add up to one like a probability distribution",
        "Because the rivals always play their highest-value type in equilibrium"
      ],
      "answer": 0,
      "explanation": "The correct option is right because the player must commit to one action per own type before learning the rivals' actual types, so it optimizes against the average opponent the prior describes; it applies Bayesian-game logic: each type chooses using the common prior over hidden rival types. The tempting wrong option \"Because the rivals always play their highest-value type in equilibrium\" fails because it overstates the result; Bayesian-game logic: each type chooses using the common prior over hidden rival types holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does a 'type' represent in a Bayesian game?",
      "options": [
        "The strategy a player has committed to for the whole game",
        "A player's private information, such as a private value or cost, drawn from a known prior",
        "The set of all actions available to every player"
      ],
      "answer": 1,
      "explanation": "The correct option is right because A player's private information, such as a private value or cost, drawn from a known prior; it applies Bayesian-game logic: each type chooses using the common prior over hidden rival types. The tempting wrong option \"The strategy a player has committed to for the whole game\" fails because it acts as if hidden types are known instead of averaged under the prior."
    },
    {
      "question": "In the two-bidder sealed first-price auction with values uniform on [0,1], the equilibrium is s(v) = v/2. Why do bidders shade below their value?",
      "options": [
        "Because bidding the full value is against the auction rules",
        "Because winning only matters when the rival's value is lower, so shading trades a small drop in win probability for a larger surplus when you do win",
        "Because the prior forces every bid to be exactly half of the maximum value"
      ],
      "answer": 1,
      "explanation": "The correct option is right because winning only matters when the rival's value is lower, so shading trades a small drop in win probability for a larger surplus when you do win; it applies Bayesian-game logic: each type chooses using the common prior over hidden rival types. The tempting wrong option \"Because bidding the full value is against the auction rules\" fails because it chooses the attractive-looking action globally instead of applying Bayesian-game logic: each type chooses using the common prior over hidden rival types."
    },
    {
      "question": "What changes about equilibrium bidding when the auction switches from first-price to second-price rules?",
      "options": [
        "Each type bids its true value, because the price paid no longer depends on your own bid",
        "Bidders shade even more aggressively to avoid overpaying",
        "The equilibrium disappears because no best response exists"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Each type bids its true value, because the price paid no longer depends on your own bid; it applies Bayesian-game logic: each type chooses using the common prior over hidden rival types. The tempting wrong option \"The equilibrium disappears because no best response exists\" fails because it chooses the attractive-looking action globally instead of applying Bayesian-game logic: each type chooses using the common prior over hidden rival types."
    },
    {
      "question": "A strategy profile is a Bayesian Nash equilibrium when which condition holds?",
      "options": [
        "Every player picks the action that would be best if they already knew every rival's type",
        "Total payoff across all players is maximized regardless of individual incentives",
        "For each player and each of its types, the chosen action maximizes expected payoff given the prior and the others' fixed strategies"
      ],
      "answer": 2,
      "explanation": "The correct option is right because For each player and each of its types, the chosen action maximizes expected payoff given the prior and the others' fixed strategies; it applies Bayesian-game logic: each type chooses using the common prior over hidden rival types. The tempting wrong option \"Total payoff across all players is maximized regardless of individual incentives\" fails because it swaps in an aggregate objective, while Bayesian-game logic: each type chooses using the common prior over hidden rival types is driven by the relevant private incentives or constraints."
    },
    {
      "question": "If the prior shifts so a rival bidder is far more likely to hold a high value, what happens to your equilibrium bid?",
      "options": [
        "It rises, because the average opponent you face is stronger and shading less protects you from losing",
        "It falls, because a strong rival makes winning hopeless",
        "It stays fixed, because equilibrium bids depend only on your own value"
      ],
      "answer": 0,
      "explanation": "The correct option is right because It rises, because the average opponent you face is stronger and shading less protects you from losing; it applies Bayesian-game logic: each type chooses using the common prior over hidden rival types. The tempting wrong option \"It stays fixed, because equilibrium bids depend only on your own value\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in Bayesian-game logic: each type chooses using the common prior over hidden rival types."
    },
    {
      "question": "The standard Bayesian Nash equilibrium analysis can mispredict real behavior most directly when which assumption fails?",
      "options": [
        "When players have more than two available actions",
        "When the prior over types is not shared as common knowledge and beliefs actually diverge",
        "When payoffs are measured in points instead of money"
      ],
      "answer": 1,
      "explanation": "The correct option is right because When the prior over types is not shared as common knowledge and beliefs actually diverge; it applies Bayesian-game logic: each type chooses using the common prior over hidden rival types. The tempting wrong option \"When players have more than two available actions\" fails because it acts as if hidden types are known instead of averaged under the prior."
    }
  ],
  "i3-signaling-screening": [
    {
      "question": "Why must a signal's cost differ by type for it to separate high types from low types?",
      "options": [
        "Because a higher absolute cost always proves a higher type to the recruiter",
        "Because if both types pay the same cost, the low type will imitate the high type and the recruiter can no longer distinguish them",
        "Because the recruiter only pays for signals that are cheap to produce"
      ],
      "answer": 1,
      "explanation": "The correct option is right because if both types pay the same cost, the low type will imitate the high type and the recruiter can no longer distinguish them; it applies signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs. The tempting wrong option \"Because a higher absolute cost always proves a higher type to the recruiter\" fails because it overstates the result; signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In a separating perfect Bayesian equilibrium of a signaling game, what two incentive constraints must hold?",
      "options": [
        "The high type prefers its signal to the low type's, and the low type prefers its signal to imitating the high type",
        "Both types prefer the same pooling signal, and the recruiter prefers a single wage",
        "The recruiter prefers separation, and nature prefers a balanced prior"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The high type prefers its signal to the low type's, and the low type prefers its signal to imitating the high type; it applies signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs. The tempting wrong option \"Both types prefer the same pooling signal, and the recruiter prefers a single wage\" fails because it treats expense alone as separation without checking whether the low type can imitate profitably."
    },
    {
      "question": "How does screening differ from signaling in the order of moves?",
      "options": [
        "Screening and signaling have identical timing; only the labels differ",
        "In screening the uninformed player moves first by offering a menu, and each type self-selects, whereas in signaling the informed player moves first by choosing a signal",
        "In screening the informed player commits to a type before nature draws it"
      ],
      "answer": 1,
      "explanation": "The correct option is right because In screening the uninformed player moves first by offering a menu, and each type self-selects, whereas in signaling the informed player moves first by choosing a signal; it applies signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs. The tempting wrong option \"Screening and signaling have identical timing; only the labels differ\" fails because it treats equality or fairness as the criterion, but signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs uses the model's payoff and incentive checks."
    },
    {
      "question": "What happens to a separating equilibrium as the cost gap between the two types shrinks toward zero?",
      "options": [
        "Separation strengthens because signals become cheaper for everyone",
        "The equilibrium tends to collapse into pooling, where both types send the same signal and earn the average wage",
        "The recruiter switches to paying the low type more than the high type"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The equilibrium tends to collapse into pooling, where both types send the same signal and earn the average wage; it applies signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs. The tempting wrong option \"Separation strengthens because signals become cheaper for everyone\" fails because it treats expense alone as separation without checking whether the low type can imitate profitably."
    },
    {
      "question": "Why do off-path beliefs matter for selecting among signaling equilibria?",
      "options": [
        "Off-path beliefs are set by Bayes rule and are always uniquely determined",
        "Generous off-path beliefs can support many pooling equilibria, so refinements like the intuitive criterion prune beliefs no rational type would justify",
        "Off-path beliefs only affect payoffs, never which equilibria exist"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Generous off-path beliefs can support many pooling equilibria, so refinements like the intuitive criterion prune beliefs no rational type would justify; it applies signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs. The tempting wrong option \"Off-path beliefs are set by Bayes rule and are always uniquely determined\" fails because it overstates the result; signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "A 'hard' certification becomes easy to buy for everyone. What does the model predict for the labor market that relied on it?",
      "options": [
        "The certification keeps separating types because it still looks expensive",
        "Weak types now acquire it too, beliefs can no longer condition on it, and the market pools at the average wage",
        "The recruiter raises wages for everyone holding the certification"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Weak types now acquire it too, beliefs can no longer condition on it, and the market pools at the average wage; it applies signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs. The tempting wrong option \"The certification keeps separating types because it still looks expensive\" fails because it treats expense alone as separation without checking whether the low type can imitate profitably."
    },
    {
      "question": "What does the intuitive criterion typically select among the surviving equilibria of a signaling game?",
      "options": [
        "The pooling equilibrium with the highest average wage",
        "The least-cost separating equilibrium, by ruling out off-path beliefs that no type would rationally justify",
        "The equilibrium where the low type sends the most schooling"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The least-cost separating equilibrium, by ruling out off-path beliefs that no type would rationally justify; it applies signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs. The tempting wrong option \"The pooling equilibrium with the highest average wage\" fails because it chooses the attractive-looking action globally instead of applying signaling logic: separation requires type-dependent signal costs and incentive-compatible beliefs."
    }
  ],
  "i4-mechanism-design": [
    {
      "question": "What does incentive compatibility require of a mechanism?",
      "options": [
        "That reporting your true private type is a best response no matter what others report",
        "That every player ends up with an equal share of the surplus",
        "That the designer can change the rule after seeing the reports"
      ],
      "answer": 0,
      "explanation": "The correct option is right because That reporting your true private type is a best response no matter what others report; it applies mechanism-design logic: the rule must make truthful reporting and participation privately optimal. The tempting wrong option \"That every player ends up with an equal share of the surplus\" fails because it treats equality or fairness as the criterion, but mechanism-design logic: the rule must make truthful reporting and participation privately optimal uses the model's payoff and incentive checks."
    },
    {
      "question": "In a second-price sealed-bid auction, why is bidding your true value optimal?",
      "options": [
        "Because the price you pay is set by the runner-up's bid, so raising your bid only risks overpaying and lowering it only risks losing a deal you wanted",
        "Because the winner always pays exactly their own bid, rewarding high bids",
        "Because the auctioneer refunds the difference between the top two bids"
      ],
      "answer": 0,
      "explanation": "The correct option is right because the price you pay is set by the runner-up's bid, so raising your bid only risks overpaying and lowering it only risks losing a deal you wanted; it applies mechanism-design logic: the rule must make truthful reporting and participation privately optimal. The tempting wrong option \"Because the winner always pays exactly their own bid, rewarding high bids\" fails because it overstates the result; mechanism-design logic: the rule must make truthful reporting and participation privately optimal holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does the revelation principle let a designer do?",
      "options": [
        "Restrict the search to truthful, incentive-compatible mechanisms without losing any achievable outcome",
        "Force players to reveal types by punishing anyone who stays out",
        "Guarantee efficiency, budget balance, and participation in every setting"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Restrict the search to truthful, incentive-compatible mechanisms without losing any achievable outcome; it applies mechanism-design logic: the rule must make truthful reporting and participation privately optimal. The tempting wrong option \"Guarantee efficiency, budget balance, and participation in every setting\" fails because it swaps in an aggregate objective, while mechanism-design logic: the rule must make truthful reporting and participation privately optimal is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Switching a single-item auction from second-price to first-price changes behavior how?",
      "options": [
        "Bidders shade their bids below their true values, because winning at full value leaves no surplus",
        "Bidders raise bids above their true values to guarantee a win",
        "Bidding stays truthful because the winner is still the highest bidder"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Bidders shade their bids below their true values, because winning at full value leaves no surplus; it applies mechanism-design logic: the rule must make truthful reporting and participation privately optimal. The tempting wrong option \"Bidding stays truthful because the winner is still the highest bidder\" fails because it chooses the attractive-looking action globally instead of applying mechanism-design logic: the rule must make truthful reporting and participation privately optimal."
    },
    {
      "question": "What is the individual rationality (participation) constraint about?",
      "options": [
        "Each type must get at least zero expected payoff, so it prefers playing to opting out",
        "Each player must report the same type to keep the mechanism fair",
        "The total payments collected must exactly equal the value of the good"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Each type must get at least zero expected payoff, so it prefers playing to opting out; it applies mechanism-design logic: the rule must make truthful reporting and participation privately optimal. The tempting wrong option \"Each player must report the same type to keep the mechanism fair\" fails because it treats equality or fairness as the criterion, but mechanism-design logic: the rule must make truthful reporting and participation privately optimal uses the model's payoff and incentive checks."
    },
    {
      "question": "What does the Myerson-Satterthwaite result establish about bilateral trade?",
      "options": [
        "No mechanism can always achieve efficient trade while keeping both parties truthful, willing to participate, and the budget balanced",
        "Efficient trade is always possible once both parties report truthfully",
        "A second-price rule guarantees efficient trade between a buyer and seller"
      ],
      "answer": 0,
      "explanation": "The correct option is right because No mechanism can always achieve efficient trade while keeping both parties truthful, willing to participate, and the budget balanced; it applies mechanism-design logic: the rule must make truthful reporting and participation privately optimal. The tempting wrong option \"Efficient trade is always possible once both parties report truthfully\" fails because it overstates the result; mechanism-design logic: the rule must make truthful reporting and participation privately optimal holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "Why can collusion break a second-price mechanism's truth-telling guarantee?",
      "options": [
        "Colluding bidders can coordinate to suppress competing bids and win below true value, voiding the rule's incentive logic",
        "Collusion forces the designer to charge the highest bid instead of the second-highest",
        "Collusion only matters in first-price auctions, never in second-price ones"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Colluding bidders can coordinate to suppress competing bids and win below true value, voiding the rule's incentive logic; it applies mechanism-design logic: the rule must make truthful reporting and participation privately optimal. The tempting wrong option \"Collusion only matters in first-price auctions, never in second-price ones\" fails because it overstates the result; mechanism-design logic: the rule must make truthful reporting and participation privately optimal holds only under the stated payoffs, information, and timing."
    }
  ],
  "i5-evolutionary-games": [
    {
      "question": "In the replicator equation dx_i/dt = x_i (f_i - x·Ax), why must fitness f_i be recomputed whenever the population mix x changes?",
      "options": [
        "Because f_i is the payoff a strategy earns against the current mix, so a strategy that wins when rare can earn less once it becomes common",
        "Because f_i is a fixed property of each strategy that only the modeler can change",
        "Because the equation requires the shares to stop summing to one as the mix evolves"
      ],
      "answer": 0,
      "explanation": "The correct option is right because f_i is the payoff a strategy earns against the current mix, so a strategy that wins when rare can earn less once it becomes common; it applies evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests. The tempting wrong option \"Because f_i is a fixed property of each strategy that only the modeler can change\" fails because it treats fitness as fixed rather than recomputing it against the current mix."
    },
    {
      "question": "Why is pure Hawk not an ESS in Hawk-Dove when the fight cost C exceeds the value V?",
      "options": [
        "Because Hawks earn more against each other than Doves do, so Hawk resists all mutants",
        "Because a rare Dove avoids the costly Hawk-versus-Hawk fight and earns more against a Hawk population than Hawks earn against themselves, so Dove invades",
        "Because pure strategies can never be evolutionarily stable in any game"
      ],
      "answer": 1,
      "explanation": "The correct option is right because a rare Dove avoids the costly Hawk-versus-Hawk fight and earns more against a Hawk population than Hawks earn against themselves, so Dove invades; it applies evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests. The tempting wrong option \"Because pure strategies can never be evolutionarily stable in any game\" fails because it overstates the result; evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does it mean for a strategy s to be an evolutionarily stable strategy (ESS)?",
      "options": [
        "s maximizes the total average fitness of the whole population",
        "Once s is common, every rare mutant t earns strictly less against s than s earns against itself, or ties and then loses the E(s,t) > E(t,t) comparison",
        "s is the strategy each individual deliberately computes as a best response"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Once s is common, every rare mutant t earns strictly less against s than s earns against itself, or ties and then loses the E(s,t) > E(t,t) comparison; it applies evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests. The tempting wrong option \"s maximizes the total average fitness of the whole population\" fails because it swaps in an aggregate objective, while evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Which direction does a strategy's population share move under the replicator dynamics?",
      "options": [
        "Up when its fitness is above the population mean fitness x·Ax, and down when below",
        "Up only when its fitness is positive, regardless of the population mean",
        "Toward an equal split among all strategies no matter what the payoffs are"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Up when its fitness is above the population mean fitness x·Ax, and down when below; it applies evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests. The tempting wrong option \"Toward an equal split among all strategies no matter what the payoffs are\" fails because it treats equality or fairness as the criterion, but evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests uses the model's payoff and incentive checks."
    },
    {
      "question": "If you raise the fight cost C in Hawk-Dove while holding V fixed, how does the Hawk share at the mixed ESS change?",
      "options": [
        "It rises, because a higher cost makes Hawk more attractive",
        "It falls, because the ESS Hawk share is V/C, which shrinks as C grows",
        "It stays at one half, because the ESS share does not depend on the payoffs"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It falls, because the ESS Hawk share is V/C, which shrinks as C grows; it applies evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests. The tempting wrong option \"It stays at one half, because the ESS share does not depend on the payoffs\" fails because it treats probability as a shortcut, but evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests derives probabilities from indifference, beliefs, or weighted payoffs."
    },
    {
      "question": "Rock-Paper-Scissors shows that replicator dynamics need not reach a stable rest point. What happens instead?",
      "options": [
        "The population locks onto whichever strategy started with the largest share",
        "The trajectory orbits the center indefinitely, with each strategy's share rising and falling in a cycle that never converges",
        "All three strategies go extinct because none can ever earn above-average fitness"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The trajectory orbits the center indefinitely, with each strategy's share rising and falling in a cycle that never converges; it applies evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests. The tempting wrong option \"All three strategies go extinct because none can ever earn above-average fitness\" fails because it swaps in an aggregate objective, while evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Why can a Nash equilibrium of a symmetric game fail to be an ESS?",
      "options": [
        "Because Nash equilibria are always unstable while ESS points are always stable mixes",
        "Because best-responding guarantees no player wants to switch, but a mutant that ties the incumbent's payoff can still spread unless the stricter E(s,t) > E(t,t) condition also holds",
        "Because an ESS ignores payoffs while a Nash equilibrium depends on them"
      ],
      "answer": 1,
      "explanation": "The correct option is right because best-responding guarantees no player wants to switch, but a mutant that ties the incumbent's payoff can still spread unless the stricter E(s,t) > E(t,t) condition also holds; it applies evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests. The tempting wrong option \"Because Nash equilibria are always unstable while ESS points are always stable mixes\" fails because it overstates the result; evolutionary-game logic: fitness depends on the current population mix and rare-mutant invasion tests holds only under the stated payoffs, information, and timing."
    }
  ],
  "i6-matching-markets": [
    {
      "question": "What exactly makes a matching unstable?",
      "options": [
        "A student is assigned a college that ranked another student higher",
        "There exists a student-college pair who both prefer each other to their current assignment",
        "At least one student gets none of their top three choices"
      ],
      "answer": 1,
      "explanation": "The correct option is right because There exists a student-college pair who both prefer each other to their current assignment; it applies matching-market logic: stability means no mutually preferred blocking pair remains. The tempting wrong option \"A student is assigned a college that ranked another student higher\" fails because it mistakes assignment quality or priority rank for the two-sided blocking-pair test."
    },
    {
      "question": "Why does student-proposing deferred acceptance make truthful ranking safe for students?",
      "options": [
        "Because every receiver's hold stays tentative, no student can gain by hiding or reordering a true preference; truthful proposing is a dominant strategy for the proposing side",
        "Because the algorithm randomizes ties, so misreporting has no expected effect",
        "Because colleges are required by the rules to accept the first applicant they receive"
      ],
      "answer": 0,
      "explanation": "The correct option is right because every receiver's hold stays tentative, no student can gain by hiding or reordering a true preference; truthful proposing is a dominant strategy for the proposing side; it applies matching-market logic: stability means no mutually preferred blocking pair remains. The tempting wrong option \"Because the algorithm randomizes ties, so misreporting has no expected effect\" fails because it treats probability as a shortcut, but matching-market logic: stability means no mutually preferred blocking pair remains derives probabilities from indifference, beliefs, or weighted payoffs."
    },
    {
      "question": "On the same fixed preferences, what changes when you switch from students proposing to colleges proposing?",
      "options": [
        "The matching becomes unstable because only one side can be the proposer in a valid run",
        "Nothing changes, since stability forces a single unique matching",
        "The outcome shifts to the college-optimal stable matching, which can leave students worse off than the student-proposing result"
      ],
      "answer": 2,
      "explanation": "The correct option is right because The outcome shifts to the college-optimal stable matching, which can leave students worse off than the student-proposing result; it applies matching-market logic: stability means no mutually preferred blocking pair remains. The tempting wrong option \"Nothing changes, since stability forces a single unique matching\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in matching-market logic: stability means no mutually preferred blocking pair remains."
    },
    {
      "question": "What does it mean that the student-proposing matching is 'proposer-optimal'?",
      "options": [
        "It is the best stable matching for every student and the worst stable matching for the colleges",
        "It maximizes the total number of matched pairs regardless of preferences",
        "It is the only matching with no blocking pair"
      ],
      "answer": 0,
      "explanation": "The correct option is right because It is the best stable matching for every student and the worst stable matching for the colleges; it applies matching-market logic: stability means no mutually preferred blocking pair remains. The tempting wrong option \"It maximizes the total number of matched pairs regardless of preferences\" fails because it swaps in an aggregate objective, while matching-market logic: stability means no mutually preferred blocking pair remains is driven by the relevant private incentives or constraints."
    },
    {
      "question": "Why is deferred acceptance guaranteed to terminate?",
      "options": [
        "Because each college can hold at most one offer, so the process always loops back to the start",
        "Because a student never reapplies to a college that already rejected it, so proposals strictly progress down finite lists",
        "Because students are required to stop after a fixed number of rounds set in advance"
      ],
      "answer": 1,
      "explanation": "The correct option is right because a student never reapplies to a college that already rejected it, so proposals strictly progress down finite lists; it applies matching-market logic: stability means no mutually preferred blocking pair remains. The tempting wrong option \"Because each college can hold at most one offer, so the process always loops back to the start\" fails because it overstates the result; matching-market logic: stability means no mutually preferred blocking pair remains holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What can break when one side's priorities contain ties or couples submit joint preference lists?",
      "options": [
        "Deferred acceptance runs faster but returns the same matching",
        "A stable matching can fail to exist or become hard to compute",
        "Both sides automatically gain strategy-proofness"
      ],
      "answer": 1,
      "explanation": "The correct option is right because A stable matching can fail to exist or become hard to compute; it applies matching-market logic: stability means no mutually preferred blocking pair remains. The tempting wrong option \"Deferred acceptance runs faster but returns the same matching\" fails because it mistakes assignment quality or priority rank for the two-sided blocking-pair test."
    },
    {
      "question": "Does strategy-proofness in student-proposing deferred acceptance protect the colleges too?",
      "options": [
        "Yes, both sides have a dominant strategy to report truthfully",
        "No, the guarantee covers the proposing side only, so a college can sometimes gain by truncating or reordering its reported list",
        "Yes, because stability already prevents any agent from benefiting by lying"
      ],
      "answer": 1,
      "explanation": "The correct option is right because No, the guarantee covers the proposing side only, so a college can sometimes gain by truncating or reordering its reported list; it applies matching-market logic: stability means no mutually preferred blocking pair remains. The tempting wrong option \"Yes, both sides have a dominant strategy to report truthfully\" fails because it chooses the attractive-looking action globally instead of applying matching-market logic: stability means no mutually preferred blocking pair remains."
    }
  ],
  "i7-social-choice": [
    {
      "question": "In a profile where pairwise majorities give A over B, B over C, and C over A, why is there no Condorcet winner?",
      "options": [
        "A Condorcet winner must beat every other candidate head to head, but each candidate loses one of its two pairwise contests in the cycle.",
        "The candidates are tied on first-place votes, so no majority forms.",
        "A Condorcet winner requires four or more candidates to be defined."
      ],
      "answer": 0,
      "explanation": "The correct option is right because A Condorcet winner must beat every other candidate head to head, but each candidate loses one of its two pairwise contests in the cycle; it applies social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile. The tempting wrong option \"The candidates are tied on first-place votes, so no majority forms.\" fails because it treats a voting rule label or first-place total as a substitute for pairwise and strategic checks."
    },
    {
      "question": "What does Arrow's impossibility theorem actually claim for three or more candidates?",
      "options": [
        "Majority rule always produces a transitive group ranking.",
        "No aggregation rule can satisfy unanimity, independence of irrelevant alternatives, and non-dictatorship all at once.",
        "Every fair voting rule must be a dictatorship to give a definite answer."
      ],
      "answer": 1,
      "explanation": "The correct option is right because No aggregation rule can satisfy unanimity, independence of irrelevant alternatives, and non-dictatorship all at once; it applies social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile. The tempting wrong option \"Every fair voting rule must be a dictatorship to give a definite answer.\" fails because it treats equality or fairness as the criterion, but social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile uses the model's payoff and incentive checks."
    },
    {
      "question": "A candidate beats both rivals in head-to-head majority votes but loses a plurality election. What does this reveal?",
      "options": [
        "The pairwise counts must have been computed incorrectly.",
        "Plurality counts only first-place votes, so split first-place support can sink a candidate who is the Condorcet winner.",
        "Plurality and the Condorcet method always agree, so the candidate cannot really be the pairwise winner."
      ],
      "answer": 1,
      "explanation": "The correct option is right because Plurality counts only first-place votes, so split first-place support can sink a candidate who is the Condorcet winner; it applies social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile. The tempting wrong option \"Plurality and the Condorcet method always agree, so the candidate cannot really be the pairwise winner.\" fails because it overstates the result; social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "The Gibbard-Satterthwaite theorem says that for any non-dictatorial rule over three or more candidates, what happens?",
      "options": [
        "Honest ranking is always a dominant strategy for every voter.",
        "Some voter can improve the outcome for themselves by submitting a false ranking.",
        "A Condorcet winner is guaranteed to exist in every profile."
      ],
      "answer": 1,
      "explanation": "The correct option is right because Some voter can improve the outcome for themselves by submitting a false ranking; it applies social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile. The tempting wrong option \"Honest ranking is always a dominant strategy for every voter.\" fails because it overstates the result; social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does 'independence of irrelevant alternatives' require of a voting rule?",
      "options": [
        "The group's ranking of A versus B depends only on how voters rank A against B, not on any third candidate.",
        "Irrelevant candidates must be removed from every ballot before counting.",
        "The winner must stay the same no matter how many voters participate."
      ],
      "answer": 0,
      "explanation": "The correct option is right because The group's ranking of A versus B depends only on how voters rank A against B, not on any third candidate; it applies social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile. The tempting wrong option \"Irrelevant candidates must be removed from every ballot before counting.\" fails because it treats a voting rule label or first-place total as a substitute for pairwise and strategic checks."
    },
    {
      "question": "In the three-roommate dinner case, one roommate reorders their ranking and the majority cycle disappears, leaving tacos as the Condorcet winner. What changed?",
      "options": [
        "Adding a fourth dinner option broke the symmetry that caused the cycle.",
        "One voter's reorder made tacos win both of its head-to-head contests, so the majority relation stopped contradicting itself.",
        "The voting rule switched from majority to plurality, which removed the cycle."
      ],
      "answer": 1,
      "explanation": "The correct option is right because One voter's reorder made tacos win both of its head-to-head contests, so the majority relation stopped contradicting itself; it applies social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile. The tempting wrong option \"Adding a fourth dinner option broke the symmetry that caused the cycle.\" fails because it treats equality or fairness as the criterion, but social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile uses the model's payoff and incentive checks."
    },
    {
      "question": "Why can a single voter's incentive to misreport persist even under a rule everyone considers fair?",
      "options": [
        "Because fair rules always ignore individual rankings, which encourages lying.",
        "Because over three or more candidates any non-dictatorial rule is manipulable, so honesty is not guaranteed to be a best response.",
        "Because strategic voting only matters when there are exactly two candidates."
      ],
      "answer": 1,
      "explanation": "The correct option is right because over three or more candidates any non-dictatorial rule is manipulable, so honesty is not guaranteed to be a best response; it applies social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile. The tempting wrong option \"Because fair rules always ignore individual rankings, which encourages lying.\" fails because it treats equality or fairness as the criterion, but social-choice logic: pairwise rankings and manipulability depend on the whole ballot profile uses the model's payoff and incentive checks."
    }
  ],
  "i8-networks-congestion": [
    {
      "question": "At a Wardrop equilibrium, why can no single driver lower their own travel time by switching routes?",
      "options": [
        "Because a central planner has assigned each driver the cheapest path",
        "Because every route that carries flow is tied for the cheapest, so any switch lands on an equal-or-worse path",
        "Because all edges in the network have identical fixed costs"
      ],
      "answer": 1,
      "explanation": "The correct option is right because every route that carries flow is tied for the cheapest, so any switch lands on an equal-or-worse path; it applies congestion-game logic: selfish route choices equalize private route costs, not social costs. The tempting wrong option \"Because all edges in the network have identical fixed costs\" fails because it treats equality or fairness as the criterion, but congestion-game logic: selfish route choices equalize private route costs, not social costs uses the model's payoff and incentive checks."
    },
    {
      "question": "What is the congestion externality in a routing game?",
      "options": [
        "The extra delay one driver imposes on every other driver already using that edge, which the driver ignores when choosing",
        "A fixed toll charged on every edge regardless of how many drivers use it",
        "The penalty a driver pays for taking the longest available route"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The extra delay one driver imposes on every other driver already using that edge, which the driver ignores when choosing; it applies congestion-game logic: selfish route choices equalize private route costs, not social costs. The tempting wrong option \"A fixed toll charged on every edge regardless of how many drivers use it\" fails because it ignores the external delay one rerouting player imposes on others."
    },
    {
      "question": "What does the price of anarchy measure?",
      "options": [
        "The number of pure-strategy equilibria a congestion game has",
        "The ratio of the worst equilibrium's total cost to the social optimum's total cost",
        "The largest fixed cost on any single edge in the network"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The ratio of the worst equilibrium's total cost to the social optimum's total cost; it applies congestion-game logic: selfish route choices equalize private route costs, not social costs. The tempting wrong option \"The largest fixed cost on any single edge in the network\" fails because it chooses the attractive-looking action globally instead of applying congestion-game logic: selfish route choices equalize private route costs, not social costs."
    },
    {
      "question": "In Braess's paradox, why can adding a new zero-cost edge make every driver slower?",
      "options": [
        "Because the new edge removes capacity from the rest of the network",
        "Because each driver finds the new edge a faster shortcut, all of them take it, and the resulting congestion raises every driver's equilibrium time",
        "Because the new edge increases the fixed toll on the original routes"
      ],
      "answer": 1,
      "explanation": "The correct option is right because each driver finds the new edge a faster shortcut, all of them take it, and the resulting congestion raises every driver's equilibrium time; it applies congestion-game logic: selfish route choices equalize private route costs, not social costs. The tempting wrong option \"Because the new edge removes capacity from the rest of the network\" fails because it ignores the external delay one rerouting player imposes on others."
    },
    {
      "question": "Why does a congestion game always have a pure-strategy equilibrium?",
      "options": [
        "Because every game with shared resources has a dominant strategy for each player",
        "Because it admits a potential function whose local minima are exactly the equilibria, and a finite game's potential must reach a minimum",
        "Because the price of anarchy is always less than 4/3"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it admits a potential function whose local minima are exactly the equilibria, and a finite game's potential must reach a minimum; it applies congestion-game logic: selfish route choices equalize private route costs, not social costs. The tempting wrong option \"Because the price of anarchy is always less than 4/3\" fails because it overstates the result; congestion-game logic: selfish route choices equalize private route costs, not social costs holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does the potential function Phi(x) = sum over edges of sum_{k=1..x_e} c_e(k) track in a congestion game?",
      "options": [
        "The total revenue collected from tolls across all edges",
        "A quantity that changes by exactly one player's cost change whenever that player reroutes, so its minima are the equilibria",
        "The total number of distinct paths available from start to end"
      ],
      "answer": 1,
      "explanation": "The correct option is right because A quantity that changes by exactly one player's cost change whenever that player reroutes, so its minima are the equilibria; it applies congestion-game logic: selfish route choices equalize private route costs, not social costs. The tempting wrong option \"The total revenue collected from tolls across all edges\" fails because it swaps in an aggregate objective, while congestion-game logic: selfish route choices equalize private route costs, not social costs is driven by the relevant private incentives or constraints."
    },
    {
      "question": "For a network with linear edge cost functions, what changes about the price of anarchy when you replace linear costs with steeper, convex ones?",
      "options": [
        "It stays fixed at exactly 1 because equilibria are always optimal",
        "The 4/3 bound no longer holds, and the worst-case ratio can grow larger as costs steepen",
        "It drops below 1 because convex costs reward coordination automatically"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The 4/3 bound no longer holds, and the worst-case ratio can grow larger as costs steepen; it applies congestion-game logic: selfish route choices equalize private route costs, not social costs. The tempting wrong option \"It stays fixed at exactly 1 because equilibria are always optimal\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in congestion-game logic: selfish route choices equalize private route costs, not social costs."
    }
  ],
  "a0-reading-playbook": [
    {
      "question": "Why does the playbook treat the equilibrium concept as the load-bearing stage of a paper rather than a labeling choice?",
      "options": [
        "Because the equilibrium concept fixes which deviations count as profitable, so the comparative static and welfare claim above it depend on it",
        "Because the equilibrium concept determines how many players the paper can include",
        "Because papers always report perplexity once the equilibrium concept is fixed"
      ],
      "answer": 0,
      "explanation": "The correct option is right because the equilibrium concept fixes which deviations count as profitable, so the comparative static and welfare claim above it depend on it; it applies paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up. The tempting wrong option \"Because papers always report perplexity once the equilibrium concept is fixed\" fails because it overstates the result; paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "A paper proves a result under Nash equilibrium that relies on a player threatening a costly punishment. What does switching to subgame perfection do to that result?",
      "options": [
        "Nothing, since subgame perfection and Nash always select the same profiles",
        "It can erase the result, because backward induction rejects threats that are not credible once that subgame is reached",
        "It strengthens the result by adding more equilibria that support the threat"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It can erase the result, because backward induction rejects threats that are not credible once that subgame is reached; it applies paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up. The tempting wrong option \"Nothing, since subgame perfection and Nash always select the same profiles\" fails because it overstates the result; paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In the model primitives, what does it mean for a strategy profile to be a Nash equilibrium, written u_i(s_i, s_-i) >= u_i(s_i', s_-i)?",
      "options": [
        "Every player earns the same payoff at the profile",
        "Total payoff across all players is maximized at the profile",
        "No single player can raise their own payoff by switching strategy alone while others hold fixed"
      ],
      "answer": 2,
      "explanation": "The correct option is right because No single player can raise their own payoff by switching strategy alone while others hold fixed; it applies paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up. The tempting wrong option \"Every player earns the same payoff at the profile\" fails because it treats equality or fairness as the criterion, but paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up uses the model's payoff and incentive checks."
    },
    {
      "question": "Why does the playbook tell you to mark which primitive a paper varies and which it holds fixed?",
      "options": [
        "Because the comparative-statics result lives in that split: the claim is about how the equilibrium moves when the varied primitive changes",
        "Because papers are easier to cite when primitives are listed",
        "Because fixed primitives are the only ones that affect welfare"
      ],
      "answer": 0,
      "explanation": "The correct option is right because the comparative-statics result lives in that split: the claim is about how the equilibrium moves when the varied primitive changes; it applies paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up. The tempting wrong option \"Because fixed primitives are the only ones that affect welfare\" fails because it swaps in an aggregate objective, while paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up is driven by the relevant private incentives or constraints."
    },
    {
      "question": "How do you verify a paper's claimed equilibrium without reproducing its full proof?",
      "options": [
        "Check that every player earns a positive payoff at the claimed outcome",
        "Find the profitable unilateral deviation it must rule out; if some player has a move that pays more, the claim fails",
        "Confirm the payoff table is symmetric across players"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Find the profitable unilateral deviation it must rule out; if some player has a move that pays more, the claim fails; it applies paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up. The tempting wrong option \"Confirm the payoff table is symmetric across players\" fails because it treats equality or fairness as the criterion, but paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up uses the model's payoff and incentive checks."
    },
    {
      "question": "A registration-mechanism paper claims truthful ranking is a dominant strategy. What does the welfare stage of the playbook ask next?",
      "options": [
        "Whether the schedules the mechanism assigns beat the outcome of an alternative such as a first-come queue",
        "Whether students enjoy ranking courses truthfully",
        "Whether the mechanism has more than one Nash equilibrium"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Whether the schedules the mechanism assigns beat the outcome of an alternative such as a first-come queue; it applies paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up. The tempting wrong option \"Whether students enjoy ranking courses truthfully\" fails because it summarizes a result without checking the primitive or equilibrium assumption that carries it."
    },
    {
      "question": "Why does shrinking a paper to a 2x2 payoff table serve as a sanity check on your reading?",
      "options": [
        "Because every game theory result is exactly a 2x2 game in disguise",
        "Because the limiting case should reproduce the paper's logic: the equilibrium must be the cell where neither player gains from a unilateral switch",
        "Because 2x2 tables remove the need to name the players"
      ],
      "answer": 1,
      "explanation": "The correct option is right because the limiting case should reproduce the paper's logic: the equilibrium must be the cell where neither player gains from a unilateral switch; it applies paper-reading logic: primitives, equilibrium concept, comparative static, and welfare claim must line up. The tempting wrong option \"Because every game theory result is exactly a 2x2 game in disguise\" fails because it summarizes a result without checking the primitive or equilibrium assumption that carries it."
    }
  ],
  "a1-equilibrium-computation": [
    {
      "question": "In a mixed-strategy equilibrium, why must every action a player uses with positive probability earn the same expected payoff against the opponent's mix?",
      "options": [
        "Because equilibrium requires all actions to have equal payoffs by definition, used or not",
        "Because a player splits probability only across actions that tie; if one used action paid more, the player would shift all weight onto it",
        "Because the payoff matrix is always symmetric, forcing equal payoffs"
      ],
      "answer": 1,
      "explanation": "The correct option is right because a player splits probability only across actions that tie; if one used action paid more, the player would shift all weight onto it; it applies equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree. The tempting wrong option \"Because equilibrium requires all actions to have equal payoffs by definition, used or not\" fails because it treats equality or fairness as the criterion, but equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree uses the model's payoff and incentive checks."
    },
    {
      "question": "You guess a support and solve the indifference equations, but one mixing probability comes out negative. What does this tell you?",
      "options": [
        "The game has no Nash equilibrium",
        "The guessed support is wrong, since a valid mix needs every probability in [0,1]",
        "The opponent is playing a dominant strategy"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The guessed support is wrong, since a valid mix needs every probability in [0,1]; it applies equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree. The tempting wrong option \"The opponent is playing a dominant strategy\" fails because it chooses the attractive-looking action globally instead of applying equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree."
    },
    {
      "question": "In a 2x2 game, what determines player A's equilibrium mixing probabilities?",
      "options": [
        "A's own payoffs, since A chooses the mix that maximizes A's expected value",
        "The condition that A's mix makes player B indifferent between B's two actions",
        "The average of all four payoffs in the matrix"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The condition that A's mix makes player B indifferent between B's two actions; it applies equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree. The tempting wrong option \"A's own payoffs, since A chooses the mix that maximizes A's expected value\" fails because it accepts an algebraic answer without checking support feasibility and outside actions."
    },
    {
      "question": "Calling an equilibrium a 'fixed point' of the best-response map means what?",
      "options": [
        "Each player's mix is already a best response to the others, so applying best-response returns the same profile and nothing moves",
        "The payoffs stay fixed no matter how the players mix",
        "One player is locked into a single pure action"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Each player's mix is already a best response to the others, so applying best-response returns the same profile and nothing moves; it applies equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree. The tempting wrong option \"The payoffs stay fixed no matter how the players mix\" fails because it accepts an algebraic answer without checking support feasibility and outside actions."
    },
    {
      "question": "You raise one payoff in player A's row by a large amount. By the indifference structure, whose probabilities typically move to restore equilibrium?",
      "options": [
        "Player A's mix shifts, since A's payoff changed",
        "Player B's mix shifts, because A's mix is pinned by B's indifference equation and B's mix must absorb the change",
        "Both mixes stay fixed because the support is unchanged"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Player B's mix shifts, because A's mix is pinned by B's indifference equation and B's mix must absorb the change; it applies equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree. The tempting wrong option \"Both mixes stay fixed because the support is unchanged\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree."
    },
    {
      "question": "Why does Nash's theorem guarantee that matching pennies has an equilibrium even though it has no pure-strategy equilibrium?",
      "options": [
        "Because the theorem guarantees a pure equilibrium in every finite game",
        "Because the theorem guarantees at least one equilibrium in mixed strategies for any finite game, and here it is (0.5, 0.5)",
        "Because zero-sum games are exempt from needing equilibria"
      ],
      "answer": 1,
      "explanation": "The correct option is right because the theorem guarantees at least one equilibrium in mixed strategies for any finite game, and here it is (0.5, 0.5); it applies equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree. The tempting wrong option \"Because the theorem guarantees a pure equilibrium in every finite game\" fails because it overstates the result; equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "A computed one-shot mixed equilibrium can stop predicting play when the game is repeated. Why?",
      "options": [
        "Repetition makes the payoff matrix undefined",
        "Repetition creates reputation and commitment, opening profitable deviations the static one-shot matrix does not capture",
        "Repetition forces both players into pure strategies"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Repetition creates reputation and commitment, opening profitable deviations the static one-shot matrix does not capture; it applies equilibrium-computation logic: supports, indifference equations, feasibility, and best-response checks must agree. The tempting wrong option \"Repetition makes the payoff matrix undefined\" fails because it accepts an algebraic answer without checking support feasibility and outside actions."
    }
  ],
  "a2-auction-design": [
    {
      "question": "In a second-price (Vickrey) sealed-bid auction, why is bidding your true value a dominant strategy?",
      "options": [
        "Because the price you pay when you win is set by a rival's bid, not your own, so your bid only changes whether you win.",
        "Because the seller rewards honest bidders with a discount on the final price.",
        "Because bidding above your value raises the expected revenue you collect as a bidder."
      ],
      "answer": 0,
      "explanation": "The correct option is right because the price you pay when you win is set by a rival's bid, not your own, so your bid only changes whether you win; it applies auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions. The tempting wrong option \"Because the seller rewards honest bidders with a discount on the final price.\" fails because it chooses the attractive-looking action globally instead of applying auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions."
    },
    {
      "question": "The Revenue Equivalence Theorem says first-price and second-price auctions raise equal expected revenue. Which conditions must hold for this to be true?",
      "options": [
        "Bidders must collude and the seller must set no reserve price.",
        "Bidders must be risk-neutral, hold independent private values, and bid competitively.",
        "All bidders must share the same publicly known value for the item."
      ],
      "answer": 1,
      "explanation": "The correct option is right because Bidders must be risk-neutral, hold independent private values, and bid competitively; it applies auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions. The tempting wrong option \"Bidders must collude and the seller must set no reserve price.\" fails because it violates the auction format or a condition such as risk neutrality, independence, or competition."
    },
    {
      "question": "In the first-price auction with two bidders whose values are uniform on [0,1], the equilibrium bid is v/2. Why does each bidder shade below their value?",
      "options": [
        "Because the auction rule forbids bidding your full value.",
        "Because shading trades a lower chance of winning against a larger surplus when they do win, and v/2 balances the two.",
        "Because the second-highest bid sets the price, so the level of their own bid does not matter."
      ],
      "answer": 1,
      "explanation": "The correct option is right because shading trades a lower chance of winning against a larger surplus when they do win, and v/2 balances the two; it applies auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions. The tempting wrong option \"Because the auction rule forbids bidding your full value.\" fails because it chooses the attractive-looking action globally instead of applying auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions."
    },
    {
      "question": "What does adding a reserve price to an auction do to the seller's outcome?",
      "options": [
        "It guarantees the item always sells at a higher price than without a reserve.",
        "It raises revenue on a sale but risks no sale when every bidder values the item below the reserve.",
        "It forces bidders to reveal their true values regardless of the auction format."
      ],
      "answer": 1,
      "explanation": "The correct option is right because It raises revenue on a sale but risks no sale when every bidder values the item below the reserve; it applies auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions. The tempting wrong option \"It guarantees the item always sells at a higher price than without a reserve.\" fails because it overstates the result; auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "A bidding ring agrees in advance to submit one low bid and split the savings. What happens to seller revenue, and why does this not contradict revenue equivalence?",
      "options": [
        "Revenue rises, because collusion is a special case the theorem already predicts.",
        "Revenue falls toward the reserve, because collusion violates the competitive-bidding condition the theorem assumes.",
        "Revenue stays fixed, because the theorem holds for any bidding behavior."
      ],
      "answer": 1,
      "explanation": "The correct option is right because Revenue falls toward the reserve, because collusion violates the competitive-bidding condition the theorem assumes; it applies auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions. The tempting wrong option \"Revenue stays fixed, because the theorem holds for any bidding behavior.\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions."
    },
    {
      "question": "Two bidders draw values uniformly on [0,1]. Both a first-price and a second-price auction yield expected revenue 1/3. What does this equality illustrate?",
      "options": [
        "That the second-price auction is always more profitable for the seller.",
        "Revenue equivalence: different rules that award the item to the highest-value bidder and give a zero-value type zero surplus produce the same expected revenue.",
        "That bidders earn the same surplus regardless of their private value."
      ],
      "answer": 1,
      "explanation": "The correct option is right because Revenue equivalence: different rules that award the item to the highest-value bidder and give a zero-value type zero surplus produce the same expected revenue; it applies auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions. The tempting wrong option \"That the second-price auction is always more profitable for the seller.\" fails because it overstates the result; auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "Which change to the setting would most likely break revenue equivalence between the first-price and second-price formats?",
      "options": [
        "Relabeling the bidders or changing the order in which bids are opened.",
        "Making the bidders risk-averse rather than risk-neutral.",
        "Increasing the number of competitive, risk-neutral bidders from two to three."
      ],
      "answer": 1,
      "explanation": "The correct option is right because Making the bidders risk-averse rather than risk-neutral; it applies auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions. The tempting wrong option \"Relabeling the bidders or changing the order in which bids are opened.\" fails because it relies on labels or outside rules rather than auction-design logic: revenue equivalence, reserves, and collusion depend on the theorem's exact assumptions."
    }
  ],
  "a3-mechanism-audit": [
    {
      "question": "What does a mechanism audit actually check when it inspects a rule?",
      "options": [
        "Whether the rule's stated goal is fair to every player before any actions are taken",
        "Whether any player can switch to a higher-paying action while the others hold their actions fixed",
        "Whether the rule produces the largest total payoff summed across all players"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Whether any player can switch to a higher-paying action while the others hold their actions fixed; it applies mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior. The tempting wrong option \"Whether the rule's stated goal is fair to every player before any actions are taken\" fails because it treats equality or fairness as the criterion, but mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior uses the model's payoff and incentive checks."
    },
    {
      "question": "In the unverified chore chart, why does 'Skip and log' end up as the predicted outcome for both roommates?",
      "options": [
        "Because it strictly dominates cleaning for each player regardless of what the other does",
        "Because the two roommates coordinate in advance to both stop cleaning",
        "Because cleaning is forbidden once a roommate has logged a chore"
      ],
      "answer": 0,
      "explanation": "The correct option is right because it strictly dominates cleaning for each player regardless of what the other does; it applies mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior. The tempting wrong option \"Because cleaning is forbidden once a roommate has logged a chore\" fails because it relies on labels or outside rules rather than mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior."
    },
    {
      "question": "A rule is called strategyproof (incentive-compatible) for a player when which condition holds?",
      "options": [
        "The player's payoff from the intended action is the highest possible payoff in the entire game",
        "The intended action earns at least as much as any deviation, holding the other players' actions fixed",
        "The player has no information about what the other players will do"
      ],
      "answer": 1,
      "explanation": "The correct option is right because The intended action earns at least as much as any deviation, holding the other players' actions fixed; it applies mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior. The tempting wrong option \"The player's payoff from the intended action is the highest possible payoff in the entire game\" fails because it chooses the attractive-looking action globally instead of applying mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior."
    },
    {
      "question": "Adding a penalty for a false chore log that exceeds the prize changes the audit's verdict. Why?",
      "options": [
        "It removes the prize, so no player has any reason to log chores at all",
        "It makes the deviation cost more than it earns, so the honest action stops being dominated",
        "It hides each roommate's actions, so deviations can no longer be detected"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It makes the deviation cost more than it earns, so the honest action stops being dominated; it applies mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior. The tempting wrong option \"It removes the prize, so no player has any reason to log chores at all\" fails because it trusts the stated goal instead of checking the payoff from the gaming deviation."
    },
    {
      "question": "Why does a grading curve tend to reduce note-sharing compared with a fixed-threshold grading rule?",
      "options": [
        "Because a curve raises every student's grade, removing any reason to study in groups",
        "Because helping a rival raises that rival's rank at your own expense, so the rule rewards hoarding",
        "Because a curve assigns grades randomly, so cooperation has no effect on outcomes"
      ],
      "answer": 1,
      "explanation": "The correct option is right because helping a rival raises that rival's rank at your own expense, so the rule rewards hoarding; it applies mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior. The tempting wrong option \"Because a curve assigns grades randomly, so cooperation has no effect on outcomes\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior."
    },
    {
      "question": "A registration mechanism is proven strategyproof under truthful preferences. Why is it wrong to call it manipulation-proof in every setting?",
      "options": [
        "The proof certified one information structure, so collusion or shared rankings can still break it",
        "Strategyproof proofs are heuristics that never transfer to real registration systems",
        "Any rule labeled strategyproof can in fact be gamed under its own stated assumptions"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The proof certified one information structure, so collusion or shared rankings can still break it; it applies mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior. The tempting wrong option \"Strategyproof proofs are heuristics that never transfer to real registration systems\" fails because it overstates the result; mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does repeating a mechanism over many rounds add that a one-shot audit can miss?",
      "options": [
        "It guarantees every one-shot deviation also pays in the repeated game",
        "It lets reputations form, which can shut down deviations that paid in a single round",
        "It removes the players' payoffs, so deviations no longer have consequences"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It lets reputations form, which can shut down deviations that paid in a single round; it applies mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior. The tempting wrong option \"It guarantees every one-shot deviation also pays in the repeated game\" fails because it overstates the result; mechanism-audit logic: inspect the induced payoff table for profitable deviations from intended behavior holds only under the stated payoffs, information, and timing."
    }
  ],
  "a4-behavioral-experimental": [
    {
      "question": "In the guess-two-thirds-of-the-average game, why is the Nash equilibrium choice 0?",
      "options": [
        "Because 0 is the lowest number allowed, and lower numbers always win prizes",
        "Because each level of best response multiplies the target by 2/3, and iterating that step to a fixed point drives the common-knowledge prediction to 0",
        "Because players are risk-averse and 0 is the safest guess"
      ],
      "answer": 1,
      "explanation": "The correct option is right because each level of best response multiplies the target by 2/3, and iterating that step to a fixed point drives the common-knowledge prediction to 0; it applies behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback. The tempting wrong option \"Because 0 is the lowest number allowed, and lower numbers always win prizes\" fails because it overstates the result; behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "A level-2 player in the two-thirds game best-responds to which opponent, and what number do they pick if level-0 averages 50?",
      "options": [
        "Best-responds to a level-1 player at 33, giving 2/3 of 33 which is about 22",
        "Best-responds to a level-0 random crowd, giving 2/3 of 50 which is about 33",
        "Best-responds to the Nash player at 0, so also picks 0"
      ],
      "answer": 0,
      "explanation": "The correct option is right because Best-responds to a level-1 player at 33, giving 2/3 of 33 which is about 22; it applies behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback. The tempting wrong option \"Best-responds to a level-0 random crowd, giving 2/3 of 50 which is about 33\" fails because it chooses the attractive-looking action globally instead of applying behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback."
    },
    {
      "question": "What does the precision parameter lambda in a quantal response equilibrium control?",
      "options": [
        "The number of players who must agree before an equilibrium forms",
        "How sharply players favor higher-payoff actions: large lambda approaches exact best response and Nash, while lambda near 0 gives uniform random play",
        "The size of the prize, which scales all payoffs equally"
      ],
      "answer": 1,
      "explanation": "The correct option is right because How sharply players favor higher-payoff actions: large lambda approaches exact best response and Nash, while lambda near 0 gives uniform random play; it applies behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback. The tempting wrong option \"The number of players who must agree before an equilibrium forms\" fails because it relies on labels or outside rules rather than behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback."
    },
    {
      "question": "Why must level-0 behavior be specified before fitting a level-k model to data?",
      "options": [
        "Because level-0 is the only level that earns a payoff",
        "Because every higher level is defined as a best response to the level below, so a free level-0 lets the model fit almost any choice distribution after the fact",
        "Because level-0 players always lose and can be ignored"
      ],
      "answer": 1,
      "explanation": "The correct option is right because every higher level is defined as a best response to the level below, so a free level-0 lets the model fit almost any choice distribution after the fact; it applies behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback. The tempting wrong option \"Because level-0 players always lose and can be ignored\" fails because it overstates the result; behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "Observed choices in an experiment deviate from the Nash prediction. When is that evidence of bounded rationality rather than something else?",
      "options": [
        "Always, since any deviation from Nash proves people are irrational",
        "Only when payoffs are salient and the rules are understood, so the deviation reflects reasoning depth and not confusion or trivial stakes",
        "Only when the experiment is run exactly once with no feedback"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Only when payoffs are salient and the rules are understood, so the deviation reflects reasoning depth and not confusion or trivial stakes; it applies behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback. The tempting wrong option \"Always, since any deviation from Nash proves people are irrational\" fails because it overstates the result; behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What typically happens to average choices when the two-thirds game is repeated with feedback, and why?",
      "options": [
        "They stay fixed, because each player's reasoning depth is a fixed trait",
        "They drift toward 0, because players observe opponents reasoning past level 1 and revise their own depth upward",
        "They rise toward 100, because players try to disrupt the average"
      ],
      "answer": 1,
      "explanation": "The correct option is right because They drift toward 0, because players observe opponents reasoning past level 1 and revise their own depth upward; it applies behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback. The tempting wrong option \"They stay fixed, because each player's reasoning depth is a fixed trait\" fails because it labels behavior instead of fitting the specific reasoning-depth or learning mechanism."
    },
    {
      "question": "Why can a static level-k fit mislead you in a repeated game with feedback?",
      "options": [
        "Because level-k models cannot represent more than two players",
        "Because it assigns each player a fixed depth and so misses the learning that shifts the choice distribution across rounds toward Nash",
        "Because repetition removes all payoffs from the game"
      ],
      "answer": 1,
      "explanation": "The correct option is right because it assigns each player a fixed depth and so misses the learning that shifts the choice distribution across rounds toward Nash; it applies behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback. The tempting wrong option \"Because level-k models cannot represent more than two players\" fails because it overstates the result; behavioral-game logic: deviations from Nash are modeled through reasoning depth, QRE precision, or feedback holds only under the stated payoffs, information, and timing."
    }
  ],
  "a5-platform-market-case": [
    {
      "question": "Why can a platform with a strong network effect still sit at an empty market with zero users?",
      "options": [
        "The network effect raises every user's payoff, so the empty outcome can never be a best response",
        "With two equilibria present, each side staying out is a best response when it expects the other side to stay out, so the empty market is self-sustaining",
        "Empty markets only happen when the platform charges too high a price on both sides at once"
      ],
      "answer": 1,
      "explanation": "The correct option is right because With two equilibria present, each side staying out is a best response when it expects the other side to stay out, so the empty market is self-sustaining; it applies platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion. The tempting wrong option \"The network effect raises every user's payoff, so the empty outcome can never be a best response\" fails because it overstates the result; platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "What does it mean to model platform participation as a fixed point of the two join conditions?",
      "options": [
        "A participation pair (n_R, n_D) where each side's net payoff is non-negative given the other side's size, so neither side wants to change its join decision",
        "The single user count that maximizes the platform's revenue regardless of the other side",
        "The price level at which both sides pay exactly the same join fee"
      ],
      "answer": 0,
      "explanation": "The correct option is right because A participation pair (n_R, n_D) where each side's net payoff is non-negative given the other side's size, so neither side wants to change its join decision; it applies platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion. The tempting wrong option \"The single user count that maximizes the platform's revenue regardless of the other side\" fails because it assumes network effects automatically select the thick equilibrium."
    },
    {
      "question": "Why does the welfare-maximizing design often subsidize one side below marginal cost rather than charge both sides equally?",
      "options": [
        "Because charging both sides the same price is illegal in two-sided markets",
        "Because the side with the stronger cross-side externality draws in the other side, so subsidizing it builds the thick market that raises total surplus",
        "Because subsidies always increase the platform's own profit on every transaction"
      ],
      "answer": 1,
      "explanation": "The correct option is right because the side with the stronger cross-side externality draws in the other side, so subsidizing it builds the thick market that raises total surplus; it applies platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion. The tempting wrong option \"Because subsidies always increase the platform's own profit on every transaction\" fails because it overstates the result; platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "In the tiny 2-rider, 2-driver case, all-in and all-out are both equilibria. What does a small subsidy to drivers actually change?",
      "options": [
        "It removes the all-out equilibrium by tilting the tie so joining becomes a best response, selecting the all-in outcome",
        "It raises the payoff of the all-out equilibrium above the all-in one",
        "It changes the number of players in the game from four to three"
      ],
      "answer": 0,
      "explanation": "The correct option is right because It removes the all-out equilibrium by tilting the tie so joining becomes a best response, selecting the all-in outcome; it applies platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion. The tempting wrong option \"It changes the number of players in the game from four to three\" fails because it relies on labels or outside rules rather than platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion."
    },
    {
      "question": "When does the single-price intuition for a two-sided platform break down?",
      "options": [
        "When both sides have identical price sensitivity and identical cross-side benefits",
        "When the two sides differ in price sensitivity or externality strength, so the welfare-maximizing prices split across the sides",
        "When the platform has no governance rules to enforce"
      ],
      "answer": 1,
      "explanation": "The correct option is right because When the two sides differ in price sensitivity or externality strength, so the welfare-maximizing prices split across the sides; it applies platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion. The tempting wrong option \"When both sides have identical price sensitivity and identical cross-side benefits\" fails because it treats equality or fairness as the criterion, but platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion uses the model's payoff and incentive checks."
    },
    {
      "question": "What does increasing market thickness do, and where does adding more users start to hurt?",
      "options": [
        "It always raises every user's payoff without limit, since more users is strictly better",
        "It raises the chance of a good match and pulls in more users, but past a threshold congestion can make an extra user lower the other side's benefit",
        "It only affects the price the platform charges, not any user's match quality"
      ],
      "answer": 1,
      "explanation": "The correct option is right because It raises the chance of a good match and pulls in more users, but past a threshold congestion can make an extra user lower the other side's benefit; it applies platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion. The tempting wrong option \"It always raises every user's payoff without limit, since more users is strictly better\" fails because it overstates the result; platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion holds only under the stated payoffs, information, and timing."
    },
    {
      "question": "If you set one side's cross-side benefit to zero in the model, what should the two-sided platform collapse to?",
      "options": [
        "A market with no equilibrium at all, since one side never joins",
        "A one-sided market with a single price, because that side no longer depends on the other side's participation",
        "Two separate platforms each with its own network effect"
      ],
      "answer": 1,
      "explanation": "The correct option is right because A one-sided market with a single price, because that side no longer depends on the other side's participation; it applies platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion. The tempting wrong option \"A market with no equilibrium at all, since one side never joins\" fails because it overstates the result; platform-market logic: participation is a fixed point of cross-side benefits, prices, and congestion holds only under the stated payoffs, information, and timing."
    }
  ],
  "a6-final-project": [
    {
      "question": "In the roommate kitchen game, why is mutual Shirk the Nash equilibrium even though both players score higher at mutual Clean?",
      "options": [
        "Because from either Clean or Shirk, each player can switch to Shirk alone and raise their own payoff, so no other cell survives a unilateral deviation check",
        "Because Clean gives a lower total payoff summed across both players",
        "Because players always pick the action that hurts the other person the most"
      ],
      "answer": 0,
      "explanation": "The correct option is right because from either Clean or Shirk, each player can switch to Shirk alone and raise their own payoff, so no other cell survives a unilateral deviation check; it applies project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction. The tempting wrong option \"Because Clean gives a lower total payoff summed across both players\" fails because it swaps in an aggregate objective, while project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction is driven by the relevant private incentives or constraints."
    },
    {
      "question": "What does it mean operationally to say a strategy profile is a Nash equilibrium?",
      "options": [
        "Every player's action gives the largest combined payoff for the group",
        "No player can raise their own payoff by changing their action alone, holding the others fixed",
        "All players have chosen the same action as each other"
      ],
      "answer": 1,
      "explanation": "The correct option is right because No player can raise their own payoff by changing their action alone, holding the others fixed; it applies project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction. The tempting wrong option \"Every player's action gives the largest combined payoff for the group\" fails because it swaps in an aggregate objective, while project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction is driven by the relevant private incentives or constraints."
    },
    {
      "question": "The one-shot kitchen game predicts mutual shirking. What changes when the same game repeats every week and players remember past moves?",
      "options": [
        "Nothing changes, because each week is a separate game with the same dominant action",
        "Cooperation can become stable, because a player who shirks can be punished in future rounds, making the long-run payoff of cooperating higher",
        "Both players are now forced to clean by the rules of repetition"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Cooperation can become stable, because a player who shirks can be punished in future rounds, making the long-run payoff of cooperating higher; it applies project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction. The tempting wrong option \"Nothing changes, because each week is a separate game with the same dominant action\" fails because it ignores the changed primitive, which can change the payoff comparison or belief calculation in project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction."
    },
    {
      "question": "A student's project claims a cell is the equilibrium but never checks deviations. What is the fastest way to falsify the claim?",
      "options": [
        "Confirm the cell has the highest summed payoff of all four cells",
        "Check whether either player can switch their action alone from that cell and gain; if so, it is not an equilibrium",
        "Verify both players chose their most-preferred outcome overall"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Check whether either player can switch their action alone from that cell and gain; if so, it is not an equilibrium; it applies project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction. The tempting wrong option \"Confirm the cell has the highest summed payoff of all four cells\" fails because it chooses the attractive-looking action globally instead of applying project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction."
    },
    {
      "question": "In the data-test variation, you set the deviation payoff to zero so cheating never pays more than cooperating. What should a correct solver now predict?",
      "options": [
        "The mutual-cooperate cell becomes an equilibrium, since no player gains by switching to shirk anymore",
        "The game becomes unsolvable because payoffs are tied",
        "Mutual shirk remains the only equilibrium regardless of payoffs"
      ],
      "answer": 0,
      "explanation": "The correct option is right because The mutual-cooperate cell becomes an equilibrium, since no player gains by switching to shirk anymore; it applies project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction. The tempting wrong option \"The game becomes unsolvable because payoffs are tied\" fails because it states the desired outcome without proving the baseline deviation and repair path."
    },
    {
      "question": "Why does the module insist a finished project name players, actions, information, payoffs, and tempting deviations before reaching for a formula?",
      "options": [
        "Because the formal solution concept is only meaningful once those primitives are fixed; the equilibrium is defined relative to them",
        "Because graders award points only for the diagram, not the math",
        "Because naming primitives replaces the need to find an equilibrium"
      ],
      "answer": 0,
      "explanation": "The correct option is right because the formal solution concept is only meaningful once those primitives are fixed; the equilibrium is defined relative to them; it applies project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction. The tempting wrong option \"Because graders award points only for the diagram, not the math\" fails because it states the desired outcome without proving the baseline deviation and repair path."
    },
    {
      "question": "The boundary note warns that an equilibrium prediction holds only while the rules hold. Which change would most clearly invalidate a one-shot model's prediction?",
      "options": [
        "Relabeling the players without changing any payoffs",
        "Adding repeated play with memory and punishment, which can support cooperation the one-shot model rules out",
        "Drawing the payoff matrix with rows and columns swapped"
      ],
      "answer": 1,
      "explanation": "The correct option is right because Adding repeated play with memory and punishment, which can support cooperation the one-shot model rules out; it applies project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction. The tempting wrong option \"Relabeling the players without changing any payoffs\" fails because it relies on labels or outside rules rather than project logic: define primitives, verify equilibrium, and test which changed assumption moves the prediction."
    }
  ]
};
