export const course = {
  "title": "College Physics",
  "slug": "college-physics",
  "audience": "first-year science and engineering students",
  "promise": "build durable physics intuition from units, diagrams, conservation laws, and experimental evidence.",
  "bigQuestion": "How do compact laws predict motion, fields, waves, heat, and matter?",
  "habits": [
    "Draw the system before writing equations",
    "Track dimensions and limiting cases",
    "Name the conserved quantity or broken symmetry",
    "Connect formulas to measurable data"
  ],
  "tracks": [
    {
      "id": "beginner",
      "title": "Foundations",
      "modules": [
        {
          "id": "00-orientation",
          "title": "Physics Learning System",
          "summary": "set up a notebook, units workflow, and problem-solving loop",
          "file": "00-orientation.html",
          "concepts": [
            "models",
            "measurements",
            "assumptions"
          ]
        },
        {
          "id": "01-units-vectors",
          "title": "Units, Vectors, and Estimation",
          "summary": "translate physical situations into scales and vector components",
          "file": "01-units-vectors.html",
          "concepts": [
            "SI units",
            "components",
            "order of magnitude"
          ]
        },
        {
          "id": "02-kinematics",
          "title": "Motion in One and Two Dimensions",
          "summary": "describe position, velocity, and acceleration with graphs and equations",
          "file": "02-kinematics.html",
          "concepts": [
            "constant acceleration",
            "projectiles",
            "graphs"
          ]
        },
        {
          "id": "03-newton-laws",
          "title": "Forces and Newton Laws",
          "summary": "build free-body diagrams and predict acceleration",
          "file": "03-newton-laws.html",
          "concepts": [
            "inertia",
            "interaction pairs",
            "constraints"
          ]
        },
        {
          "id": "04-energy-momentum",
          "title": "Energy, Momentum, and Collisions",
          "summary": "choose conservation laws that simplify dynamics",
          "file": "04-energy-momentum.html",
          "concepts": [
            "work",
            "impulse",
            "elasticity"
          ]
        },
        {
          "id": "05-rotation",
          "title": "Rotation and Angular Momentum",
          "summary": "connect torque, moment of inertia, and rotational dynamics",
          "file": "05-rotation.html",
          "concepts": [
            "torque",
            "rigid body",
            "angular momentum"
          ]
        },
        {
          "id": "06-waves",
          "title": "Oscillations and Waves",
          "summary": "model restoring forces, resonance, and wave propagation",
          "file": "06-waves.html",
          "concepts": [
            "SHM",
            "superposition",
            "standing waves"
          ]
        },
        {
          "id": "07-electricity-magnetism",
          "title": "Electricity and Magnetism Basics",
          "summary": "reason about fields, circuits, and magnetic forces",
          "file": "07-electricity-magnetism.html",
          "concepts": [
            "charge",
            "field",
            "potential"
          ]
        },
        {
          "id": "08-thermo",
          "title": "Thermal Physics and Fluids",
          "summary": "link microscopic motion to pressure, temperature, and energy flow",
          "file": "08-thermo.html",
          "concepts": [
            "temperature",
            "entropy",
            "fluids"
          ]
        }
      ]
    },
    {
      "id": "intermediate",
      "title": "Core College Toolkit",
      "modules": [
        {
          "id": "i0-calculus-toolkit",
          "title": "Calculus Toolkit for Physics",
          "summary": "use derivatives, integrals, and vector calculus as physical language",
          "file": "i0-calculus-toolkit.html",
          "concepts": [
            "rates",
            "flux",
            "line integrals"
          ]
        },
        {
          "id": "i1-lagrangian",
          "title": "Lagrangian Mechanics",
          "summary": "derive motion from energy and constraints",
          "file": "i1-lagrangian.html",
          "concepts": [
            "action",
            "generalized coordinates",
            "Euler-Lagrange"
          ]
        },
        {
          "id": "i2-fluids",
          "title": "Fluid Mechanics",
          "summary": "analyze pressure, buoyancy, continuity, and Bernoulli flow",
          "file": "i2-fluids.html",
          "concepts": [
            "continuity",
            "viscosity",
            "Bernoulli"
          ]
        },
        {
          "id": "i3-circuits",
          "title": "Circuits and Transients",
          "summary": "model resistive and reactive networks over time",
          "file": "i3-circuits.html",
          "concepts": [
            "Kirchhoff laws",
            "RC circuits",
            "phasors"
          ]
        },
        {
          "id": "i4-optics",
          "title": "Optics and Interference",
          "summary": "predict ray paths, diffraction, and interference patterns",
          "file": "i4-optics.html",
          "concepts": [
            "lenses",
            "phase",
            "diffraction"
          ]
        },
        {
          "id": "i5-quantum",
          "title": "Quantum Foundations",
          "summary": "reason with wavefunctions, operators, and measurement",
          "file": "i5-quantum.html",
          "concepts": [
            "state",
            "operator",
            "uncertainty"
          ]
        },
        {
          "id": "i6-statistical",
          "title": "Statistical Mechanics",
          "summary": "connect microstates to thermodynamic laws",
          "file": "i6-statistical.html",
          "concepts": [
            "Boltzmann factor",
            "partition function",
            "ensemble"
          ]
        },
        {
          "id": "i7-relativity",
          "title": "Special Relativity",
          "summary": "replace absolute time with invariant spacetime intervals",
          "file": "i7-relativity.html",
          "concepts": [
            "Lorentz transform",
            "proper time",
            "four-vector"
          ]
        },
        {
          "id": "i8-lab-analysis",
          "title": "Laboratory Data Analysis",
          "summary": "fit models, propagate uncertainty, and report evidence",
          "file": "i8-lab-analysis.html",
          "concepts": [
            "uncertainty",
            "linearization",
            "residuals"
          ]
        }
      ]
    },
    {
      "id": "advanced",
      "title": "Projects and Research",
      "modules": [
        {
          "id": "a0-reading-playbook",
          "title": "Physics Paper Reading Playbook",
          "summary": "extract assumptions, approximations, and validation from papers",
          "file": "a0-reading-playbook.html",
          "concepts": [
            "abstract audit",
            "model scope",
            "reproducibility"
          ]
        },
        {
          "id": "a1-simulation-project",
          "title": "Numerical Simulation Project",
          "summary": "simulate a dynamical system and validate it against known limits",
          "file": "a1-simulation-project.html",
          "concepts": [
            "time step",
            "stability",
            "convergence"
          ]
        },
        {
          "id": "a2-experiment-design",
          "title": "Experimental Design Studio",
          "summary": "design a measurement plan with uncertainty controls",
          "file": "a2-experiment-design.html",
          "concepts": [
            "calibration",
            "systematics",
            "signal-to-noise"
          ]
        },
        {
          "id": "a3-computational-physics",
          "title": "Computational Physics Methods",
          "summary": "solve physical models with finite difference and Monte Carlo methods",
          "file": "a3-computational-physics.html",
          "concepts": [
            "mesh",
            "random sampling",
            "error bounds"
          ]
        },
        {
          "id": "a4-advanced-em",
          "title": "Advanced Electromagnetism Case Study",
          "summary": "use Maxwell equations to analyze waves, boundaries, and energy flow",
          "file": "a4-advanced-em.html",
          "concepts": [
            "Maxwell equations",
            "boundary conditions",
            "Poynting vector"
          ]
        },
        {
          "id": "a5-modern-physics",
          "title": "Condensed, Nuclear, and Particle Survey",
          "summary": "map modern physics questions to scales, probes, and conservation laws",
          "file": "a5-modern-physics.html",
          "concepts": [
            "band structure",
            "scattering",
            "symmetry"
          ]
        },
        {
          "id": "a6-final-project",
          "title": "Physics Final Project",
          "summary": "produce a rigorous model, simulation, experiment, or literature synthesis",
          "file": "a6-final-project.html",
          "concepts": [
            "proposal",
            "evidence",
            "defense"
          ]
        }
      ]
    }
  ]
};
