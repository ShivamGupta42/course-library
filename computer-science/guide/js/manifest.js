export const course = {
  "title": "College Computer Science",
  "slug": "college-computer-science",
  "audience": "students building foundations in software, systems, algorithms, and theory",
  "promise": "link programming craft, abstractions, machine behavior, data, networks, and rigorous analysis.",
  "bigQuestion": "How do we design reliable computation under constraints of correctness, scale, and change?",
  "habits": [
    "State the interface before the implementation",
    "Measure complexity and constant factors",
    "Test behavior at boundaries and failure modes",
    "Explain tradeoffs in data layout, concurrency, and security"
  ],
  "tracks": [
    {
      "id": "beginner",
      "title": "Foundations",
      "modules": [
        {
          "id": "00-orientation",
          "title": "Computer Science Learning System",
          "summary": "set up a coding journal, debugging loop, and project workflow",
          "file": "00-orientation.html",
          "concepts": [
            "abstraction",
            "debugging",
            "version control"
          ]
        },
        {
          "id": "01-programming",
          "title": "Programming Fundamentals",
          "summary": "write clear programs using values, control flow, and functions",
          "file": "01-programming.html",
          "concepts": [
            "variables",
            "control flow",
            "functions"
          ]
        },
        {
          "id": "02-data-structures",
          "title": "Data Structures",
          "summary": "choose arrays, lists, maps, stacks, queues, trees, and graphs",
          "file": "02-data-structures.html",
          "concepts": [
            "array",
            "hash table",
            "tree"
          ]
        },
        {
          "id": "03-algorithms",
          "title": "Algorithms and Complexity",
          "summary": "analyze correctness and asymptotic performance",
          "file": "03-algorithms.html",
          "concepts": [
            "Big O",
            "invariant",
            "recursion"
          ]
        },
        {
          "id": "04-computer-architecture",
          "title": "Computer Architecture",
          "summary": "understand binary, memory, CPU, and performance basics",
          "file": "04-computer-architecture.html",
          "concepts": [
            "binary",
            "cache",
            "instruction"
          ]
        },
        {
          "id": "05-operating-systems",
          "title": "Operating Systems",
          "summary": "reason about processes, memory, files, and scheduling",
          "file": "05-operating-systems.html",
          "concepts": [
            "process",
            "virtual memory",
            "filesystem"
          ]
        },
        {
          "id": "06-networking",
          "title": "Computer Networks",
          "summary": "trace packets, protocols, latency, and reliability",
          "file": "06-networking.html",
          "concepts": [
            "protocol",
            "TCP/IP",
            "latency"
          ]
        },
        {
          "id": "07-databases",
          "title": "Databases",
          "summary": "model data, query relational systems, and preserve consistency",
          "file": "07-databases.html",
          "concepts": [
            "schema",
            "SQL",
            "transaction"
          ]
        },
        {
          "id": "08-software-engineering",
          "title": "Software Engineering",
          "summary": "build maintainable code with tests, reviews, and design docs",
          "file": "08-software-engineering.html",
          "concepts": [
            "testing",
            "refactoring",
            "API"
          ]
        }
      ]
    },
    {
      "id": "intermediate",
      "title": "Systems and Theory",
      "modules": [
        {
          "id": "i0-discrete-structures",
          "title": "Discrete Structures",
          "summary": "use logic, proofs, counting, graphs, and recurrence",
          "file": "i0-discrete-structures.html",
          "concepts": [
            "proof",
            "graph",
            "recurrence"
          ]
        },
        {
          "id": "i1-programming-languages",
          "title": "Programming Languages",
          "summary": "compare syntax, semantics, types, and runtimes",
          "file": "i1-programming-languages.html",
          "concepts": [
            "type system",
            "scope",
            "runtime"
          ]
        },
        {
          "id": "i2-compilers",
          "title": "Compilers and Interpreters",
          "summary": "translate source code through parsing, analysis, and code generation",
          "file": "i2-compilers.html",
          "concepts": [
            "lexer",
            "parser",
            "AST"
          ]
        },
        {
          "id": "i3-distributed-systems",
          "title": "Distributed Systems",
          "summary": "build systems across unreliable networks and clocks",
          "file": "i3-distributed-systems.html",
          "concepts": [
            "replication",
            "consensus",
            "partition"
          ]
        },
        {
          "id": "i4-security",
          "title": "Computer Security",
          "summary": "model threats and defend software systems",
          "file": "i4-security.html",
          "concepts": [
            "threat model",
            "authentication",
            "injection"
          ]
        },
        {
          "id": "i5-ai-ml",
          "title": "AI and Machine Learning",
          "summary": "train, evaluate, and critique predictive systems",
          "file": "i5-ai-ml.html",
          "concepts": [
            "features",
            "loss",
            "generalization"
          ]
        },
        {
          "id": "i6-graphics-hci",
          "title": "Graphics and Human-Computer Interaction",
          "summary": "connect rendering, interaction, and user-centered design",
          "file": "i6-graphics-hci.html",
          "concepts": [
            "rasterization",
            "affordance",
            "usability"
          ]
        },
        {
          "id": "i7-theory",
          "title": "Theory of Computation",
          "summary": "classify problems by automata, computability, and complexity",
          "file": "i7-theory.html",
          "concepts": [
            "automaton",
            "Turing machine",
            "NP-complete"
          ]
        },
        {
          "id": "i8-cloud-devops",
          "title": "Cloud, DevOps, and Reliability",
          "summary": "deploy, observe, and operate software services",
          "file": "i8-cloud-devops.html",
          "concepts": [
            "container",
            "CI/CD",
            "SLO"
          ]
        }
      ]
    },
    {
      "id": "advanced",
      "title": "Capstones",
      "modules": [
        {
          "id": "a0-reading-playbook",
          "title": "CS Paper Reading Playbook",
          "summary": "extract claims, algorithms, baselines, and limitations from systems papers",
          "file": "a0-reading-playbook.html",
          "concepts": [
            "baseline",
            "ablation",
            "threats to validity"
          ]
        },
        {
          "id": "a1-systems-project",
          "title": "Systems Project Studio",
          "summary": "design, implement, and benchmark a service or runtime component",
          "file": "a1-systems-project.html",
          "concepts": [
            "benchmark",
            "profile",
            "failure mode"
          ]
        },
        {
          "id": "a2-algorithm-research",
          "title": "Algorithm Research Studio",
          "summary": "turn a problem into proofs, data structures, and experiments",
          "file": "a2-algorithm-research.html",
          "concepts": [
            "lower bound",
            "amortization",
            "experiment"
          ]
        },
        {
          "id": "a3-security-audit",
          "title": "Security Audit Project",
          "summary": "review an application for attack paths and mitigations",
          "file": "a3-security-audit.html",
          "concepts": [
            "asset",
            "attack path",
            "mitigation"
          ]
        },
        {
          "id": "a4-ml-evaluation",
          "title": "Machine Learning Evaluation Project",
          "summary": "measure model behavior, bias, robustness, and deployment risk",
          "file": "a4-ml-evaluation.html",
          "concepts": [
            "dataset shift",
            "metric",
            "calibration"
          ]
        },
        {
          "id": "a5-product-engineering",
          "title": "Product Engineering Case Study",
          "summary": "connect technical design with user workflow and maintainability",
          "file": "a5-product-engineering.html",
          "concepts": [
            "requirements",
            "tradeoff",
            "observability"
          ]
        },
        {
          "id": "a6-final-project",
          "title": "Computer Science Final Project",
          "summary": "deliver software, a paper, or a rigorous engineering case study",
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
