export const course = {
  "title": "System Design",
  "slug": "system-design",
  "audience": "engineers preparing for design interviews and building real backend systems",
  "promise": "turn vague product requirements into concrete architectures with explicit capacity estimates, data models, and failure handling.",
  "bigQuestion": "How do you serve millions of users reliably when every component can be slow, full, or down?",
  "anchorProfile": {
    "audience": "working and aspiring backend engineers",
    "anchorDomain": "a real product's traffic, latency, and storage numbers",
    "metaphorDomain": "everyday infrastructure (post offices, highways, warehouses, kitchens)",
    "tinyCase": "a back-of-envelope estimate or a 3-service request path",
    "artifact": "a design doc with a capacity estimate and a labeled architecture",
    "verificationMode": "estimate",
    "labInteraction": "numeric tradeoff sliders",
    "diagrams": ["topology", "sequence", "stack", "curve"]
  },
  "habits": [
    "State requirements and a capacity estimate before drawing boxes",
    "Name the bottleneck and the failure mode for every component",
    "Trade consistency, latency, availability, and cost on purpose",
    "Follow one request end to end through the system"
  ],
  "tracks": [
    {
      "id": "beginner",
      "title": "Foundations",
      "modules": [
        { "id": "00-orientation", "title": "How to Think About System Design", "summary": "a repeatable method: requirements, estimate, data, design, bottlenecks", "file": "00-orientation.html", "concepts": ["requirements", "estimation", "tradeoffs"] },
        { "id": "01-requirements", "title": "Requirements, SLAs, and Estimation", "summary": "turn a prompt into functional needs, SLAs, and back-of-envelope numbers", "file": "01-requirements.html", "concepts": ["functional vs non-functional", "SLA/SLO", "QPS estimation"] },
        { "id": "02-networking", "title": "Networking: HTTP, TCP, and DNS", "summary": "how a request actually travels from client to server and back", "file": "02-networking.html", "concepts": ["DNS", "TCP/TLS", "HTTP"] },
        { "id": "03-apis", "title": "API Design: REST, RPC, and Idempotency", "summary": "design clear contracts with pagination, versioning, and idempotency", "file": "03-apis.html", "concepts": ["REST/RPC", "idempotency", "pagination"] },
        { "id": "04-data-modeling", "title": "Data Modeling and Access Patterns", "summary": "model entities from the queries the product must answer", "file": "04-data-modeling.html", "concepts": ["entities", "access patterns", "normalization"] },
        { "id": "05-databases", "title": "SQL vs NoSQL and Indexing", "summary": "pick a store from consistency, query shape, and scale needs", "file": "05-databases.html", "concepts": ["SQL vs NoSQL", "indexes", "transactions"] },
        { "id": "06-caching", "title": "Caching Strategies", "summary": "cut latency and load with cache-aside, TTLs, and eviction", "file": "06-caching.html", "concepts": ["cache-aside", "eviction", "invalidation"] },
        { "id": "07-load-balancing", "title": "Load Balancing and Reverse Proxies", "summary": "spread traffic and hide servers behind a stable entry point", "file": "07-load-balancing.html", "concepts": ["load balancing", "health checks", "reverse proxy"] },
        { "id": "08-capstone-urlshortener", "title": "Foundations Capstone: Design a URL Shortener", "summary": "combine the foundations into one small, complete design", "file": "08-capstone-urlshortener.html", "concepts": ["key generation", "redirect path", "read scaling"] }
      ]
    },
    {
      "id": "intermediate",
      "title": "Scaling Building Blocks",
      "modules": [
        { "id": "i0-scalability-toolkit", "title": "Scalability Toolkit: Latency, Throughput, Little's Law", "summary": "the quantities that decide how a system scales", "file": "i0-scalability-toolkit.html", "concepts": ["latency vs throughput", "Little's Law", "utilization"] },
        { "id": "i1-replication", "title": "Replication and Read Scaling", "summary": "copy data for availability and read throughput, and pay for it", "file": "i1-replication.html", "concepts": ["leader/follower", "replication lag", "read scaling"] },
        { "id": "i2-partitioning", "title": "Partitioning and Sharding", "summary": "split data across nodes by key, range, or hash", "file": "i2-partitioning.html", "concepts": ["sharding", "hot keys", "rebalancing"] },
        { "id": "i3-consistency-consensus", "title": "CAP, Consistency Models, and Consensus", "summary": "what you give up under partitions, and how nodes agree", "file": "i3-consistency-consensus.html", "concepts": ["CAP", "consistency models", "quorums"] },
        { "id": "i4-queues", "title": "Message Queues and Async Processing", "summary": "decouple producers from consumers and absorb spikes", "file": "i4-queues.html", "concepts": ["queues", "backpressure", "delivery semantics"] },
        { "id": "i5-rate-limiting", "title": "Rate Limiting and Backpressure", "summary": "protect a system from overload with limits and shedding", "file": "i5-rate-limiting.html", "concepts": ["token bucket", "throttling", "load shedding"] },
        { "id": "i6-search-indexing", "title": "Search and Indexing", "summary": "build inverted indexes for fast text and filter queries", "file": "i6-search-indexing.html", "concepts": ["inverted index", "ranking", "freshness"] },
        { "id": "i7-observability", "title": "Observability: Metrics, Logs, Traces", "summary": "see inside a running system to find and fix problems", "file": "i7-observability.html", "concepts": ["metrics", "tracing", "alerting"] },
        { "id": "i8-reliability", "title": "Reliability, Failover, and Recovery", "summary": "design for the failures that will happen", "file": "i8-reliability.html", "concepts": ["redundancy", "failover", "blast radius"] }
      ]
    },
    {
      "id": "advanced",
      "title": "Design Case Studies",
      "modules": [
        { "id": "a0-interview-playbook", "title": "The System Design Interview Playbook", "summary": "a 45-minute structure from requirements to deep dive", "file": "a0-interview-playbook.html", "concepts": ["structure", "tradeoff talk", "deep dive"] },
        { "id": "a1-news-feed", "title": "Design a News Feed", "summary": "fan-out on write vs read for a social timeline", "file": "a1-news-feed.html", "concepts": ["fan-out", "feed ranking", "hot users"] },
        { "id": "a2-chat", "title": "Design a Chat System", "summary": "real-time delivery, presence, and ordering at scale", "file": "a2-chat.html", "concepts": ["websockets", "delivery", "ordering"] },
        { "id": "a3-video-streaming", "title": "Design Video Streaming", "summary": "ingest, transcode, and deliver video through a CDN", "file": "a3-video-streaming.html", "concepts": ["transcoding", "CDN", "adaptive bitrate"] },
        { "id": "a4-ride-sharing", "title": "Design a Ride-Sharing System", "summary": "match riders and drivers with geospatial indexing", "file": "a4-ride-sharing.html", "concepts": ["geo-index", "matching", "surge"] },
        { "id": "a5-payments", "title": "Design a Payment System", "summary": "move money exactly once with strong consistency and audits", "file": "a5-payments.html", "concepts": ["idempotency", "ledgers", "exactly-once"] },
        { "id": "a6-final-review", "title": "Final Design Review and Defense", "summary": "present, defend, and stress-test a complete design", "file": "a6-final-review.html", "concepts": ["tradeoff defense", "bottleneck audit", "scaling story"] }
      ]
    }
  ]
};
