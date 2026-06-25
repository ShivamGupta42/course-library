// Generated from workflow result. Per-module diagram specs consumed by tools/diagrams.mjs.
export const SPECS = {
  "00-orientation": {
    "archetype": "pipeline",
    "title": "The Physics Solving Loop",
    "caption": "Each step constrains the next: isolate the system, label every force with its units, fix a coordinate frame, then write the governing law and check a limiting case.",
    "boxes": [
      {
        "label": "Isolate system",
        "sub": "draw one object, set the boundary"
      },
      {
        "label": "Label forces + units",
        "sub": "arrows for each push/pull, SI units"
      },
      {
        "label": "Choose frame",
        "sub": "axis along the motion"
      },
      {
        "label": "Write ΣF = ma",
        "sub": "sum forces, solve"
      },
      {
        "label": "Check limiting case",
        "sub": "dimensions + zero/extreme angle"
      }
    ]
  },
  "01-units-vectors": {
    "archetype": "parts",
    "title": "One vector, two components",
    "caption": "A displacement or force vector A splits into perpendicular parts A_x and A_y; its length sqrt(A_x^2 + A_y^2) is fixed regardless of the axes chosen.",
    "center": "Vector A (length, angle)",
    "parts": [
      "A_x = A cos(theta)",
      "A_y = A sin(theta)",
      "|A| = sqrt(A_x^2 + A_y^2)",
      "theta = arctan(A_y / A_x)"
    ]
  },
  "02-kinematics": {
    "archetype": "curve",
    "title": "Constant-acceleration position vs. time",
    "caption": "Under constant acceleration, position traces a parabola in time while velocity (its slope) rises linearly. The curve steepens because each second adds more distance than the last.",
    "xlabel": "time t (s)",
    "ylabel": "position x (m)",
    "shape": "concave",
    "points": [
      {
        "x": 0,
        "y": 0,
        "label": "start at rest, v0 = 0"
      },
      {
        "x": 1,
        "y": 4.9,
        "label": "x = ½a t²"
      },
      {
        "x": 2,
        "y": 19.6,
        "label": "slope = v grows"
      },
      {
        "x": 3,
        "y": 44.1,
        "label": "steeper: faster fall"
      }
    ]
  },
  "03-newton-laws": {
    "archetype": "barsToValue",
    "title": "Free-body forces sum to one net force",
    "caption": "Add every force on one body as a signed bar; the leftover net force sets acceleration through a = F_net / m.",
    "barsTitle": "External forces on the block (N)",
    "bars": [
      {
        "label": "Applied push",
        "value": 6
      },
      {
        "label": "Friction",
        "value": -2
      },
      {
        "label": "Weight",
        "value": -20
      },
      {
        "label": "Normal",
        "value": 20
      }
    ],
    "value": "F_net = 4 N",
    "valueSub": "a = F_net / m = 4 N / 2 kg = 2 m/s^2",
    "notes": [
      "Vertical forces cancel: Normal = Weight, so no vertical acceleration.",
      "Horizontal leftover (6 - 2) drives the motion.",
      "Remove the push and friction alone decelerates the block."
    ]
  },
  "04-energy-momentum": {
    "archetype": "barsToValue",
    "title": "Momentum is conserved across a collision",
    "caption": "Two carts' momenta sum to the same total before and after impact; their combined mass sets the shared exit speed.",
    "barsTitle": "Momentum before impact (kg·m/s)",
    "bars": [
      {
        "label": "Cart A 2 kg @ 0.5 m/s",
        "value": 1
      },
      {
        "label": "Cart B 1 kg @ 0 m/s",
        "value": 0
      }
    ],
    "value": 1,
    "valueSub": "total p = 1.0 kg·m/s → 3 kg pair at 0.33 m/s",
    "notes": [
      "No external force, so total momentum stays fixed",
      "Sticking together makes the collision inelastic",
      "Kinetic energy drops from 0.25 J to 0.17 J"
    ]
  },
  "05-rotation": {
    "archetype": "pipeline",
    "title": "From force to conserved spin",
    "caption": "A force at radius r becomes a torque, which drives angular acceleration through the moment of inertia; with no external torque, angular momentum L = I omega holds fixed.",
    "boxes": [
      {
        "label": "Force at radius",
        "sub": "tau = r F sin theta"
      },
      {
        "label": "Torque drives spin",
        "sub": "tau = I alpha"
      },
      {
        "label": "Stored spin",
        "sub": "L = I omega"
      },
      {
        "label": "No external torque",
        "sub": "L conserved: I1 w1 = I2 w2"
      }
    ]
  },
  "06-waves": {
    "archetype": "pipeline",
    "title": "From restoring force to standing wave",
    "caption": "A linear restoring force produces simple harmonic motion; repeating the oscillator across a medium sends a traveling wave, and two opposite waves superpose into a standing wave with fixed nodes.",
    "boxes": [
      {
        "label": "Restoring force",
        "sub": "F = -kx"
      },
      {
        "label": "SHM",
        "sub": "x = A cos(ωt), ω = √(k/m)"
      },
      {
        "label": "Traveling wave",
        "sub": "v = fλ"
      },
      {
        "label": "Standing wave",
        "sub": "nodes λ/2 apart"
      }
    ]
  },
  "07-electricity-magnetism": {
    "archetype": "parts",
    "title": "One charge, three linked quantities",
    "caption": "A source charge q fills space with a field E; a test charge feels force F = qE and sits at potential V, with E = -dV/dx tying field to potential.",
    "center": "Source charge q",
    "parts": [
      "Field E = kQ/r^2 (N/C or V/m)",
      "Force on test charge F = qE",
      "Potential V = kQ/r (energy per charge)",
      "Link E = -dV/dx",
      "Inverse-square falloff 1/r^2"
    ]
  },
  "08-thermo": {
    "archetype": "spheres",
    "title": "Heat flows from hot to cold",
    "caption": "Two bodies at different temperatures exchange heat Q until they reach a shared equilibrium temperature; the temperature difference drives the flow, not the stored energy.",
    "left": "Hot body T_hot",
    "right": "Cold body T_cold",
    "distanceLabel": "Heat Q flows hot to cold",
    "point": "Equilibrium T_final",
    "note": "Flow stops when T_hot = T_cold; Q = mcΔT sets the amount."
  },
  "i0-calculus-toolkit": {
    "archetype": "pipeline",
    "title": "Differentiate down, integrate back up",
    "caption": "Each derivative reads a rate (position to velocity to acceleration); each integral accumulates it back (acceleration to velocity to position).",
    "boxes": [
      {
        "label": "Position x(t)",
        "sub": "meters"
      },
      {
        "label": "Velocity dx/dt",
        "sub": "m/s, slope of x"
      },
      {
        "label": "Acceleration dv/dt",
        "sub": "m/s squared, slope of v"
      },
      {
        "label": "Distance ∫v dt",
        "sub": "area under v, back to meters"
      }
    ]
  },
  "i1-lagrangian": {
    "archetype": "curve",
    "title": "Action of competing paths",
    "caption": "Each candidate path between fixed endpoints has its own action S = ∫(T - V) dt. The true motion sits at the stationary point where small wiggles leave S unchanged, which the Euler-Lagrange equation pins down.",
    "xlabel": "path variation δ (nudge away from true path)",
    "ylabel": "action S = ∫(T - V) dt",
    "shape": "concave",
    "points": [
      {
        "x": 0.5,
        "y": 0.5,
        "label": "true path: δS = 0"
      },
      {
        "x": 0.1,
        "y": 0.85,
        "label": "shorter wiggle, higher S"
      },
      {
        "x": 0.9,
        "y": 0.85,
        "label": "longer wiggle, higher S"
      }
    ]
  },
  "i2-fluids": {
    "archetype": "pipeline",
    "title": "Continuity and Bernoulli in a constricted pipe",
    "caption": "Same flow rate everywhere: the throat forces higher speed, so the pressure there must drop to hold the Bernoulli sum P + (1/2)rho v^2 + rho g h constant along the streamline.",
    "boxes": [
      {
        "label": "Wide inlet",
        "sub": "large A, slow v, high P"
      },
      {
        "label": "Narrow throat",
        "sub": "small A, fast v, low P"
      },
      {
        "label": "Wide outlet",
        "sub": "large A, slow v, P recovers"
      }
    ]
  },
  "i3-circuits": {
    "archetype": "curve",
    "title": "RC capacitor charging",
    "caption": "Capacitor voltage climbs along V(t)=V0(1-e^(-t/RC)), reaching 63% of the source at one time constant tau=RC and settling near the source by 5 tau.",
    "xlabel": "time (units of tau = RC)",
    "ylabel": "capacitor voltage (fraction of source)",
    "shape": "concave",
    "points": [
      {
        "x": 0,
        "y": 0,
        "label": "V=0 at switch-on"
      },
      {
        "x": 1,
        "y": 0.63,
        "label": "63% at t=tau"
      },
      {
        "x": 2,
        "y": 0.86,
        "label": "86% at 2 tau"
      },
      {
        "x": 5,
        "y": 0.99,
        "label": "~99% by 5 tau"
      }
    ]
  },
  "i4-optics": {
    "archetype": "pipeline",
    "title": "From path difference to a fringe",
    "caption": "Two coherent waves travel different path lengths; that gap sets their phase difference, superposition sums them, and the result is a bright or dark fringe on the screen.",
    "boxes": [
      {
        "label": "Path difference",
        "sub": "d sin θ"
      },
      {
        "label": "Phase offset",
        "sub": "(2π/λ)·d sin θ"
      },
      {
        "label": "Superposition",
        "sub": "waves add amplitude"
      },
      {
        "label": "Fringe",
        "sub": "bright if mλ, dark if (m+½)λ"
      }
    ]
  },
  "i5-quantum": {
    "archetype": "pipeline",
    "title": "From state to a measured value",
    "caption": "A quantum state holds many amplitudes at once; an operator projects it onto eigenstates, and one measurement returns a single eigenvalue with probability set by the squared amplitude.",
    "boxes": [
      {
        "label": "State |ψ⟩",
        "sub": "superposition of amplitudes"
      },
      {
        "label": "Operator Â",
        "sub": "observable, Hermitian"
      },
      {
        "label": "Eigenstates |a⟩",
        "sub": "allowed values a"
      },
      {
        "label": "Measurement",
        "sub": "P(a)=|⟨a|ψ⟩|²"
      },
      {
        "label": "Outcome a",
        "sub": "state collapses to |a⟩"
      }
    ]
  },
  "i6-statistical": {
    "archetype": "barsToValue",
    "title": "From energy levels to the partition function",
    "caption": "Each energy level E_i is weighted by its Boltzmann factor e^(-E_i/kT); the weights sum to Z, which sets every state probability p_i = e^(-E_i/kT)/Z.",
    "barsTitle": "Boltzmann weight e^(-E_i/kT) per level",
    "bars": [
      "E0=0: weight 1.00",
      "E1=ε: weight 0.37",
      "E2=2ε: weight 0.14",
      "E3=3ε: weight 0.05"
    ],
    "value": "Z = Σ e^(-E_i/kT)",
    "valueSub": "partition function (here ≈ 1.56 at kT=ε)",
    "notes": [
      "Lower levels carry more weight",
      "Higher T flattens the weights",
      "p_i = e^(-E_i/kT) / Z",
      "T→0 collapses Z onto the ground state"
    ]
  },
  "i7-relativity": {
    "archetype": "spheres",
    "title": "One separation, two readings",
    "left": "Earth clock reads Δt, Δx",
    "right": "Ship clock reads proper time Δτ = Δt/γ",
    "distanceLabel": "relative speed v, factor γ = 1/√(1−v²/c²)",
    "point": "same event pair",
    "note": "Both frames disagree on time and distance but compute the same invariant interval s² = (c·Δt)² − Δx².",
    "caption": "Two observers split one fixed spacetime interval into different amounts of time and space; the Lorentz factor γ sets how much each stretches."
  },
  "i8-lab-analysis": {
    "archetype": "curve",
    "title": "Least-Squares Fit with Residuals",
    "caption": "Measured points with error bars and the best-fit line; the vertical residual gaps test the model, and the scatter sets the slope uncertainty.",
    "xlabel": "time squared t² (s²)",
    "ylabel": "distance h (m)",
    "shape": "line",
    "points": [
      {
        "x": 1,
        "y": 0.95,
        "label": "noisy point, weak pull"
      },
      {
        "x": 2,
        "y": 2.05,
        "label": "residual gap"
      },
      {
        "x": 3,
        "y": 2.9,
        "label": "on the fit line"
      },
      {
        "x": 4,
        "y": 4.1,
        "label": "slope = a/2"
      },
      {
        "x": 5,
        "y": 4.95,
        "label": "intercept = 0"
      }
    ]
  },
  "a0-reading-playbook": {
    "archetype": "stack",
    "title": "What a physics result rests on",
    "caption": "A paper's headline result is only as trustworthy as the layers beneath it: assumptions fix the system, approximations simplify it, the regime bounds where they hold, and validation tests the prediction against data.",
    "totalLabel": "Trust in the result",
    "segments": [
      {
        "label": "Assumptions (system + boundary)",
        "frac": 0.3
      },
      {
        "label": "Approximations (dropped terms)",
        "frac": 0.3
      },
      {
        "label": "Regime of validity (v/c<<1, kT>>hf)",
        "frac": 0.25
      },
      {
        "label": "Validation vs data",
        "frac": 0.15
      }
    ]
  },
  "a1-simulation-project": {
    "archetype": "pipeline",
    "title": "One step of a numerical simulation",
    "caption": "Read the current state and a time step Dt, evaluate the governing force or rate, and produce the next state. Stability keeps the loop bounded; convergence ties the result to the true trajectory as Dt shrinks.",
    "boxes": [
      {
        "label": "State y(t)",
        "sub": "position, velocity"
      },
      {
        "label": "Force law f(y,t)",
        "sub": "dy/dt = f"
      },
      {
        "label": "Step by Dt",
        "sub": "y + Dt*f"
      },
      {
        "label": "Next state y(t+Dt)",
        "sub": "stable? converged?"
      }
    ]
  },
  "a2-experiment-design": {
    "archetype": "barsToValue",
    "title": "From repeated readings to a value with uncertainty",
    "caption": "Random scatter shrinks as 1/sqrt(N) toward the mean; a systematic offset shifts the whole center and survives every average.",
    "barsTitle": "Repeated timing readings (s)",
    "bars": [
      1.2,
      1.24,
      1.18,
      1.22,
      1.21,
      1.19,
      1.23,
      1.2
    ],
    "value": "1.21 ± 0.02 s",
    "valueSub": "mean ± σ/√N",
    "notes": [
      "Random error falls as 1/√N with more trials",
      "Systematic offset (e.g. 0.15 s reaction lag) shifts the center and stays fixed",
      "Calibration removes the offset; averaging cannot"
    ]
  },
  "a3-computational-physics": {
    "archetype": "barsToValue",
    "title": "Monte Carlo estimate of pi from random samples",
    "caption": "Random points thrown into the unit square; the fraction inside the quarter circle times four estimates pi, with the error bar shrinking as 1/sqrt(N).",
    "barsTitle": "Samples inside quarter circle (fraction f)",
    "bars": [
      "N = 100: f ≈ 0.79",
      "N = 1,000: f ≈ 0.785",
      "N = 10,000: f ≈ 0.7854"
    ],
    "value": "π ≈ 4f ≈ 3.14",
    "valueSub": "estimate = 4 × fraction inside",
    "notes": [
      "Error falls as 1/√N",
      "Quartering the error needs 16× samples",
      "Scaling holds in any dimension"
    ]
  },
  "a4-advanced-em": {
    "archetype": "cycle",
    "title": "How E and B sustain an electromagnetic wave",
    "caption": "Faraday's law and the Ampere-Maxwell law feed the electric and magnetic fields into each other, propagating energy at c = 1/sqrt(mu0 eps0).",
    "nodes": [
      {
        "label": "Changing E field"
      },
      {
        "label": "Ampere-Maxwell law"
      },
      {
        "label": "Changing B field"
      },
      {
        "label": "Faraday's law"
      }
    ]
  },
  "a5-modern-physics": {
    "archetype": "curve",
    "title": "Band gap sets the absorption edge",
    "caption": "A photon is absorbed only when its energy hf reaches the band gap E_g; below the edge the solid is transparent, above it electrons cross to the conduction band and carry current.",
    "xlabel": "Photon energy hf (eV)",
    "ylabel": "Absorption / conduction",
    "shape": "line",
    "points": [
      {
        "x": 0.3,
        "y": 0,
        "label": "below gap: transparent"
      },
      {
        "x": 1.1,
        "y": 0,
        "label": "edge: E_g = 1.1 eV (Si)"
      },
      {
        "x": 1.9,
        "y": 0.8,
        "label": "red light absorbed"
      },
      {
        "x": 2.6,
        "y": 1,
        "label": "blue light absorbed"
      }
    ]
  },
  "a6-final-project": {
    "archetype": "pipeline",
    "title": "The final-project pipeline",
    "caption": "One physics question carried from a proposal that isolates the system, through evidence that tests the claim, to a defense that survives a limiting case.",
    "boxes": [
      {
        "label": "Proposal",
        "sub": "isolate system, state claim"
      },
      {
        "label": "Evidence",
        "sub": "measure or derive, fit the law"
      },
      {
        "label": "Defense",
        "sub": "hold at a limiting case"
      }
    ]
  }
};
