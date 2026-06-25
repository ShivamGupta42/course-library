export const labDefinitions = [
  {
    id: "capacity",
    title: "Capacity Estimator",
    description: "Turn user numbers into peak QPS and a server count.",
    scenario: "A product has a daily active user base and an average number of requests per user per day. Traffic is not flat; it peaks.",
    experiment: [
      "Set 10 million daily active users and 20 requests per user per day.",
      "Set a peak factor of 3 and a per-server capacity of 1000 requests per second.",
      "Read the peak QPS, then raise the peak factor and watch the server count climb."
    ],
    reflectionPrompts: [
      "Which input moves the server count the most, and why?",
      "What breaks if you size only for average traffic instead of peak?"
    ],
    realWorld: "Every design interview starts here: a wrong estimate makes every later choice wrong.",
    inputs: [
      { id: "dau", label: "Daily active users (millions)", unit: "M", min: 0.1, max: 1000, value: 10 },
      { id: "rpd", label: "Requests per user per day", unit: "", min: 1, max: 1000, value: 20 },
      { id: "peak", label: "Peak factor", unit: "x", min: 1, max: 10, value: 3 },
      { id: "cap", label: "Per-server capacity", unit: "req/s", min: 100, max: 50000, value: 1000 }
    ],
    outputs: [
      { label: "Peak QPS", formula: "dau*1000000*rpd/86400*peak", unit: "req/s" },
      { label: "Servers needed", formula: "dau*1000000*rpd/86400*peak/cap", unit: "" }
    ],
    metaphor: "Sizing servers is like staffing a coffee shop for the morning rush, not the quiet afternoon.",
    insight: "Peak QPS, not average, sets how many servers you provision; the peak factor is the lever interviewers probe.",
    tryNext: [
      "Double requests per user and halve per-server capacity; compare server counts.",
      "Find the peak factor where you need 100 servers.",
      "Set peak factor to 1 and explain why that is a dangerous assumption."
    ]
  },
  {
    id: "cache-latency",
    title: "Cache Hit-Rate Tradeoff",
    description: "See how cache hit rate pulls average latency toward the cache.",
    scenario: "Reads either hit a fast cache or miss and pay the slow database latency.",
    experiment: [
      "Set cache latency to 1 ms and database latency to 50 ms.",
      "Start at a 50 percent hit rate and read the average latency.",
      "Raise the hit rate toward 99 percent and watch the average collapse toward the cache."
    ],
    reflectionPrompts: [
      "Why does the last few percent of hit rate matter so much for tail latency?",
      "When would a higher hit rate stop being worth the memory cost?"
    ],
    realWorld: "A cache turns a database-bound service into a memory-bound one, but only if the hit rate is high.",
    inputs: [
      { id: "hit", label: "Cache hit rate", unit: "0-1", min: 0, max: 1, value: 0.5 },
      { id: "cl", label: "Cache latency", unit: "ms", min: 0.1, max: 50, value: 1 },
      { id: "dl", label: "Database latency", unit: "ms", min: 1, max: 1000, value: 50 }
    ],
    outputs: [
      { label: "Average read latency", formula: "hit*cl + (1-hit)*dl", unit: "ms" }
    ],
    metaphor: "A cache is the front shelf of a warehouse: fast for the popular items, useless for the rare ones.",
    insight: "Average latency is a weighted blend; misses dominate until the hit rate is very high, which is why caches target 90 percent or more.",
    tryNext: [
      "Find the hit rate where average latency drops below 10 ms.",
      "Triple the database latency and re-find that hit rate.",
      "Set the hit rate to 0 and explain what the cache is now costing you."
    ]
  },
  {
    id: "littles-law",
    title: "Little's Law: Concurrency",
    description: "Relate arrival rate and service time to in-flight requests.",
    scenario: "Requests arrive at a steady rate and each takes some time to serve. Little's Law says the number in the system is the product.",
    experiment: [
      "Set an arrival rate of 200 requests per second and a service time of 0.05 seconds.",
      "Read the average number of concurrent requests.",
      "Raise the service time and watch concurrency grow even though arrivals are unchanged."
    ],
    reflectionPrompts: [
      "Why does a slow downstream dependency raise concurrency and exhaust thread pools?",
      "How does this connect a latency problem to a capacity problem?"
    ],
    realWorld: "Thread-pool and connection-pool sizing comes straight from Little's Law.",
    inputs: [
      { id: "lambda", label: "Arrival rate", unit: "req/s", min: 1, max: 100000, value: 200 },
      { id: "w", label: "Service time", unit: "s", min: 0.001, max: 10, value: 0.05 }
    ],
    outputs: [
      { label: "Concurrent requests (L)", formula: "lambda*w", unit: "" }
    ],
    metaphor: "It is a checkout line: faster cashiers (lower service time) mean fewer people standing in the store at once.",
    insight: "Concurrency equals arrival rate times service time; a latency spike silently becomes a concurrency spike that can topple a pool.",
    tryNext: [
      "Find the service time that pushes concurrency past 1000.",
      "Halve the arrival rate and double the service time; explain the result.",
      "Decide a pool size for 500 req/s at 20 ms service time."
    ]
  },
  {
    id: "quorum",
    title: "Replication Quorum",
    description: "Check when read and write quorums guarantee strong consistency.",
    scenario: "With N replicas, a write waits for W acks and a read queries R replicas. Strong consistency needs R plus W greater than N.",
    experiment: [
      "Set 3 replicas, write quorum 2, read quorum 2.",
      "Read the consistency margin; positive means strong, zero or below means stale reads are possible.",
      "Drop the read quorum to 1 and watch the margin go negative."
    ],
    reflectionPrompts: [
      "Why does a higher write quorum hurt write availability?",
      "When is eventual consistency an acceptable trade for lower latency?"
    ],
    realWorld: "Dynamo-style stores expose N, R, and W so you can tune this tradeoff per workload.",
    inputs: [
      { id: "n", label: "Replicas (N)", unit: "", min: 1, max: 9, value: 3 },
      { id: "r", label: "Read quorum (R)", unit: "", min: 1, max: 9, value: 2 },
      { id: "w", label: "Write quorum (W)", unit: "", min: 1, max: 9, value: 2 }
    ],
    outputs: [
      { label: "Consistency margin (R+W-N)", formula: "r + w - n", unit: "" }
    ],
    metaphor: "Quorums are two managers signing off: if enough readers and writers always overlap, no one acts on stale information.",
    insight: "When R plus W exceeds N, every read set overlaps every write set, so reads see the latest write; otherwise reads can be stale.",
    tryNext: [
      "Set R=W=N and explain the availability cost.",
      "Find the smallest R and W for N=5 that still guarantee strong consistency.",
      "Set W=1 for fast writes and describe what reads might now see."
    ]
  }
];
