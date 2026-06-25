// Per-module diagram specifications for the deterministic SVG engine.
// Each entry supplies labels and values only; the engine in diagrams.mjs lays
// out coordinates. Run: node tools/diagrams.mjs
export const SPECS = {
  "00-orientation": {
    "archetype": "parts",
    "title": "From load to symptom at a joint",
    "center": "Joint as lever",
    "parts": [
      "External load",
      "Moment arm",
      "Joint torque",
      "Muscle tension",
      "Tissue stress",
      "Symptom timeline",
      "Safety boundary"
    ],
    "caption": "Load acting through a moment arm sets joint torque; muscle tension balances it, repeated tissue stress drives adaptation or irritation, the nervous system reports a symptom over time, and a safety boundary marks signals that call for clinical assessment."
  },
  "01-bones-joints": {
    "archetype": "parts",
    "title": "One load, five tissues",
    "caption": "A loaded joint reaches bone, cartilage, ligament, tendon, and fascia through a moment arm, with the nerve reporting strain.",
    "center": "Loaded joint",
    "parts": [
      "Bone (lever)",
      "Cartilage (cushions contact)",
      "Ligament (bounds range)",
      "Tendon (pulls the lever)",
      "Fascia (spreads load)",
      "Nerve (reports strain)"
    ]
  },
  "02-muscle-architecture": {
    "archetype": "parts",
    "title": "Inside a pennate muscle",
    "center": "Muscle belly",
    "parts": [
      "Muscle fiber",
      "Fascicle (bundle of fibers)",
      "Fascia (wrapping sleeve)",
      "Tendon (line of pull)",
      "Pennation angle (fiber-to-tendon)",
      "Cross-sectional area (fibers across the pull)"
    ],
    "caption": "Fibers bundle into fascicles wrapped in fascia and angle off the tendon at the pennation angle; the cross-sectional area cut across the line of pull sets peak force while fiber length sets shortening range."
  },
  "03-motor-control": {
    "archetype": "parts",
    "title": "One motor unit",
    "caption": "A single motor neuron and every muscle fiber it commands act as one motor unit; the cord grades force by recruiting more units and firing them faster, small units before large.",
    "center": "Motor unit",
    "parts": [
      "Motor neuron (the command)",
      "Axon terminal",
      "Neuromuscular junction",
      "Muscle fibers (the crew)",
      "Muscle spindle (stretch sense)",
      "Spinal cord (reflex loop)"
    ]
  },
  "04-levers-torque": {
    "archetype": "barsToValue",
    "title": "Torque at the elbow: force times moment arm",
    "barsTitle": "What sets the turning effort",
    "bars": [
      "Muscle force (biceps tension)",
      "Moment arm (axis to line of pull)"
    ],
    "value": "Joint torque",
    "valueSub": "tau = F * d",
    "notes": [
      "Muscle inserts near the joint, so its moment arm is short",
      "A load held far out has a long moment arm, so it wins torque per unit weight",
      "Balance: F_muscle * d_muscle = W_load * d_load"
    ],
    "caption": "Joint torque is the product of force and its moment arm. Because the biceps inserts close to the elbow axis, it must generate large force to balance a load held far out on the forearm."
  },
  "05-posture-gait": {
    "archetype": "pipeline",
    "title": "A loaded joint as a lever",
    "boxes": [
      {
        "label": "Load",
        "sub": "weight of the object"
      },
      {
        "label": "Moment arm",
        "sub": "distance from the joint"
      },
      {
        "label": "Torque",
        "sub": "load x moment arm"
      },
      {
        "label": "Muscle effort",
        "sub": "pulls to counter torque"
      },
      {
        "label": "Symptom timeline",
        "sub": "tissue adapts or worsens"
      },
      {
        "label": "Safety boundary",
        "sub": "red flags end self-management"
      }
    ],
    "caption": "A movement screen reads a joint as a lever: load acting across a moment arm sets the torque the muscle must counter, and the symptom timeline marks where self-management ends and assessment begins."
  },
  "06-tension-loads": {
    "archetype": "matrix",
    "title": "Four muscle actions under load",
    "caption": "How length change and force outcome sort concentric, eccentric, isometric, and stretch-shortening actions at one loaded joint.",
    "rowTitle": "Muscle length",
    "colTitle": "Force vs load",
    "rows": [
      "Shortens",
      "Lengthens",
      "Holds"
    ],
    "cols": [
      "Muscle force wins",
      "Muscle force yields",
      "Force balances load"
    ],
    "cells": [
      [
        "Concentric: curl the bag up",
        "",
        ""
      ],
      [
        "",
        "Eccentric: lower the bag",
        ""
      ],
      [
        "",
        "",
        "Isometric: pause and hold"
      ]
    ],
    "note": "Stretch-shortening chains a fast eccentric into a concentric, storing elastic tension then releasing it."
  },
  "07-tendons-adaptation": {
    "archetype": "pipeline",
    "title": "One load travels muscle to tendon to bone, on two repair clocks",
    "caption": "The same training load lifts muscle strength in weeks but tendon collagen capacity over months, opening a window where strength outruns the tendon.",
    "boxes": [
      {
        "label": "Training load",
        "sub": "reps and weight added each week"
      },
      {
        "label": "Muscle",
        "sub": "rich blood supply, strengthens in weeks"
      },
      {
        "label": "Tendon",
        "sub": "poor blood supply, collagen remodels over months"
      },
      {
        "label": "Bone",
        "sub": "force anchor, adapts slowest"
      },
      {
        "label": "Capacity gap",
        "sub": "strength outpaces tendon, ache appears"
      }
    ]
  },
  "08-cramps-pain-basics": {
    "archetype": "matrix",
    "title": "Sorting a muscle symptom into a lane",
    "rowTitle": "Symptom",
    "colTitle": "Check",
    "rows": [
      "Calf cramp",
      "Two-day soreness",
      "Numbness + weakness"
    ],
    "cols": [
      "Load vs recovery",
      "Red-flag screen",
      "Action"
    ],
    "cells": [
      [
        "Load outpaced fluid",
        "Clear",
        "Self-manage"
      ],
      [
        "Load outpaced recovery",
        "Clear",
        "Self-manage"
      ],
      [
        "Not load-driven",
        "Fails",
        "Assess"
      ]
    ],
    "caption": "Each symptom runs the load-recovery check and the red-flag screen; clearing the screen routes to self-management, failing it routes to clinical assessment."
  },
  "i0-neck-shoulder": {
    "archetype": "parts",
    "title": "Shoulder complex: what holds the joint and what moves the lever",
    "center": "Humeral head in shallow glenoid",
    "parts": [
      "Rotator cuff (seats the head)",
      "Deltoid (raises the arm)",
      "Glenoid socket (shallow, mobile)",
      "Scapula (rotates on rib cage)",
      "Trapezius (lifts scapula)",
      "Serratus anterior (rotates scapula up)",
      "Load on moment arm (sets demand)"
    ],
    "caption": "The cuff and socket trade stability for reach while the scapula keeps the socket under a load acting through its moment arm."
  },
  "i1-spine-core-pelvis": {
    "archetype": "parts",
    "title": "Spine, core, and pelvis as one load system",
    "center": "Spinal column",
    "parts": [
      "Cervical curve",
      "Thoracic curve",
      "Lumbar curve",
      "Core cylinder (abdominal + deep back muscles)",
      "Intra-abdominal pressure",
      "Pelvis (load base)",
      "Load moment arm to lumbar segment"
    ],
    "caption": "The spine stacks in curves inside a pressurized core cylinder seated on the pelvis; a load's moment arm to a lumbar segment sets how hard the core must brace."
  },
  "i2-hip-knee-ankle": {
    "archetype": "parts",
    "title": "The leg as a stacked kinetic chain",
    "center": "Ground reaction force",
    "parts": [
      "Foot: force enters here",
      "Ankle: calf controls shin rotation",
      "Knee: quadriceps hold flexion torque",
      "Hip: extensors and abductors balance load",
      "Trunk: load line sets each moment arm"
    ],
    "caption": "Ground force enters at the foot and travels up through ankle, knee, and hip; each joint pays torque equal to that force times its own moment arm."
  },
  "i3-upper-limb-grip": {
    "archetype": "parts",
    "title": "What carries and limits a grip",
    "center": "Grip force at the hand",
    "parts": [
      "Forearm flexor muscles",
      "Finger tendons across the wrist",
      "Wrist joint (lever)",
      "Elbow joint (lever)",
      "Median nerve in carpal tunnel",
      "Tissue capacity and recovery"
    ],
    "caption": "Grip force starts in the forearm flexors, travels through tendons across the wrist, is shaped by the wrist and elbow moment arms, and is limited by the median nerve in the carpal tunnel and by tissue capacity over repeated load."
  },
  "i4-pain-science": {
    "archetype": "pipeline",
    "title": "From danger signal to felt pain",
    "caption": "Nociception travels tissue to spinal cord to brain, where context sets the gain; sensitization raises that gain so a fixed load produces a louder pain signal.",
    "boxes": [
      {
        "label": "Tissue load",
        "sub": "backpack, stairs, desk"
      },
      {
        "label": "Nociceptors fire",
        "sub": "danger signal, not damage"
      },
      {
        "label": "Spinal cord gate",
        "sub": "scales the signal up or down"
      },
      {
        "label": "Brain weighs context",
        "sub": "sleep, stress, meaning set the gain"
      },
      {
        "label": "Pain output",
        "sub": "protective decision once threshold is crossed"
      }
    ]
  },
  "i5-fatigue-recovery": {
    "archetype": "curve",
    "title": "Capacity over a training cycle",
    "caption": "Each load dips capacity through fatigue; matched recovery lifts it above its prior level, while stacked loads that outrun recovery cross the symptom line.",
    "xlabel": "Time (sessions across weeks)",
    "ylabel": "Tissue capacity",
    "shape": "line",
    "points": [
      {
        "x": 0,
        "y": 5,
        "label": "Baseline"
      },
      {
        "x": 1,
        "y": 3,
        "label": "Load: fatigue dip"
      },
      {
        "x": 2,
        "y": 6,
        "label": "Recovery overshoot"
      },
      {
        "x": 3,
        "y": 4,
        "label": "Next load"
      },
      {
        "x": 4,
        "y": 7,
        "label": "Capacity grows"
      },
      {
        "x": 5,
        "y": 5,
        "label": "Stacked load, short sleep"
      },
      {
        "x": 6,
        "y": 2,
        "label": "Deficit: symptom line"
      }
    ]
  },
  "i6-mobility-flexibility": {
    "archetype": "stack",
    "title": "What limits your range of motion",
    "segments": [
      {
        "label": "Passive tissue length",
        "frac": 0.4
      },
      {
        "label": "Joint stiffness",
        "frac": 0.2
      },
      {
        "label": "Stretch tolerance",
        "frac": 0.25
      },
      {
        "label": "End-range strength and control",
        "frac": 0.15
      }
    ],
    "totalLabel": "Usable range of motion",
    "caption": "Usable range stacks tissue length, joint stiffness, nervous-system stretch tolerance, and end-range strength. The layer you feel first is your real limit, and stretching mainly moves the stretch-tolerance band."
  },
  "i7-physio-session": {
    "archetype": "cycle",
    "title": "The Six Stages of a Physiotherapy Session",
    "caption": "History estimates load, assessment loads the structure and reads the symptom response, and that response sets the exercise dose and home plan.",
    "nodes": [
      {
        "label": "History (estimate load)"
      },
      {
        "label": "Assessment (load + read response)"
      },
      {
        "label": "Education (explain the read)"
      },
      {
        "label": "Exercise (set dose below flare)"
      },
      {
        "label": "Manual therapy (lower irritability)"
      },
      {
        "label": "Home plan (repeat the dose)"
      }
    ]
  },
  "i8-rehab-progression": {
    "archetype": "curve",
    "title": "Tissue capacity vs applied load over a rehab progression",
    "xlabel": "Rehab stage (time)",
    "ylabel": "Load tolerated",
    "shape": "concave",
    "points": [
      {
        "x": 0.1,
        "y": 0.15,
        "label": "Symptom control"
      },
      {
        "x": 0.4,
        "y": 0.45,
        "label": "Capacity"
      },
      {
        "x": 0.7,
        "y": 0.75,
        "label": "Skill"
      },
      {
        "x": 0.92,
        "y": 0.95,
        "label": "Return"
      }
    ],
    "caption": "Capacity climbs as load is dosed just above the current rung; the curve flattens near the return target where each gain costs more loading. Each step advances only while the 24-hour symptom response stays under the irritability ceiling."
  },
  "a0-strain-tendinopathy": {
    "archetype": "matrix",
    "title": "Strain vs sprain vs tendinopathy",
    "caption": "Each injury maps to one failing tissue, one load pattern, and one healing speed set by blood supply.",
    "rowTitle": "Injury",
    "colTitle": "Property",
    "rows": [
      "Strain",
      "Sprain",
      "Tendinopathy"
    ],
    "cols": [
      "Tissue",
      "Load pattern",
      "Healing speed"
    ],
    "cells": [
      [
        "Muscle-tendon unit",
        "Sudden overload",
        "Fast (rich blood)"
      ],
      [
        "Joint ligament",
        "Sudden twist",
        "Slow (poor blood)"
      ],
      [
        "Tendon",
        "Repeated overload",
        "Slow (poor blood)"
      ]
    ]
  },
  "a1-cramps-spasms-spasticity": {
    "archetype": "pipeline",
    "title": "One involuntary contraction, three causes",
    "caption": "An unwanted muscle contraction splits by trigger and stretch response into a fatigue cramp, a protective guarding spasm, and velocity-dependent spasticity.",
    "boxes": [
      {
        "label": "Involuntary contraction",
        "sub": "muscle fires unbidden"
      },
      {
        "label": "Cramp",
        "sub": "fatigue + electrolytes, one muscle"
      },
      {
        "label": "Guarding spasm",
        "sub": "pain reflex splints an injury"
      },
      {
        "label": "Spasticity",
        "sub": "velocity-dependent, lost reflex brake"
      }
    ]
  },
  "a2-manual-therapy-limits": {
    "archetype": "pipeline",
    "title": "Passive technique opens a window; active load builds the gain",
    "caption": "Manual therapy, massage, and modalities lower symptom sensitivity for a short window; loading inside that window drives the tissue adaptation that lasts, while a safety check routes red-flag symptoms to assessment.",
    "boxes": [
      {
        "label": "Passive technique",
        "sub": "massage, mobilization, heat"
      },
      {
        "label": "Relief window",
        "sub": "sensitivity drops, minutes to hours"
      },
      {
        "label": "Active load",
        "sub": "graded reps near capacity"
      },
      {
        "label": "Tissue adaptation",
        "sub": "lasting capacity gain"
      },
      {
        "label": "Safety check",
        "sub": "red flags route to assessment"
      }
    ]
  },
  "a3-exercise-therapy": {
    "archetype": "curve",
    "title": "Load, recovery, and tissue capacity over time",
    "xlabel": "Weeks of graded exposure",
    "ylabel": "Tissue capacity",
    "shape": "concave",
    "points": [
      {
        "x": 0,
        "y": 1,
        "label": "Starting capacity"
      },
      {
        "x": 2,
        "y": 2.3,
        "label": "Load just above capacity, recovery follows: capacity climbs"
      },
      {
        "x": 3,
        "y": 2.8,
        "label": "Ache calms within a day, builds"
      },
      {
        "x": 4,
        "y": 1.6,
        "label": "Load doubled overnight, recovery skipped: capacity dips"
      }
    ],
    "caption": "Capacity rises when each load step stays just above current capacity and recovery follows, and it dips when load outruns recovery."
  },
  "a4-ergonomics-sport": {
    "archetype": "curve",
    "title": "Muscle force rises with the load's moment arm",
    "caption": "Holding a fixed weight, the torque the muscle must balance grows in proportion to the moment arm, the distance from the joint axis to the load line; pull the load to the axis and the required force drops toward zero.",
    "xlabel": "Moment arm (load distance from joint axis)",
    "ylabel": "Muscle force to balance the load",
    "shape": "line",
    "points": [
      {
        "x": 0,
        "y": 0,
        "label": "Load at axis: near-zero torque"
      },
      {
        "x": 0.5,
        "y": 0.5,
        "label": "Bag near hip: moderate load"
      },
      {
        "x": 1,
        "y": 1,
        "label": "Bag at knee: long moment arm, high load"
      }
    ]
  },
  "a5-case-reasoning": {
    "archetype": "parts",
    "title": "One pass of case reasoning",
    "caption": "A back, shoulder, or knee case reads as a loaded structure surrounded by the four reasoning moves, with the safety boundary that overrides them all.",
    "center": "Loaded joint",
    "parts": [
      "Structure under load",
      "Moment arm scales it",
      "Tissue response over time",
      "Load vs capacity",
      "Red-flag boundary"
    ]
  },
  "a6-final-project": {
    "archetype": "pipeline",
    "title": "From body map to a graded recovery plan",
    "caption": "The project chains a labeled body map into a weekly load audit, then a capacity check, then a graded reload, with a safety gate that routes red-flag symptoms to clinical assessment.",
    "boxes": [
      {
        "label": "Body map",
        "sub": "joint, muscles, tendons, moment arm"
      },
      {
        "label": "Load audit",
        "sub": "weekly weight x moment arm, reps, rest"
      },
      {
        "label": "Capacity check",
        "sub": "load vs tissue tolerance"
      },
      {
        "label": "Graded reload",
        "sub": "cut volume, reload, track response"
      },
      {
        "label": "Safety gate",
        "sub": "red flags route to assessment"
      }
    ]
  }
};
