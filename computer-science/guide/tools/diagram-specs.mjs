export const SPECS = {
  "00-orientation": {
    "archetype": "cycle",
    "title": "The three-loop learning system",
    "nodes": [
      {
        "label": "Abstraction: name the contract"
      },
      {
        "label": "Write code to the contract"
      },
      {
        "label": "Debug: close expected vs actual"
      },
      {
        "label": "Commit the working state"
      },
      {
        "label": "git bisect locates the break"
      }
    ],
    "caption": "Each pass names a contract, runs it, closes the gap between expected and actual, and snapshots the working state, so the next break is found by bisection in log2 N checks."
  },
  "01-programming": {
    "archetype": "pipeline",
    "title": "One run of a program",
    "caption": "Input lands in a variable, a branch picks a path, and a function returns a result for the next step.",
    "boxes": [
      {
        "label": "Input",
        "sub": "typed password"
      },
      {
        "label": "Variable",
        "sub": "binds name to value"
      },
      {
        "label": "if / else",
        "sub": "test picks the path"
      },
      {
        "label": "Function",
        "sub": "login() -> bool"
      },
      {
        "label": "Result",
        "sub": "success or reject"
      }
    ]
  },
  "02-data-structures": {
    "archetype": "matrix",
    "title": "Lookup cost by structure and operation",
    "caption": "The same keys cost different work depending on the layout: arrays scan, hash tables jump to one bucket, balanced trees halve the range while keeping order. The best choice flips with the operation.",
    "rowTitle": "Structure",
    "colTitle": "Operation",
    "rows": [
      "Array",
      "Hash table",
      "Balanced BST"
    ],
    "cols": [
      "Find by key",
      "Insert",
      "List in order"
    ],
    "cells": [
      [
        "O(n)",
        "O(1)",
        "O(n)"
      ],
      [
        "O(1) avg",
        "O(1) avg",
        "O(n log n)"
      ],
      [
        "O(log n)",
        "O(log n)",
        "O(n)"
      ]
    ]
  },
  "03-algorithms": {
    "archetype": "curve",
    "title": "Linear vs binary search: comparisons as n grows",
    "xlabel": "input size n",
    "ylabel": "comparisons (worst case)",
    "shape": "line",
    "points": [
      {
        "x": 0,
        "y": 0,
        "label": "n=1: both ~1"
      },
      {
        "x": 1,
        "y": 1,
        "label": "linear O(n): tracks n"
      },
      {
        "x": 2,
        "y": 2,
        "label": "n doubles, linear work doubles"
      },
      {
        "x": 4,
        "y": 0.5,
        "label": "binary O(log n): nearly flat"
      }
    ],
    "caption": "Linear search costs O(n) and climbs in a straight line, while binary search costs O(log n) and stays nearly flat as n grows; the gap widens with every doubling of n."
  },
  "04-computer-architecture": {
    "archetype": "pipeline",
    "title": "The five-stage instruction pipeline with cache",
    "caption": "An instruction flows through fetch, decode, execute, memory, and write-back; the cache between the CPU and main memory hides memory latency.",
    "boxes": [
      {
        "label": "Fetch",
        "sub": "read instruction from memory"
      },
      {
        "label": "Decode",
        "sub": "identify op and registers"
      },
      {
        "label": "Execute",
        "sub": "ALU computes result"
      },
      {
        "label": "Memory",
        "sub": "load or store via cache"
      },
      {
        "label": "Write-back",
        "sub": "store result in register"
      }
    ]
  },
  "05-operating-systems": {
    "archetype": "pipeline",
    "title": "From process to physical hardware through the kernel",
    "caption": "A process sees a private CPU and private memory; the kernel maps virtual pages to RAM or disk and time-slices the single CPU across the ready queue.",
    "boxes": [
      {
        "label": "Process",
        "sub": "address space + registers + file descriptors"
      },
      {
        "label": "Kernel",
        "sub": "system calls + timer interrupt"
      },
      {
        "label": "Page table",
        "sub": "virtual page to physical frame or disk"
      },
      {
        "label": "Scheduler",
        "sub": "ready queue, round-robin quantum"
      },
      {
        "label": "CPU + RAM",
        "sub": "one core, finite frames"
      }
    ]
  },
  "06-networking": {
    "archetype": "pipeline",
    "title": "A message descends the protocol stack",
    "caption": "Each layer wraps the data above it in its own header on the way down, and the receiver strips headers in reverse on the way up. Throughput across the path obeys window / RTT.",
    "boxes": [
      {
        "label": "Application",
        "sub": "HTTP request bytes"
      },
      {
        "label": "Transport (TCP)",
        "sub": "segments, seq #, ACKs"
      },
      {
        "label": "Network (IP)",
        "sub": "best-effort packets, routing"
      },
      {
        "label": "Link",
        "sub": "frames over Wi-Fi / cable"
      }
    ]
  },
  "07-databases": {
    "archetype": "pipeline",
    "title": "From schema to a consistent commit",
    "caption": "A typed schema constrains the data, SQL reads and writes it, and a transaction commits every write together or rolls them all back to keep the database consistent.",
    "boxes": [
      {
        "label": "Schema",
        "sub": "typed tables + keys"
      },
      {
        "label": "Constraints",
        "sub": "unique + foreign key"
      },
      {
        "label": "SQL query",
        "sub": "select / insert / join"
      },
      {
        "label": "Transaction",
        "sub": "all writes or none"
      },
      {
        "label": "Consistent state",
        "sub": "invariants hold"
      }
    ]
  },
  "08-software-engineering": {
    "archetype": "pipeline",
    "title": "How a code change reaches users",
    "caption": "Each gate rejects a different class of defect: tests catch broken behavior, review catches what a second reader sees, and the release gate catches what slipped through.",
    "boxes": [
      {
        "label": "Code change",
        "sub": "edit + intent"
      },
      {
        "label": "Test suite",
        "sub": "pins behavior; red on regression"
      },
      {
        "label": "Code review",
        "sub": "second reader on the diff"
      },
      {
        "label": "Release gate",
        "sub": "CI must be green"
      },
      {
        "label": "Users",
        "sub": "production"
      }
    ]
  },
  "i0-discrete-structures": {
    "archetype": "pipeline",
    "title": "From course conflicts to exam slots",
    "caption": "Each course becomes a node, shared students become edges, and a proper coloring of the conflict graph assigns each course a non-conflicting exam slot; the fewest colors needed is the chromatic number.",
    "boxes": [
      {
        "label": "Courses",
        "sub": "nodes in the graph"
      },
      {
        "label": "Shared students",
        "sub": "edges between nodes"
      },
      {
        "label": "Color the graph",
        "sub": "adjacent nodes differ"
      },
      {
        "label": "Exam slots",
        "sub": "min colors = chromatic number"
      }
    ]
  },
  "i1-programming-languages": {
    "archetype": "pipeline",
    "title": "How source text becomes behavior",
    "caption": "A program flows through four stages: lexing splits text into tokens, parsing builds a syntax tree, the type checker rejects ill-typed trees, and the evaluator produces a result. Each stage consumes the previous stage's output.",
    "boxes": [
      {
        "label": "Source text",
        "sub": "\"12\" + 3"
      },
      {
        "label": "Lexer → tokens",
        "sub": "\"12\", +, 3"
      },
      {
        "label": "Parser → syntax tree",
        "sub": "(+ \"12\" 3)"
      },
      {
        "label": "Type checker",
        "sub": "str + int → error / coerce"
      },
      {
        "label": "Evaluator → behavior",
        "sub": "\"123\" or TypeError"
      }
    ]
  },
  "i2-compilers": {
    "archetype": "pipeline",
    "title": "The compiler pipeline",
    "caption": "A program flows from raw characters to target instructions, one checkable stage at a time.",
    "boxes": [
      {
        "label": "Source text",
        "sub": "3 + 4 * 2"
      },
      {
        "label": "Lexer",
        "sub": "chars to tokens"
      },
      {
        "label": "Parser",
        "sub": "tokens to AST"
      },
      {
        "label": "Semantic analysis",
        "sub": "types and scopes"
      },
      {
        "label": "Code generation",
        "sub": "AST to instructions"
      }
    ]
  },
  "i3-distributed-systems": {
    "archetype": "pipeline",
    "title": "Replication, Consensus, and a Partition",
    "boxes": [
      {
        "label": "Replicas",
        "sub": "3 nodes, each a copy of the log"
      },
      {
        "label": "Consensus",
        "sub": "majority quorum (2 of 3) fixes next entry"
      },
      {
        "label": "Committed log",
        "sub": "one agreed order of events"
      },
      {
        "label": "Partition",
        "sub": "minority side loses quorum, refuses writes"
      }
    ],
    "caption": "A write replicates to all nodes, consensus commits it once a majority quorum agrees, every node replays one ordered log, and a partition leaves the minority side without a quorum."
  },
  "i4-security": {
    "archetype": "pipeline",
    "title": "Untrusted input crossing the trust boundary",
    "caption": "Each attacker-controlled input must pass authentication, validation, and parameterized confinement before it reaches trusted state; a missing check is the vulnerability.",
    "boxes": [
      {
        "label": "Untrusted input",
        "sub": "' OR '1'='1"
      },
      {
        "label": "Authentication",
        "sub": "prove who sent it"
      },
      {
        "label": "Input validation",
        "sub": "legal shape only"
      },
      {
        "label": "Prepared statement",
        "sub": "bytes bind as data"
      },
      {
        "label": "Trusted state",
        "sub": "users table rows"
      }
    ]
  },
  "i5-ai-ml": {
    "archetype": "curve",
    "title": "Training vs test loss: the overfitting gap",
    "xlabel": "Training time (epochs)",
    "ylabel": "Loss",
    "shape": "concave",
    "points": [
      {
        "x": 0.05,
        "y": 0.95,
        "label": "Start: high loss"
      },
      {
        "x": 0.45,
        "y": 0.3,
        "label": "Test loss minimum"
      },
      {
        "x": 0.95,
        "y": 0.05,
        "label": "Training loss to 0"
      },
      {
        "x": 0.95,
        "y": 0.55,
        "label": "Test loss rises: overfit"
      }
    ],
    "caption": "Training loss falls steadily toward zero as the model fits the data. Test loss falls then rises once the model memorizes noise. The widening gap between the two curves is overfitting, and the best model sits at the test-loss minimum."
  },
  "i6-graphics-hci": {
    "archetype": "pipeline",
    "title": "The rendering pipeline: geometry to pixels",
    "caption": "A triangle flows one way through fixed stages, with each stage writing into the buffer the next stage reads.",
    "boxes": [
      {
        "label": "Vertex transform",
        "sub": "world coords to screen coords"
      },
      {
        "label": "Rasterize",
        "sub": "covered pixels become fragments"
      },
      {
        "label": "Shade fragment",
        "sub": "assign each fragment a color"
      },
      {
        "label": "Depth test",
        "sub": "keep nearest fragment per pixel"
      },
      {
        "label": "Framebuffer",
        "sub": "final pixels on screen"
      }
    ]
  },
  "i7-theory": {
    "archetype": "parts",
    "title": "The language hierarchy and its machines",
    "caption": "Each ring is a class of languages; the machine on the ring is the minimum resource needed to decide it. Adding memory moves a problem outward.",
    "center": "Recognizable languages (Turing machines)",
    "parts": [
      "Decidable: TM halts on every input",
      "Context-free: pushdown automaton (stack)",
      "Regular: finite automaton (fixed states)",
      "NP-complete: hardest in NP, checkable fast",
      "Undecidable: halting problem, no decider"
    ]
  },
  "i8-cloud-devops": {
    "archetype": "pipeline",
    "title": "From commit to a running service under an SLO",
    "caption": "A code change passes through build, test, and deploy stages, then runs as a service whose SLO and error budget gate how often the next change ships.",
    "boxes": [
      {
        "label": "Commit",
        "sub": "push to shared repo"
      },
      {
        "label": "Build",
        "sub": "package into container image"
      },
      {
        "label": "Test",
        "sub": "gate: pass or block deploy"
      },
      {
        "label": "Deploy",
        "sub": "ship image to cloud"
      },
      {
        "label": "Run + SLO",
        "sub": "99.9% target, error budget tracked"
      }
    ]
  },
  "a0-reading-playbook": {
    "archetype": "pipeline",
    "title": "Reading a systems paper as a structured argument",
    "caption": "Move from the headline claim down to the baseline, ablation, and threats that decide whether the result holds.",
    "boxes": [
      {
        "label": "Claim",
        "sub": "the speedup or scaling result"
      },
      {
        "label": "Method",
        "sub": "the new design or component"
      },
      {
        "label": "Baseline",
        "sub": "current prior art it beats"
      },
      {
        "label": "Ablation",
        "sub": "remove component, remeasure gain"
      },
      {
        "label": "Threats to validity",
        "sub": "workloads and scales where it fails"
      }
    ]
  },
  "a1-systems-project": {
    "archetype": "pipeline",
    "title": "A request through a service pipeline",
    "caption": "A request enters the service, queues for a worker, processes against shared state, and returns a result or hits a failure mode. A benchmark reads latency and throughput as load rises toward saturation.",
    "boxes": [
      {
        "label": "Request in",
        "sub": "arrival rate λ"
      },
      {
        "label": "Queue",
        "sub": "grows when λ > μ"
      },
      {
        "label": "Worker pool",
        "sub": "service rate μ"
      },
      {
        "label": "Shared state",
        "sub": "lock / pool / cache"
      },
      {
        "label": "Result or failure",
        "sub": "latency W, throughput"
      }
    ]
  },
  "a2-algorithm-research": {
    "archetype": "pipeline",
    "title": "The algorithm research loop",
    "caption": "From a problem to a proven lower bound, an amortized cost, and an experiment that confirms the predicted running time.",
    "boxes": [
      {
        "label": "Problem",
        "sub": "Sort n rows; how fast is possible?"
      },
      {
        "label": "Lower bound",
        "sub": "Decision tree: Omega(n log n)"
      },
      {
        "label": "Amortized cost",
        "sub": "Doubling array: O(1) per append"
      },
      {
        "label": "Experiment",
        "sub": "Time vs input size confirms slope"
      }
    ]
  },
  "a3-security-audit": {
    "archetype": "pipeline",
    "title": "An attack path from input to asset, cut by a mitigation",
    "caption": "An attacker drives a controlled input through program states until it reaches a protected asset. A mitigation cuts one edge so the asset becomes unreachable.",
    "boxes": [
      {
        "label": "Attacker input",
        "sub": "Form field, cookie, URL param"
      },
      {
        "label": "Reachable state",
        "sub": "Unvalidated query built"
      },
      {
        "label": "Mitigation (edge cut)",
        "sub": "Parameterize / authorize"
      },
      {
        "label": "Protected asset",
        "sub": "Grades table, admin access"
      }
    ]
  },
  "a4-ml-evaluation": {
    "archetype": "pipeline",
    "title": "From one accuracy score to a deployment decision",
    "caption": "Predictions split across metric choice, per-slice performance, calibration, and a distribution-shift stress test before any go or no-go call.",
    "boxes": [
      {
        "label": "Predictions",
        "sub": "labels y, scores p"
      },
      {
        "label": "Confusion matrix",
        "sub": "TP, FP, TN, FN"
      },
      {
        "label": "Metric choice",
        "sub": "precision vs recall, F1, AUC"
      },
      {
        "label": "Per-slice breakdown",
        "sub": "find where it fails"
      },
      {
        "label": "Calibration",
        "sub": "p% confident, p% right"
      },
      {
        "label": "Shift stress test",
        "sub": "skew class balance, add noise"
      },
      {
        "label": "Deploy decision",
        "sub": "go / no-go"
      }
    ]
  },
  "a5-product-engineering": {
    "archetype": "pipeline",
    "title": "From user need to running product",
    "boxes": [
      {
        "label": "Requirements",
        "sub": "testable claims about load, failure, scale"
      },
      {
        "label": "Design tradeoff",
        "sub": "pick which conflicting requirement wins"
      },
      {
        "label": "Implementation",
        "sub": "build the chosen side"
      },
      {
        "label": "Observability",
        "sub": "logs, metrics, traces watch it run"
      }
    ],
    "caption": "A user need flows left to right; production signals from observability feed back to revise the requirements."
  },
  "a6-final-project": {
    "archetype": "pipeline",
    "title": "From proposal to defense",
    "caption": "A capstone moves a scoped, measurable claim through the build into evidence that the defense reads back as proof.",
    "boxes": [
      {
        "label": "Proposal",
        "sub": "falsifiable claim + acceptance bar"
      },
      {
        "label": "Build",
        "sub": "smallest thing that can meet the bar"
      },
      {
        "label": "Evidence",
        "sub": "tests, benchmarks, logs"
      },
      {
        "label": "Defense",
        "sub": "evidence checked against the bar"
      }
    ]
  },
};
