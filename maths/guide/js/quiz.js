export const quizBank = {
  "00-orientation": [
    {
      "question": "Why does a ledger entry store a non-example alongside the example and definition?",
      "options": [
        "The non-example fails exactly one condition, so it shows which condition the definition actually depends on",
        "The non-example is a second correct example used to reinforce the rule by repetition",
        "The non-example proves the definition is false in at least one case"
      ],
      "answer": 0,
      "explanation": "The non-example is right because it fails one named condition and exposes the definition's boundary. The tempting 'second correct example' option fails because a non-example must be blocked, not reinforce the rule by repetition."
    },
    {
      "question": "In this system, what does the 'proof move' refer to?",
      "options": [
        "The inference rule that carries an object from satisfying the hypothesis to satisfying the conclusion",
        "The act of copying the textbook proof word for word into the ledger",
        "The decision to skip a definition that feels too hard"
      ],
      "answer": 0,
      "explanation": "The proof move is the inference that carries hypotheses to the conclusion in the ledger. Copying the textbook proof word for word fails because it records text without showing the move you can recall and reuse."
    },
    {
      "question": "Why does rereading a proof feel like learning while leaving a gap that recall would expose?",
      "options": [
        "Rereading produces fluency with the text but never forces you to regenerate the proof move yourself",
        "Rereading erases the definition from memory faster than recall does",
        "Rereading only works for examples and never for definitions"
      ],
      "answer": 0,
      "explanation": "Rereading feels fluent because the page cues recognition, but recall forces you to rebuild the proof move. The tempting claim that rereading erases memory faster fails because the gap is production, not deletion."
    },
    {
      "question": "If you drop the condition 'for every input' from the definition of a function, what changes?",
      "options": [
        "A relation that leaves some input unmapped now passes as a false positive that should have been blocked",
        "Nothing changes, because that condition was redundant with the others",
        "Every existing example stops qualifying as a function"
      ],
      "answer": 0,
      "explanation": "Dropping 'for every input' lets a partial relation pass, so the ledger misses a false positive. The 'nothing changes' option fails because that condition is exactly what blocks unmapped inputs."
    },
    {
      "question": "Why does the module say a complete-looking ledger does not equal mastery?",
      "options": [
        "Copying a definition with a clean example only shows recognition; mastery shows when you generate a fresh non-example and run the proof move cold",
        "A complete ledger always contains errors that hide mastery",
        "Mastery requires memorizing the page layout, not the content"
      ],
      "answer": 0,
      "explanation": "A clean ledger entry shows recognition, while mastery requires a fresh non-example and a cold proof move. The tempting 'always contains errors' option fails because completeness can be accurate and still untested."
    },
    {
      "question": "A definition stored with zero stated conditions is flagged as a bad entry. Why?",
      "options": [
        "With no conditions to fail, it accepts every object, so no non-example can ever be blocked",
        "A definition with no conditions is always logically false",
        "Zero conditions means the entry cannot be scheduled for recall"
      ],
      "answer": 0,
      "explanation": "With zero stated conditions, the definition cannot reject anything, so no non-example can expose the boundary. Calling it logically false fails because empty conditions make the rule too broad, not automatically false."
    },
    {
      "question": "Why lengthen an entry's review interval only after two correct recalls in a row?",
      "options": [
        "Two consecutive successes signal the entry is stable enough to survive a longer gap before the next test",
        "Two recalls prove the proof move is mathematically valid",
        "Shorter intervals would delete the entry from the ledger"
      ],
      "answer": 0,
      "explanation": "Two correct recalls show the entry survived retrieval twice, so a longer interval is earned. The tempting 'proof move is mathematically valid' option fails because recall success tests memory stability, not proof validity."
    }
  ],
  "01-logic-sets": [
    {
      "question": "What single situation disproves the universal claim ∀x (x ∈ A ⇒ x ∈ B)?",
      "options": [
        "One element that is in B but not in A",
        "One element that is in A but not in B",
        "Showing A and B have the same number of elements"
      ],
      "answer": 1,
      "explanation": "A universal implication fails when one object satisfies the hypothesis x in A but violates the conclusion x in B. The tempting 'in B but not in A' case fails because a false hypothesis cannot disprove P implies Q."
    },
    {
      "question": "Why does proving the contrapositive ¬Q ⇒ ¬P also prove the original implication P ⇒ Q?",
      "options": [
        "Because an implication and its contrapositive always have the same truth value",
        "Because the contrapositive is easier to state, so it must be true",
        "Because P ⇒ Q and its converse Q ⇒ P are logically equivalent"
      ],
      "answer": 0,
      "explanation": "The contrapositive is right because P implies Q and not Q implies not P have identical truth tables. The tempting converse option fails because Q implies P can be false while the original implication remains true."
    },
    {
      "question": "An induction proof establishes a valid step P(k) ⇒ P(k+1) but its base case P(0) is false. What can you conclude?",
      "options": [
        "The claim holds for all naturals because the step carries it forward",
        "Nothing is proved, because the chain of implications never gets a true starting point",
        "The claim holds for all naturals except 0"
      ],
      "answer": 1,
      "explanation": "Induction needs a true first link before the step can propagate the claim. The tempting 'step carries it forward' option fails because P(k) implies P(k+1) starts nowhere when P(0) is false."
    },
    {
      "question": "What is the negation of ∀x P(x)?",
      "options": [
        "∀x ¬P(x): every x fails P",
        "∃x ¬P(x): at least one x fails P",
        "¬∃x P(x): no x satisfies P"
      ],
      "answer": 1,
      "explanation": "The negation of a universal claim is one counterexample, so there exists x with not P(x). The tempting 'every x fails P' option fails because it is much stronger than the logical negation."
    },
    {
      "question": "A true implication P ⇒ Q is read as 'Q ⇒ P must also hold.' Why is this reasoning wrong?",
      "options": [
        "Because the converse Q ⇒ P can be false even when P ⇒ Q is true",
        "Because an implication is never true unless its converse is also stated",
        "Because P ⇒ Q is only valid when P is false"
      ],
      "answer": 0,
      "explanation": "The converse can fail even when the original implication is true, as subset claims and odd-square claims show. The tempting 'converse must also be stated' option fails because equivalence needs separate proof."
    },
    {
      "question": "When P is false, what does the implication P ⇒ Q tell you about Q?",
      "options": [
        "Q must be true, since the implication holds",
        "Q must be false, since the hypothesis failed",
        "Nothing, because the implication is satisfied regardless of Q"
      ],
      "answer": 2,
      "explanation": "When P is false, P implies Q is vacuously satisfied and gives no information about Q. The tempting 'Q must be true' option fails because truth of the implication does not force the conclusion from a false hypothesis."
    },
    {
      "question": "Why does proof by contradiction work for showing P ⇒ Q?",
      "options": [
        "Assuming P ∧ ¬Q and deriving a falsehood shows P ∧ ¬Q is impossible, so P forces Q",
        "It assumes Q is true and checks that P follows",
        "It replaces the claim with its converse, which is easier to prove"
      ],
      "answer": 0,
      "explanation": "Contradiction works by ruling out the single bad case P and not Q, leaving P to force Q. The tempting 'assumes Q is true' option fails because that would prove the converse direction, not the original implication."
    }
  ],
  "02-functions": [
    {
      "question": "Why does f(x) = x^2 on all real numbers have no inverse?",
      "options": [
        "Because two different inputs (2 and -2) share the output 4, so the map is not one-to-one",
        "Because its range excludes negative numbers, so it is not a function",
        "Because squaring is not a valid rule for a function"
      ],
      "answer": 0,
      "explanation": "The square rule on all real inputs is not injective because 2 and -2 both map to 4. The tempting 'range excludes negative numbers' option fails because a function may have a restricted range and still be a function."
    },
    {
      "question": "What does it mean for a function f to be a bijection?",
      "options": [
        "Every input has at least two outputs",
        "It is both injective (no two inputs share an output) and surjective (every codomain element is reached), so an inverse exists",
        "Its graph passes the vertical line test"
      ],
      "answer": 1,
      "explanation": "A bijection is both one-to-one and onto, which is exactly what lets an inverse assign each output back to one input. The tempting vertical-line option fails because it checks function status, not surjectivity or invertibility."
    },
    {
      "question": "When you restrict the domain of f(x) = x^2 to x >= 0, why does an inverse suddenly exist?",
      "options": [
        "Restricting the domain changes the rule into a different formula",
        "On x >= 0 each output comes from exactly one input, making the map one-to-one so f^-1(x) = sqrt(x) is well defined",
        "The range becomes all real numbers, which forces an inverse"
      ],
      "answer": 1,
      "explanation": "Restricting to x >= 0 removes the duplicate negative input, so sqrt(x) gives one valid preimage. The tempting 'different formula' option fails because the rule stays x^2; the domain is what changes."
    },
    {
      "question": "The composition (f o g)(x) = f(g(x)) requires which condition to be defined?",
      "options": [
        "f and g must be the same function",
        "The range of g must lie inside the domain of f",
        "Both functions must be invertible"
      ],
      "answer": 1,
      "explanation": "Composition needs every output from g to be a legal input for f, so range(g) must lie in domain(f). The tempting 'same function' option fails because different functions compose whenever their output-input sets match."
    },
    {
      "question": "Why can the vertical line test confirm something is a function but not confirm it has an inverse?",
      "options": [
        "The vertical line test checks that each input has one output (a function); invertibility needs the horizontal line test to check each output has one input",
        "The vertical line test only works for straight lines",
        "Inverses depend on the range, which the vertical line test measures directly"
      ],
      "answer": 0,
      "explanation": "The vertical line test checks one output per input, while invertibility needs one input per output. The tempting 'range measured directly' option fails because vertical lines do not test duplicated output values."
    },
    {
      "question": "A formula like f(x) = 1/x is not a function on all real numbers. What fixes this?",
      "options": [
        "Adding a second output at x = 0",
        "Specifying a domain that excludes x = 0, where the rule assigns no output",
        "Nothing, since any formula is automatically a function"
      ],
      "answer": 1,
      "explanation": "The domain must exclude x = 0 because 1/x gives no output there. The tempting 'adding a second output' option fails because a function assigns exactly one output to each input, not extra outputs at problem points."
    },
    {
      "question": "If two different weeks give the same meal-plan balance, what does that tell you about the balance-as-a-function-of-week map?",
      "options": [
        "It is not a function at all",
        "It is a function but not injective, so you cannot recover the week from the balance alone",
        "It is a bijection, so the week is recoverable"
      ],
      "answer": 1,
      "explanation": "The balance map can still be a function because each week has one balance, but repeated balances break injectivity. The tempting 'not a function at all' option fails because duplicate outputs do not violate function status."
    }
  ],
  "03-limits": [
    {
      "question": "Why can the limit of f(x) as x→a exist even when f(a) is undefined?",
      "options": [
        "Because the limit depends only on values of f near a, not on the single point a itself",
        "Because every function is defined at every point in its domain by assumption",
        "Because an undefined f(a) forces the limit to equal zero"
      ],
      "answer": 0,
      "explanation": "A limit reads nearby values as x approaches a, so f(a) can be missing without changing the approach behavior. The tempting 'every function is defined at every point' option fails because domains can exclude a point."
    },
    {
      "question": "What does continuity at a require beyond the two-sided limit existing?",
      "options": [
        "That f(a) exists and equals the limit, so the limit, the value, and their agreement all hold",
        "That the function be a straight line through a",
        "That the left limit be larger than the right limit"
      ],
      "answer": 0,
      "explanation": "Continuity requires the value, the two-sided limit, and their equality at the same point. The tempting 'straight line' option fails because curved functions can be continuous and straight lines can still be irrelevant."
    },
    {
      "question": "For f(x) = |x|/x at x = 0, the left side approaches −1 and the right side approaches +1. Why does no two-sided limit exist?",
      "options": [
        "A two-sided limit requires both one-sided limits to agree, and here they disagree",
        "Because the function is undefined far away from 0",
        "Because −1 and +1 average to 0, which is the limit"
      ],
      "answer": 0,
      "explanation": "The two one-sided limits must agree for a two-sided limit, and -1 versus +1 blocks agreement. The tempting 'average to 0' option fails because limits do not average mismatched side behavior."
    },
    {
      "question": "In the epsilon-delta definition, what is the role of the condition 0 < |x − a| in '0 < |x − a| < δ'?",
      "options": [
        "It excludes x = a so the limit can describe behavior near a without using f(a)",
        "It forces x to equal a exactly",
        "It guarantees ε is always smaller than δ"
      ],
      "answer": 0,
      "explanation": "The condition 0 < |x - a| excludes the point itself so the limit tests approach behavior. The tempting 'forces x to equal a exactly' option fails because the inequality explicitly prevents equality."
    },
    {
      "question": "A function has lim(x→1) f(x) = 2 but f(1) is undefined. What kind of discontinuity is this and how is it fixed?",
      "options": [
        "A removable discontinuity, fixed by defining f(1) = 2 to match the limit",
        "A jump discontinuity, which no redefinition can fix",
        "An infinite discontinuity caused by division by a nonzero number"
      ],
      "answer": 0,
      "explanation": "A missing value with matching side limit is removable because defining f(1) = 2 repairs continuity. The tempting jump option fails because jumps have unequal one-sided limits and cannot be fixed by one point value."
    },
    {
      "question": "As you shrink the output tolerance ε in a valid limit claim, what must happen to the input window δ?",
      "options": [
        "Some δ must still exist for every smaller ε; typically δ shrinks but never has to vanish for a true limit",
        "δ must grow without bound",
        "δ stays fixed regardless of ε"
      ],
      "answer": 0,
      "explanation": "A true limit promises some input window for every output tolerance, even if that window gets smaller. The tempting 'delta stays fixed' option fails because tighter epsilon usually requires a tighter delta."
    },
    {
      "question": "A pricing function charges $2 below a one-hour mark and $5 at and above it. Why is there no two-sided limit at one hour?",
      "options": [
        "The left limit is 2 and the right limit is 5, so the one-sided limits disagree at the seam",
        "The function is continuous, so the limit equals the value 5",
        "Limits never exist for piecewise functions"
      ],
      "answer": 0,
      "explanation": "The pricing rule has left limit 2 and right limit 5 at one hour, so the two-sided limit fails. The tempting 'continuous, so value 5' option fails because continuity needs matching side behavior first."
    }
  ],
  "04-derivatives": [
    {
      "question": "Why is the derivative defined as a limit of (f(x+h) - f(x)) / h as h approaches zero, rather than just one average rate over a fixed step?",
      "options": [
        "A single average rate over a step hides how the rate changes inside the step, so the limit is needed to pin down the instantaneous rate at one exact point",
        "The limit makes the answer larger, which is required for optimization",
        "Without the limit the slope would always be negative"
      ],
      "answer": 0,
      "explanation": "The limit of average rates removes the width of the step and isolates instantaneous slope. The tempting 'makes the answer larger' option fails because limits can shrink, grow, or settle without serving optimization by size."
    },
    {
      "question": "A function has f'(c) = 0 at a point c. What does this tell you on its own?",
      "options": [
        "c is definitely a maximum of the function",
        "c is a critical point, a candidate for an extremum, but not yet confirmed to be one",
        "c is definitely a minimum of the function"
      ],
      "answer": 1,
      "explanation": "f'(c) = 0 marks a critical point that still needs sign, second-derivative, or endpoint checks. The tempting 'definitely a maximum' option fails because flat points can also be minima or saddles."
    },
    {
      "question": "For f(x) = x^3, the derivative f'(x) = 3x^2 is zero at x = 0, yet x = 0 is not a maximum or minimum. Why?",
      "options": [
        "The slope never changes sign around x = 0, so the curve keeps rising through the flat point instead of turning around",
        "The derivative was computed incorrectly",
        "Cubic functions have no critical points by definition"
      ],
      "answer": 0,
      "explanation": "For x^3, the derivative is zero at 0 but the slope stays nonnegative through the point, so no turn occurs. The tempting 'computed incorrectly' option fails because 3x^2 is the correct derivative."
    },
    {
      "question": "At a critical point c, you find f''(c) > 0. What does the sign of the second derivative tell you?",
      "options": [
        "The point is a local maximum because the curve opens downward",
        "The point is a local minimum because the curve opens upward there",
        "The test is inconclusive and you must check endpoints"
      ],
      "answer": 1,
      "explanation": "A positive second derivative means the curve opens upward near c, giving a local minimum. The tempting 'local maximum because opens downward' option fails because downward opening corresponds to f''(c) < 0."
    },
    {
      "question": "When maximizing a quantity on a closed interval, why must you check the endpoints and not only the interior critical points?",
      "options": [
        "Endpoints always give a larger value than interior points",
        "The maximum can occur at a boundary where the derivative never reaches zero, so checking only f'(x) = 0 can miss it",
        "The derivative is undefined on closed intervals"
      ],
      "answer": 1,
      "explanation": "Closed-interval extrema can sit at boundaries where no interior derivative condition applies. The tempting 'endpoints always larger' option fails because endpoints are candidates, not guaranteed winners."
    },
    {
      "question": "For the profit model P(q) = -2q^2 + 80q - 150, the critical point is q = 20 and P''(q) = -4. What does P''(q) = -4 confirm about q = 20?",
      "options": [
        "It confirms q = 20 is a maximum, since a negative second derivative means the curve opens downward",
        "It confirms q = 20 is a minimum, since the value is negative",
        "It means q = 20 is an inflection point, not an extremum"
      ],
      "answer": 0,
      "explanation": "P'' = -4 shows the profit parabola is concave down, so the critical point q = 20 is a maximum. The tempting 'minimum because the value is negative' option confuses curvature sign with output value."
    },
    {
      "question": "What does the tangent line at a point let you do beyond reading the slope?",
      "options": [
        "It gives the exact value of the function everywhere on its domain",
        "It linearizes the function near that point, approximating f for inputs close to where the tangent touches",
        "It guarantees the point is a critical point"
      ],
      "answer": 1,
      "explanation": "A tangent line gives the local linear approximation near the touch point, useful for nearby inputs. The tempting 'exact everywhere' option fails because linearization is local unless the original function is already linear."
    }
  ],
  "05-integrals": [
    {
      "question": "Why does a definite integral give a single number while an antiderivative gives a family F(x) + C?",
      "options": [
        "Because the limits a and b cancel the constant: (F(b)+C) − (F(a)+C) = F(b) − F(a)",
        "Because definite integrals ignore the constant of integration by definition before evaluating",
        "Because the Riemann sum rounds away any constant term during the limiting process"
      ],
      "answer": 0,
      "explanation": "In a definite integral, the antiderivative constant cancels between F(b)+C and F(a)+C, leaving one number. The tempting 'ignore the constant before evaluating' option fails because the cancellation is the reason, not a rule to skip it."
    },
    {
      "question": "What does the Fundamental Theorem of Calculus claim about F(x) = ∫ₐˣ f(t) dt?",
      "options": [
        "That F(x) always equals the area of a triangle under f",
        "That F'(x) = f(x), so accumulation and differentiation are inverse operations",
        "That F(x) is only defined when f(x) is positive on the whole interval"
      ],
      "answer": 1,
      "explanation": "The FTC says the derivative of accumulated area from a to x recovers the original rate f(x). The tempting triangle-area option fails because the theorem applies beyond triangular regions and positive-only pictures."
    },
    {
      "question": "Why is ∫₀^{2π} sin(x) dx equal to 0 even though the curve sweeps real space?",
      "options": [
        "Because sin integrates to a constant, which vanishes between the limits",
        "Because the area above the axis and the area below it cancel as signed area",
        "Because 2π is a full period, so the Riemann sum has no terms"
      ],
      "answer": 1,
      "explanation": "The integral of sin over a full period is signed area, so positive and negative lobes cancel. The tempting 'Riemann sum has no terms' option fails because the interval has infinitely refined terms, not none."
    },
    {
      "question": "When you substitute u = g(x) in a definite integral, why must the limits change?",
      "options": [
        "Because the bounds are stated in x, and after switching to u they must become u = g(a) and g(b)",
        "Because du is always smaller than dx, so the interval shrinks",
        "Because the constant of integration shifts the endpoints by g'(x)"
      ],
      "answer": 0,
      "explanation": "After u = g(x), the endpoints must be converted to u-values g(a) and g(b). The tempting 'du is always smaller' option fails because du is not a universal shrink factor."
    },
    {
      "question": "As you refine a Riemann sum by making Δx smaller, what happens to the approximation?",
      "options": [
        "It oscillates without settling because more rectangles add more error",
        "It approaches the exact definite integral as the limit of the sums",
        "It overshoots the true area whenever f(x) is increasing"
      ],
      "answer": 1,
      "explanation": "Refining the partition makes Riemann sums approach the definite integral when the function is integrable. The tempting 'more rectangles add more error' option fails because narrower rectangles reduce approximation error in the limit."
    },
    {
      "question": "To get total distance traveled rather than net displacement from a velocity v(t), what should you integrate?",
      "options": [
        "∫ v(t) dt, since the integral already counts all motion",
        "∫ |v(t)| dt, so backward motion adds distance instead of subtracting it",
        "∫ v(t)² dt, to remove the sign by squaring"
      ],
      "answer": 1,
      "explanation": "Total distance counts backward motion as positive, so integrating |v(t)| adds all movement. The tempting integral of v(t) fails because signed velocity cancels backtracking as net displacement."
    },
    {
      "question": "In substitution, why must du = g'(x) dx match a factor already in the integrand?",
      "options": [
        "Because substitution reverses the chain rule, which produced that g'(x) factor when differentiating",
        "Because g'(x) is always equal to 1 for valid substitutions",
        "Because the integrand must be a polynomial for u-substitution to apply"
      ],
      "answer": 0,
      "explanation": "U-substitution reverses the chain rule, so the g'(x) dx factor must be present or created. The tempting 'g'(x) is always 1' option fails because valid substitutions often have nonconstant derivatives."
    }
  ],
  "06-series": [
    {
      "question": "Why does the geometric series 6 + 3 + 1.5 + ... converge while the harmonic series 1 + 1/2 + 1/3 + ... diverges, even though both have terms that shrink to 0?",
      "options": [
        "The geometric terms shrink fast enough (by a constant ratio below 1) for the partial sums to settle, while the harmonic terms shrink too slowly and their partial sums grow without bound",
        "The harmonic series has larger first terms, so it must sum to a larger finite number",
        "Geometric series always converge and harmonic series always diverge by definition, with no relation to term size"
      ],
      "answer": 0,
      "explanation": "The geometric terms shrink by a fixed ratio below 1, so partial sums settle, while harmonic shrinkage is too slow. The tempting 'larger first terms' option fails because convergence depends on tail behavior, not only early size."
    },
    {
      "question": "A series has terms a_n that approach 0. What can you conclude about its convergence?",
      "options": [
        "Nothing yet; terms approaching 0 is necessary but not sufficient, as the harmonic series shows",
        "The series must converge, because vanishing terms force the partial sums to settle",
        "The series must diverge, because only nonzero limiting terms can produce a finite sum"
      ],
      "answer": 0,
      "explanation": "Terms going to zero is necessary but not enough, as the harmonic series still diverges. The tempting 'must converge' option fails because small individual terms can accumulate without bound."
    },
    {
      "question": "For the geometric series sum of a*r^n, what does the condition |r| < 1 guarantee?",
      "options": [
        "The series converges to the finite value a/(1 - r)",
        "The series diverges because each term is a fraction",
        "The partial sums oscillate forever without settling"
      ],
      "answer": 0,
      "explanation": "|r| < 1 makes the powers r^n vanish and the geometric sum settle at a/(1-r). The tempting 'fraction means diverge' option fails because fractional ratios are exactly what make many geometric series converge."
    },
    {
      "question": "The ratio test computes L = lim |a_(n+1)/a_n|. What does finding L < 1 tell you?",
      "options": [
        "The series converges absolutely, because terms eventually shrink by a factor below 1",
        "The series diverges, because the ratio is defined",
        "The test is inconclusive and you must switch to the integral test"
      ],
      "answer": 0,
      "explanation": "L < 1 in the ratio test means the tail eventually shrinks like a convergent geometric series. The tempting 'inconclusive' option fails because inconclusive happens at L = 1, not below 1."
    },
    {
      "question": "What does the radius of convergence R of a power series sum c_n (x - a)^n represent?",
      "options": [
        "The distance from the center a within which the series converges; outside it the series diverges",
        "The number of terms needed before the sum stabilizes",
        "The maximum value the series sum can reach"
      ],
      "answer": 0,
      "explanation": "The radius of convergence is the distance from the center where the power series behaves. The tempting 'number of terms' option fails because R locates x-values, not how long you compute."
    },
    {
      "question": "A Taylor series matches a function and its derivatives at a point a. Why can its partial sums still fail to track the function?",
      "options": [
        "The match only holds inside the radius of convergence; beyond that radius the polynomial diverges from the true value",
        "Taylor series are approximations and are always wrong by a fixed percentage",
        "The derivatives stop existing once you add enough terms"
      ],
      "answer": 0,
      "explanation": "Matching derivatives at a point controls behavior only inside the radius of convergence. The tempting 'fixed percentage wrong' option fails because Taylor error depends on the point, degree, and convergence domain."
    },
    {
      "question": "Why does rearranging the terms of a conditionally convergent series change its sum?",
      "options": [
        "Its convergence depends on the cancellation order between positive and negative terms, so reordering shifts how much mass accumulates before it settles",
        "Rearrangement adds extra terms that were not in the original series",
        "It does not; the sum of any convergent series is fixed regardless of order"
      ],
      "answer": 0,
      "explanation": "Conditional convergence relies on cancellation order, so rearranging changes how positive and negative mass accumulates. The tempting 'sum is fixed for any convergent series' option fails because that property requires absolute convergence."
    }
  ],
  "07-linear-algebra": [
    {
      "question": "What does the product Ax compute when x is a vector and A is a matrix?",
      "options": [
        "The dot product of A and x collapsed to a single number",
        "A weighted sum of the columns of A, with the entries of x as the weights",
        "The largest eigenvalue of A scaled by x"
      ],
      "answer": 1,
      "explanation": "Matrix-vector multiplication forms a linear combination of A's columns using entries of x as weights. The tempting 'dot product collapsed to one number' option fails because Ax is a vector, not a scalar dot product."
    },
    {
      "question": "The system Ax = b has a solution only when which condition holds?",
      "options": [
        "b lies in the span of the columns of A",
        "A is a square matrix",
        "Every entry of b is nonzero"
      ],
      "answer": 0,
      "explanation": "Ax = b is solvable exactly when b is in the column span of A. The tempting 'A is square' option fails because square matrices can be singular and rectangular systems can still be consistent."
    },
    {
      "question": "If you replace one column of A with a copy of another column, what happens?",
      "options": [
        "The rank rises because there are now more matching directions",
        "Nothing changes, since the matrix still has the same size",
        "The rank drops, so some targets b become unreachable and others gain infinitely many solutions"
      ],
      "answer": 2,
      "explanation": "Copying a column removes an independent direction, lowering rank and changing solution behavior. The tempting 'nothing changes' option fails because size can stay fixed while column independence collapses."
    },
    {
      "question": "What does an eigenvalue λ of A tell you about its eigenvector v?",
      "options": [
        "The map A sends v to the zero vector",
        "The map A only scales v by the factor λ, leaving its direction fixed",
        "The vector v rotates by an angle of λ degrees"
      ],
      "answer": 1,
      "explanation": "An eigenvector is a direction that A scales by lambda without turning it off its line. The tempting 'zero vector' option fails because only lambda = 0 sends an eigenvector to zero."
    },
    {
      "question": "During row reduction of [A | b], a pivot appears in the b column but not in A. What does this mean?",
      "options": [
        "The system has no solution",
        "The system has exactly one solution",
        "The system has infinitely many solutions"
      ],
      "answer": 0,
      "explanation": "A pivot in the augmented b column creates an equation like 0 = 1, so the system is inconsistent. The tempting 'exactly one solution' option fails because uniqueness requires pivots in variables, not contradiction."
    },
    {
      "question": "Why does a free (non-pivot) column in A produce infinitely many solutions to Ax = b?",
      "options": [
        "Because b must then equal the zero vector",
        "Because the unknown for that column can take any value while the system stays satisfied",
        "Because the matrix becomes its own inverse"
      ],
      "answer": 1,
      "explanation": "A free variable can vary while pivot equations adjust, producing infinitely many solutions. The tempting 'b must be zero' option fails because free columns depend on A's pivots, not on b being zero."
    },
    {
      "question": "What does the rank of A measure?",
      "options": [
        "The number of rows minus the number of columns",
        "The number of columns that point in independent directions",
        "The total of all entries in the matrix"
      ],
      "answer": 1,
      "explanation": "Rank counts independent column directions and therefore the dimension of the column space. The tempting 'rows minus columns' option fails because rank is not a size arithmetic formula."
    }
  ],
  "08-probability": [
    {
      "question": "Why is the expected value of one fair die 3.5 even though a die never lands on 3.5?",
      "options": [
        "Because 3.5 rounds to the most likely face, which is 4 on a fair die",
        "Because E[X] is a probability-weighted average of all six faces, not a value the die must show",
        "Because the die is biased toward its middle faces over many rolls"
      ],
      "answer": 1,
      "explanation": "Expected value is a long-run weighted average, so it can fall between possible die faces. The tempting 'rounds to 4' option fails because expectation is not the most likely outcome."
    },
    {
      "question": "You count the sum of two fair dice and treat the 11 possible sums (2 through 12) as equally likely. Why does this give the wrong probability for rolling a 7?",
      "options": [
        "The sums are equally likely, so the error comes from miscounting the total",
        "Each sum maps to a different number of equally likely outcome pairs, so 7 has six pairs while 2 has only one",
        "Two dice cannot produce 11 distinct sums, so the sample space is invalid"
      ],
      "answer": 1,
      "explanation": "Two dice outcomes are equally likely as ordered pairs, but sums have different numbers of pairs. The tempting 'sums are equally likely' option fails because 7 has six pairs and 2 has one."
    },
    {
      "question": "When does the shortcut P(A) = |A| / |S| correctly give a probability?",
      "options": [
        "Whenever the sample space is finite, regardless of outcome weights",
        "Only when every outcome in the sample space is equally likely",
        "Only when the event A contains exactly one outcome"
      ],
      "answer": 1,
      "explanation": "Counting favorable over total works only when all outcomes in S have equal probability. The tempting 'finite is enough' option fails because finite weighted sample spaces still need probabilities."
    },
    {
      "question": "A study group draws 2 names from 5 to present. Why is the count C(5,2) = 10 rather than 5 x 4 = 20?",
      "options": [
        "Because drawing two names always excludes the empty selection, removing 10 cases",
        "Because order does not matter, so each unordered pair is counted twice in 20 and must be divided by 2!",
        "Because one of the five students is fixed as the first presenter"
      ],
      "answer": 1,
      "explanation": "Choosing 2 presenters ignores order, so the ordered count 5 x 4 double-counts each pair. The tempting 'empty selection' option fails because the error is pair order, not missing no-choice cases."
    },
    {
      "question": "Linearity of expectation states E[X + Y] = E[X] + E[Y]. What makes it especially useful?",
      "options": [
        "It only holds when X and Y are independent, so it confirms independence",
        "It holds even when X and Y are dependent, letting you split a hard average into simple ones",
        "It guarantees the variance also adds, simplifying spread calculations"
      ],
      "answer": 1,
      "explanation": "Linearity of expectation adds averages even when variables depend on each other. The tempting 'only independent' option fails because independence is needed for multiplying expectations, not adding them."
    },
    {
      "question": "A raffle sells 200 tickets for one $50 prize. You add a second identical $50 prize without selling more tickets. What happens to one ticket's expected value?",
      "options": [
        "It stays at $0.25 because the number of tickets is unchanged",
        "It doubles to $0.50 because the same outcomes now carry twice the prize mass",
        "It falls because two prizes split the same value across more winners"
      ],
      "answer": 1,
      "explanation": "A second $50 prize doubles the total prize value attached to the same 200 tickets, so EV doubles. The tempting 'number of tickets unchanged' option fails because expected value also depends on payoff size."
    },
    {
      "question": "What does it mean operationally that a punch card giving every 10th meal free has expected payoff (1/10) of a $9 meal per swipe?",
      "options": [
        "Every swipe returns exactly $0.90 of free food",
        "Over many swipes the average value earned per swipe approaches $0.90, though any single swipe earns $0 or $9",
        "After 10 swipes you are guaranteed exactly one free meal worth $9"
      ],
      "answer": 1,
      "explanation": "The punch card payoff is an average over many swipes, with most swipes earning 0 and every tenth earning $9. The tempting 'every swipe returns exactly $0.90' option fails by confusing average value with each outcome."
    }
  ],
  "i0-real-analysis": [
    {
      "question": "Why does the completeness axiom, rather than the ordered-field axioms, distinguish the real numbers from the rationals?",
      "options": [
        "Because only the reals are closed under addition and multiplication, while the rationals are not",
        "Because every nonempty set bounded above has a supremum in the reals, but a bounded set of rationals can have its least upper bound fall outside the rationals",
        "Because the reals are countable and the rationals are uncountable, so limits behave differently"
      ],
      "answer": 1,
      "explanation": "Completeness distinguishes the reals because bounded nonempty sets have least upper bounds inside R. The tempting closure option fails because rationals are closed under addition and multiplication too."
    },
    {
      "question": "The open interval (0, 1) has supremum 1 but no maximum. What does this show about the supremum?",
      "options": [
        "The supremum need not be an element of the set it bounds; a maximum exists only when the supremum is itself a member",
        "The supremum is undefined whenever the bounding value lies outside the set",
        "The supremum and maximum always coincide, so (0,1) must actually contain 1"
      ],
      "answer": 0,
      "explanation": "A supremum can sit outside the set, while a maximum must be attained by a set element. The tempting 'undefined outside the set' option fails because upper bounds need not belong to the set."
    },
    {
      "question": "A sequence is Cauchy when its terms eventually stay within any chosen ε of each other. Why does a Cauchy sequence converge in ℝ but possibly not in ℚ?",
      "options": [
        "Because ℚ is not closed under multiplication, so products of terms escape the set",
        "Because completeness in ℝ guarantees the limit exists, while in ℚ the limit (such as √2) can fall in a gap with no rational number there",
        "Because Cauchy sequences in ℚ are never bounded, so no limit can form"
      ],
      "answer": 1,
      "explanation": "In R, completeness turns Cauchy behavior into an actual limit, while Q can have gaps such as sqrt(2). The tempting 'Q not closed under multiplication' option fails because rational products stay rational."
    },
    {
      "question": "What does the Cauchy condition let you prove that the standard ε-N definition of a limit does not?",
      "options": [
        "That a sequence converges without naming or knowing its limit in advance",
        "That every bounded sequence converges to its supremum",
        "That a sequence is monotone increasing"
      ],
      "answer": 0,
      "explanation": "The Cauchy condition proves convergence by comparing tail terms to each other without naming the limit. The tempting 'bounded sequence converges' option fails because bounded oscillating sequences need not converge."
    },
    {
      "question": "Why does a bounded monotone increasing sequence converge to the supremum of its term set?",
      "options": [
        "Because monotone sequences are always Cauchy regardless of any bound",
        "Because the terms rise yet stay below the least upper bound, so they crowd arbitrarily close to it, and completeness provides that bound as the limit",
        "Because boundedness alone forces any sequence to converge"
      ],
      "answer": 1,
      "explanation": "A bounded increasing sequence presses against its least upper bound, and completeness supplies that bound as the limit. The tempting 'monotone regardless of bound' option fails because unbounded monotone sequences diverge."
    },
    {
      "question": "The extreme value theorem says a continuous function on [a, b] attains a maximum and minimum. Which property of [a, b] makes this work, and what fails on (0, 1)?",
      "options": [
        "Continuity of the interval; (0,1) is discontinuous so the theorem cannot apply",
        "Closedness and boundedness (compactness); (0,1) is not closed, so a continuous function like 1/x can grow without attaining a maximum",
        "Density of the interval; (0,1) is too dense for the function to reach an extreme"
      ],
      "answer": 1,
      "explanation": "The extreme value theorem needs closedness and boundedness, so endpoints and compactness matter. The tempting 'continuity of the interval' option fails because intervals are sets, not continuous functions."
    },
    {
      "question": "In the sequence 1, 1.4, 1.41, 1.414, ... of decimal truncations of √2, what changes when you restrict the construction from ℝ to ℚ?",
      "options": [
        "The sequence stops being Cauchy because the rationals are too sparse",
        "The sequence stays Cauchy but loses its limit, since √2 leaves the rationals and completeness fails",
        "The supremum becomes 2 instead of √2 because rationals round upward"
      ],
      "answer": 1,
      "explanation": "The decimal truncations remain rational and Cauchy, but their limit sqrt(2) lies outside Q. The tempting 'too sparse' option fails because rationals can approximate sqrt(2) arbitrarily closely."
    }
  ],
  "i1-linear-algebra-deep": [
    {
      "question": "A 3x3 matrix has one row equal to the sum of the other two. What is its rank and why?",
      "options": [
        "Rank 3, because the matrix has three rows",
        "Rank 2, because only two rows are independent and the third adds no new direction",
        "Rank 1, because all rows describe the same data"
      ],
      "answer": 1,
      "explanation": "If one row is the sum of the other two, only two row directions are independent, so rank is 2. The tempting 'rank 3 because three rows' option fails because rank counts independence, not row count."
    },
    {
      "question": "Why must a singular (zero-determinant) square matrix have 0 as one of its eigenvalues?",
      "options": [
        "The determinant equals the product of the eigenvalues, so if it is 0, at least one eigenvalue is 0",
        "Singular matrices have no eigenvalues, so 0 is used as a placeholder",
        "The trace of a singular matrix is always 0, which forces a 0 eigenvalue"
      ],
      "answer": 0,
      "explanation": "The determinant of a square matrix equals the product of eigenvalues, so determinant 0 forces a zero factor. The tempting 'no eigenvalues' option fails because singular matrices can still have eigenvalues."
    },
    {
      "question": "What does the eigenvalue equation A v = lambda v pick out about the direction v?",
      "options": [
        "A direction that A rotates by 90 degrees",
        "A direction that A only scales, by the factor lambda, without changing its line",
        "A direction that A maps to the zero vector"
      ],
      "answer": 1,
      "explanation": "Av = lambda v identifies directions that keep their line and only scale. The tempting 'rotates by 90 degrees' option fails because rotation changes the direction instead of preserving the eigenline."
    },
    {
      "question": "The matrix [[2,1],[0,2]] has eigenvalue 2 repeated but only one eigenvector direction. Why can it not be diagonalized?",
      "options": [
        "Its determinant is zero, so no inverse P exists",
        "Diagonalization needs a full basis of independent eigenvectors, and this defective matrix has too few",
        "Its eigenvalues are not distinct, and only distinct eigenvalues allow any decomposition"
      ],
      "answer": 1,
      "explanation": "Diagonalization needs enough independent eigenvectors to form P, and this matrix has only one eigenvector direction. The tempting determinant option fails because [[2,1],[0,2]] has determinant 4, not zero."
    },
    {
      "question": "A vector x is projected onto a subspace, leaving a remainder r = x minus the projection. What is true of r?",
      "options": [
        "r is parallel to the subspace and has zero length",
        "r is orthogonal to every vector in the subspace",
        "r equals the projection, since the split is symmetric"
      ],
      "answer": 1,
      "explanation": "Projection splits x into subspace part plus an orthogonal residual, so r is perpendicular to the subspace. The tempting 'parallel with zero length' option fails except when x already lies in the subspace."
    },
    {
      "question": "A 3x3 matrix has eigenvalues 5, 4, and 0.001. What does the tiny eigenvalue tell you about its rank and invertibility?",
      "options": [
        "The rank drops to 2 and the matrix is singular",
        "The rank is still 3 and the matrix inverts, but it inverts badly because one direction barely survives",
        "The matrix cannot be diagonalized because one eigenvalue is near zero"
      ],
      "answer": 1,
      "explanation": "A tiny nonzero eigenvalue keeps rank 3 but makes inversion amplify that direction badly. The tempting 'rank drops to 2' option fails because rank drops only when an eigenvalue is exactly zero."
    },
    {
      "question": "In the diagonalization A = P D P-inverse, what do the matrices D and P hold?",
      "options": [
        "D holds the eigenvalues on its diagonal and P holds the matching eigenvectors as columns",
        "D holds the eigenvectors and P holds the eigenvalues",
        "D holds the row-reduced form and P holds the pivots"
      ],
      "answer": 0,
      "explanation": "D stores eigenvalues and P stores the corresponding eigenvectors as columns, changing into an eigenbasis. The tempting 'D holds eigenvectors' option fails because a diagonal matrix holds scalar stretch factors."
    }
  ],
  "i2-multivariable": [
    {
      "question": "Why is the gradient ∇f perpendicular to a level curve of f?",
      "options": [
        "Along a level curve the value of f does not change, so the directional derivative ∇f·u is zero there, which forces u to be perpendicular to ∇f",
        "Because the gradient always points toward the origin, and level curves are centered on the origin",
        "Because partial derivatives are computed by holding the other variable fixed, which rotates the vector by 90 degrees"
      ],
      "answer": 0,
      "explanation": "Along a level curve f stays constant, so every tangent direction has dot product zero with the gradient. The tempting 'points toward the origin' option fails because gradients depend on f, not on the origin."
    },
    {
      "question": "The directional derivative of f in a unit direction u equals ∇f·u. In which direction is it largest?",
      "options": [
        "In the direction opposite to ∇f, since that minimizes the dot product",
        "In any direction along a level curve, where the surface is flat",
        "In the direction of ∇f itself, because the dot product peaks when u aligns with ∇f"
      ],
      "answer": 2,
      "explanation": "The dot product with a unit vector is largest when the vector aligns with the gradient. The tempting 'opposite direction' option fails because that gives the most negative directional derivative."
    },
    {
      "question": "What does the determinant of the Jacobian represent in a change of variables?",
      "options": [
        "The factor by which an area or volume element is stretched or shrunk under the map",
        "The average of all the partial derivatives in the matrix",
        "The slope of the function in the steepest direction"
      ],
      "answer": 0,
      "explanation": "The Jacobian determinant measures local area or volume scaling under the coordinate map. The tempting 'average of partial derivatives' option fails because determinant captures combined stretching and orientation, not an average slope."
    },
    {
      "question": "A point where ∇f = 0 is found. Why is that not enough to conclude it is a maximum?",
      "options": [
        "A zero gradient is impossible at a true maximum, so the point must be a minimum",
        "A zero gradient marks any flat spot, which could be a maximum, a minimum, or a saddle; the Hessian's sign decides which",
        "A zero gradient always indicates a saddle, never an extremum"
      ],
      "answer": 1,
      "explanation": "A zero gradient only marks a stationary point, and the Hessian decides max, min, or saddle behavior. The tempting 'zero gradient impossible at a maximum' option fails because many smooth maxima have zero gradient."
    },
    {
      "question": "For a constrained problem maximizing f subject to g(x,y)=c, the condition becomes ∇f = λ∇g. What does this condition express geometrically?",
      "options": [
        "The gradient of f is zero everywhere on the constraint curve",
        "At the optimum, the level curve of f is tangent to the constraint curve, so their gradients are parallel",
        "The constraint g must equal the function f at the optimum"
      ],
      "answer": 1,
      "explanation": "At a constrained optimum, the objective level curve is tangent to the constraint, making gradients parallel. The tempting 'gradient of f is zero everywhere' option fails because constrained optima often have nonzero gradients."
    },
    {
      "question": "Stokes' theorem equates a surface integral of curl to a line integral around the boundary. What breaks if the boundary orientation does not match the surface normal?",
      "options": [
        "The two integrals differ by a sign, because orientation fixes the direction of circulation relative to the normal",
        "Nothing changes, since orientation does not affect integrals",
        "The Jacobian determinant becomes undefined"
      ],
      "answer": 0,
      "explanation": "Orientation determines the sign linking curl flux to boundary circulation, so reversing it flips the sign. The tempting 'nothing changes' option fails because Stokes' theorem encodes directed circulation."
    },
    {
      "question": "For f(x,y)=x²+y² at the point (1,2), the gradient is (2,4). What does this vector tell you about the level circle x²+y²=5 through that point?",
      "options": [
        "It lies tangent to the circle, pointing along the direction of constant height",
        "It points outward, perpendicular to the circle, in the direction of steepest increase",
        "It points toward the center of the circle, the direction of steepest decrease scaled by the radius"
      ],
      "answer": 1,
      "explanation": "For x^2+y^2, the gradient (2,4) points outward normal to the level circle and toward steepest increase. The tempting 'tangent to the circle' option fails because tangent directions keep f constant."
    }
  ],
  "i3-differential-equations": [
    {
      "question": "In dy/dx = f(x, y), what does a single solution curve represent?",
      "options": [
        "The set of all points where f(x, y) equals zero",
        "A curve whose tangent slope at every point equals the prescribed f(x, y)",
        "The average of the slope values over the whole plane"
      ],
      "answer": 1,
      "explanation": "A solution curve follows the slope field, so its tangent slope equals f(x,y) at each point. The tempting 'where f equals zero' option fails because those are equilibrium or nullcline points, not whole solutions."
    },
    {
      "question": "Why does solving a first-order ODE require an initial condition such as y(x_0) = y_0?",
      "options": [
        "Integration introduces a constant C, and the condition selects one curve from the whole family",
        "The equation is otherwise unsolvable by any method",
        "Without it the slope field has no defined arrows"
      ],
      "answer": 0,
      "explanation": "A first-order integration produces a constant C, and the initial condition selects one member of the family. The tempting 'otherwise unsolvable' option fails because general families can be solved without choosing one curve."
    },
    {
      "question": "For the cooling law dT/dt = -k(T - 70) with k > 0, why is T = 70 a stable equilibrium?",
      "options": [
        "Because the rate is largest exactly at T = 70",
        "Because f(T) is negative above 70 and positive below it, so nearby solutions are pushed back toward 70",
        "Because the constant of integration forces T to equal 70"
      ],
      "answer": 1,
      "explanation": "Above 70 the derivative is negative and below 70 it is positive, so trajectories move back toward 70. The tempting 'rate largest at 70' option fails because the rate is zero at equilibrium."
    },
    {
      "question": "If you flip the cooling law to dT/dt = +k(T - 70) with k > 0, what happens to the equilibrium at 70?",
      "options": [
        "It stays attracting, just reached more slowly",
        "It turns into a repeller, so any gap from 70 grows over time",
        "It disappears because the slope is no longer zero there"
      ],
      "answer": 1,
      "explanation": "With +k(T-70), deviations from 70 grow because the sign pushes away on both sides. The tempting 'stays attracting' option fails because reversing the sign reverses stability."
    },
    {
      "question": "What does multiplying y' + p(x)y = q(x) by the integrating factor e^(∫p dx) accomplish?",
      "options": [
        "It makes the left side collapse to the derivative (μy)', so a single integration recovers y",
        "It removes the term q(x) from the equation",
        "It converts the equation into a separable form in x alone"
      ],
      "answer": 0,
      "explanation": "The integrating factor turns the left side into (mu y)', allowing direct integration. The tempting 'removes q(x)' option fails because q remains on the right side multiplied by the factor."
    },
    {
      "question": "Why might you reach for Euler's method or a phase-line argument on dy/dx = e^(-x^2)?",
      "options": [
        "Because the equation is nonlinear and unstable",
        "Because e^(-x^2) has no elementary antiderivative, so no closed-form solution exists",
        "Because the equation has no equilibrium points"
      ],
      "answer": 1,
      "explanation": "e^(-x^2) has no elementary antiderivative, so numerical or qualitative methods become useful. The tempting 'nonlinear and unstable' option fails because the equation y' = e^(-x^2) is not unstable in y."
    },
    {
      "question": "In logistic growth dN/dt = rN(1 - N/K), why does the headcount level off at K?",
      "options": [
        "Because r becomes negative once the room is half full",
        "Because the factor (1 - N/K) drives the rate to zero as N approaches K",
        "Because the initial condition forces N to stop at K"
      ],
      "answer": 1,
      "explanation": "As N approaches K, the factor 1 - N/K approaches zero and slows growth to a stop. The tempting 'r becomes negative' option fails because r is constant; the crowding factor changes."
    }
  ],
  "i4-abstract-algebra": [
    {
      "question": "Addition on the counting numbers {0,1,2,3,...} has an identity (0) but the set is not a group. Which axiom fails?",
      "options": [
        "Associativity, because order of grouping changes the sum",
        "Inverse, because positive numbers have no element that adds back to 0 inside the set",
        "Closure, because adding two counting numbers can leave the set"
      ],
      "answer": 1,
      "explanation": "Counting numbers lack additive inverses for positive elements, so the inverse axiom fails. The tempting associativity option fails because addition remains associative on counting numbers."
    },
    {
      "question": "Why is the clock {0,...,11} under addition mod 12 a group while a running tally count is not?",
      "options": [
        "The clock wraps around so every element has an exact reverse, making a + x = b solvable for any x",
        "The clock has fewer elements, and small sets are always groups",
        "The tally fails associativity while the clock satisfies it"
      ],
      "answer": 0,
      "explanation": "Modulo 12 wraps each clock value to an inverse, making equations solvable inside the set. The tempting 'small sets are always groups' option fails because finite size alone does not guarantee inverses."
    },
    {
      "question": "What does the kernel of a group homomorphism f: G → H represent?",
      "options": [
        "The set of elements of G that f maps to the identity of H, which forms a normal subgroup",
        "The image of f inside H",
        "The largest subgroup of H that f reaches"
      ],
      "answer": 0,
      "explanation": "The kernel is the preimage of the identity and forms the normal subgroup collapsed by the map. The tempting image option fails because the image lives in H, while the kernel lives in G."
    },
    {
      "question": "Matrix multiplication can have AB ≠ BA. What does this show about groups in general?",
      "options": [
        "Such matrices cannot form a group because the operation is undefined",
        "Groups need not be commutative; the axioms require associativity, not commutativity",
        "It violates the identity axiom, since I·A would differ from A·I"
      ],
      "answer": 1,
      "explanation": "Group axioms require associativity, identity, inverses, and closure, but not commutativity. The tempting 'operation is undefined' option fails because matrix multiplication is defined for compatible square matrices."
    },
    {
      "question": "For the map f(x) = x mod 2 from Z₄ to Z₂, the kernel is {0,2}. What does the first isomorphism theorem then tell you?",
      "options": [
        "Z₄ is isomorphic to Z₂ directly",
        "Z₄ divided by {0,2} is isomorphic to Z₂",
        "{0,2} is isomorphic to Z₄"
      ],
      "answer": 1,
      "explanation": "The theorem says G modulo the kernel is isomorphic to the image, here Z4/{0,2} is isomorphic to Z2. The tempting direct Z4 to Z2 option fails because the kernel identifies pairs first."
    },
    {
      "question": "Why must a subgroup be normal (gNg⁻¹ = N) before you can form the quotient group G/N?",
      "options": [
        "So the coset operation is well defined and the cosets themselves form a group",
        "Because only normal subgroups contain the identity element",
        "Because non-normal subgroups have no inverses"
      ],
      "answer": 0,
      "explanation": "Normality makes coset multiplication independent of representative choices, so G/N is well defined. The tempting 'only normal subgroups contain identity' option fails because every subgroup contains identity."
    },
    {
      "question": "A map that preserves addition between two structures need not preserve multiplication. What does this reveal about a homomorphism?",
      "options": [
        "A homomorphism preserves only the single operation it is defined for, not every operation on the set",
        "A homomorphism must preserve all operations or it is invalid",
        "Preserving addition automatically preserves multiplication in any ring"
      ],
      "answer": 0,
      "explanation": "A homomorphism preserves the operation named in its structure, such as addition for groups under addition. The tempting 'must preserve all operations' option fails because extra operations require a different structure, like rings."
    }
  ],
  "i5-discrete-math": [
    {
      "question": "Why must the sum of all vertex degrees in any graph be an even number?",
      "options": [
        "Because every edge contributes 1 to exactly two vertices' degrees, so it is counted twice in the sum.",
        "Because graphs always have an even number of vertices.",
        "Because each vertex must connect to at least two others."
      ],
      "answer": 0,
      "explanation": "Each edge touches two endpoints, so the degree sum counts every edge twice and is even. The tempting 'graphs always have even vertices' option fails because graphs may have any number of vertices."
    },
    {
      "question": "A tree on n vertices has exactly how many edges, and what does adding one more edge do?",
      "options": [
        "It has n edges, and adding one creates a second component.",
        "It has n-1 edges, and adding one edge creates exactly one cycle.",
        "It has 2n edges, and adding one leaves it a tree."
      ],
      "answer": 1,
      "explanation": "A tree on n vertices has n-1 edges, and one extra edge creates a unique cycle. The tempting 'n edges' option fails because n edges in a connected graph already forces a cycle."
    },
    {
      "question": "Two clubs' conflict graphs have the same number of edges, but one is a single odd cycle and the other is a path. What changes about the fewest time slots needed?",
      "options": [
        "Both need the same number of slots since edge counts match.",
        "The odd cycle needs 3 slots while the path needs only 2.",
        "The path needs more slots because it is longer."
      ],
      "answer": 1,
      "explanation": "An odd cycle cannot be 2-colored, while a path is bipartite and needs only 2 slots if it has edges. The tempting 'edge counts match' option fails because arrangement, not just count, controls coloring."
    },
    {
      "question": "What does it mean for a quantity to be an invariant in a puzzle of allowed moves?",
      "options": [
        "It is the value the puzzle is trying to reach.",
        "It is a quantity that never changes under any allowed move, so a goal with a different value is unreachable.",
        "It is the number of moves needed to solve the puzzle."
      ],
      "answer": 1,
      "explanation": "An invariant stays fixed under every allowed move, so a target with a different value is unreachable. The tempting 'number of moves needed' option fails because invariants block possibility, not measure route length."
    },
    {
      "question": "The recurrence a(n) = a(n-1) + a(n-2) defines a term by what?",
      "options": [
        "By a fixed closed formula independent of earlier terms.",
        "By reducing it to the sum of the two preceding terms, anchored by base cases.",
        "By multiplying the previous two terms together."
      ],
      "answer": 1,
      "explanation": "The recurrence defines a term from the two preceding terms plus base cases. The tempting 'closed formula independent of earlier terms' option fails because recurrence is explicitly dependent on earlier values."
    },
    {
      "question": "Why can a graph's chromatic number exceed what its edge count alone suggests?",
      "options": [
        "Because a clique on k vertices or an odd cycle forces a lower bound on colors regardless of total edges.",
        "Because more edges always mean fewer colors are needed.",
        "Because chromatic number depends only on the number of vertices."
      ],
      "answer": 0,
      "explanation": "Cliques and odd cycles impose color lower bounds that edge count alone misses. The tempting 'more edges fewer colors' option fails because adding conflicts cannot reduce the required colors."
    },
    {
      "question": "When you delete every edge from a scheduling conflict graph, how many time slots does it then require?",
      "options": [
        "Exactly 1, since with no conflicts all commitments can share one slot.",
        "One per vertex, since each commitment still needs its own slot.",
        "Two, because a graph always needs at least two colors."
      ],
      "answer": 0,
      "explanation": "With no edges, no commitments conflict, so one shared time slot colors every vertex. The tempting 'one per vertex' option fails because separate slots are only needed when edges forbid sharing."
    }
  ],
  "i6-statistics": [
    {
      "question": "Why does quadrupling the sample size from 30 to 120 only halve the standard error rather than quarter it?",
      "options": [
        "Because the standard error scales as s/√n, and √4 = 2, so the divisor doubles",
        "Because the standard deviation s also doubles, canceling part of the gain",
        "Because confidence intervals are capped and cannot shrink past half their width"
      ],
      "answer": 0,
      "explanation": "Standard error divides by sqrt(n), so quadrupling n doubles the divisor and halves the error. The tempting 's doubles' option fails because s estimates spread and need not double with sample size."
    },
    {
      "question": "What does a 95% confidence interval actually claim about the true mean μ?",
      "options": [
        "There is a 95% probability that μ lies inside this particular interval",
        "μ is fixed, and 95% of intervals built this way across many samples trap the true μ",
        "95% of the sample data points fall inside the interval"
      ],
      "answer": 1,
      "explanation": "The true mean is fixed; the 95% refers to the long-run capture rate of the interval method. The tempting '95% probability for this interval' option fails because the interval either contains mu or it does not."
    },
    {
      "question": "The estimator x̄ is called unbiased. What does that mean precisely?",
      "options": [
        "Every sample mean equals the true mean μ exactly",
        "The expected value of x̄ over all samples equals μ, even though any one sample misses",
        "The sample mean has zero variance once n is large enough"
      ],
      "answer": 1,
      "explanation": "Unbiased means the average of xbar over repeated samples equals mu, even though single samples miss. The tempting 'every sample equals mu' option fails because sampling variation remains."
    },
    {
      "question": "A test fails to reject the null that μ = 5 minutes. Why is it wrong to conclude μ equals 5?",
      "options": [
        "Failing to reject means the data lack precision to rule 5 out, not that 5 is correct",
        "The test always proves the null when t is below the cutoff",
        "A wider interval guarantees the null value is the true mean"
      ],
      "answer": 0,
      "explanation": "Failing to reject says the data did not rule out 5 with enough precision. The tempting 'test proves the null' option fails because hypothesis tests do not prove equality."
    },
    {
      "question": "The t-statistic is t = (x̄ − μ₀)/(s/√n). What does its value represent?",
      "options": [
        "The probability that the null hypothesis is true",
        "How many standard errors separate the sample mean from the claimed value",
        "The raw gap in original units between x̄ and μ₀"
      ],
      "answer": 1,
      "explanation": "The t-statistic measures the gap from the null in standard-error units. The tempting 'probability null is true' option fails because t is a scaled distance, not a posterior probability."
    },
    {
      "question": "Two studies report the same statistically significant result, but one used n = 50 and one used n = 50000. Why might significance mislead in the large study?",
      "options": [
        "Large samples invalidate the Central Limit Theorem",
        "A huge n shrinks the standard error so much that a tiny, unimportant effect still rejects the null",
        "Significance is impossible to reach with large samples"
      ],
      "answer": 1,
      "explanation": "Huge n can make the standard error tiny, so negligible effects become statistically significant. The tempting 'large samples invalidate CLT' option fails because large samples usually support normal approximations."
    },
    {
      "question": "Widening the confidence level from 90% to 99% does what to the interval, and why?",
      "options": [
        "Narrows it, because higher confidence demands a tighter estimate",
        "Widens it, because trapping the truth more often requires a larger multiplier z",
        "Leaves it unchanged, since the standard error does not depend on the confidence level"
      ],
      "answer": 1,
      "explanation": "Higher confidence needs a larger multiplier, so the interval widens to capture the truth more often. The tempting 'narrows it' option reverses the tradeoff between precision and confidence."
    }
  ],
  "i7-numerical-methods": [
    {
      "question": "Newton's method satisfies e_{n+1} ≈ C·e_n^2 near a simple root. What does this quadratic relation mean for the number of correct digits?",
      "options": [
        "The number of correct digits roughly doubles each step.",
        "The number of correct digits grows by a fixed amount each step.",
        "The digit count stays flat until the final step, then jumps."
      ],
      "answer": 0,
      "explanation": "Squaring a small error roughly doubles correct digits at each Newton step near a simple root. The tempting 'fixed amount' option fails because quadratic convergence is multiplicative in digits, not linear."
    },
    {
      "question": "Why does Newton's method slow to one correct digit per step at a double root where f'(x*) = 0?",
      "options": [
        "The update divides by a near-zero slope, which destroys the error-squaring behavior.",
        "Roundoff vanishes at double roots, so there is nothing left to converge to.",
        "The condition number drops to zero, freezing the iteration."
      ],
      "answer": 0,
      "explanation": "At a double root the derivative near the root is small, so the Newton correction loses the usual error-squaring behavior. The tempting 'roundoff vanishes' option fails because roundoff does not disappear at multiple roots."
    },
    {
      "question": "What is the difference between truncation error and roundoff error in an iterative method?",
      "options": [
        "Truncation comes from stopping the sequence early; roundoff comes from storing each value in finite precision.",
        "Truncation comes from finite precision; roundoff comes from stopping early.",
        "They are two names for the same finite-precision effect."
      ],
      "answer": 0,
      "explanation": "Truncation error comes from stopping an infinite or iterative process early, while roundoff comes from finite precision storage. The tempting reversed option fails by swapping the two error sources."
    },
    {
      "question": "A guess makes the residual f(x_n) nearly zero, yet x_n sits far from the true root. When does this happen?",
      "options": [
        "When the problem is ill-conditioned, so a large condition number κ lets small residuals hide large errors.",
        "Whenever the starting guess x0 is too close to the root.",
        "Only when truncation error has already been driven below roundoff."
      ],
      "answer": 0,
      "explanation": "Ill-conditioning lets a small residual correspond to a large error in x. The tempting 'starting too close' option fails because closeness to the root normally helps, not hides error."
    },
    {
      "question": "The condition number κ is a property of the problem, not the algorithm. What does that imply about adding more iterations to an ill-conditioned problem?",
      "options": [
        "Extra iterations cannot beat the accuracy limit that input noise amplified by κ already fixes.",
        "Extra iterations always recover full accuracy regardless of κ.",
        "A large κ means each iteration is twice as accurate as the last."
      ],
      "answer": 0,
      "explanation": "If kappa amplifies input noise, more iterations cannot recover accuracy beyond the problem's conditioning limit. The tempting 'always recover full accuracy' option fails because algorithms cannot beat corrupted data."
    },
    {
      "question": "Tightening the stopping tolerance from 0.01 to 0.000001 for a well-conditioned simple root costs only one or two extra Newton steps. Why so cheap?",
      "options": [
        "Each step roughly squares the error, so a few more steps add many digits at once.",
        "Newton's method ignores the tolerance until the very last step.",
        "A tighter tolerance reduces roundoff, which speeds every step."
      ],
      "answer": 0,
      "explanation": "Quadratic convergence adds many digits per step, so tightening tolerance costs few extra Newton updates. The tempting 'ignores tolerance' option fails because the stopping rule checks tolerance throughout."
    },
    {
      "question": "In the Newton update x_{n+1} = x_n - f(x_n)/f'(x_n), what role does f'(x_n) play?",
      "options": [
        "It uses the local slope to convert the residual into a correction toward the root.",
        "It measures the roundoff introduced at step n.",
        "It fixes the tolerance that decides when to stop."
      ],
      "answer": 0,
      "explanation": "f'(x_n) is the local slope that converts the residual f(x_n) into a horizontal correction. The tempting 'measures roundoff' option fails because roundoff is a numerical error, not the derivative's role."
    }
  ],
  "i8-optimization": [
    {
      "question": "Why does the Lagrange condition require the objective gradient to be parallel to the constraint gradient, ∇f = λ∇g, at a constrained optimum?",
      "options": [
        "Because any component of ∇f along the constraint surface would let you descend while staying feasible, so at the optimum ∇f can only point straight off the surface, the direction of ∇g.",
        "Because the constraint forces f and g to take equal values at the optimum.",
        "Because λ must equal 1 for the gradients to be defined."
      ],
      "answer": 0,
      "explanation": "At a constrained optimum, any feasible tangential component of the objective gradient would allow improvement, so only the normal component remains. The tempting 'f and g equal values' option fails because constraints restrict points, not objective equality."
    },
    {
      "question": "For a convex objective f over a convex feasible set, what does finding a single stationary point (∇f = 0, or the Lagrange condition) guarantee?",
      "options": [
        "That you have found the global minimum, since a convex function has no local minimum that is not also global.",
        "That you have found one of several local minima and must restart to find others.",
        "That the point is a saddle rather than a minimum."
      ],
      "answer": 0,
      "explanation": "Convexity rules out non-global local minima, so one stationary feasible point is globally minimal. The tempting 'several local minima' option fails because that is the non-convex danger."
    },
    {
      "question": "In a budget-constrained problem g(x) = c, what does the Lagrange multiplier λ measure at the optimum?",
      "options": [
        "The marginal change in the optimal objective value when the budget c is relaxed by one unit.",
        "The total amount of budget left unspent at the optimum.",
        "The number of constraints that are active."
      ],
      "answer": 0,
      "explanation": "The multiplier gives the shadow price: how the best objective value changes when the budget c loosens. The tempting 'budget left unspent' option fails because active equality constraints use the specified budget."
    },
    {
      "question": "You minimize f(x, y) = x² + y² subject to x + y = 1 and find x = y = 0.5. What changes if you instead require x + y = 2?",
      "options": [
        "The optimum moves to x = y = 1 and the minimum value rises, because the constraint line is pushed farther from the origin.",
        "Nothing changes, because the objective is unchanged.",
        "The problem becomes infeasible, because x + y can equal at most 1."
      ],
      "answer": 0,
      "explanation": "Changing x+y from 1 to 2 moves the closest feasible point to the origin from (0.5,0.5) to (1,1), increasing value. The tempting 'nothing changes' option fails because the feasible set moved."
    },
    {
      "question": "Gradient descent on a non-convex objective lands in different points depending on the starting position. Why does this not happen for a convex objective?",
      "options": [
        "A convex objective has a single basin, so every downhill path reaches the same global minimum regardless of where it starts.",
        "Gradient descent ignores the starting point on convex functions and jumps directly to the answer.",
        "Convex objectives have no gradient, so descent cannot move."
      ],
      "answer": 0,
      "explanation": "A convex objective has no separate downhill basins, so starts lead to the same global minimum under suitable descent. The tempting 'jumps directly' option fails because descent still iterates from the start."
    },
    {
      "question": "A point satisfies ∇f = 0 but a small step in one direction lowers f and a step in another raises it. What is this point, and why is ∇f = 0 not enough to call it a minimum?",
      "options": [
        "It is a saddle point; ∇f = 0 only marks a stationary point, so a second-order (curvature) test is needed to confirm a minimum.",
        "It is the global minimum, because ∇f = 0 always means a minimum.",
        "It is infeasible, because minima cannot have a zero gradient."
      ],
      "answer": 0,
      "explanation": "A saddle has zero gradient but mixed curvature, so some directions lower the function and others raise it. The tempting 'zero gradient always minimum' option fails because stationarity alone ignores curvature."
    },
    {
      "question": "Why does the Lagrangian L(x, λ) = f(x) - λ(g(x) - c) recover both optimality conditions when you set ∇L = 0?",
      "options": [
        "Differentiating in x gives ∇f = λ∇g, and differentiating in λ gives g(x) = c, so one stationarity condition encodes both the alignment and the feasibility requirement.",
        "Because L equals f whenever the constraint holds, so its gradient equals the gradient of f.",
        "Because λ cancels out, leaving only ∇f = 0."
      ],
      "answer": 0,
      "explanation": "Setting gradient of L to zero gives both gradient alignment in x and feasibility from the lambda derivative. The tempting 'gradient equals gradient of f' option fails because the constraint term affects stationarity."
    }
  ],
  "a0-reading-playbook": [
    {
      "question": "Why must the lemma map of a paper be a directed acyclic graph rather than allowing cycles?",
      "options": [
        "Because a cycle would mean a result is ultimately used to prove itself, which is circular reasoning",
        "Because acyclic graphs are easier to draw than cyclic ones",
        "Because every paper has exactly one lemma per definition"
      ],
      "answer": 0,
      "explanation": "A cycle would make some result depend on itself through the proof chain, which is circular. The tempting 'easier to draw' option fails because acyclicity is a logical requirement, not a layout preference."
    },
    {
      "question": "In the lemma map, what does the main theorem correspond to?",
      "options": [
        "A source node with no incoming edges",
        "The unique sink that every reading path eventually reaches",
        "An isolated node disconnected from the lemmas"
      ],
      "answer": 1,
      "explanation": "The main theorem is the sink because all dependency paths feed into it and it supports no later theorem in the map. The tempting 'source node' option fails because sources are starting definitions or lemmas."
    },
    {
      "question": "What does a topological sort of the lemma map give you?",
      "options": [
        "A reading order in which no proof cites a result before you reach it",
        "The shortest proof of the main theorem",
        "The number of counterexamples in the paper"
      ],
      "answer": 0,
      "explanation": "A topological sort orders nodes so every cited result appears before the proof that uses it. The tempting 'shortest proof' option fails because sorting dependencies does not shorten arguments."
    },
    {
      "question": "You remove one hypothesis from a lemma and find a counterexample. What does this tell you about that hypothesis?",
      "options": [
        "It was decorative and can be deleted from the lemma",
        "It was load-bearing, and every theorem downstream of that lemma inherits it",
        "It only affects the lemma and never the main theorem"
      ],
      "answer": 1,
      "explanation": "A counterexample after removing a hypothesis proves that hypothesis carries weight for the lemma and downstream results. The tempting 'decorative' option fails because the counterexample shows the conclusion can fail without it."
    },
    {
      "question": "A proof step feels unjustified because it uses a fact the author never cites. What is the most likely explanation before assuming the author erred?",
      "options": [
        "The paper is simply wrong and should be discarded",
        "There is a hidden edge: a standard fact used without naming it, which you must add to your map",
        "The lemma map must contain a cycle"
      ],
      "answer": 1,
      "explanation": "A missing standard fact is a hidden edge that must be added before judging the proof invalid. The tempting 'discard the paper' option fails because advanced papers often omit familiar dependencies."
    },
    {
      "question": "What does the longest path from a definition to the main theorem in the lemma map measure?",
      "options": [
        "The number of counterexamples needed",
        "The depth of the argument, how many chained results the theorem rests on",
        "The total page count of the paper"
      ],
      "answer": 1,
      "explanation": "The longest path measures argument depth, the number of chained dependencies feeding the theorem. The tempting 'counterexamples needed' option fails because depth tracks proof structure, not disproof tests."
    },
    {
      "question": "For a single self-contained theorem proved with no lemmas, what should its lemma map look like?",
      "options": [
        "A single node with depth zero and a trivial reading order",
        "A cycle of two nodes",
        "An empty graph with no nodes"
      ],
      "answer": 0,
      "explanation": "A theorem with no lemmas is one node, no edges, and depth zero. The tempting 'empty graph' option fails because the theorem itself must still appear as a node."
    }
  ],
  "a1-topology-measure": [
    {
      "question": "Why does a measure act on a sigma-algebra instead of on every subset of [0, 1]?",
      "options": [
        "Because some subsets admit no consistent length under countable additivity, so you restrict to a family where additivity holds",
        "Because sigma-algebras are smaller and faster to compute with",
        "Because only open sets can be assigned a length"
      ],
      "answer": 0,
      "explanation": "A measure needs a sigma-algebra because countable additivity cannot consistently assign length to every subset. The tempting 'smaller and faster' option fails because the restriction is about consistency, not computation speed."
    },
    {
      "question": "The rationals are dense in [0, 1] yet have Lebesgue measure 0. What does this show?",
      "options": [
        "That density (a topological size) and measure (a length) are independent properties",
        "That the rationals are actually a finite set",
        "That measure zero means the set is empty"
      ],
      "answer": 0,
      "explanation": "Dense topological spread and measure length are different notions, so rationals can be everywhere and still length zero. The tempting 'finite set' option fails because rationals in [0,1] are countably infinite."
    },
    {
      "question": "Covering the nth rational by an interval of width eps/2^n gives total width eps. Why does this prove the rationals have measure 0?",
      "options": [
        "Because the bound eps holds for every eps > 0, forcing the measure to 0",
        "Because 2^n grows faster than any measure",
        "Because the intervals overlap and cancel"
      ],
      "answer": 0,
      "explanation": "If the rationals can be covered with total width below every eps, their measure is forced to zero. The tempting '2^n grows faster' option fails because the key is arbitrary total cover width."
    },
    {
      "question": "What does countable additivity require that finite additivity does not?",
      "options": [
        "That the measure of a countable disjoint union equals the infinite sum of the pieces' measures",
        "That every set have finite measure",
        "That the union of any two sets be measurable"
      ],
      "answer": 0,
      "explanation": "Countable additivity extends finite additivity to infinitely many disjoint measurable pieces. The tempting 'every set finite measure' option fails because countable additivity can apply to infinite measures too."
    },
    {
      "question": "You replace Lebesgue measure with counting measure on [0, 1]. What happens to the open interval (0.2, 0.5)?",
      "options": [
        "Its measure becomes infinite, since the interval contains infinitely many points",
        "Its measure stays 0.3, since it is still an interval",
        "Its measure becomes 1, since it is a single connected set"
      ],
      "answer": 0,
      "explanation": "Counting measure counts points, so any nonempty interval in [0,1] has infinitely many points and infinite measure. The tempting 'stays 0.3' option fails because 0.3 is Lebesgue length, not point count."
    },
    {
      "question": "In a continuous probability model of exam scores, the event 'score exactly 0.834' has probability 0 yet some exact score always occurs. Why is this consistent?",
      "options": [
        "A measure-zero event can still occur; zero probability does not mean impossible for individual points of a continuum",
        "The model is wrong because probabilities must be positive",
        "The score is actually drawn from a finite set, so the 0 is an approximation"
      ],
      "answer": 0,
      "explanation": "In a continuum, each single exact point can have probability zero even though some point must occur. The tempting 'probabilities must be positive' option fails because countable intuition breaks for uncountable spaces."
    },
    {
      "question": "How does the Borel sigma-algebra depend on the topology?",
      "options": [
        "It is the smallest sigma-algebra containing every open set, so the open sets seed it",
        "It is unrelated; any sigma-algebra works with any topology",
        "It equals the set of all open sets exactly"
      ],
      "answer": 0,
      "explanation": "The Borel sigma-algebra is generated from open sets by sigma-algebra operations. The tempting 'equals open sets exactly' option fails because sigma-algebras also include complements and countable unions."
    }
  ],
  "a2-complex-analysis": [
    {
      "question": "Why does the residue theorem let a single contour integral equal a finite sum rather than requiring an integral over the whole interior?",
      "options": [
        "Because a holomorphic function integrates to zero around any loop enclosing no pole, so only the isolated singularities can contribute, and each adds its residue",
        "Because the area enclosed by the contour is always finite, which caps the integral at a finite number",
        "Because complex integrals are by definition discrete sums over lattice points inside the curve"
      ],
      "answer": 0,
      "explanation": "Holomorphic parts contribute zero around pole-free loops, so the contour integral reduces to residues at isolated singularities. The tempting 'finite area caps it' option fails because area size does not determine contour integrals."
    },
    {
      "question": "What does the residue Res(f, z₀) actually measure at an isolated singularity?",
      "options": [
        "The value of f at z₀, which is finite for every singularity",
        "The coefficient of the 1/(z−z₀) term in the Laurent series of f about z₀",
        "The slope of f along the real axis as z approaches z₀"
      ],
      "answer": 1,
      "explanation": "The residue is the Laurent coefficient of 1/(z-z0), the term that survives contour integration. The tempting 'value at z0' option fails because isolated singularities may have no finite value there."
    },
    {
      "question": "You shrink a contour so a pole that was inside now lies outside it. How does the integral change?",
      "options": [
        "It is unchanged, because the function still has the same poles in the plane",
        "It doubles, because moving a pole outside reflects its residue",
        "It drops by exactly 2πi times that pole's residue, since the pole's winding number falls from 1 to 0"
      ],
      "answer": 2,
      "explanation": "Moving a pole outside changes its winding number from 1 to 0, subtracting 2pi i times its residue. The tempting 'unchanged' option fails because contour membership of poles controls the residue sum."
    },
    {
      "question": "Why does the method fail for f(z) = conjugate of z (z̄)?",
      "options": [
        "Because z̄ has infinitely many poles, so no finite residue sum exists",
        "Because z̄ violates the Cauchy-Riemann equations everywhere, so it is not holomorphic and Cauchy's theorem does not apply",
        "Because z̄ grows too fast on the closing arc for the integral to converge"
      ],
      "answer": 1,
      "explanation": "The conjugate function violates Cauchy-Riemann equations, so Cauchy's theorem and residue machinery do not apply. The tempting 'infinitely many poles' option fails because zbar has no isolated pole structure."
    },
    {
      "question": "When you evaluate ∫ dx/(1+x²) over the real line by closing the contour in the upper half-plane, why do you keep only the pole at z = +i and not z = −i?",
      "options": [
        "Because the upper-half-plane semicircle encloses only the pole with positive imaginary part",
        "Because the residue at z = −i is zero",
        "Because poles below the real axis are not singularities of the function"
      ],
      "answer": 0,
      "explanation": "The upper semicircle encloses +i and excludes -i, so only +i contributes. The tempting 'residue at -i is zero' option fails because -i has a nonzero residue but lies outside the contour."
    },
    {
      "question": "Why must you check the decay of the integrand on the large closing arc before discarding it?",
      "options": [
        "Because the arc always contributes exactly half the final answer regardless of decay",
        "Because if the arc's contribution does not vanish as its radius grows, the contour integral no longer equals the original real integral",
        "Because the arc determines which poles count as inside the contour"
      ],
      "answer": 1,
      "explanation": "The closing arc must vanish for the contour integral to equal the real-line integral. The tempting 'arc contributes half' option fails because arc contribution depends on decay, not a fixed fraction."
    },
    {
      "question": "Why does the residue theorem mislead when the integrand has a branch point, such as in √z or log z?",
      "options": [
        "Because branch points have infinite residues that overwhelm the sum",
        "Because the theorem counts only isolated poles, while a branch cut makes the function multi-valued and requires deforming the contour around the cut",
        "Because branch points always sit exactly on the contour and cancel"
      ],
      "answer": 1,
      "explanation": "Branch points make the function multi-valued and require branch cuts, while the residue theorem counts isolated poles. The tempting 'infinite residues' option fails because branch points are not poles with residues."
    }
  ],
  "a3-stochastic-processes": [
    {
      "question": "What does the Markov property let you discard when modeling X_{t+1}?",
      "options": [
        "The current state X_t",
        "The entire history before the current state",
        "The transition matrix P"
      ],
      "answer": 1,
      "explanation": "The Markov property says the current state contains all information needed for the next-step distribution. The tempting 'current state' option fails because X_t is exactly what the model keeps."
    },
    {
      "question": "Why must each row of a transition matrix P sum to 1?",
      "options": [
        "Because from a given current state, the probabilities of all next states form a complete distribution",
        "Because P must be symmetric",
        "Because the stationary distribution requires it"
      ],
      "answer": 0,
      "explanation": "Each row conditions on one current state, so its next-state probabilities must form a full distribution summing to 1. The tempting 'symmetric' option fails because many valid chains are not symmetric."
    },
    {
      "question": "A stationary distribution pi satisfies which equation?",
      "options": [
        "P pi = 0",
        "pi P = pi with pi summing to 1",
        "pi = P^t for large t"
      ],
      "answer": 1,
      "explanation": "A stationary row distribution remains unchanged after one transition, so pi P = pi and its entries sum to 1. The tempting 'P pi = 0' option fails because that is not the stationarity equation for row vectors."
    },
    {
      "question": "A chain strictly alternates between two states. It has a valid stationary pi, yet mu_t never settles. Which condition does it fail?",
      "options": [
        "Irreducibility",
        "Aperiodicity",
        "Row sums equal to 1"
      ],
      "answer": 1,
      "explanation": "Strict alternation has period 2, so the distribution oscillates even if a stationary distribution exists. The tempting 'irreducibility' option fails because two alternating states can still communicate."
    },
    {
      "question": "You raise every stay-probability in P toward 1. What happens to the chain's mixing?",
      "options": [
        "The chain mixes faster and forgets its start sooner",
        "The chain lingers in each state, so it takes longer to forget the starting state",
        "The stationary distribution stops existing"
      ],
      "answer": 1,
      "explanation": "Higher stay probabilities make the chain linger, slowing the loss of memory of the starting state. The tempting 'mixes faster' option fails because stickiness delays movement across states."
    },
    {
      "question": "What defines a martingale, as distinct from a generic Markov chain?",
      "options": [
        "E[X_{t+1} | history] = X_t, so the expected next value equals the current value",
        "Each row of its transition matrix is uniform",
        "It always converges to a single absorbing state"
      ],
      "answer": 0,
      "explanation": "A martingale preserves the current value in conditional expectation given the history. The tempting 'uniform transition rows' option fails because martingales are about expected value, not equal next-state probabilities."
    },
    {
      "question": "For an irreducible aperiodic chain, what does mu_0 P^t converge to as t grows?",
      "options": [
        "The starting distribution mu_0",
        "The uniform distribution over all states",
        "The stationary distribution pi, regardless of the start"
      ],
      "answer": 2,
      "explanation": "Irreducible aperiodic finite chains converge to the stationary distribution regardless of initial distribution. The tempting 'uniform distribution' option fails because stationarity need not be uniform."
    }
  ],
  "a4-geometry": [
    {
      "question": "Why do the symmetries of a square form a group rather than just a list of transformations?",
      "options": [
        "Because composing any two symmetries yields another symmetry, the identity is included, and every move has an inverse that undoes it",
        "Because there are exactly eight of them, and eight is a power of two",
        "Because each symmetry preserves the area of the square"
      ],
      "answer": 0,
      "explanation": "The square symmetries satisfy closure, identity, and inverses under composition, so they form a group. The tempting 'exactly eight' option fails because group structure depends on operation axioms, not the number eight."
    },
    {
      "question": "A regular pentagon has 5 sides. What is the order of its symmetry group, and why?",
      "options": [
        "5, because the group order equals the number of sides",
        "10, because each of the 5 rotations pairs with a reflection, giving 2n elements",
        "25, because every side can map to every other side independently"
      ],
      "answer": 1,
      "explanation": "A regular n-gon has n rotations and n reflections, so a pentagon has 10 symmetries. The tempting '5 because sides' option fails because it counts rotations but misses reflections."
    },
    {
      "question": "You stretch a square into a non-square rectangle. What happens to its symmetry group?",
      "options": [
        "It stays order 8, since a rectangle still has four corners",
        "It grows, because the rectangle gains new reflection axes",
        "It drops from order 8 to order 4, because two rotations and two reflections no longer land the shape on itself"
      ],
      "answer": 2,
      "explanation": "Stretching to a non-square rectangle removes the 90 and 270 degree rotations and diagonal reflections, leaving 4 symmetries. The tempting 'still four corners' option fails because corners alone do not preserve distances and angles."
    },
    {
      "question": "In D4, what does the relation srs = r^-1 (where r is a 90-degree rotation and s a reflection) tell you?",
      "options": [
        "That reflecting, rotating, then reflecting again is equivalent to rotating the opposite way, which fixes the full multiplication table",
        "That r and s commute, so the group is abelian",
        "That s and r are the same transformation written two ways"
      ],
      "answer": 0,
      "explanation": "The relation says conjugating a rotation by a reflection reverses rotation direction, a key rule in D4. The tempting 'r and s commute' option fails because srs = r^-1 shows order matters."
    },
    {
      "question": "What does it mean to say the side lengths and angles of the square are invariants of its symmetry group?",
      "options": [
        "That the symmetries can change them only by a fixed scale factor",
        "That every transformation in the group leaves those quantities unchanged, which is what lets the shape land on itself",
        "That the invariants count how many symmetries the square has"
      ],
      "answer": 1,
      "explanation": "Invariants are quantities every allowed symmetry preserves, such as side lengths and angles of the square. The tempting 'fixed scale factor' option fails because square symmetries do not scale the object."
    },
    {
      "question": "Why do the four rotations of a square form a subgroup, while the four reflections alone do not?",
      "options": [
        "Because rotations preserve orientation but reflections do not",
        "Because composing two reflections gives a rotation, which is not among the reflections, so the reflections are not closed under composition",
        "Because there are fewer reflections than rotations"
      ],
      "answer": 1,
      "explanation": "Rotations are closed under composition, while two reflections can compose to a rotation outside the reflection-only set. The tempting 'rotations preserve orientation' option names a difference but not the subgroup axiom failure."
    },
    {
      "question": "A circle has infinitely many rotational symmetries, while a square has only four. What does this contrast reveal about symmetry groups?",
      "options": [
        "That the group order depends on how rigid and how rotationally fine the object is, so smoother shapes can have larger or even infinite groups",
        "That a circle is not a valid geometric object for group theory",
        "That every shape has the same symmetry group once you account for reflections"
      ],
      "answer": 0,
      "explanation": "A circle has continuously many rotations while a square has a finite rotational set, so group size reflects shape rigidity. The tempting 'circle invalid' option fails because circles are central examples of symmetry groups."
    }
  ],
  "a5-applied-modeling": [
    {
      "question": "In the model cups = a + b·temp fit to coffee-cart sales, what does the slope b mean?",
      "options": [
        "The number of cups sold when the temperature is zero degrees",
        "The change in cups sold for each one-degree rise in temperature",
        "The total cups sold across all the days you measured"
      ],
      "answer": 1,
      "explanation": "The slope b is the predicted change in cups for a one-degree change in temperature, with units attached. The tempting 'zero-degree cups' option is the intercept a, not the slope."
    },
    {
      "question": "Why does least squares minimize the sum of squared errors rather than the sum of plain errors?",
      "options": [
        "Squaring keeps positive and negative residuals from canceling and penalizes large misses more heavily",
        "Squaring makes the slope formula come out as a whole number",
        "Plain errors cannot be computed without knowing the true line in advance"
      ],
      "answer": 0,
      "explanation": "Squaring residuals prevents positive and negative misses from canceling and emphasizes large errors. The tempting 'whole number slope' option fails because least-squares slopes can be fractions or decimals."
    },
    {
      "question": "A linear model fits your weekday data tightly but predicts badly on the weekend. What does this reveal?",
      "options": [
        "The least-squares formula was applied incorrectly to the weekday data",
        "A tight fit on one range does not guarantee the assumed form holds outside that range",
        "Linear models can never be trusted for any prediction"
      ],
      "answer": 1,
      "explanation": "A model can fit the training range while failing when the situation changes, such as weekday to weekend. The tempting 'formula applied incorrectly' option fails because bad transfer can occur with correct fitting."
    },
    {
      "question": "You plot residuals against the input and see a clear U-shaped curve. What should you conclude?",
      "options": [
        "The data has no relationship worth modeling",
        "The fit is perfect because residuals exist at all",
        "The assumed linear form is wrong, and a curved form like a quadratic may fit better"
      ],
      "answer": 2,
      "explanation": "A U-shaped residual pattern shows the linear assumption missed curvature, so a quadratic may be needed. The tempting 'fit is perfect because residuals exist' option fails because patterned residuals diagnose model failure."
    },
    {
      "question": "In the cold-day electricity example, you switch the assumption from linear to quadratic in cold days and refit. Why does this change the prediction for a very cold month most?",
      "options": [
        "The quadratic term grows fastest at large input values, so it diverges from the line where cold days are highest",
        "A quadratic always predicts a lower bill than a line at every temperature",
        "Refitting changes only the intercept, which shifts every prediction equally"
      ],
      "answer": 0,
      "explanation": "A quadratic term grows fastest for large cold-day counts, so extreme-month predictions change most. The tempting 'always lower' option fails because a quadratic can lie above or below a line depending on coefficients."
    },
    {
      "question": "What is the purpose of a sensitivity check in modeling?",
      "options": [
        "To prove the model is correct by showing the fit cannot change",
        "To measure how much the prediction moves when one assumption or input shifts, revealing which choices control the answer",
        "To collect more data points until the residuals reach zero"
      ],
      "answer": 1,
      "explanation": "Sensitivity checks show which assumptions or inputs control the prediction by moving them one at a time. The tempting 'prove correct' option fails because sensitivity explores fragility, not truth."
    },
    {
      "question": "A model is described as a map that drops detail on purpose. What is the mathematical point of this metaphor?",
      "options": [
        "A model must include every variable to be accurate",
        "A good model deliberately ignores factors outside its assumptions so the relationship it does capture stays clear and usable",
        "Maps and models are unrelated, since maps cannot make predictions"
      ],
      "answer": 1,
      "explanation": "A useful model drops details outside its assumptions so the chosen relationship stays interpretable. The tempting 'include every variable' option fails because overfilled models can obscure the relationship and still be wrong."
    }
  ],
  "a6-final-project": [
    {
      "question": "Why does a single counterexample defeat a claim that twenty examples seemed to confirm?",
      "options": [
        "Because the claim asserts something for every case in its scope, so one violating case makes it false while confirming cases never make it certain.",
        "Because twenty examples is too small a sample to support any mathematical claim.",
        "Because counterexamples carry more statistical weight than ordinary examples."
      ],
      "answer": 0,
      "explanation": "A universal mathematical claim dies from one case inside its scope that violates it. The tempting 'twenty examples too small' option fails because confirming examples never prove a universal claim by count alone."
    },
    {
      "question": "In the project pipeline, what is the specific job of the defense stage?",
      "options": [
        "To restate the proposal in more formal symbols.",
        "To show the claim still follows when a stated condition is changed or removed, locating which assumption is load-bearing.",
        "To gather more confirming examples until the claim feels certain."
      ],
      "answer": 1,
      "explanation": "Defense stress-tests changed or removed conditions to find load-bearing assumptions. The tempting 'restate in symbols' option fails because formal restatement is preparation, not the defense test."
    },
    {
      "question": "A proof shows the three-person chore rotation is fair. What does that proof tell you about a four-person rotation?",
      "options": [
        "Nothing on its own, because the conclusion holds only inside the assumptions, and the four-person count must be redone.",
        "It is automatically fair too, since fairness proven once generalizes to any number of people.",
        "It is automatically unfair, because adding a person always breaks fairness."
      ],
      "answer": 0,
      "explanation": "A proof about three people says nothing about four unless the assumptions and counting argument are redone. The tempting 'automatically fair' option fails because generalization requires proof for the new case."
    },
    {
      "question": "What is the role of a definition among the project's primitives?",
      "options": [
        "It supplies the empirical data the argument summarizes.",
        "It fixes what a term means so that each step of the argument can appeal to it without ambiguity.",
        "It is the final claim the argument is trying to establish."
      ],
      "answer": 1,
      "explanation": "Definitions fix meanings so later proof steps can cite terms without ambiguity. The tempting 'empirical data' option fails because data may motivate a project but definitions control the argument."
    },
    {
      "question": "Removing one hypothesis from your proposal leaves the conclusion still true. What have you learned?",
      "options": [
        "The proof was invalid, since a valid proof uses every hypothesis.",
        "That hypothesis was not load-bearing for this claim and can be dropped without weakening it.",
        "The conclusion must have been false to begin with."
      ],
      "answer": 1,
      "explanation": "If the conclusion survives without a hypothesis, that hypothesis was not load-bearing for this claim. The tempting 'proof invalid' option fails because valid proofs can include unnecessary assumptions."
    },
    {
      "question": "Why can a proof be logically valid yet still fail as a final project?",
      "options": [
        "Because validity guarantees the steps follow but not that the definitions capture the claim you meant to prove.",
        "Because valid proofs are too short to count as projects.",
        "Because validity and truth are the same thing, so a valid proof can never fail."
      ],
      "answer": 0,
      "explanation": "Logical validity only checks that steps follow from definitions and assumptions, not that those definitions capture the intended project claim. The tempting 'validity and truth are the same' option fails by collapsing form and meaning."
    },
    {
      "question": "In the even-integers proof, why does writing an even number as 2k defend against the attack 'what about negative numbers?'",
      "options": [
        "Because k is restricted to positive integers, so negatives are excluded by design.",
        "Because k ranges over all integers, so 2k already covers negative even numbers without a separate case.",
        "Because negative numbers cannot be even, so the attack is irrelevant."
      ],
      "answer": 1,
      "explanation": "Writing n = 2k with k in all integers includes negative even numbers automatically. The tempting 'k restricted positive' option fails because that would exclude the very cases under attack."
    }
  ]
};
