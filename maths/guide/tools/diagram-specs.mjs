// Per-module diagram specifications consumed by tools/diagrams.mjs.
// Each entry supplies labels and values for one archetype; the engine owns all
// layout and coordinates. Generated from the course-quality-refresh transform.
export const SPECS = {
  "00-orientation": {
    "archetype": "cycle",
    "title": "The maths learning loop",
    "caption": "Each entry cycles through a precise definition, a fitting example, a failing non-example, and the proof move, then returns for spaced recall.",
    "nodes": [
      {
        "label": "State definition"
      },
      {
        "label": "Add example"
      },
      {
        "label": "Add non-example"
      },
      {
        "label": "Run proof move"
      },
      {
        "label": "Recall cold"
      }
    ]
  },
  "01-logic-sets": {
    "archetype": "venn",
    "title": "Set inclusion as a universal implication",
    "leftOnly": "in A, not in B (counterexample to A ⊆ B)",
    "overlap": "in A and in B (every such x makes A ⊆ B survive)",
    "rightOnly": "in B, not in A (allowed; says nothing)",
    "note": "A ⊆ B means ∀x (x ∈ A ⇒ x ∈ B); one element in the left-only region breaks it.",
    "caption": "A ⊆ B reads as the implication x ∈ A ⇒ x ∈ B, so a single element in A but not in B is the one counterexample that disproves the inclusion."
  },
  "02-functions": {
    "archetype": "pipeline",
    "title": "A function as a domain-to-range map",
    "boxes": [
      {
        "label": "Domain",
        "sub": "legal inputs x"
      },
      {
        "label": "Rule f",
        "sub": "each x to one y"
      },
      {
        "label": "Range",
        "sub": "reached outputs y"
      },
      {
        "label": "Inverse f^-1",
        "sub": "exists if one-to-one"
      }
    ],
    "caption": "Each input maps to exactly one output. Composition chains two such maps, and an inverse exists only when no two inputs share an output."
  },
  "03-limits": {
    "archetype": "curve",
    "title": "A limit is the value f(x) approaches near a",
    "xlabel": "x",
    "ylabel": "f(x)",
    "shape": "line",
    "points": [
      {
        "x": 0.2,
        "y": 0.2,
        "label": "x approaches a from the left"
      },
      {
        "x": 0.5,
        "y": 0.5,
        "label": "L (the limit) with an open hole at f(a)"
      },
      {
        "x": 0.8,
        "y": 0.8,
        "label": "x approaches a from the right"
      }
    ],
    "caption": "As x falls inside the delta window around a, f(x) stays inside the epsilon band around L; continuity adds that f(a) lands on L."
  },
  "04-derivatives": {
    "archetype": "curve",
    "title": "Slope reads the curve and locates the peak",
    "xlabel": "x",
    "ylabel": "f(x)",
    "shape": "concave",
    "points": [
      {
        "x": 0.2,
        "y": 0.55,
        "label": "rising: f'(x) > 0"
      },
      {
        "x": 0.5,
        "y": 0.95,
        "label": "critical point: f'(x) = 0"
      },
      {
        "x": 0.8,
        "y": 0.55,
        "label": "falling: f'(x) < 0"
      }
    ],
    "caption": "The tangent slope f'(x) is positive while the curve rises, zero at the critical point where it peaks, and negative as it falls; f''(x) < 0 there confirms a maximum."
  },
  "05-integrals": {
    "archetype": "curve",
    "title": "A definite integral is the signed area under f(x)",
    "xlabel": "x",
    "ylabel": "f(x)",
    "shape": "line",
    "points": [
      {
        "x": 0,
        "y": 0,
        "label": "a"
      },
      {
        "x": 1,
        "y": 1,
        "label": "f(x_i) Δx strip"
      },
      {
        "x": 2,
        "y": 2,
        "label": "b"
      }
    ],
    "caption": "Thin rectangles of height f(x) and width Δx sum to a Riemann sum; as Δx → 0 the sum becomes the definite integral from a to b of f(x) dx, evaluated by FTC as F(b) − F(a)."
  },
  "06-series": {
    "archetype": "curve",
    "title": "Partial sums of a geometric series (r = 1/2)",
    "caption": "The running total S_n of 6 + 3 + 1.5 + ... climbs by shrinking steps toward the finite limit a/(1 - r) = 12, never crossing it.",
    "xlabel": "number of terms n",
    "ylabel": "partial sum S_n",
    "shape": "concave",
    "points": [
      {
        "x": 1,
        "y": 6,
        "label": "S_1 = 6"
      },
      {
        "x": 2,
        "y": 9,
        "label": "S_2 = 9"
      },
      {
        "x": 3,
        "y": 10.5,
        "label": "S_3 = 10.5"
      },
      {
        "x": 4,
        "y": 11.25,
        "label": "S_4 = 11.25"
      },
      {
        "x": 8,
        "y": 12,
        "label": "limit = 12"
      }
    ]
  },
  "07-linear-algebra": {
    "archetype": "pipeline",
    "title": "A matrix as a map from input vector to output vector",
    "boxes": [
      {
        "label": "Input vector x",
        "sub": "unknown quantities"
      },
      {
        "label": "Matrix A",
        "sub": "columns = where basis lands"
      },
      {
        "label": "Product Ax",
        "sub": "weighted sum of columns"
      },
      {
        "label": "Output b",
        "sub": "reachable only if in column span"
      }
    ],
    "caption": "Ax = b reads as a combination of the columns of A; a solution exists only when b lies in the span of those columns, and the rank counts the independent column directions."
  },
  "08-probability": {
    "archetype": "barsToValue",
    "title": "From a sample space to an expected value",
    "caption": "Each equally likely outcome contributes value times probability; the weighted sum is the expectation E[X].",
    "barsTitle": "Fair die outcomes weighted by p(x)=1/6",
    "bars": [
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "value": "E[X]=3.5",
    "valueSub": "Sum of x times p(x) over all six outcomes",
    "notes": [
      "P(A)=favorable/total=|A|/|S|",
      "Probabilities sum to 1",
      "3.5 is the long-run average the die never shows"
    ]
  },
  "i0-real-analysis": {
    "archetype": "curve",
    "title": "A bounded set crowds toward its supremum",
    "xlabel": "term index n",
    "ylabel": "value a_n = 1 - 1/n",
    "shape": "concave",
    "points": [
      {
        "x": 1,
        "y": 0,
        "label": "a_1 = 0"
      },
      {
        "x": 2,
        "y": 0.5,
        "label": "a_2 = 1/2"
      },
      {
        "x": 4,
        "y": 0.75,
        "label": "a_4 = 3/4"
      },
      {
        "x": 10,
        "y": 0.9,
        "label": "a_10 = 9/10"
      },
      {
        "x": 20,
        "y": 1,
        "label": "sup = 1 (not attained)"
      }
    ],
    "caption": "The monotone sequence a_n = 1 - 1/n rises toward its least upper bound 1; completeness makes that supremum a real limit the sequence never reaches."
  },
  "i1-linear-algebra-deep": {
    "archetype": "parts",
    "title": "Anatomy of a linear map",
    "center": "Matrix A as a map",
    "parts": [
      "Input vector: x in the domain",
      "Eigenvector: direction A only stretches",
      "Eigenvalue: the stretch factor on it",
      "Rank: count of surviving directions",
      "Projection: part of x inside a subspace",
      "Remainder: the orthogonal leftover"
    ],
    "caption": "A matrix maps inputs to outputs: eigenvectors mark the stretch directions scaled by eigenvalues, rank counts the surviving directions, and a projection splits a vector into a subspace part plus an orthogonal remainder."
  },
  "i2-multivariable": {
    "archetype": "pipeline",
    "title": "From partial slopes to the gradient and beyond",
    "caption": "Each variable contributes one partial derivative; stacking them gives the gradient, which generalizes to the Jacobian for vector maps and feeds Stokes' theorem.",
    "boxes": [
      {
        "label": "Partial ∂f/∂x",
        "sub": "freeze y, slope in x"
      },
      {
        "label": "Gradient ∇f",
        "sub": "steepest ascent, ⊥ to level curves"
      },
      {
        "label": "Jacobian J",
        "sub": "∂Fᵢ/∂xⱼ, local linear map"
      },
      {
        "label": "Stokes' theorem",
        "sub": "interior integral = boundary integral"
      }
    ]
  },
  "i3-differential-equations": {
    "archetype": "curve",
    "title": "A solution curve easing to equilibrium",
    "xlabel": "time t",
    "ylabel": "temperature T",
    "shape": "concave",
    "points": [
      {
        "x": 0.05,
        "y": 0.9,
        "label": "hot start T0"
      },
      {
        "x": 0.45,
        "y": 0.45,
        "label": "slope = -k(T-70) shrinks"
      },
      {
        "x": 0.9,
        "y": 0.08,
        "label": "eases to equilibrium 70"
      }
    ],
    "caption": "A direction field fixes a slope at every point; the solution curve threads tangent to those slopes and eases toward the equilibrium line where the rate is zero."
  },
  "i4-abstract-algebra": {
    "archetype": "pipeline",
    "title": "From four axioms to a homomorphism",
    "caption": "A group is one set plus one operation that satisfies closure, associativity, identity, and inverse; a homomorphism carries that structure to another group, and its kernel is a normal subgroup.",
    "boxes": [
      {
        "label": "Set + operation",
        "sub": "G with one binary op"
      },
      {
        "label": "Four axioms",
        "sub": "closure, assoc, identity, inverse"
      },
      {
        "label": "Group G",
        "sub": "every move reversible"
      },
      {
        "label": "Homomorphism f",
        "sub": "f(a·b)=f(a)·f(b)"
      },
      {
        "label": "Kernel = normal subgroup",
        "sub": "G/ker(f) ≅ image"
      }
    ]
  },
  "i5-discrete-math": {
    "archetype": "parts",
    "title": "Anatomy of a graph and its coloring",
    "center": "Graph (V, E)",
    "parts": [
      "Vertex: an object",
      "Edge: a relation between two vertices",
      "Degree: edges at a vertex (sum = 2|E|)",
      "Spanning tree: n-1 edges, no cycle",
      "Closing edge: adds exactly one cycle",
      "Coloring: odd cycle forces 3 colors"
    ],
    "caption": "A graph is vertices joined by edges. Degree sums to 2|E|, a spanning tree uses n-1 edges, one extra edge closes a cycle, and an odd cycle forces a third color."
  },
  "i6-statistics": {
    "archetype": "pipeline",
    "title": "From sample to estimate to test",
    "boxes": [
      {
        "label": "Sample",
        "sub": "n draws X1..Xn"
      },
      {
        "label": "Estimator x̄",
        "sub": "mean of the draws"
      },
      {
        "label": "Standard error",
        "sub": "s / √n"
      },
      {
        "label": "Confidence interval",
        "sub": "x̄ ± z·s/√n"
      },
      {
        "label": "Hypothesis test",
        "sub": "t = (x̄ − μ₀)/(s/√n)"
      }
    ],
    "caption": "One quantity, the standard error s/√n, scales the estimate into an interval and drives the test that weighs the observed gap."
  },
  "i7-numerical-methods": {
    "archetype": "curve",
    "title": "Newton's method: error squares each step",
    "caption": "From the guess x0, each Newton step roughly squares the error toward the true root, until the roundoff floor stops further gain.",
    "xlabel": "iteration n",
    "ylabel": "error |x_n - x*|",
    "shape": "concave",
    "points": [
      {
        "x": 0,
        "y": 0.085,
        "label": "x0 = 1.5"
      },
      {
        "x": 1,
        "y": 0.0083,
        "label": "x1 = 1.41667"
      },
      {
        "x": 2,
        "y": 0.00001,
        "label": "x2 = 1.41422"
      },
      {
        "x": 3,
        "y": 1e-10,
        "label": "roundoff floor"
      }
    ]
  },
  "i8-optimization": {
    "archetype": "curve",
    "title": "Convex objective: one minimum where the gradient vanishes",
    "xlabel": "x",
    "ylabel": "f(x)",
    "shape": "concave",
    "points": [
      {
        "x": 0.15,
        "y": 0.85,
        "label": "high cost, descend"
      },
      {
        "x": 0.5,
        "y": 0.08,
        "label": "minimum, gradient zero"
      },
      {
        "x": 0.85,
        "y": 0.85,
        "label": "high cost, descend"
      }
    ],
    "caption": "A convex f(x) is a single bowl: gradient descent from any start reaches the one point where the slope is zero, so the stationary point is the global minimum."
  },
  "a0-reading-playbook": {
    "archetype": "pipeline",
    "title": "A paper as a lemma map",
    "caption": "Definitions feed lemmas, lemmas feed the main theorem; reading in this dependency order means every proof cites only earlier results.",
    "boxes": [
      {
        "label": "Definitions",
        "sub": "source nodes, no incoming edges"
      },
      {
        "label": "Lemma 1",
        "sub": "uses only definitions"
      },
      {
        "label": "Lemma 3",
        "sub": "cites Lemma 1 + a definition"
      },
      {
        "label": "Main theorem",
        "sub": "unique sink on the critical path"
      }
    ]
  },
  "a1-topology-measure": {
    "archetype": "pipeline",
    "title": "From topology to measure on [0, 1]",
    "caption": "A topology marks the open sets, the Borel sigma-algebra grows from them, and a measure assigns each measurable set its length.",
    "boxes": [
      {
        "label": "Topology T",
        "sub": "open sets on [0,1]; closed under arbitrary union, finite intersection"
      },
      {
        "label": "Borel sigma-algebra S",
        "sub": "smallest family over the open sets; closed under complement, countable union"
      },
      {
        "label": "Measure m: S -> [0, inf]",
        "sub": "m(empty)=0; countably additive on disjoint sets"
      },
      {
        "label": "Length read-off",
        "sub": "m((a,b))=b-a; rationals measure 0"
      }
    ]
  },
  "a2-complex-analysis": {
    "archetype": "parts",
    "title": "Residue theorem: a contour integral as a local sum",
    "center": "∮ f = 2πi Σ Res",
    "parts": [
      "Closed contour: the path you integrate around",
      "Enclosed pole: residue counts toward the sum",
      "Outside pole: contributes nothing",
      "Holomorphic point: zero residue, no effect",
      "Winding number: how often the path circles a pole",
      "Branch cut: where a multivalued f is sliced"
    ],
    "caption": "A contour integral equals 2πi times the sum of residues at the poles the path encloses; poles outside the contour and holomorphic points contribute nothing."
  },
  "a3-stochastic-processes": {
    "archetype": "cycle",
    "title": "A Markov chain marching to its stationary law",
    "nodes": [
      {
        "label": "State now mu_t"
      },
      {
        "label": "Apply P (one step)"
      },
      {
        "label": "mu_{t+1}=mu_t P"
      },
      {
        "label": "Rows of P sum to 1"
      },
      {
        "label": "Converge to pi: pi P = pi"
      }
    ],
    "caption": "Each step multiplies the current distribution by the transition matrix P; with rows summing to 1 and mixing, the chain converges to the stationary distribution pi that solves pi P = pi."
  },
  "a4-geometry": {
    "archetype": "parts",
    "title": "Symmetries of the square: the dihedral group D4",
    "center": "Square (D4, order 8)",
    "parts": [
      "Identity (0 deg)",
      "Rotation 90 deg (r)",
      "Rotation 180 deg (r^2)",
      "Rotation 270 deg (r^3)",
      "Reflection: vertical axis",
      "Reflection: horizontal axis",
      "Reflection: main diagonal",
      "Reflection: anti-diagonal"
    ],
    "caption": "The four rotations and four reflections that fix a square form the dihedral group D4 of order 8; composing any two yields another element in the set, and side lengths and angles are the preserved invariants."
  },
  "a5-applied-modeling": {
    "archetype": "cycle",
    "title": "The modeling loop",
    "caption": "A real question becomes assumptions and equations, gets fit to data, then is checked against reality, and the error feeds back to revise the assumptions.",
    "nodes": [
      {
        "label": "Real question"
      },
      {
        "label": "State assumptions"
      },
      {
        "label": "Write equations"
      },
      {
        "label": "Fit to data"
      },
      {
        "label": "Predict"
      },
      {
        "label": "Check vs reality"
      }
    ]
  },
  "a6-final-project": {
    "archetype": "pipeline",
    "title": "From proposal to defended claim",
    "boxes": [
      {
        "label": "Proposal",
        "sub": "claim + assumptions"
      },
      {
        "label": "Argument",
        "sub": "chain of implications"
      },
      {
        "label": "Defense",
        "sub": "survives a changed condition"
      }
    ],
    "caption": "A final project carries one claim through three stages: a proposal fixes the claim and assumptions, the argument derives it by valid steps, and the defense holds when one assumption is removed."
  }
};
