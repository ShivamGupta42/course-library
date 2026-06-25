// Per-module diagram specs for the System Design course.
// Generated from the authoring workflow output. Each spec drives one archetype
// in tools/diagrams.mjs; `node tools/diagrams.mjs` renders assets/diagrams/<id>.svg.
export const SPECS = {
  "00-orientation": {
    "archetype": "sequence",
    "title": "The Five-Step Method: From Prompt to Bottleneck",
    "caption": "Each step hands a number to the next: requirements set targets, estimation produces peak QPS and storage, the data model and design consume them, and bottleneck analysis loops back when a number exceeds a component's rated limit.",
    "actors": [
      "Requirements",
      "Estimation",
      "Data Model",
      "Design",
      "Bottleneck"
    ],
    "messages": [
      {
        "from": "Requirements",
        "to": "Estimation",
        "label": "100M redirects/day, <200ms latency target"
      },
      {
        "from": "Estimation",
        "to": "Data Model",
        "label": "peak 5,800 read QPS, 50 GB/month"
      },
      {
        "from": "Data Model",
        "to": "Design",
        "label": "key-value: short_code -> URL, read-heavy"
      },
      {
        "from": "Design",
        "to": "Bottleneck",
        "label": "service + DB + cache, each rated"
      },
      {
        "from": "Bottleneck",
        "to": "Requirements",
        "label": "DB caps at 5,800 QPS: add cache or replicas, revisit targets"
      }
    ]
  },
  "01-requirements": {
    "archetype": "sequence",
    "title": "From Prompt to Capacity Numbers",
    "caption": "A vague prompt becomes functional needs, then an SLA, then back-of-envelope QPS and storage the design must hit.",
    "actors": [
      "Prompt",
      "Requirements",
      "SLA/SLO",
      "Estimation"
    ],
    "messages": [
      {
        "from": "Prompt",
        "to": "Requirements",
        "label": "shorten URLs, 100M redirects/day"
      },
      {
        "from": "Requirements",
        "to": "SLA/SLO",
        "label": "p99 redirect < 200ms, 99.9% available"
      },
      {
        "from": "SLA/SLO",
        "to": "Estimation",
        "label": "size for peak, not average"
      },
      {
        "from": "Estimation",
        "to": "Requirements",
        "label": "peak ~5,800 read QPS, 50 GB/month"
      }
    ]
  },
  "02-networking": {
    "archetype": "sequence",
    "title": "One page load: DNS, TCP, TLS, HTTP",
    "caption": "A cold request traces five serial round trips before the first byte returns: DNS resolution, the TCP three-way handshake, the TLS negotiation, and the HTTP request/response. Warm reuse collapses this to a single round trip.",
    "actors": [
      "Client (browser)",
      "DNS resolver",
      "Server"
    ],
    "messages": [
      {
        "from": "Client (browser)",
        "to": "DNS resolver",
        "label": "1. Query A record for host (1 RTT if uncached)"
      },
      {
        "from": "DNS resolver",
        "to": "Client (browser)",
        "label": "2. Return IP address (cached per TTL)"
      },
      {
        "from": "Client (browser)",
        "to": "Server",
        "label": "3. TCP SYN -> SYN/ACK -> ACK (1 RTT handshake)"
      },
      {
        "from": "Client (browser)",
        "to": "Server",
        "label": "4. TLS ClientHello + key exchange (1-2 RTT)"
      },
      {
        "from": "Server",
        "to": "Client (browser)",
        "label": "5. TLS Finished, certificate verified"
      },
      {
        "from": "Client (browser)",
        "to": "Server",
        "label": "6. HTTP GET /resource"
      },
      {
        "from": "Server",
        "to": "Server",
        "label": "7. Read database, build response (T_server)"
      },
      {
        "from": "Server",
        "to": "Client (browser)",
        "label": "8. HTTP 200 + body (first byte after 1 RTT)"
      }
    ]
  },
  "03-apis": {
    "archetype": "sequence",
    "title": "Retry-safe charge with an idempotency key",
    "caption": "A duplicate request carrying the same idempotency key returns the original charge instead of billing the card twice.",
    "actors": [
      "Mobile Client",
      "API Gateway",
      "Idempotency Store",
      "Payments Service",
      "Database"
    ],
    "messages": [
      {
        "from": "Mobile Client",
        "to": "API Gateway",
        "label": "POST /v1/charges  Idempotency-Key: 8f3a  {amount:4200}"
      },
      {
        "from": "API Gateway",
        "to": "Idempotency Store",
        "label": "INSERT key=8f3a if absent (wins)"
      },
      {
        "from": "API Gateway",
        "to": "Payments Service",
        "label": "forward first-seen charge"
      },
      {
        "from": "Payments Service",
        "to": "Database",
        "label": "write charge ch_9 (status: paid)"
      },
      {
        "from": "Payments Service",
        "to": "API Gateway",
        "label": "{id: ch_9, status: paid}"
      },
      {
        "from": "API Gateway",
        "to": "Idempotency Store",
        "label": "store response under key 8f3a (TTL 24h)"
      },
      {
        "from": "API Gateway",
        "to": "Mobile Client",
        "label": "200 ch_9  (response lost in transit)"
      },
      {
        "from": "Mobile Client",
        "to": "API Gateway",
        "label": "RETRY POST /v1/charges  Idempotency-Key: 8f3a"
      },
      {
        "from": "API Gateway",
        "to": "Idempotency Store",
        "label": "INSERT key=8f3a (loses); read stored response"
      },
      {
        "from": "API Gateway",
        "to": "Mobile Client",
        "label": "200 ch_9 (original, no second charge)"
      }
    ]
  },
  "04-data-modeling": {
    "archetype": "topology",
    "title": "Two access patterns over the same trip data",
    "caption": "The rider-history read hits one rider_id partition; the weekly payout reads a second denormalized copy keyed by driver_id and week. Each hot query touches one place, trading write fan-out for single-partition reads.",
    "nodes": [
      {
        "id": "rider",
        "label": "Rider app: last 20 trips (4,000 QPS)",
        "col": 0,
        "row": 0
      },
      {
        "id": "payout",
        "label": "Payout job: weekly settlement (1/driver/week)",
        "col": 0,
        "row": 2
      },
      {
        "id": "writer",
        "label": "Trip write path (2M trips/day)",
        "col": 1,
        "row": 1
      },
      {
        "id": "by_rider",
        "label": "Trip store keyed by rider_id (read <15ms)",
        "col": 2,
        "row": 0
      },
      {
        "id": "by_driver",
        "label": "Trip copy keyed by driver_id + week",
        "col": 2,
        "row": 2
      }
    ],
    "edges": [
      {
        "from": "rider",
        "to": "by_rider",
        "label": "single-partition read"
      },
      {
        "from": "payout",
        "to": "by_driver",
        "label": "single-partition read"
      },
      {
        "from": "writer",
        "to": "by_rider",
        "label": "write copy 1"
      },
      {
        "from": "writer",
        "to": "by_driver",
        "label": "write copy 2 (amplification)"
      }
    ]
  },
  "05-databases": {
    "archetype": "topology",
    "title": "Picking a data store from consistency, query shape, and scale",
    "caption": "A workload routes through a consistency floor, query-shape, and scale check into either a relational engine with B-tree indexes or a partitioned key-value or document store.",
    "nodes": [
      {
        "id": "workload",
        "label": "Incoming workload (QPS, data size, consistency floor)",
        "col": 0,
        "row": 1
      },
      {
        "id": "consistency",
        "label": "Consistency check: must readers see the latest write?",
        "col": 1,
        "row": 0
      },
      {
        "id": "queryshape",
        "label": "Query shape: point lookup, range scan, or join?",
        "col": 1,
        "row": 1
      },
      {
        "id": "scale",
        "label": "Scale check: fits one node, or must partition?",
        "col": 1,
        "row": 2
      },
      {
        "id": "sql",
        "label": "Relational store (ACID transactions, joins)",
        "col": 2,
        "row": 0
      },
      {
        "id": "btree",
        "label": "B-tree / composite index (~4 page reads)",
        "col": 3,
        "row": 0
      },
      {
        "id": "nosql",
        "label": "Partitioned key-value / document store",
        "col": 2,
        "row": 2
      },
      {
        "id": "quorum",
        "label": "Tunable consistency: R + W > N for strong reads",
        "col": 3,
        "row": 2
      }
    ],
    "edges": [
      {
        "from": "workload",
        "to": "consistency",
        "label": "strong needed"
      },
      {
        "from": "workload",
        "to": "queryshape",
        "label": "access pattern"
      },
      {
        "from": "workload",
        "to": "scale",
        "label": "size vs one node"
      },
      {
        "from": "consistency",
        "to": "sql",
        "label": "cross-row atomicity"
      },
      {
        "from": "queryshape",
        "to": "sql",
        "label": "joins / range"
      },
      {
        "from": "queryshape",
        "to": "nosql",
        "label": "point lookup by key"
      },
      {
        "from": "scale",
        "to": "nosql",
        "label": "exceeds one node"
      },
      {
        "from": "sql",
        "to": "btree",
        "label": "index dominant query"
      },
      {
        "from": "nosql",
        "to": "quorum",
        "label": "replication factor N"
      }
    ]
  },
  "06-caching": {
    "archetype": "sequence",
    "title": "Cache-aside read path",
    "caption": "On a hit Redis answers in 0.4 ms; on a miss the app reads Postgres (8 ms), writes the value back into Redis with a TTL, then replies. With a 95% hit rate only 5% of reads reach Postgres.",
    "actors": [
      "Client",
      "App Server",
      "Redis",
      "Postgres"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "App Server",
        "label": "GET product:8412"
      },
      {
        "from": "App Server",
        "to": "Redis",
        "label": "GET product:8412 (check cache first)"
      },
      {
        "from": "Redis",
        "to": "App Server",
        "label": "miss (5% of reads)"
      },
      {
        "from": "App Server",
        "to": "Postgres",
        "label": "SELECT row (8 ms)"
      },
      {
        "from": "Postgres",
        "to": "App Server",
        "label": "product row"
      },
      {
        "from": "App Server",
        "to": "Redis",
        "label": "SET product:8412 EX 300 (write back with TTL)"
      },
      {
        "from": "App Server",
        "to": "Client",
        "label": "product (0.78 ms avg)"
      }
    ]
  },
  "07-load-balancing": {
    "archetype": "topology",
    "title": "One load balancer fronting a health-checked server pool",
    "caption": "Clients reach a single stable address; the load balancer terminates TLS, picks a healthy backend by selection rule, and ejects any backend that fails its health probe. Backends share one database and stay hidden behind the proxy.",
    "nodes": [
      {
        "id": "client",
        "label": "Clients (12,000 QPS peak)",
        "col": 0,
        "row": 1
      },
      {
        "id": "lb",
        "label": "Load Balancer / Reverse Proxy (public IP + TLS)",
        "col": 1,
        "row": 1
      },
      {
        "id": "api1",
        "label": "api-1 (2,000 QPS cap) healthy",
        "col": 2,
        "row": 0
      },
      {
        "id": "api2",
        "label": "api-2 (2,000 QPS cap) healthy",
        "col": 2,
        "row": 1
      },
      {
        "id": "api3",
        "label": "api-3 (2,000 QPS cap) FAILED probe, out of rotation",
        "col": 2,
        "row": 2
      },
      {
        "id": "db",
        "label": "Shared Database",
        "col": 3,
        "row": 1
      }
    ],
    "edges": [
      {
        "from": "client",
        "to": "lb",
        "label": "GET /order/88"
      },
      {
        "from": "lb",
        "to": "api1",
        "label": "forward (1,715 QPS)"
      },
      {
        "from": "lb",
        "to": "api2",
        "label": "forward (least-conn)"
      },
      {
        "from": "lb",
        "to": "api3",
        "label": "health probe every 2s, 3 fails -> ejected"
      },
      {
        "from": "api1",
        "to": "db",
        "label": "read/write"
      },
      {
        "from": "api2",
        "to": "db",
        "label": "read/write"
      }
    ]
  },
  "08-capstone-urlshortener": {
    "archetype": "sequence",
    "title": "URL Shortener: write path and read path",
    "caption": "The write path mints a unique base-62 key and stores the mapping; the read path resolves a short key through a cache to a 301 redirect, so most clicks never touch the database.",
    "actors": [
      "Client",
      "API Service",
      "Key Generator",
      "Cache",
      "Database",
      "Browser"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "API Service",
        "label": "POST long URL"
      },
      {
        "from": "API Service",
        "to": "Key Generator",
        "label": "request unique 7-char key"
      },
      {
        "from": "Key Generator",
        "to": "API Service",
        "label": "base-62 key (62^7 space)"
      },
      {
        "from": "API Service",
        "to": "Database",
        "label": "INSERT key to URL row"
      },
      {
        "from": "API Service",
        "to": "Client",
        "label": "return short link"
      },
      {
        "from": "Browser",
        "to": "API Service",
        "label": "GET /short-key"
      },
      {
        "from": "API Service",
        "to": "Cache",
        "label": "lookup key (90% hit)"
      },
      {
        "from": "Cache",
        "to": "API Service",
        "label": "long URL (hit) or miss"
      },
      {
        "from": "API Service",
        "to": "Database",
        "label": "read on miss (10% of reads)"
      },
      {
        "from": "Database",
        "to": "API Service",
        "label": "long URL, populate cache"
      },
      {
        "from": "API Service",
        "to": "Browser",
        "label": "301 redirect, Location: long URL"
      }
    ]
  },
  "i0-scalability-toolkit": {
    "archetype": "sequence",
    "title": "A checkout request flowing through three services with latency at each hop",
    "caption": "Throughput is measured at the exit, latency accumulates along the path, and Little's Law fixes the in-flight count: L = X * W.",
    "actors": [
      "Client",
      "Load Balancer",
      "App Service",
      "Database"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "Load Balancer",
        "label": "request in (X = 2,000/s)"
      },
      {
        "from": "Load Balancer",
        "to": "App Service",
        "label": "route (+1 ms)"
      },
      {
        "from": "App Service",
        "to": "Database",
        "label": "read order (+25 ms app work)"
      },
      {
        "from": "Database",
        "to": "App Service",
        "label": "rows returned (+14 ms)"
      },
      {
        "from": "App Service",
        "to": "Load Balancer",
        "label": "response assembled"
      },
      {
        "from": "Load Balancer",
        "to": "Client",
        "label": "response out (W = 40 ms, L = 80 in flight)"
      }
    ]
  },
  "i1-replication": {
    "archetype": "topology",
    "title": "Leader-Follower Replication for Read Scaling",
    "caption": "Writes land on the single leader, which streams its replication log to followers; read clients fan out across followers that trail the leader by the replication lag. Read capacity scales with follower count (F = ceil(D / r)) until the leader's outbound log bandwidth caps it.",
    "nodes": [
      {
        "id": "writeclient",
        "label": "Write client (500 writes/sec)",
        "col": 0,
        "row": 0
      },
      {
        "id": "leader",
        "label": "Leader (orders writes, appends log)",
        "col": 1,
        "row": 0
      },
      {
        "id": "f1",
        "label": "Follower 1 (~8k reads/sec)",
        "col": 2,
        "row": 0
      },
      {
        "id": "f2",
        "label": "Follower 2 (~8k reads/sec)",
        "col": 2,
        "row": 1
      },
      {
        "id": "f3",
        "label": "Follower 3 (~8k reads/sec)",
        "col": 2,
        "row": 2
      },
      {
        "id": "readclient",
        "label": "Read clients (50k reads/sec total)",
        "col": 3,
        "row": 1
      }
    ],
    "edges": [
      {
        "from": "writeclient",
        "to": "leader",
        "label": "writes"
      },
      {
        "from": "leader",
        "to": "f1",
        "label": "replication log (lag ~50ms)"
      },
      {
        "from": "leader",
        "to": "f2",
        "label": "replication log"
      },
      {
        "from": "leader",
        "to": "f3",
        "label": "replication log"
      },
      {
        "from": "readclient",
        "to": "f1",
        "label": "reads"
      },
      {
        "from": "readclient",
        "to": "f2",
        "label": "reads"
      },
      {
        "from": "readclient",
        "to": "f3",
        "label": "reads"
      }
    ]
  },
  "i2-partitioning": {
    "archetype": "sequence",
    "title": "Routing a keyed request to its shard",
    "caption": "A read for user 90210 carries the partition key; the router hashes it, looks up placement, and forwards to the single owning shard instead of fanning out.",
    "actors": [
      "Client",
      "Router",
      "Placement Map",
      "Shard 6",
      "Shards 0-15"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "Router",
        "label": "read photos where user_id=90210"
      },
      {
        "from": "Router",
        "to": "Router",
        "label": "compute hash(90210) mod 16 = 6"
      },
      {
        "from": "Router",
        "to": "Placement Map",
        "label": "which node owns partition 6?"
      },
      {
        "from": "Placement Map",
        "to": "Router",
        "label": "node-C owns partition 6"
      },
      {
        "from": "Router",
        "to": "Shard 6",
        "label": "single-shard query to node-C"
      },
      {
        "from": "Shard 6",
        "to": "Router",
        "label": "rows for user 90210"
      },
      {
        "from": "Router",
        "to": "Client",
        "label": "result (no scatter-gather across Shards 0-15)"
      }
    ]
  },
  "i3-consistency-consensus": {
    "archetype": "topology",
    "title": "Quorum replication across three zones under partition",
    "caption": "A leader in zone A commits a write to a follower in zone B (write quorum W=2 of N=3); a read quorum (R=2) overlaps the write quorum on the leader, so the read sees the committed value while the partitioned zone-C replica cannot form a quorum.",
    "nodes": [
      {
        "id": "client_w",
        "label": "Client (debit write)",
        "col": 0,
        "row": 0
      },
      {
        "id": "leaderA",
        "label": "Leader replica (zone A)",
        "col": 1,
        "row": 0
      },
      {
        "id": "followB",
        "label": "Follower replica (zone B)",
        "col": 2,
        "row": 0
      },
      {
        "id": "followC",
        "label": "Follower replica (zone C, partitioned)",
        "col": 2,
        "row": 2
      },
      {
        "id": "client_r",
        "label": "Client (balance read)",
        "col": 0,
        "row": 1
      }
    ],
    "edges": [
      {
        "from": "client_w",
        "to": "leaderA",
        "label": "write debit"
      },
      {
        "from": "leaderA",
        "to": "followB",
        "label": "replicate (ack 2/3, commit ~6ms)"
      },
      {
        "from": "leaderA",
        "to": "followC",
        "label": "replicate (link down 800ms)"
      },
      {
        "from": "client_r",
        "to": "leaderA",
        "label": "read quorum R=2 (overlaps W)"
      },
      {
        "from": "client_r",
        "to": "followB",
        "label": "read quorum R=2"
      }
    ]
  },
  "i4-queues": {
    "archetype": "sequence",
    "title": "Async render pipeline: upload to thumbnail",
    "caption": "An upload returns fast after enqueuing a render job; a worker dequeues, renders, and acknowledges, while a poison message diverts to the dead-letter queue.",
    "actors": [
      "Client",
      "Upload API",
      "Render Queue",
      "Render Worker",
      "Dead-Letter Queue"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "Upload API",
        "label": "POST /upload (2,000/s peak)"
      },
      {
        "from": "Upload API",
        "to": "Render Queue",
        "label": "enqueue render job (3 ms)"
      },
      {
        "from": "Upload API",
        "to": "Client",
        "label": "202 Accepted (8 ms)"
      },
      {
        "from": "Render Worker",
        "to": "Render Queue",
        "label": "dequeue (visibility timeout starts)"
      },
      {
        "from": "Render Worker",
        "to": "Render Worker",
        "label": "render thumbnail (400 ms CPU)"
      },
      {
        "from": "Render Worker",
        "to": "Render Queue",
        "label": "ack on success (delete message)"
      },
      {
        "from": "Render Queue",
        "to": "Dead-Letter Queue",
        "label": "after 5 failed retries (poison message)"
      }
    ]
  },
  "i5-rate-limiting": {
    "archetype": "sequence",
    "title": "Token-bucket rate limiting and backpressure on a checkout request path",
    "caption": "A client burst hits the API gateway, which checks a shared token-bucket counter in Redis. Requests with a token reach the checkout service; an empty bucket returns 429 with Retry-After as the backpressure signal, and the client retries with jitter. A global concurrency gate sheds low-priority work when many clients spike at once.",
    "actors": [
      "Client",
      "API Gateway (token bucket)",
      "Redis (shared counter)",
      "Checkout Service"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "API Gateway (token bucket)",
        "label": "Request burst (50,000 QPS from retry loop)"
      },
      {
        "from": "API Gateway (token bucket)",
        "to": "Redis (shared counter)",
        "label": "Read level L, refill r*elapsed, cap at b"
      },
      {
        "from": "Redis (shared counter)",
        "to": "API Gateway (token bucket)",
        "label": "L >= 1? spend a token (r=500, b=1000)"
      },
      {
        "from": "API Gateway (token bucket)",
        "to": "Checkout Service",
        "label": "Admit ~1,500 reqs (b + r*T), within 5,000 QPS ceiling"
      },
      {
        "from": "Checkout Service",
        "to": "API Gateway (token bucket)",
        "label": "200 OK at 40 ms p99"
      },
      {
        "from": "API Gateway (token bucket)",
        "to": "Client",
        "label": "429 Too Many Requests + Retry-After (backpressure on ~48,500)"
      },
      {
        "from": "Client",
        "to": "API Gateway (token bucket)",
        "label": "Jittered retry after Retry-After window"
      },
      {
        "from": "API Gateway (token bucket)",
        "to": "Checkout Service",
        "label": "If total in-flight > K: shed low-priority work (load shedding)"
      }
    ]
  },
  "i6-search-indexing": {
    "archetype": "sequence",
    "title": "Answering a two-term search query through an inverted index",
    "caption": "A query for two terms fans out to shards, each intersects the two terms' postings lists and ranks survivors with BM25, then the coordinator merges shard tops into a global top-K.",
    "actors": [
      "User",
      "Coordinator",
      "Shard (postings + ranker)",
      "Index segments"
    ],
    "messages": [
      {
        "from": "User",
        "to": "Coordinator",
        "label": "query: \"wireless mouse\" (top 10)"
      },
      {
        "from": "Coordinator",
        "to": "Shard (postings + ranker)",
        "label": "fan out query to all shards in parallel"
      },
      {
        "from": "Shard (postings + ranker)",
        "to": "Index segments",
        "label": "fetch postings list for \"wireless\" and \"mouse\""
      },
      {
        "from": "Index segments",
        "to": "Shard (postings + ranker)",
        "label": "two sorted docID lists (with tf, field)"
      },
      {
        "from": "Shard (postings + ranker)",
        "to": "Shard (postings + ranker)",
        "label": "intersect sorted lists (AND), score survivors with BM25"
      },
      {
        "from": "Shard (postings + ranker)",
        "to": "Coordinator",
        "label": "local top 10 (docID, score)"
      },
      {
        "from": "Coordinator",
        "to": "Coordinator",
        "label": "merge shard tops into global top 10"
      },
      {
        "from": "Coordinator",
        "to": "User",
        "label": "ranked results in ~15-100 ms"
      }
    ]
  },
  "i7-observability": {
    "archetype": "sequence",
    "title": "One request across three services emitting metrics, logs, and traces",
    "caption": "A single trace ID threads through gateway, checkout, and payments so each hop's span, metric, and log line join into one diagnosis of the slow hop.",
    "actors": [
      "Client",
      "API Gateway",
      "Checkout Service",
      "Payments Service",
      "Observability Backend"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "API Gateway",
        "label": "POST /checkout (start trace_id=abc, span 1)"
      },
      {
        "from": "API Gateway",
        "to": "Observability Backend",
        "label": "metric http_request_rate +1, log line with trace_id"
      },
      {
        "from": "API Gateway",
        "to": "Checkout Service",
        "label": "call checkout (propagate trace_id, child span 2)"
      },
      {
        "from": "Checkout Service",
        "to": "Payments Service",
        "label": "charge card (propagate trace_id, child span 3)"
      },
      {
        "from": "Payments Service",
        "to": "Observability Backend",
        "label": "span 3 duration 540ms, log: connection pool exhausted"
      },
      {
        "from": "Checkout Service",
        "to": "Observability Backend",
        "label": "span 2 duration 600ms, metric p99 latency"
      },
      {
        "from": "API Gateway",
        "to": "Client",
        "label": "200 OK after 620ms (alert: p99 > 500ms for 5m)"
      }
    ]
  },
  "i8-reliability": {
    "archetype": "topology",
    "title": "Reliable request path with redundancy and failover",
    "caption": "A client request flows through a load balancer that health-checks app replicas across three availability zones, drops a dead replica, and routes to survivors; the database fails over from primary to a promoted follower so the request completes despite a single-zone or single-node loss.",
    "nodes": [
      {
        "id": "client",
        "label": "Client (4,000 rps)",
        "col": 0,
        "row": 1
      },
      {
        "id": "lb",
        "label": "Load Balancer + Health Check",
        "col": 1,
        "row": 1
      },
      {
        "id": "z1",
        "label": "Zone A: 4 app replicas",
        "col": 2,
        "row": 0
      },
      {
        "id": "z2",
        "label": "Zone B: 4 app replicas",
        "col": 2,
        "row": 1
      },
      {
        "id": "z3",
        "label": "Zone C: 4 app replicas (DEAD)",
        "col": 2,
        "row": 2
      },
      {
        "id": "primary",
        "label": "DB Primary",
        "col": 3,
        "row": 0
      },
      {
        "id": "f1",
        "label": "Follower 1 (promoted on failover)",
        "col": 3,
        "row": 1
      },
      {
        "id": "f2",
        "label": "Follower 2",
        "col": 3,
        "row": 2
      }
    ],
    "edges": [
      {
        "from": "client",
        "to": "lb",
        "label": "request"
      },
      {
        "from": "lb",
        "to": "z1",
        "label": "route to live"
      },
      {
        "from": "lb",
        "to": "z2",
        "label": "route to live"
      },
      {
        "from": "lb",
        "to": "z3",
        "label": "drop (3 failed pings)"
      },
      {
        "from": "z1",
        "to": "primary",
        "label": "write"
      },
      {
        "from": "z2",
        "to": "primary",
        "label": "write"
      },
      {
        "from": "primary",
        "to": "f1",
        "label": "replicate (30s lag)"
      },
      {
        "from": "primary",
        "to": "f2",
        "label": "replicate (30s lag)"
      },
      {
        "from": "f1",
        "to": "primary",
        "label": "promote on primary loss"
      }
    ]
  },
  "a0-interview-playbook": {
    "archetype": "sequence",
    "title": "A read request through the 45-minute interview's three-service path",
    "caption": "The deep-dive request trace for a read-heavy URL shortener: the client hits the load balancer, the stateless API server checks Redis, and only cache misses reach the database, which keeps the database off the critical 116,000 reads-per-second path.",
    "actors": [
      "Client",
      "Load Balancer",
      "API Server",
      "Redis Cache",
      "Database"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "Load Balancer",
        "label": "GET /abc123 (116,000 req/s peak)"
      },
      {
        "from": "Load Balancer",
        "to": "API Server",
        "label": "route to stateless tier"
      },
      {
        "from": "API Server",
        "to": "Redis Cache",
        "label": "lookup short code"
      },
      {
        "from": "Redis Cache",
        "to": "API Server",
        "label": "hit ~1 ms (90% of reads)"
      },
      {
        "from": "API Server",
        "to": "Database",
        "label": "miss: read long URL ~10 ms (11,600 req/s)"
      },
      {
        "from": "Database",
        "to": "API Server",
        "label": "return row"
      },
      {
        "from": "API Server",
        "to": "Redis Cache",
        "label": "write-back to cache"
      },
      {
        "from": "API Server",
        "to": "Load Balancer",
        "label": "200 OK, avg latency 1.9 ms"
      },
      {
        "from": "Load Balancer",
        "to": "Client",
        "label": "redirect to long URL"
      }
    ]
  },
  "a1-news-feed": {
    "archetype": "topology",
    "title": "Hybrid fan-out for a news feed",
    "caption": "An author's post fans out on write into each follower's precomputed timeline cache, while hot users above the follower threshold skip fan-out and are pulled live at read time, then merged by the feed service before render.",
    "nodes": [
      {
        "id": "author",
        "label": "Author posts",
        "col": 0,
        "row": 1
      },
      {
        "id": "postsvc",
        "label": "Post Service",
        "col": 1,
        "row": 1
      },
      {
        "id": "postdb",
        "label": "Posts DB (by author)",
        "col": 1,
        "row": 2
      },
      {
        "id": "fanout",
        "label": "Fan-out Service",
        "col": 2,
        "row": 0
      },
      {
        "id": "graph",
        "label": "Follow Graph",
        "col": 2,
        "row": 1
      },
      {
        "id": "hotcheck",
        "label": "Hot-user check (followers > 50k)",
        "col": 2,
        "row": 2
      },
      {
        "id": "timelines",
        "label": "Per-follower Timeline Cache (newest 800)",
        "col": 3,
        "row": 0
      },
      {
        "id": "feedsvc",
        "label": "Feed Service (merge)",
        "col": 3,
        "row": 2
      },
      {
        "id": "viewer",
        "label": "Viewer reads feed",
        "col": 4,
        "row": 1
      }
    ],
    "edges": [
      {
        "from": "author",
        "to": "postsvc",
        "label": "write post"
      },
      {
        "from": "postsvc",
        "to": "postdb",
        "label": "store post row"
      },
      {
        "from": "postsvc",
        "to": "hotcheck",
        "label": "route by follower count"
      },
      {
        "from": "hotcheck",
        "to": "fanout",
        "label": "ordinary author"
      },
      {
        "from": "fanout",
        "to": "graph",
        "label": "lookup followers"
      },
      {
        "from": "fanout",
        "to": "timelines",
        "label": "N inserts (one per follower)"
      },
      {
        "from": "viewer",
        "to": "feedsvc",
        "label": "open feed"
      },
      {
        "from": "feedsvc",
        "to": "timelines",
        "label": "scan precomputed timeline"
      },
      {
        "from": "feedsvc",
        "to": "postdb",
        "label": "pull hot-user posts at read time"
      },
      {
        "from": "feedsvc",
        "to": "viewer",
        "label": "merged, ranked feed"
      }
    ]
  },
  "a2-chat": {
    "archetype": "sequence",
    "title": "One message through a chat system",
    "caption": "A message flows from the sender's WebSocket to the recipient's: persist to the conversation partition, resolve presence, forward to the server holding the recipient's socket, then push.",
    "actors": [
      "Alice phone",
      "Chat server A",
      "Message store (conv_42)",
      "Presence service",
      "Chat server B",
      "Bob phone"
    ],
    "messages": [
      {
        "from": "Alice phone",
        "to": "Chat server A",
        "label": "send 'hi' over open WebSocket"
      },
      {
        "from": "Chat server A",
        "to": "Message store (conv_42)",
        "label": "append (seq 1001, sender, body, ts), replicate x3"
      },
      {
        "from": "Message store (conv_42)",
        "to": "Chat server A",
        "label": "commit ack"
      },
      {
        "from": "Chat server A",
        "to": "Alice phone",
        "label": "acknowledge sender (after durable write)"
      },
      {
        "from": "Chat server A",
        "to": "Presence service",
        "label": "where is Bob connected?"
      },
      {
        "from": "Presence service",
        "to": "Chat server A",
        "label": "Bob -> server B"
      },
      {
        "from": "Chat server A",
        "to": "Chat server B",
        "label": "forward message record"
      },
      {
        "from": "Chat server B",
        "to": "Bob phone",
        "label": "push over open WebSocket"
      }
    ]
  },
  "a3-video-streaming": {
    "archetype": "topology",
    "title": "Video streaming pipeline: ingest, transcode, deliver",
    "caption": "One uploaded source is written to object storage, fanned into a bitrate ladder by a transcode worker pool, then cached at CDN edge nodes for an adaptive-bitrate player. Origin serves only cache misses.",
    "nodes": [
      {
        "id": "creator",
        "label": "Creator upload (6 GB 4K source)",
        "col": 0,
        "row": 1
      },
      {
        "id": "ingest",
        "label": "Ingest service (multipart write)",
        "col": 1,
        "row": 1
      },
      {
        "id": "storage",
        "label": "Object storage (replication factor 3)",
        "col": 2,
        "row": 1
      },
      {
        "id": "queue",
        "label": "Transcode job queue",
        "col": 2,
        "row": 0
      },
      {
        "id": "workers",
        "label": "Transcode worker pool (~130 cores)",
        "col": 3,
        "row": 0
      },
      {
        "id": "ladder",
        "label": "Bitrate ladder + manifest (240p-4K, 4s segments)",
        "col": 3,
        "row": 1
      },
      {
        "id": "origin",
        "label": "Origin (serves 5% misses)",
        "col": 4,
        "row": 1
      },
      {
        "id": "edge",
        "label": "CDN edge cache (95% hit rate)",
        "col": 5,
        "row": 1
      },
      {
        "id": "player",
        "label": "ABR player (picks rendition from bandwidth)",
        "col": 6,
        "row": 1
      }
    ],
    "edges": [
      {
        "from": "creator",
        "to": "ingest",
        "label": "PUT upload"
      },
      {
        "from": "ingest",
        "to": "storage",
        "label": "write source"
      },
      {
        "from": "ingest",
        "to": "queue",
        "label": "enqueue job"
      },
      {
        "from": "queue",
        "to": "workers",
        "label": "dequeue"
      },
      {
        "from": "storage",
        "to": "workers",
        "label": "read source"
      },
      {
        "from": "workers",
        "to": "ladder",
        "label": "encode + segment"
      },
      {
        "from": "ladder",
        "to": "storage",
        "label": "write segments"
      },
      {
        "from": "storage",
        "to": "origin",
        "label": "serve segments"
      },
      {
        "from": "origin",
        "to": "edge",
        "label": "fill on miss"
      },
      {
        "from": "edge",
        "to": "player",
        "label": "segment fetch (hit)"
      },
      {
        "from": "player",
        "to": "edge",
        "label": "request next segment"
      }
    ]
  },
  "a4-ride-sharing": {
    "archetype": "sequence",
    "title": "Ride request: from pickup point to matched driver with surge",
    "caption": "A rider's pickup coordinate flows through the dispatch API to the geo-index for nearby drivers, the matcher offers the trip to one candidate, and the pricing service sets surge from the local supply-demand ratio.",
    "actors": [
      "Rider App",
      "Dispatch API",
      "Geo-Index (Redis cells)",
      "Matching Service",
      "Driver App",
      "Surge Pricing Service"
    ],
    "messages": [
      {
        "from": "Rider App",
        "to": "Dispatch API",
        "label": "request ride at (lat,lng)"
      },
      {
        "from": "Dispatch API",
        "to": "Geo-Index (Redis cells)",
        "label": "read cell + 8 neighbors"
      },
      {
        "from": "Geo-Index (Redis cells)",
        "to": "Dispatch API",
        "label": "return ~40 nearby drivers"
      },
      {
        "from": "Dispatch API",
        "to": "Surge Pricing Service",
        "label": "get zone multiplier"
      },
      {
        "from": "Surge Pricing Service",
        "to": "Dispatch API",
        "label": "multiplier (open reqs / avail drivers)"
      },
      {
        "from": "Dispatch API",
        "to": "Matching Service",
        "label": "candidates ranked by ETA"
      },
      {
        "from": "Matching Service",
        "to": "Driver App",
        "label": "offer trip, 15s timeout"
      },
      {
        "from": "Driver App",
        "to": "Matching Service",
        "label": "accept (or decline -> next candidate)"
      },
      {
        "from": "Matching Service",
        "to": "Rider App",
        "label": "matched driver + fare"
      }
    ]
  },
  "a5-payments": {
    "archetype": "sequence",
    "title": "Exactly-once transfer with idempotency and a double-entry ledger",
    "caption": "A retried payment request deduplicates on the idempotency key, writes one balanced debit and credit in a single transaction, advances the state machine to SETTLED, and returns one result for every retry.",
    "actors": [
      "Client",
      "Payment Service",
      "Idempotency Store",
      "Ledger DB",
      "State Machine"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "Payment Service",
        "label": "POST /transfer key=pay-7f3a amount=$24.50"
      },
      {
        "from": "Payment Service",
        "to": "Idempotency Store",
        "label": "lookup key pay-7f3a"
      },
      {
        "from": "Idempotency Store",
        "to": "Payment Service",
        "label": "not found, begin first attempt"
      },
      {
        "from": "Payment Service",
        "to": "Ledger DB",
        "label": "BEGIN txn: insert idempotency row"
      },
      {
        "from": "Payment Service",
        "to": "Ledger DB",
        "label": "write debit -$24.50 (rider) + credit +$24.50 (driver)"
      },
      {
        "from": "Payment Service",
        "to": "State Machine",
        "label": "set transfer status PENDING then SETTLED"
      },
      {
        "from": "Payment Service",
        "to": "Ledger DB",
        "label": "COMMIT (idempotency + 2 ledger rows + status)"
      },
      {
        "from": "Payment Service",
        "to": "Client",
        "label": "200 OK settled (response timed out on network)"
      },
      {
        "from": "Client",
        "to": "Payment Service",
        "label": "RETRY POST /transfer key=pay-7f3a (same key)"
      },
      {
        "from": "Payment Service",
        "to": "Idempotency Store",
        "label": "lookup key pay-7f3a"
      },
      {
        "from": "Idempotency Store",
        "to": "Payment Service",
        "label": "found, return stored result, write 0 new rows"
      },
      {
        "from": "Payment Service",
        "to": "Client",
        "label": "200 OK settled (one charge, ledger still sums to zero)"
      }
    ]
  },
  "a6-final-review": {
    "archetype": "sequence",
    "title": "Defending a redirect read path: QPS and latency at every hop",
    "caption": "A request trace through the URL-shortener read path. Each hop carries its incoming QPS and latency budget; the cache absorbs 95% of reads so the database primary sees only 500 reads/sec, while the database write path is the component that saturates first.",
    "actors": [
      "Client",
      "Load Balancer",
      "Cache (95% hit)",
      "Database Primary"
    ],
    "messages": [
      {
        "from": "Client",
        "to": "Load Balancer",
        "label": "GET /abc123  (10,000 QPS, 50ms p99 budget)"
      },
      {
        "from": "Load Balancer",
        "to": "Cache (95% hit)",
        "label": "route read (10,000 QPS, +2ms)"
      },
      {
        "from": "Cache (95% hit)",
        "to": "Client",
        "label": "9,500 QPS hit, return long URL (~1ms)"
      },
      {
        "from": "Cache (95% hit)",
        "to": "Database Primary",
        "label": "500 QPS miss (5% of reads)"
      },
      {
        "from": "Database Primary",
        "to": "Cache (95% hit)",
        "label": "row lookup + backfill (~20ms)"
      },
      {
        "from": "Database Primary",
        "to": "Database Primary",
        "label": "BOTTLENECK: write path 100 QPS now, saturates at 5,000 reads/sec under 100x miss load"
      },
      {
        "from": "Cache (95% hit)",
        "to": "Client",
        "label": "return URL on miss path (within 50ms budget)"
      }
    ]
  }
};
