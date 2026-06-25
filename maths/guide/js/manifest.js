export const course = {
  "title": "College Maths",
  "slug": "college-maths",
  "audience": "students moving from computational mathematics into proofs and modeling",
  "promise": "turn definitions, proofs, computation, and applications into one repeatable learning workflow.",
  "bigQuestion": "How do precise definitions let us calculate, prove, and model reliably?",
  "habits": [
    "Write the definition before using the theorem",
    "Test a claim on small examples and edge cases",
    "Separate computation from proof",
    "Explain what changes when assumptions are removed"
  ],
  "tracks": [
    {
      "id": "beginner",
      "title": "College Core",
      "modules": [
        {
          "id": "00-orientation",
          "title": "Maths Learning System",
          "summary": "build a definitions ledger, proof journal, and problem review loop",
          "file": "00-orientation.html",
          "concepts": [
            "definitions",
            "examples",
            "revision"
          ]
        },
        {
          "id": "01-logic-sets",
          "title": "Logic, Sets, and Proof Patterns",
          "summary": "use quantifiers, implications, contradiction, and induction",
          "file": "01-logic-sets.html",
          "concepts": [
            "logic",
            "sets",
            "induction"
          ]
        },
        {
          "id": "02-functions",
          "title": "Functions and Modeling",
          "summary": "analyze domains, inverses, composition, and model fit",
          "file": "02-functions.html",
          "concepts": [
            "domain",
            "range",
            "composition"
          ]
        },
        {
          "id": "03-limits",
          "title": "Limits and Continuity",
          "summary": "reason about local behavior and rigorous approximation",
          "file": "03-limits.html",
          "concepts": [
            "limit",
            "continuity",
            "epsilon"
          ]
        },
        {
          "id": "04-derivatives",
          "title": "Derivatives and Optimization",
          "summary": "connect rates, linearization, and extrema",
          "file": "04-derivatives.html",
          "concepts": [
            "derivative",
            "tangent",
            "critical point"
          ]
        },
        {
          "id": "05-integrals",
          "title": "Integrals and Accumulation",
          "summary": "use area, accumulation, substitution, and parts",
          "file": "05-integrals.html",
          "concepts": [
            "Riemann sum",
            "FTC",
            "substitution"
          ]
        },
        {
          "id": "06-series",
          "title": "Sequences and Series",
          "summary": "test convergence and approximate functions",
          "file": "06-series.html",
          "concepts": [
            "convergence",
            "power series",
            "Taylor"
          ]
        },
        {
          "id": "07-linear-algebra",
          "title": "Vectors and Matrices",
          "summary": "solve systems and interpret linear transformations",
          "file": "07-linear-algebra.html",
          "concepts": [
            "matrix",
            "basis",
            "eigenvalue"
          ]
        },
        {
          "id": "08-probability",
          "title": "Probability and Counting",
          "summary": "build sample spaces and expected values",
          "file": "08-probability.html",
          "concepts": [
            "combinatorics",
            "random variable",
            "expectation"
          ]
        }
      ]
    },
    {
      "id": "intermediate",
      "title": "Proof and Applied Toolkit",
      "modules": [
        {
          "id": "i0-real-analysis",
          "title": "Real Analysis Foundations",
          "summary": "make calculus claims precise with sequences and completeness",
          "file": "i0-real-analysis.html",
          "concepts": [
            "supremum",
            "Cauchy",
            "compactness"
          ]
        },
        {
          "id": "i1-linear-algebra-deep",
          "title": "Linear Algebra Deep Dive",
          "summary": "work with vector spaces, rank, spectral structure, and projections",
          "file": "i1-linear-algebra-deep.html",
          "concepts": [
            "rank",
            "orthogonality",
            "diagonalization"
          ]
        },
        {
          "id": "i2-multivariable",
          "title": "Multivariable Calculus",
          "summary": "differentiate, integrate, and optimize in many variables",
          "file": "i2-multivariable.html",
          "concepts": [
            "gradient",
            "Jacobian",
            "Stokes theorem"
          ]
        },
        {
          "id": "i3-differential-equations",
          "title": "Differential Equations",
          "summary": "model change with exact, numerical, and qualitative methods",
          "file": "i3-differential-equations.html",
          "concepts": [
            "ODE",
            "stability",
            "phase portrait"
          ]
        },
        {
          "id": "i4-abstract-algebra",
          "title": "Abstract Algebra",
          "summary": "study structure through groups, rings, and fields",
          "file": "i4-abstract-algebra.html",
          "concepts": [
            "group",
            "homomorphism",
            "ideal"
          ]
        },
        {
          "id": "i5-discrete-math",
          "title": "Discrete Mathematics",
          "summary": "use graphs, recurrence, and finite structures",
          "file": "i5-discrete-math.html",
          "concepts": [
            "graph",
            "recurrence",
            "invariant"
          ]
        },
        {
          "id": "i6-statistics",
          "title": "Statistics and Inference",
          "summary": "estimate uncertainty and test models from data",
          "file": "i6-statistics.html",
          "concepts": [
            "estimator",
            "confidence interval",
            "hypothesis test"
          ]
        },
        {
          "id": "i7-numerical-methods",
          "title": "Numerical Methods",
          "summary": "compute approximations with error control",
          "file": "i7-numerical-methods.html",
          "concepts": [
            "roundoff",
            "iteration",
            "conditioning"
          ]
        },
        {
          "id": "i8-optimization",
          "title": "Optimization",
          "summary": "solve constrained and unconstrained problems",
          "file": "i8-optimization.html",
          "concepts": [
            "convexity",
            "Lagrange multiplier",
            "duality"
          ]
        }
      ]
    },
    {
      "id": "advanced",
      "title": "Seminar and Projects",
      "modules": [
        {
          "id": "a0-reading-playbook",
          "title": "Maths Paper Reading Playbook",
          "summary": "turn definitions, lemmas, and proof strategy into a reading map",
          "file": "a0-reading-playbook.html",
          "concepts": [
            "lemma map",
            "counterexample",
            "dependency"
          ]
        },
        {
          "id": "a1-topology-measure",
          "title": "Topology and Measure Survey",
          "summary": "compare open-set, convergence, and measure-theoretic viewpoints",
          "file": "a1-topology-measure.html",
          "concepts": [
            "topology",
            "sigma algebra",
            "measure"
          ]
        },
        {
          "id": "a2-complex-analysis",
          "title": "Complex Analysis Case Study",
          "summary": "use holomorphic structure, residues, and contour integration",
          "file": "a2-complex-analysis.html",
          "concepts": [
            "analytic",
            "residue",
            "conformal"
          ]
        },
        {
          "id": "a3-stochastic-processes",
          "title": "Stochastic Processes",
          "summary": "model random evolution over time",
          "file": "a3-stochastic-processes.html",
          "concepts": [
            "Markov chain",
            "martingale",
            "stationarity"
          ]
        },
        {
          "id": "a4-geometry",
          "title": "Geometry and Symmetry",
          "summary": "connect invariants, transformations, and curvature",
          "file": "a4-geometry.html",
          "concepts": [
            "metric",
            "manifold",
            "symmetry"
          ]
        },
        {
          "id": "a5-applied-modeling",
          "title": "Applied Modeling Studio",
          "summary": "build and critique a mathematical model",
          "file": "a5-applied-modeling.html",
          "concepts": [
            "assumption",
            "fit",
            "sensitivity"
          ]
        },
        {
          "id": "a6-final-project",
          "title": "Maths Final Project",
          "summary": "write a proof, model, computation, or expository paper",
          "file": "a6-final-project.html",
          "concepts": [
            "proposal",
            "argument",
            "defense"
          ]
        }
      ]
    }
  ]
};
