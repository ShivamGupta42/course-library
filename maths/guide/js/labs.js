export const labDefinitions = [
  {
    "id": "quadratic",
    "title": "Quadratic Roots",
    "description": "Compute discriminant and roots for a real-root quadratic.",
    "scenario": "A projectile or profit curve is modeled as a parabola, and the zeros mark thresholds.",
    "experiment": [
      "Calculate the default roots.",
      "Change c until the discriminant is close to zero.",
      "Push c higher and notice when the real-root assumption breaks."
    ],
    "reflectionPrompts": [
      "What does the discriminant tell you before you compute roots?",
      "How does the graph change when a, b, or c moves separately?"
    ],
    "realWorld": "Used in trajectory problems, optimization, break-even analysis, and polynomial modeling.",
    "inputs": [
      {
        "id": "a",
        "label": "Quadratic coefficient",
        "unit": "",
        "min": 0.1,
        "max": 20,
        "value": 1
      },
      {
        "id": "b",
        "label": "Linear coefficient",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": -3
      },
      {
        "id": "c",
        "label": "Constant term",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 2
      }
    ],
    "outputs": [
      {
        "label": "Discriminant",
        "formula": "b * b - 4 * a * c",
        "unit": ""
      },
      {
        "label": "Root 1",
        "formula": "(-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a)",
        "unit": ""
      },
      {
        "label": "Root 2",
        "formula": "(-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a)",
        "unit": ""
      }
    ],
    "metaphor": "Like sliding a parabola up and down until its two x-axis crossings merge or disappear.",
    "insight": "The discriminant gives the root verdict before the roots are computed: positive means two crossings, zero means one tangent touch, and negative means the real-root model has broken.",
    "tryNext": [
      "Raise c until the discriminant is exactly zero and describe the double root.",
      "Make b larger in magnitude while holding a and c fixed; predict how the two roots spread.",
      "Name a threshold model where complex roots would no longer answer the real question."
    ]
  },
  {
    "id": "derivative",
    "title": "Numerical Derivative",
    "description": "Approximate d/dx sin(x) with a central difference.",
    "scenario": "A sensor gives position samples, and slope must be estimated from nearby readings.",
    "experiment": [
      "Calculate the default approximation and compare it with cos(x).",
      "Increase h to 0.1 and observe truncation error.",
      "Decrease h toward the minimum and look for where rounding starts to matter."
    ],
    "reflectionPrompts": [
      "Why does using points on both sides improve the estimate?",
      "What would noisy measurements do to a very small step size?"
    ],
    "realWorld": "Used in simulations, sensor analysis, optimization, and scientific computing.",
    "inputs": [
      {
        "id": "x",
        "label": "Point x",
        "unit": "rad",
        "min": -20,
        "max": 20,
        "value": 1
      },
      {
        "id": "h",
        "label": "Step h",
        "unit": "",
        "min": 0.000001,
        "max": 1,
        "value": 0.001
      }
    ],
    "outputs": [
      {
        "label": "Approximation",
        "formula": "(Math.sin(x + h) - Math.sin(x - h)) / (2 * h)",
        "unit": ""
      },
      {
        "label": "Exact cos(x)",
        "formula": "Math.cos(x)",
        "unit": ""
      }
    ],
    "metaphor": "Like estimating a runner's instant speed by looking just before and just after the stopwatch time.",
    "insight": "Central difference improves the slope estimate by balancing the two sides of x, but h has a usable window: too large gives truncation error and too small invites roundoff.",
    "tryNext": [
      "Increase h by powers of 10 and record when truncation error becomes visible.",
      "Decrease h toward the minimum and mark when rounding stops improving the answer.",
      "Explain what noisy position measurements would do to a very small h."
    ]
  },
  {
    "id": "determinant",
    "title": "2x2 Determinant",
    "description": "Compute determinant and area scale for a matrix.",
    "scenario": "An image transform stretches, shears, or flips a small square on screen.",
    "experiment": [
      "Calculate the default determinant and area scale.",
      "Set rows or columns nearly proportional and watch area collapse.",
      "Try a negative determinant and separate orientation flip from area size."
    ],
    "reflectionPrompts": [
      "Why does zero determinant mean information has been flattened?",
      "Which matrix changes preserve area but alter shape?"
    ],
    "realWorld": "Used in graphics transforms, robotics, change of variables, and linear-system diagnostics.",
    "inputs": [
      {
        "id": "a",
        "label": "a",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 2
      },
      {
        "id": "b",
        "label": "b",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 1
      },
      {
        "id": "c",
        "label": "c",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 3
      },
      {
        "id": "d",
        "label": "d",
        "unit": "",
        "min": -100,
        "max": 100,
        "value": 4
      }
    ],
    "outputs": [
      {
        "label": "det(A)",
        "formula": "a * d - b * c",
        "unit": ""
      },
      {
        "label": "Area scale",
        "formula": "Math.abs(a * d - b * c)",
        "unit": ""
      }
    ],
    "metaphor": "Like pressing a transparent unit square through a linear transform and watching its signed area.",
    "insight": "The determinant separates two facts: its absolute value is area scale, while its sign records whether orientation flipped. A zero determinant means the square collapsed onto a line.",
    "tryNext": [
      "Make one row a multiple of the other and explain why the area scale collapses to zero.",
      "Swap two rows and describe why the area size stays fixed while the sign changes.",
      "Find a matrix with determinant 1 that changes shape but preserves area."
    ]
  }
];
