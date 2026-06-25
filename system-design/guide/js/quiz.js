export const quizBank = {
  "00-orientation": [
    {
      "question": "A feed serves 100 million reads per day. Why does sizing the system to the 1,160 average QPS leave it failing every evening?",
      "options": [
        "Because the 6 PM peak at a factor of 5 reaches about 5,800 QPS, and a node sized for the average cannot clear the burst",
        "Because average QPS is computed by dividing by the wrong constant, so the real number is higher all day",
        "Because reads are always more expensive than writes, so any read estimate must be tripled"
      ],
      "answer": 0,
      "explanation": "The peak-factor answer is right because capacity must clear the busy-hour load, about 5,800 QPS, not the 1,160 daily average. The tempting 'wrong constant' option fails because 86,400 seconds per day is the correct average-QPS conversion; the missing piece is peak concentration."
    },
    {
      "question": "A request path fans each user request out to 20 backend calls. What does the estimation step must capture that raw user QPS hides?",
      "options": [
        "True backend load is 20x the user QPS, so a 100-QPS feed drives 2,000 backend QPS",
        "Latency drops because the 20 calls run in parallel, so the estimate should be divided by 20",
        "Storage grows 20x while QPS stays flat, so only the storage figure changes"
      ],
      "answer": 0,
      "explanation": "The 20x backend-load answer is right because fan-out multiplies work below the user-facing request count. The tempting 'latency drops because calls run in parallel' option fails because parallel calls may reduce wall-clock latency, but every backend still receives its own request."
    },
    {
      "question": "Why is the bottleneck defined as the component with the smallest ratio of rated throughput to peak QPS, rather than the slowest component in absolute terms?",
      "options": [
        "The slowest absolute component is always a network link, which is never the real limit",
        "A fast component can still be the bottleneck if its rated throughput barely exceeds the peak demand it must serve",
        "Absolute speed cannot be measured before deployment, so the ratio is the only available proxy"
      ],
      "answer": 1,
      "explanation": "The ratio answer is right because bottlenecks are about headroom against the demand a component must serve. The tempting 'slowest absolute component is always a network link' option fails because a fast service with too little capacity can saturate before a slower but overprovisioned link."
    },
    {
      "question": "A rate limiter handles 20 million calls/day. Redis is rated at 100,000 ops/sec and app servers at 2,000 QPS each. With peak near 925 QPS, which sets the scaling unit and why?",
      "options": [
        "Redis, because 100,000 is the largest rated number and large numbers dominate",
        "The app servers, because their 2,000 QPS rating gives the tightest ratio to the 925 peak",
        "Neither, because 925 QPS is below every component's rating so no scaling unit exists"
      ],
      "answer": 1,
      "explanation": "The app-server answer is right because 2,000 QPS is much closer to the 925 QPS peak than Redis at 100,000 ops/sec. The tempting 'Redis has the largest rated number' option fails because large absolute capacity means more headroom, not the scaling unit."
    },
    {
      "question": "For a brand-new product with no traffic history, why does the method favor a single managed database over a 20-shard cluster?",
      "options": [
        "Managed databases are always faster than sharded clusters at every scale",
        "The scale number is a guess, so the design should stay cheap to change rather than commit to capacity that may never be needed",
        "Sharding is only valid once latency targets are removed from the requirements"
      ],
      "answer": 1,
      "explanation": "The cheap-to-change answer is right because a new product's scale estimate is uncertain, so overcommitting to 20 shards adds migration and operations cost too early. The tempting 'managed databases are always faster' option fails because the module's reason is reversibility, not a universal speed rule."
    },
    {
      "question": "Raising a paste-bin's retention from 30 days to 1 year changes which estimate, and how does that shift the design's pressure?",
      "options": [
        "It raises write QPS by 12x, pushing pressure onto the application servers",
        "It raises stored volume from 1.5 TB to roughly 18 TB, pushing pressure onto storage capacity and cost while QPS is unchanged",
        "It lowers read QPS because older snippets are read less, relieving the database"
      ],
      "answer": 1,
      "explanation": "The storage answer is right because longer retention keeps each paste for more days, raising stored bytes while the arrival rate stays the same. The tempting 'write QPS rises by 12x' option fails because retention changes how long data remains, not how many new snippets arrive per second."
    },
    {
      "question": "When the build-project sanity check sets the peak factor to 1 and then to 5, what should hold for the design to be sound?",
      "options": [
        "The named bottleneck should still clear demand at factor 1 and remain the first component to saturate as the factor rises to 5",
        "A different component should become the bottleneck at each factor, proving the design is balanced",
        "Storage should fall to zero at factor 1 because flat traffic stores nothing"
      ],
      "answer": 0,
      "explanation": "The bottleneck-stability answer is right because the same tightest component should clear flat traffic and then be the first to saturate as the peak factor rises. The tempting 'different component at each factor' option fails because changing bottlenecks without a changed workload shape signals an ungrounded capacity model, not balance."
    }
  ],
  "01-requirements": [
    {
      "question": "A feed service averages 5,800 read QPS over a day. Why is sizing the cluster to 5,800 QPS the wrong call?",
      "options": [
        "The average ignores the busy-hour peak; a peak factor of 3 pushes real load to ~17,000 QPS, and a campaign spike can drive it higher still",
        "Average QPS is always computed wrong because 86,400 is not the right number of seconds in a day",
        "Read QPS does not affect cluster sizing; only write QPS matters for capacity"
      ],
      "answer": 0,
      "explanation": "The busy-hour answer is right because average QPS hides peak concentration, and a 3x factor turns 5,800 into roughly 17,000 QPS before campaign spikes. The tempting '86,400 is wrong' option fails because the seconds-per-day conversion is correct; the estimate is incomplete without a peak factor."
    },
    {
      "question": "An SLO of 99.9 percent availability is set for a service. What does the error budget of 43.2 minutes per month represent?",
      "options": [
        "The maximum latency any single request may take before it counts as failed",
        "The allowed downtime per month before the target is missed, which is (1 minus the SLO) converted to minutes",
        "The time the on-call engineer has to respond to a page after an outage begins"
      ],
      "answer": 1,
      "explanation": "The downtime-budget answer is right because 99.9 percent availability leaves 0.1 percent of the month for unavailability, about 43.2 minutes. The tempting 'maximum latency any single request may take' option fails because latency SLOs and availability error budgets measure different failures."
    },
    {
      "question": "A notification service has 100,000 posts a day, each fanning out to 200 followers. Why does this make writes, not reads, the bottleneck?",
      "options": [
        "Reads are always cheaper than writes regardless of the workload shape",
        "Write amplification turns 100,000 posts into 20 million delivery writes a day, so the fan-out path carries 200x the post volume and dominates load",
        "The read-to-write ratio is irrelevant once a cache is added to the design"
      ],
      "answer": 1,
      "explanation": "The write-amplification answer is right because 100,000 posts fan out to 20 million delivery writes, making the write path carry 200x the logical post volume. The tempting 'read-to-write ratio is irrelevant once a cache is added' option fails because a cache cannot remove the delivery writes created by fan-out."
    },
    {
      "question": "What distinguishes a functional requirement from a non-functional one in a requirements brief?",
      "options": [
        "A functional requirement names an action a user performs; a non-functional requirement sets a measurable quality like latency, availability, or durability with a unit",
        "A functional requirement is mandatory while a non-functional requirement is optional and can be dropped",
        "Functional requirements apply to the frontend and non-functional requirements apply to the backend"
      ],
      "answer": 0,
      "explanation": "The user-action versus measurable-quality answer is right because functional requirements name behavior while non-functional requirements set targets like p99 latency or durability. The tempting 'functional is mandatory and non-functional is optional' option fails because availability, latency, and durability targets are also binding design constraints."
    },
    {
      "question": "Daily active users triple while per-user behavior and retention stay fixed. What happens to peak QPS and five-year storage?",
      "options": [
        "Both stay flat because per-user behavior did not change",
        "Both scale linearly, roughly tripling, since QPS and storage are both proportional to user count",
        "Peak QPS triples but storage stays fixed because retention did not change"
      ],
      "answer": 1,
      "explanation": "The linear-scaling answer is right because user count multiplies both request volume and stored objects when behavior and retention stay fixed. The tempting 'peak QPS triples but storage stays fixed' option fails because retention fixes duration, not the number of users creating data."
    },
    {
      "question": "Why is the difference between an SLO and an SLA worth keeping straight when writing the doc?",
      "options": [
        "An SLO and an SLA are interchangeable terms for the same latency target",
        "An SLO is the internal target you measure against; an SLA wraps that target in a customer contract with a penalty if it is missed, so SLAs apply only where a contract exists",
        "An SLA is always stricter than an SLO by exactly one nine of availability"
      ],
      "answer": 1,
      "explanation": "The SLO-versus-SLA answer is right because an SLO is an internal target, while an SLA is a contractual promise with penalties. The tempting 'interchangeable terms' option fails because the design doc should not imply customer liability where no contract exists."
    },
    {
      "question": "A pastebin estimate gives ~12 average write QPS but 11 TB of five-year storage after replication factor 3. What does this number split tell the designer?",
      "options": [
        "The service is over-engineered and should drop replication to save space",
        "Writes are trivial for a single node, but storage growth forces a sharding plan, so the bottleneck is capacity rather than throughput",
        "Both QPS and storage are well within one node's limits, so no sharding is ever needed"
      ],
      "answer": 1,
      "explanation": "The capacity-bottleneck answer is right because 12 write QPS is easy, while 11 TB after replication forces a storage and sharding plan. The tempting 'drop replication to save space' option fails because replication is part of the durability requirement, not disposable overengineering."
    }
  ],
  "02-networking": [
    {
      "question": "On a cold connection from Mumbai to a Virginia server (RTT 220 ms) the database query takes 15 ms but the page still takes over 1 second. What does this tell you to attack first?",
      "options": [
        "The serial handshake round trips, since DNS + TCP + TLS dominate while the 15 ms query is negligible",
        "The database query, because 15 ms compounds across many rows",
        "The HTTP response body size, since large payloads cause the delay"
      ],
      "answer": 0,
      "explanation": "The handshake-round-trip answer is right because DNS, TCP, and TLS serial RTTs dominate a cold Mumbai-to-Virginia path, while 15 ms of database work is tiny. The tempting 'database query compounds across many rows' option fails because this question gives a single 15 ms query, not a row-by-row query plan problem."
    },
    {
      "question": "A DNS record has a 300-second TTL and sits behind one resolver serving 10,000 clients. What does the TTL control?",
      "options": [
        "How long the resolver caches the IP before it must query the authoritative server again",
        "How many clients can share a single IP address simultaneously",
        "The maximum size of the DNS response packet"
      ],
      "answer": 0,
      "explanation": "The resolver-cache answer is right because TTL says how long the resolver may reuse the DNS answer before asking the authoritative server again. The tempting 'how many clients can share a single IP' option fails because address sharing is not controlled by DNS record lifetime."
    },
    {
      "question": "Upgrading a path with an 80 ms round trip from TLS 1.2 to TLS 1.3 changes the cold-start latency how?",
      "options": [
        "It removes one handshake round trip, cutting about 80 ms from the cold path",
        "It removes the TCP handshake entirely, saving 160 ms",
        "It has no effect on latency, only on cipher strength"
      ],
      "answer": 0,
      "explanation": "The TLS 1.3 answer is right because it removes one TLS handshake round trip, saving about one 80 ms RTT on a cold path. The tempting 'removes the TCP handshake entirely' option fails because TLS version changes do not eliminate TCP setup."
    },
    {
      "question": "The photo app served the same 8,000 QPS before and after switching from four separate HTTPS connections per page to one HTTP/2 connection, yet median load dropped ~180 ms. Why?",
      "options": [
        "Multiplexing collapsed four TLS handshakes per page into one, cutting per-user round trips by three quarters",
        "HTTP/2 compressed the response bodies, reducing bytes transferred",
        "The server CPU was freed up by handling fewer total requests"
      ],
      "answer": 0,
      "explanation": "The multiplexing answer is right because one HTTP/2 connection avoids three extra TLS handshakes on a page that formerly opened four connections. The tempting 'HTTP/2 compressed response bodies' option fails because the observed win is median load time from fewer serial setup round trips, not changed payload bytes."
    },
    {
      "question": "At 4,600 QPS with a 95 ms warm response time, the design estimates about 437 concurrent in-flight requests. Which relationship produced that number?",
      "options": [
        "Concurrency = QPS * latency (Little's Law): 4,600 * 0.095",
        "Concurrency = QPS / latency: 4,600 / 0.095",
        "Concurrency = QPS + latency in milliseconds"
      ],
      "answer": 0,
      "explanation": "The Little's Law answer is right because in-flight work equals throughput times time in system, so 4,600 * 0.095 is about 437. The tempting 'QPS / latency' option fails because dividing would make concurrency grow as requests get faster, the opposite of the model."
    },
    {
      "question": "Under 2 percent packet loss, p99 latency detaches from the clean round-trip sum while the average stays flat. What causes this?",
      "options": [
        "A dropped TCP segment waits for a retransmission timeout (200 ms or more), inflating only the tail",
        "TLS renegotiates its keys on every lost packet, doubling handshake cost",
        "DNS re-resolves the hostname whenever a packet is lost"
      ],
      "answer": 0,
      "explanation": "The retransmission-timeout answer is right because a lost TCP segment waits hundreds of milliseconds before repair, inflating the tail while most requests stay normal. The tempting 'TLS renegotiates its keys on every lost packet' option fails because packet loss is handled by TCP retransmission, not full TLS key exchange."
    },
    {
      "question": "Moving a server from Virginia (110 ms one-way) to a Mumbai edge node (5 ms one-way) helps short API requests far more than large file downloads. Why?",
      "options": [
        "Short requests are dominated by serial round trips, which shrink with distance; large downloads are bandwidth-bound and barely depend on RTT",
        "Edge nodes have faster disks, which only matters for small responses",
        "TLS is skipped at the edge, so only short requests benefit"
      ],
      "answer": 0,
      "explanation": "The serial-round-trip answer is right because short API calls spend much of their time waiting on RTT, so moving to an edge node cuts the dominant term. The tempting 'edge nodes have faster disks' option fails because the contrast is distance-sensitive request setup versus bandwidth-bound downloads, not disk speed."
    }
  ],
  "03-apis": [
    {
      "question": "A create endpoint handles 1,200 requests/sec at peak with a 3% timeout-and-retry rate and no idempotency keys. Why is shipping it that way a design defect rather than an edge case?",
      "options": [
        "The 3% retry rate produces about 36 duplicate writes per second as normal operation, so double-writes are guaranteed at steady state, not rare",
        "Retries only happen during outages, so the duplicates are an acceptable once-a-year cost",
        "1,200 QPS is too low for duplicates to matter, since the database absorbs them"
      ],
      "answer": 0,
      "explanation": "The duplicate-write answer is right because 3 percent of 1,200 creates per second is a steady 36 retries that can create duplicate rows. The tempting 'retries only happen during outages' option fails because timeouts and retries are part of normal peak operation in this scenario."
    },
    {
      "question": "Why is a naive POST not idempotent while PUT and DELETE are?",
      "options": [
        "POST is encrypted differently, so the server cannot deduplicate it",
        "POST stacks a new effect per call (each creates a row), whereas PUT replaces to the same final state and DELETE leaves the resource absent however many times it runs",
        "POST is slower, so the server times out before applying the second effect"
      ],
      "answer": 1,
      "explanation": "The POST-effect answer is right because repeating a naive POST creates another row, while PUT and DELETE converge to the same final resource state. The tempting 'POST is encrypted differently' option fails because idempotency is about server-side effects, not transport encryption."
    },
    {
      "question": "A shipments endpoint switches from offset=200000&limit=50 to a cursor on an indexed key and latency drops from 900 ms to 4 ms for the same page size. What does that 200x cut tell you about offset pagination?",
      "options": [
        "Offset pagination scans and discards all rows before the offset, so deep pages do work proportional to the offset, while a cursor seeks straight to the position",
        "The cursor caches the page in memory, which is why it is faster regardless of the index",
        "Offset pagination always re-sorts the whole table, while a cursor avoids sorting"
      ],
      "answer": 0,
      "explanation": "The offset-scan answer is right because a deep offset makes the database walk and discard 200,000 rows before returning 50. The tempting 'cursor caches the page in memory' option fails because the win comes from seeking on an indexed key, not from an automatic page cache."
    },
    {
      "question": "The idempotency key store is sized as peak QPS x TTL x entry size: 1,200/s x 86,400 s x 1 KB is about 106 GB. If you cut the TTL from 24 hours to 1 hour, what happens and what is the cost?",
      "options": [
        "The store shrinks to about 4.4 GB, but a client that retries after more than an hour finds the key expired and the operation runs twice",
        "The store size is unchanged because TTL does not affect storage, only correctness",
        "The store grows because shorter TTLs force more frequent re-inserts of the same keys"
      ],
      "answer": 0,
      "explanation": "The TTL-size answer is right because reducing the retention window from 86,400 seconds to 3,600 seconds shrinks stored keys to about 4.4 GB. The tempting 'TTL does not affect storage' option fails because expired idempotency records are removed and no longer occupy the hot store."
    },
    {
      "question": "When does cursor pagination on created_at alone become unsafe, and what fixes it?",
      "options": [
        "When the collection is read-only, because cursors require writes; switch to offset pagination",
        "When two rows share the same created_at millisecond, the cursor can skip or loop; a compound cursor of (created_at, id) on a unique key fixes it",
        "When created_at is indexed, because indexes invalidate cursors; remove the index"
      ],
      "answer": 1,
      "explanation": "The compound-cursor answer is right because identical created_at values need a unique tie-breaker to avoid skipped or repeated rows. The tempting 'read-only collections require offset pagination' option fails because cursors work perfectly well on read-only collections when the ordering key is stable."
    },
    {
      "question": "The team must add an optional field to a charge response. Why can this ship without bumping from /v1/ to /v2/, while removing a field cannot?",
      "options": [
        "Adding a field is additive: old clients ignore unknown fields, so the contract still holds; removing a field breaks clients that read it, which is a breaking change requiring a new major version",
        "Any change to a response body is breaking, so both require /v2/",
        "Adding a field requires /v2/ because the payload size changes, while removing a field is safe because it shrinks the payload"
      ],
      "answer": 0,
      "explanation": "The additive-field answer is right because old clients can ignore unknown response fields, while removing a field breaks clients that still read it. The tempting 'any response-body change is breaking' option fails because API versioning distinguishes additive compatibility from contract removal."
    },
    {
      "question": "Why does the dedup contract reject a request whose Idempotency-Key matches a stored key but whose request fingerprint (body) differs, returning 422 instead of the stored response?",
      "options": [
        "Because returning the stored response for a different body would silently apply the wrong charge, so rejecting it catches a client bug reusing a key for new work",
        "Because the server cannot store two responses, so it must error on any second request",
        "Because a 422 is faster to return than reading the stored response from the key store"
      ],
      "answer": 0,
      "explanation": "The fingerprint-rejection answer is right because the same idempotency key with a different body would otherwise replay a response for the wrong charge. The tempting 'server cannot store two responses' option fails because the issue is semantic key reuse, not storage capacity for multiple rows."
    }
  ],
  "04-data-modeling": [
    {
      "question": "The trip-history query runs at 4,000 QPS keyed by rider_id and returns in under 15 ms. Why does raising it to 40,000 QPS risk breaking the model even though the key is unchanged?",
      "options": [
        "More QPS always requires a new partition key regardless of distribution",
        "A skewed key like a celebrity rider concentrates load on one hot partition that a single node cannot serve",
        "Latency budgets disappear above 10,000 QPS so no single-partition read can meet them"
      ],
      "answer": 1,
      "explanation": "The hot-partition answer is right because increasing QPS can expose skew where one rider_id receives more load than a single partition can serve. The tempting 'more QPS always requires a new partition key' option fails because evenly distributed keys can scale by adding capacity without changing the key."
    },
    {
      "question": "The order entity is denormalized into three copies (by order_id, restaurant_id, courier_id) and orders write at 8,000 per second. What does the 24,000 writes-per-second figure represent?",
      "options": [
        "The read load the three copies must serve",
        "Write amplification: one logical order write fans out to three physical writes across the copies",
        "The replication factor multiplied by the order rate"
      ],
      "answer": 1,
      "explanation": "The write-amplification answer is right because one logical order write becomes three physical writes to the order_id, restaurant_id, and courier_id copies. The tempting 'replication factor multiplied by order rate' option fails because these are denormalized query copies, not replica copies for durability."
    },
    {
      "question": "Why does a fully normalized schema fail the channel-history query at 12,000 QPS with a 10 ms budget?",
      "options": [
        "Normalization forbids partition keys entirely",
        "The query joins messages, users, and channels across multiple partitions instead of reading one",
        "Normalized tables cannot be replicated, so reads have no redundancy"
      ],
      "answer": 1,
      "explanation": "The cross-partition-join answer is right because a normalized channel-history read has to gather messages, users, and channels instead of reading one keyed partition. The tempting 'normalization forbids partition keys' option fails because normalized schemas can have keys, but those keys may not match the hot query."
    },
    {
      "question": "In the trip storage estimate (2M trips/day, 400 bytes/row, 90 days, replication factor 3), the result is about 216 GB. What does this back-of-envelope number tell the designer?",
      "options": [
        "The dataset fits on a single mid-size node, so a second denormalized copy is still affordable",
        "The cluster needs at least 90 nodes, one per day of retention",
        "Storage cost rules out keeping more than 7 days of trips"
      ],
      "answer": 0,
      "explanation": "The single-node-affordability answer is right because 216 GB is small enough that an extra query-oriented copy may be a good trade for fast reads. The tempting '90 nodes, one per day' option fails because retention days are multiplied into bytes, not mapped to one node each."
    },
    {
      "question": "When does storing the same entity twice (denormalization) stop being a free read-speed win?",
      "options": [
        "As soon as the entity has more than four fields",
        "When write amplification pushes the total write rate past the node's write ceiling and copies fall behind",
        "Whenever the two copies share the same partition key"
      ],
      "answer": 1,
      "explanation": "The write-ceiling answer is right because denormalization costs extra physical writes and can make copies lag when writes exceed capacity. The tempting 'more than four fields' option fails because field count is not the limiting factor; write rate and consistency of copies are."
    },
    {
      "question": "The messaging app answers 'load a channel's last 50 messages' and 'show a user every channel with unread messages.' Why does the second query force a second entity keyed by user_id?",
      "options": [
        "Messages keyed by channel_id cannot answer a per-user filter without scanning every channel partition",
        "user_id is always a better partition key than channel_id",
        "The unread query runs at higher QPS than the channel-history query"
      ],
      "answer": 0,
      "explanation": "The user_id-copy answer is right because unread-by-user cannot be answered from channel_id partitions without scanning channels. The tempting 'user_id is always better' option fails because the best partition key depends on the access pattern, and channel history still wants channel_id."
    },
    {
      "question": "A new query arrives that filters on a field for which no partition key exists. Which response matches the read rate and write cost tradeoff described in the module?",
      "options": [
        "Always add a third denormalized copy regardless of how often the new query runs",
        "Weigh a secondary index, a denormalized copy, or a separate analytics store against the new query's rate and the write cost it adds",
        "Run the query as a full table scan since adding any key breaks normalization"
      ],
      "answer": 1,
      "explanation": "The tradeoff answer is right because a new non-key filter can justify an index, another copy, or analytics storage depending on read rate and write cost. The tempting 'always add a third denormalized copy' option fails because low-rate or offline queries may not justify more write amplification."
    }
  ],
  "05-databases": [
    {
      "question": "An order service runs the query \"last 20 orders for one user\" against a 400 GB table with no index. Adding a B-tree on (user_id, created_at) drops latency from ~900 ms to a few ms. Why is the index win so large?",
      "options": [
        "The index compresses the 400 GB table so the whole thing fits in RAM",
        "The index lets the engine read ~4 index pages plus a handful of heap pages instead of scanning the entire table",
        "The index forces the query onto a faster replica with more CPU"
      ],
      "answer": 1,
      "explanation": "The index-page answer is right because the B-tree can seek to the user's recent rows instead of scanning the entire 400 GB table. The tempting 'index compresses the whole table into RAM' option fails because the gain is selective access, not magic compression of all data."
    },
    {
      "question": "A team uses replication factor N=3 with R=1 and W=1 for a wallet balance read. Why is this a correctness risk?",
      "options": [
        "Because R + W (2) is not greater than N (3), a read can land on a replica that has not yet seen the latest write, returning a stale balance",
        "Because replication factor 3 means every write is lost on two of three nodes",
        "Because W=1 makes writes block until all three replicas acknowledge, causing timeouts"
      ],
      "answer": 0,
      "explanation": "The quorum-risk answer is right because R + W equals 2, which does not overlap across N = 3, so a read can hit a stale replica. The tempting 'every write is lost on two nodes' option fails because W = 1 commits to one node and later replication may still occur; the risk is stale reads."
    },
    {
      "question": "A session store holds 5 million sessions at 2 KB each, read by session ID at 8,000 reads/sec with no joins and no multi-key transactions. Why does a key-value store fit better than a relational engine here?",
      "options": [
        "Relational engines cannot serve 8,000 reads per second",
        "The total data is 10 GB of pure point lookups by key, so transaction and join machinery would add overhead the workload never uses",
        "Key-value stores guarantee stronger consistency than relational stores"
      ],
      "answer": 1,
      "explanation": "The key-value answer is right because 10 GB of session data with point lookups by ID does not need joins or multi-row transactions. The tempting 'relational engines cannot serve 8,000 reads per second' option fails because relational stores can be fast, but this workload does not use their richer machinery."
    },
    {
      "question": "A write-heavy table at 1,500 writes/sec already has six indexes. An engineer proposes adding a seventh \"to make it faster.\" What is the main flaw?",
      "options": [
        "Seven is the maximum index count, so the insert will be rejected",
        "Each index is a sorted structure updated on every write, so more indexes speed reads but tax every insert, update, and delete",
        "Indexes only help if the table is smaller than RAM, which this one is not"
      ],
      "answer": 1,
      "explanation": "The index-write-tax answer is right because every insert, update, and delete must maintain each sorted index. The tempting 'seven is the maximum index count' option fails because the problem is cumulative write cost, not a universal hard limit of seven."
    },
    {
      "question": "A payments path must debit a wallet and credit a ledger together or not at all, under concurrent writers. Which property of the store makes this safe?",
      "options": [
        "Eventual consistency, because both rows will converge over time",
        "A transaction providing atomicity and isolation, so the two-row write commits all-or-nothing",
        "Horizontal partitioning, because each row lands on a separate node"
      ],
      "answer": 1,
      "explanation": "The transaction answer is right because the debit and ledger credit must commit all-or-nothing under concurrent writers. The tempting 'eventual consistency' option fails because later convergence can still expose an intermediate or duplicated money movement."
    },
    {
      "question": "A single Postgres primary handling a feature's writes approaches its throughput ceiling and the team shards across nodes. What does this change about the original ACID justification?",
      "options": [
        "Nothing, sharding preserves cheap single-node transactions across all shards",
        "Cross-shard transactions now require coordination that adds latency on every commit, so the cheap ACID that justified the choice no longer applies for cross-shard writes",
        "Sharding automatically upgrades the store to strong consistency with no cost"
      ],
      "answer": 1,
      "explanation": "The cross-shard-coordination answer is right because sharding turns cheap local ACID into distributed commits for writes spanning shards. The tempting 'sharding preserves cheap single-node transactions across all shards' option fails because the transaction boundary now crosses machines."
    },
    {
      "question": "For an unread-notifications count read at 20,000 reads/sec over 80 million rows, why does a composite index on (user_id, read_at) plus serving reads from a replica fit the workload?",
      "options": [
        "The index lets the count read a short sorted range instead of scanning 80 million rows, and a slightly stale count from a replica is harmless for this feature",
        "The replica guarantees the count is always perfectly current, which the feature requires",
        "Without the index the query would fail because 80 million rows exceed the row limit"
      ],
      "answer": 0,
      "explanation": "The composite-index-plus-replica answer is right because the index narrows the count to a sorted range and replica staleness is acceptable for unread badges. The tempting 'replica guarantees the count is perfectly current' option fails because replicas may lag, which is only safe because this feature tolerates it."
    }
  ],
  "06-caching": [
    {
      "question": "A product service serves 12,000 reads/s against a database that holds at 2,000 reads/s. At a 95% cache hit rate, why does the database survive?",
      "options": [
        "Database load is R*(1-h) = 12,000*0.05 = 600 reads/s, below the 2,000 ceiling",
        "The cache forwards all 12,000 reads to the database in parallel",
        "The TTL of 300 seconds caps total database reads at 300 per second"
      ],
      "answer": 0,
      "explanation": "The miss-rate calculation is right because only 5 percent of 12,000 reads miss the cache, leaving 600 database reads per second. The tempting 'cache forwards all reads to the database' option fails because a hit is served from memory and does not reach the source."
    },
    {
      "question": "The hit rate drops from 95% to 80%. What happens to database load?",
      "options": [
        "It stays the same because the read rate is unchanged",
        "It rises 4x, from 600 to 2,400 reads/s, since (1-h) goes from 0.05 to 0.20",
        "It falls because more reads now resolve in the cache"
      ],
      "answer": 1,
      "explanation": "The 4x-load answer is right because the miss rate rises from 5 percent to 20 percent, so database traffic goes from 600 to 2,400 reads per second. The tempting 'read rate is unchanged' option fails because database load depends on misses, not total reads alone."
    },
    {
      "question": "A team updates a product price in Postgres but never touches the cache. With a 300-second TTL, what do customers see?",
      "options": [
        "The new price immediately on the next read",
        "The old price for up to 300 seconds, until the TTL expires the stale key",
        "An error, because the cached key no longer matches the database"
      ],
      "answer": 1,
      "explanation": "The stale-price answer is right because cache-aside with a 300-second TTL can serve the old value until expiration if writes do not invalidate it. The tempting 'new price immediately' option fails because the database update alone does not update an already cached key."
    },
    {
      "question": "Why does a hot key expiring under heavy traffic cause a cache stampede?",
      "options": [
        "The eviction policy deletes every key in the cache at once",
        "Thousands of requests miss in the same instant and all hit the database together",
        "The TTL resets to zero and forces a full cache flush"
      ],
      "answer": 1,
      "explanation": "The stampede answer is right because simultaneous misses for one hot key all fall through to the database when the key expires. The tempting 'eviction deletes every key' option fails because a stampede can happen from one hot-key expiry, not a full cache flush."
    },
    {
      "question": "What does the average-latency formula L = L_cache + (1-h)*L_db tell you at h=0.95, L_cache=0.4 ms, L_db=8 ms?",
      "options": [
        "Average latency is 8 ms because every read still touches the database",
        "Average latency is 0.8 ms, since only 5% of reads pay the 8 ms database cost",
        "Average latency is 0.4 ms because the cache answers every read"
      ],
      "answer": 1,
      "explanation": "The 0.8 ms answer is right because the average adds 0.4 ms cache latency plus 5 percent of the 8 ms database cost. The tempting '8 ms because every read still touches the database' option fails because cache hits avoid the database entirely."
    },
    {
      "question": "An LRU eviction policy is chosen, but the working set no longer fits in cache memory. What breaks?",
      "options": [
        "The hit rate collapses as hot keys get evicted before they are reused, pushing load to the database",
        "The TTL stops expiring keys, so the cache fills with stale data",
        "Invalidation fails because writes can no longer find their keys"
      ],
      "answer": 0,
      "explanation": "The working-set answer is right because LRU only helps when hot keys remain in cache long enough to be reused. The tempting 'TTL stops expiring keys' option fails because memory pressure evicts keys independently of TTL."
    },
    {
      "question": "For an account balance that must never read stale, why is plain cache-aside with a TTL the wrong choice?",
      "options": [
        "A TTL allows a reader to see a value up to TTL seconds old after a change, which violates the freshness requirement",
        "Cache-aside cannot store numeric fields like balances",
        "The eviction policy would delete the balance before it could be read"
      ],
      "answer": 0,
      "explanation": "The freshness answer is right because a TTL permits stale balance reads after a change, violating a never-stale account balance requirement. The tempting 'cache-aside cannot store numeric fields' option fails because the issue is correctness, not value type."
    }
  ],
  "07-load-balancing": [
    {
      "question": "A service sees 12,000 QPS at peak and each server saturates at 2,000 QPS. The team provisions exactly 6 servers. Why is this pool unsafe even though 6 x 2,000 = 12,000 covers peak?",
      "options": [
        "It leaves no headroom for a single failure: if one server dies, the other 5 each take 2,400 QPS, above the 2,000 ceiling",
        "Round-robin cannot divide 12,000 evenly across 6 servers, so one server is always overloaded",
        "Six servers exceed what a single load balancer can forward, so the balancer becomes the bottleneck"
      ],
      "answer": 0,
      "explanation": "The no-headroom answer is right because losing one of six servers forces five survivors to carry 12,000 QPS, or 2,400 each. The tempting 'round-robin cannot divide evenly' option fails because 12,000 divides evenly by six; the missing case is failure headroom."
    },
    {
      "question": "Requests to a server vary from 50 ms thumbnails to 1.2 s full-resolution writes. Why does plain round-robin create a hotspot here while least-connections does not?",
      "options": [
        "Round-robin sends fewer requests to slow servers, starving them of work",
        "Round-robin keeps feeding new requests to a server already tied up by a slow write, while least-connections sends the next request to whichever server holds the fewest open connections",
        "Least-connections terminates TLS faster, so slow requests finish sooner"
      ],
      "answer": 1,
      "explanation": "The least-connections answer is right because long writes keep a server occupied, and least-connections avoids piling more work onto it. The tempting 'round-robin sends fewer requests to slow servers' option fails because round-robin is blind to active request duration."
    },
    {
      "question": "A health check probes every 2 seconds and ejects a backend after 3 consecutive failures. What is the worst-case time before a crashed server stops receiving traffic, and why use a threshold above 1?",
      "options": [
        "6 seconds; a threshold above 1 tolerates a single slow or dropped probe without ejecting a healthy server",
        "2 seconds; the threshold only controls how fast a recovered server rejoins",
        "About 200 ms; the threshold caps the latency of each forwarded request"
      ],
      "answer": 0,
      "explanation": "The 6-second answer is right because three missed probes at two-second intervals can take up to six seconds before ejection, and the threshold avoids false positives. The tempting '2 seconds' option fails because one failed probe is not enough to remove the backend."
    },
    {
      "question": "Why can a team swap an entire backend pool to a new server image during a deploy without any client changing its configuration?",
      "options": [
        "Clients cache the backend addresses and refresh them automatically on each deploy",
        "The reverse proxy owns the one public address and certificate, so clients always target the proxy while backends behind it are added, drained, and retired",
        "Round-robin rewrites the client's DNS entry to point at the new servers"
      ],
      "answer": 1,
      "explanation": "The reverse-proxy answer is right because clients target the stable proxy address while backend membership changes behind it. The tempting 'clients cache backend addresses' option fails because exposing backend addresses would make deploys and draining visible to clients."
    },
    {
      "question": "A user's session lives in one server's memory. Why does plain round-robin behind the load balancer break this, and what fixes it?",
      "options": [
        "Round-robin scatters the user's requests across the pool, so a later request lands on a server with no copy of the session; sticky routing or external session storage fixes it",
        "Round-robin duplicates the session to every server, so memory fills up and the server crashes",
        "Health checks delete in-memory sessions every 2 seconds, so storing them in the database is required"
      ],
      "answer": 0,
      "explanation": "The session-scatter answer is right because round-robin can send one user's later request to a server that lacks their in-memory session. The tempting 'round-robin duplicates the session to every server' option fails because a balancer routes requests; it does not replicate application memory."
    },
    {
      "question": "Using the sizing rule n > L/c + k, a service at L = 7,500 QPS with c = 1,500 QPS per server that must survive k = 1 failure needs how many servers, and what does the +k term buy?",
      "options": [
        "5 servers; the +k term reserves spare database connections",
        "6 servers; the +k term guarantees the survivors stay under capacity, since L/(n-k) = 7,500/5 = 1,500 stays at the ceiling after one failure",
        "10 servers; the +k term doubles the pool to handle traffic spikes"
      ],
      "answer": 1,
      "explanation": "The 6-server answer is right because after one failure, five survivors each carry 1,500 QPS, exactly the stated ceiling. The tempting '5 servers' option fails because it covers normal load only and leaves no spare capacity for k = 1."
    },
    {
      "question": "A reverse proxy hides backends and gives clients one stable address. Why is a single load balancer instance still a reliability risk, and what is the tradeoff of the common fix?",
      "options": [
        "A lone balancer is a single point of failure for the whole service; running two in active-active behind a shared virtual IP removes it but adds the cost of keeping their pool and health state consistent",
        "A lone balancer leaks backend addresses to clients; adding a second balancer encrypts them",
        "A lone balancer caps total QPS at one server's capacity; adding a second balancer raises per-server capacity"
      ],
      "answer": 0,
      "explanation": "The single-point answer is right because one balancer failure can cut off the whole backend pool, so active-active removes that single instance risk at coordination cost. The tempting 'leaks backend addresses' option fails because the reliability risk is balancer availability, not address secrecy."
    }
  ],
  "08-capstone-urlshortener": [
    {
      "question": "A shortener creates 100 million links per month and uses 7-character base-62 keys. Why is 62^7 the right sizing check rather than the monthly write rate alone?",
      "options": [
        "Because 62^7 (~3.5 trillion) must exceed the total links minted over the system's whole lifetime, not just one month, or keys eventually run out",
        "Because the write rate of 40 QPS is too low to ever exhaust any key space",
        "Because base-62 encoding is faster than base-16 at high write rates"
      ],
      "answer": 0,
      "explanation": "The keyspace answer is right because 62^7 must cover all links minted over the service lifetime, not one month's 100 million creates. The tempting 'write rate is too low to exhaust any key space' option fails because exhaustion is cumulative even when QPS is modest."
    },
    {
      "question": "The design fronts the database with a cache on the read path but not on the write path. What fact about the traffic justifies this asymmetry?",
      "options": [
        "Writes are slower per operation, so they need the cache more",
        "Clicks outnumber creates by roughly 50:1 to 100:1, so the read path carries thousands of QPS while the write path stays near 40 QPS",
        "Caches cannot safely hold newly written rows until they are flushed to disk"
      ],
      "answer": 1,
      "explanation": "The read-dominance answer is right because redirects outnumber creates by 50:1 to 100:1, so cache and replicas belong on the resolve path. The tempting 'writes are slower per operation' option fails because the sizing asymmetry comes from traffic volume, not per-operation speed."
    },
    {
      "question": "At 4,000 incoming reads per second, what happens to database read QPS if the cache hit rate falls from 90 percent to 50 percent?",
      "options": [
        "Database reads stay flat because the cache still absorbs traffic",
        "Database reads rise from about 400 QPS to about 2,000 QPS, a 5x jump that can saturate a single node",
        "Database reads drop because fewer keys are being cached"
      ],
      "answer": 1,
      "explanation": "The miss-traffic answer is right because 90 percent hit rate sends 400 of 4,000 reads to the database, while 50 percent sends 2,000. The tempting 'database reads stay flat' option fails because lowering hit rate directly raises miss QPS."
    },
    {
      "question": "Why might a team choose a 302 redirect over a 301 for short links even though 301 gives lower latency on repeat clicks?",
      "options": [
        "302 uses less bandwidth than 301",
        "301 is permanently cached by the browser, which hides repeat clicks from analytics and blocks ever changing the target, so 302 fits when you need click tracking or editable targets",
        "302 is required by HTTP for any redirect under 7 characters"
      ],
      "answer": 1,
      "explanation": "The 302 answer is right because temporary redirects preserve analytics visibility and allow target edits, while 301 can be cached permanently by browsers. The tempting '302 uses less bandwidth' option fails because redirect code choice is about caching semantics, not byte size."
    },
    {
      "question": "A monotonic counter avoids key collisions entirely. What cost does it introduce that hash-based keys avoid?",
      "options": [
        "It makes keys longer than 7 characters",
        "It makes keys sequential and guessable and turns the shared counter into a single point of contention under concurrent writes",
        "It cannot be base-62 encoded"
      ],
      "answer": 1,
      "explanation": "The sequential-counter answer is right because a global counter creates guessable keys and a shared contention point under concurrent creates. The tempting 'makes keys longer than 7 characters' option fails because counters can still be base-62 encoded into short strings."
    },
    {
      "question": "The cache-fronted read path depends on click traffic concentrating on a small set of hot keys. What breaks the design if clicks were instead spread uniformly across all keys?",
      "options": [
        "The working set would exceed cache memory, the hit rate would collapse, and the database would take the full read load, forcing you to shard the store instead",
        "Nothing changes because the cache size scales automatically with key count",
        "The write path would become the bottleneck instead"
      ],
      "answer": 0,
      "explanation": "The working-set answer is right because uniform clicks destroy locality, so the cache no longer protects the database from full read load. The tempting 'cache size scales automatically' option fails because memory is a fixed capacity you must provision and pay for."
    },
    {
      "question": "For 10 million new links per month at 500 bytes per row, which estimate is in the right order of magnitude for one year of storage?",
      "options": [
        "About 60 GB per year (10M x 12 x 500 bytes)",
        "About 6 TB per year",
        "About 600 MB per year"
      ],
      "answer": 0,
      "explanation": "The 60 GB answer is right because 10 million links per month for 12 months at 500 bytes each is about 60 billion bytes. The tempting '6 TB' option fails by two orders of magnitude from over-scaling the monthly row count or row size."
    }
  ],
  "i0-scalability-toolkit": [
    {
      "question": "A service runs 2,000 requests/s at 40 ms mean latency, capped by a 100-slot connection pool. A downstream call slows mean latency to 120 ms while traffic holds. Why does the service start queuing and shedding load?",
      "options": [
        "CPU saturates because each request now does three times the work",
        "Little's Law raises the in-flight count from 80 to 240, which exceeds the 100-slot pool",
        "Throughput rises to 6,000/s and overwhelms the load balancer"
      ],
      "answer": 1,
      "explanation": "The Little's Law answer is right because 2,000/s times 120 ms creates 240 in-flight requests, above a 100-slot pool. The tempting 'CPU does three times the work' option fails because the scenario names a latency increase, and the binding resource is slots, not compute."
    },
    {
      "question": "A service sits at 30 percent CPU yet times out. Little's Law shows 150 requests in flight against a 100-thread pool. What is the correct read?",
      "options": [
        "The CPU graph proves spare capacity, so the timeouts are a monitoring artifact",
        "The bottleneck is the thread pool, not CPU, since in-flight count already exceeds the pool limit",
        "Throughput must be reduced because the server is overloaded on compute"
      ],
      "answer": 1,
      "explanation": "The thread-pool answer is right because 150 in-flight requests already exceed a 100-thread limit even with low CPU. The tempting 'CPU graph proves spare capacity' option fails because non-CPU limits such as pools and locks can queue requests first."
    },
    {
      "question": "Why does mean latency climb sharply once utilization (rho) passes about 0.7 on the bottleneck resource?",
      "options": [
        "The wait term scales like 1/(1 - rho), so it grows fast as rho approaches 1",
        "Throughput falls to zero, which by Little's Law forces latency up",
        "Service time per request increases linearly with utilization"
      ],
      "answer": 0,
      "explanation": "The queueing-term answer is right because waiting time grows like 1 / (1 - rho) as utilization approaches saturation. The tempting 'throughput falls to zero' option fails because latency can explode while throughput still looks high near the bottleneck."
    },
    {
      "question": "A redirect service runs 10,000/s. A request hits cache (2 ms) 90 percent of the time and the database (20 ms) 10 percent. What is the mean in-flight count by Little's Law?",
      "options": [
        "About 38 requests, from 10,000/s times 3.8 ms mean latency",
        "About 200 requests, from 10,000/s times 20 ms",
        "About 20 requests, from 10,000/s times 2 ms"
      ],
      "answer": 0,
      "explanation": "The 38-request answer is right because the weighted mean latency is 0.9*2 ms + 0.1*20 ms = 3.8 ms, and 10,000/s times 0.0038 is 38. The tempting '200 requests from 20 ms' option fails because only misses pay the full database latency."
    },
    {
      "question": "For the redirect service above, the cache miss rate rises from 10 percent to 50 percent. What changes and what does it reveal?",
      "options": [
        "Mean latency drops because more requests are served, hiding the database",
        "Mean latency rises to 11 ms and concurrency to 110, exposing the database as the bottleneck the cache was hiding",
        "Throughput halves because half the requests now fail"
      ],
      "answer": 1,
      "explanation": "The database-bottleneck answer is right because a 50 percent miss rate raises mean latency to 11 ms and in-flight work to 110, revealing the hidden database cost. The tempting 'throughput halves' option fails because the requests still arrive; more of them wait on the slower path."
    },
    {
      "question": "Why can sizing a thread pool from mean latency alone undercount the resources a service needs?",
      "options": [
        "Mean latency always overstates the true time inside the system",
        "A heavy tail (e.g. p99 of 2 s vs mean of 40 ms) pins threads far longer than the mean implies",
        "Little's Law does not apply when latency has any variance"
      ],
      "answer": 1,
      "explanation": "The heavy-tail answer is right because p99 requests can hold threads for seconds even when the mean suggests a tiny pool. The tempting 'Little's Law does not apply with variance' option fails because the law applies to steady-state averages, but sizing from only the mean hides tail occupancy."
    },
    {
      "question": "Little's Law (L = X * W) is described as holding only in steady state. When does it understate the backlog?",
      "options": [
        "When utilization is below 0.7, because the queue is empty",
        "During a traffic spike, when arrivals exceed departures so the in-flight count is still climbing",
        "When all requests have identical service time"
      ],
      "answer": 1,
      "explanation": "The traffic-spike answer is right because during non-steady overload arrivals exceed departures and backlog is still growing. The tempting 'utilization below 0.7' option fails because low utilization is the case where backlog is least likely to be understated."
    }
  ],
  "i1-replication": [
    {
      "question": "A catalog serves 50,000 reads/sec and 500 writes/sec. A single node serves 8,000 reads/sec. Why does adding 6 followers solve the load while a bigger leader alone would not?",
      "options": [
        "Because read demand (50k) needs about 7 read-serving nodes via F=ceil(50000/8000), and reads spread across followers while one leader easily absorbs 500 writes/sec",
        "Because a bigger leader cannot store 50,000 rows, so the data must be split across followers",
        "Because followers reduce the write rate the leader must handle from 500 to under 100 writes/sec"
      ],
      "answer": 0,
      "explanation": "The follower-count answer is right because 50,000 reads/sec divided by 8,000 per node needs about seven read-serving replicas, while 500 writes/sec fits one leader. The tempting 'bigger leader cannot store 50,000 rows' option fails because this is a read-throughput problem, not a row-count storage problem."
    },
    {
      "question": "A user edits their profile on the leader, reloads, and the page hits a follower lagging 200 ms. What does the read return and why?",
      "options": [
        "The new name, because writes propagate to followers instantly once committed on the leader",
        "The old name, because the follower returns state as of (now minus 200 ms), before the edit's log entry was applied",
        "An error, because followers reject reads for rows edited within the last second"
      ],
      "answer": 1,
      "explanation": "The old-name answer is right because a follower 200 ms behind has not applied the profile edit yet. The tempting 'writes propagate instantly' option fails because asynchronous replication lag is exactly the stale-read window this module warns about."
    },
    {
      "question": "The comment system's write rate climbs to 40,000 writes/sec, above one leader's ceiling. Why does adding more followers fail to help?",
      "options": [
        "Followers add read capacity only; every write still funnels through the single leader that orders the log, so write capacity stays flat",
        "Followers can take writes too, but only after a manual promotion that takes too long",
        "Adding followers raises replication lag past the point where writes can commit"
      ],
      "answer": 0,
      "explanation": "The single-leader answer is right because followers add read capacity but all writes still funnel through the leader's ordered log. The tempting 'followers can take writes after promotion' option fails because promotion changes leadership after a failure; it does not scale concurrent write throughput."
    },
    {
      "question": "In F = ceil(D / r), what real constraint ultimately caps how many followers you can usefully add?",
      "options": [
        "The clients' network bandwidth, since each read client can only open a fixed number of connections",
        "The leader's outbound bandwidth, since it must ship every write to all F followers",
        "The followers' disk size, since each must store F copies of the full log"
      ],
      "answer": 1,
      "explanation": "The leader-bandwidth answer is right because every added follower receives the write stream, so the leader's outbound replication work grows. The tempting 'followers store F copies of the full log' option fails because each follower stores one copy, not one copy per follower."
    },
    {
      "question": "A session store needs 24,000 reads/sec at 6,000 reads/sec per node and 1,000 writes/sec at a 10,000 write ceiling. Where is the bottleneck and what is the follower count?",
      "options": [
        "Read capacity; F = ceil(24000/6000) = 4 read-serving nodes, with the leader's 1,000 writes/sec well under its ceiling",
        "Write capacity; the 1,000 writes/sec exceeds safe headroom, so the design needs sharding immediately",
        "Both equally; the design needs 4 leaders and 4 followers to balance the load"
      ],
      "answer": 0,
      "explanation": "The read-capacity answer is right because 24,000 reads/sec at 6,000 per node needs four read-serving nodes, while 1,000 writes/sec is below the leader ceiling. The tempting 'write capacity exceeds headroom' option fails because 1,000 is far under the stated 10,000 write limit."
    },
    {
      "question": "Replication lag on a follower is 50 ms at noon but jumps to 4 seconds during a bulk import. What does this imply for read correctness during the import?",
      "options": [
        "Nothing changes, because lag is fixed by network distance and not by write volume",
        "Stale reads grow, because a write burst makes followers fall further behind, so reads return data as of up to 4 seconds ago",
        "Reads fail entirely, because followers stop serving queries while applying a backlog"
      ],
      "answer": 1,
      "explanation": "The stale-read answer is right because a bulk import can make followers fall seconds behind, so reads see older state. The tempting 'lag is fixed by network distance' option fails because lag also grows when write volume exceeds the follower apply rate."
    },
    {
      "question": "For a 660-to-1 read-to-write news story (3,300 reads/sec, 5 writes/sec), why is replication the right tool rather than sharding?",
      "options": [
        "The load is dominated by reads, which replication scales by fanning out across cheap follower replicas, while the tiny write rate fits one leader",
        "Sharding would lose the article data if any shard's node failed during the story",
        "The write rate of 5/sec is too low for any single node, forcing the keyspace split that sharding provides"
      ],
      "answer": 0,
      "explanation": "The read-dominated answer is right because 3,300 reads/sec versus 5 writes/sec is exactly the shape replication helps. The tempting 'sharding would lose article data' option fails because sharding is about splitting load and storage, not inherently losing data on a node failure."
    }
  ],
  "i2-partitioning": [
    {
      "question": "The photo service shards by hash(user_id) mod 16. Why does the query 'all photos by user 90210' stay single-shard while 'all photos uploaded today' fans out to all 16 shards?",
      "options": [
        "Because the first query filters on the partition key so it hashes to one partition, while the second filters on a non-key field that has no fixed partition",
        "Because today's photos are physically newer and stored on one shard",
        "Because hash partitioning sorts rows by upload time within each shard"
      ],
      "answer": 0,
      "explanation": "The partition-key answer is right because user_id hashes to one shard, while uploaded-today filters on a non-key field and must fan out. The tempting 'today's photos are stored on one shard' option fails because hash partitioning does not group rows by upload date."
    },
    {
      "question": "In the tiny case (120,000 writes/sec at 30,000/node, 30 TB at 4 TB/node), the team lands on 16 shards. What is the binding constraint?",
      "options": [
        "Write throughput, since 120,000/30,000 needs the most nodes",
        "Storage, since 30 TB / 4 TB needs ~8 nodes versus ~4 for throughput",
        "Network bandwidth between the router and the shards"
      ],
      "answer": 1,
      "explanation": "The storage-bound answer is right because 30 TB over 4 TB per node needs about eight nodes, more than the four nodes needed for write throughput. The tempting 'write throughput binds' option fails because 120,000/30,000 is smaller than the storage requirement."
    },
    {
      "question": "A celebrity user_id with 40 million followers overloads its shard. Why does splitting 16 shards into 64 fail to fix this?",
      "options": [
        "Because 64 is not a power of the original 16, so the hash breaks",
        "Because all reads for that one user_id still hash to a single partition no matter how many partitions exist",
        "Because more shards always increase per-key latency"
      ],
      "answer": 1,
      "explanation": "The hot-key answer is right because one celebrity user_id still maps to one partition no matter how many total shards exist. The tempting '64 is not a power of the original 16' option fails because the problem is key concentration, not arithmetic compatibility."
    },
    {
      "question": "Growing from 8 to 9 nodes, why does consistent hashing move far fewer keys than hash(key) mod N?",
      "options": [
        "Consistent hashing moves only about 1/N of keys to the new node, while changing N in mod-N remaps almost every key",
        "mod-N caches results so no keys move at all",
        "Consistent hashing copies the entire keyspace to every node, so nothing needs to move"
      ],
      "answer": 0,
      "explanation": "The consistent-hashing answer is right because adding one node moves only the keys that now fall into that node's ring range. The tempting 'mod-N caches results' option fails because changing N in hash(key) mod N remaps most keys."
    },
    {
      "question": "For the messaging app whose top query is 'messages in conversation C in time order,' why pick conversation_id as the partition key and range by timestamp within it?",
      "options": [
        "Because conversation_id is always numeric and hashes faster than message_id",
        "So the query reaches one shard by key, and the in-shard timestamp range serves the ordered scan cheaply",
        "Because timestamp partitioning spreads writes evenly across all conversations"
      ],
      "answer": 1,
      "explanation": "The conversation-key answer is right because conversation_id routes the query to one shard and timestamp order supports the in-conversation scan. The tempting 'timestamp partitioning spreads writes evenly' option fails because it would scatter one conversation's history across time partitions."
    },
    {
      "question": "The ride-hailing backend keys trips by trip_id. What is the design consequence for the dashboard query 'all trips in San Francisco today'?",
      "options": [
        "It stays single-shard because city is derivable from trip_id",
        "It scatter-gathers across all 32 shards because it filters on city, not the partition key",
        "It fails entirely since non-key queries are rejected by the router"
      ],
      "answer": 1,
      "explanation": "The scatter-gather answer is right because a trip_id partition key does not colocate all trips for San Francisco today. The tempting 'city is derivable from trip_id' option fails unless the key was explicitly designed to encode and route by city, which this one was not."
    },
    {
      "question": "Why would keying the ride-hailing data by zone_id be risky during a citywide event?",
      "options": [
        "One hot pickup zone produces ~30% of trips, so that single key pins one shard at high CPU while others idle",
        "zone_id values are too long to hash correctly",
        "Range partitioning on zone_id would make trip lookups by ID slower"
      ],
      "answer": 0,
      "explanation": "The hot-zone answer is right because a citywide event can pin a large share of writes to one zone_id and overload its shard. The tempting 'range partitioning on zone_id would make trip lookups slower' option misses the module's main risk, uneven traffic on a popular key."
    }
  ],
  "i3-consistency-consensus": [
    {
      "question": "A cluster has N=3, W=2, R=2. Why does a read after a committed write always return that write's value?",
      "options": [
        "Because W plus R (4) exceeds N (3), every read quorum shares at least one node with the write quorum, so a read contacts a node that holds the write",
        "Because the leader broadcasts every write to all replicas before acknowledging the client",
        "Because reads are always routed to the leader replica regardless of quorum size"
      ],
      "answer": 0,
      "explanation": "The quorum-overlap answer is right because W + R = 4 is greater than N = 3, forcing every read quorum to include at least one replica that accepted the write. The tempting 'leader broadcasts every write to all replicas' option fails because quorum commit does not require all replicas to acknowledge."
    },
    {
      "question": "During an 800 ms partition that cuts off one of three replicas, a read lands on the lagging replica. What distinguishes a CP system from an AP system here?",
      "options": [
        "The CP system serves the stale value faster while the AP system retries against the leader",
        "The CP system rejects or blocks the read to avoid stale data while the AP system returns the lagging replica's value and reconciles later",
        "Both return the same value because the partition does not affect already-replicated data"
      ],
      "answer": 1,
      "explanation": "The CP-versus-AP answer is right because CP sacrifices availability to avoid stale reads, while AP serves available but possibly lagging data. The tempting 'both return the same value' option fails because the partition can isolate a replica that missed the latest write."
    },
    {
      "question": "A team runs the wallet on an eventual-consistency AP store at 20,000 QPS, the same store that works for driver locations. Why can this double-charge a rider?",
      "options": [
        "AP stores cannot handle 20,000 QPS, so writes are dropped under load",
        "Two reads on different replicas can disagree about whether the first charge committed, so a retry issues a second charge",
        "Eventual consistency increases write latency, causing the payment to time out and resubmit"
      ],
      "answer": 1,
      "explanation": "The double-charge answer is right because two replicas may disagree about the first charge, so a retry can issue another charge. The tempting 'AP stores cannot handle 20,000 QPS' option fails because the danger is consistency under retries, not raw throughput."
    },
    {
      "question": "A 5-replica Raft cluster commits an entry once a majority persists it. How many node failures can it tolerate while still agreeing on one log order?",
      "options": [
        "4 failures, because any single surviving node holds the full log",
        "2 failures, because the majority is floor(5/2)+1 = 3 and a quorum of 3 must remain reachable",
        "3 failures, because consensus only needs more nodes alive than the replication factor minus one"
      ],
      "answer": 1,
      "explanation": "The two-failure answer is right because a 5-node Raft cluster needs a majority of three to elect and commit. The tempting '4 failures' option fails because one surviving node cannot form a majority and cannot safely choose the log order alone."
    },
    {
      "question": "On a healthy network with no partition, a read can be served from a nearby follower in 2 ms or from the leader at higher latency. What does CAP say about this choice?",
      "options": [
        "CAP forces a CP choice here because any replica read risks staleness",
        "CAP does not bind here; with no partition the decision is latency versus staleness, not consistency versus availability",
        "CAP requires serving from the leader to preserve availability"
      ],
      "answer": 1,
      "explanation": "The healthy-network answer is right because CAP speaks to behavior during a partition, not every replica-read choice in normal operation. The tempting 'CAP forces CP here' option fails because latency versus staleness on a reachable follower is outside the partition tradeoff."
    },
    {
      "question": "Starting from N=3, W=2, R=2, you drop R to 1 to lower read latency. What changes about correctness?",
      "options": [
        "Nothing changes because the write still commits to a majority",
        "A read can now hit the single replica that missed the latest committed write, returning a stale value, because W plus R (3) no longer exceeds N",
        "Reads become linearizable because contacting fewer replicas reduces clock skew"
      ],
      "answer": 1,
      "explanation": "The stale-read answer is right because lowering R to 1 makes W + R equal N, so a read can hit the one replica that missed the write. The tempting 'nothing changes because the write commits to a majority' option fails because majority write alone does not force read overlap."
    },
    {
      "question": "A wallet design adds a second region 70 ms away, and one quorum member now sits across that link. What happens to the per-write commit latency for a W=2 quorum?",
      "options": [
        "It stays near 6 ms because the leader still acknowledges locally",
        "It rises toward the cross-region round trip (~70 ms) whenever the second quorum acknowledgment must come from the far region",
        "It drops because spreading replicas across regions parallelizes the writes"
      ],
      "answer": 1,
      "explanation": "The cross-region-latency answer is right because a W = 2 quorum may need the far replica's acknowledgment across the 70 ms link. The tempting 'stays near 6 ms because the leader acknowledges locally' option fails because the leader cannot acknowledge before the required quorum persists the write."
    }
  ],
  "i4-queues": [
    {
      "question": "Render jobs arrive at 100/sec, each worker serves 2.5/sec, and the fleet has 40 workers. Why does this design fail to drain a spike even though every worker runs flat out?",
      "options": [
        "Utilization is exactly 1.0 (100 / (40 x 2.5)), so there is zero headroom and any added backlog never clears",
        "The visibility timeout is too short, so messages get redelivered before workers finish",
        "At-least-once delivery doubles every message, so effective load is 200/sec"
      ],
      "answer": 0,
      "explanation": "The utilization answer is right because 40 workers at 2.5/sec exactly match 100 arrivals/sec, leaving no spare service rate to drain backlog. The tempting 'visibility timeout is too short' option fails because the numbers already show rho = 1 before any redelivery issue."
    },
    {
      "question": "An upload API enqueues a render job in 3 ms and returns 202 instead of rendering inline at 400 ms. What does this buy the producer?",
      "options": [
        "It guarantees every image renders exactly once with no duplicate work",
        "The API response no longer waits on the slow consumer, so a spike grows queue depth instead of upload latency",
        "It removes the need for any worker fleet because the queue renders the image"
      ],
      "answer": 1,
      "explanation": "The enqueue-and-return answer is right because the upload API avoids waiting for the 400 ms render and lets queue depth absorb bursts. The tempting 'guarantees exactly once' option fails because a queue changes timing, not delivery semantics by itself."
    },
    {
      "question": "A checkout service returns order-confirmed in 40 ms by enqueuing a charge message on an at-least-once queue. What must the payment consumer do to stay correct?",
      "options": [
        "Switch the queue to at-most-once so the charge can never be redelivered",
        "Process charges strictly in global order across all partitions",
        "Dedup on the order ID so a redelivered charge after a worker crash does not bill the customer twice"
      ],
      "answer": 2,
      "explanation": "The dedup answer is right because at-least-once delivery can redeliver after a crash, and order ID prevents a second charge. The tempting 'switch to at-most-once' option fails because it would avoid duplicates by allowing lost payments, which is wrong for checkout."
    },
    {
      "question": "For a notification workload with arrival rate 500/sec and per-worker rate 50/sec, how many workers size the fleet to a target utilization of 0.7?",
      "options": [
        "About 15 workers, from c = 500 / (50 x 0.7)",
        "Exactly 10 workers, since 500 / 50 = 10",
        "About 35 workers, to keep depth at zero at all times"
      ],
      "answer": 0,
      "explanation": "The 15-worker answer is right because 500 / (50 * 0.7) is about 14.3, rounded up to 15. The tempting 'exactly 10 workers' option fails because 10 workers run at 100 percent utilization with no headroom."
    },
    {
      "question": "Why does the claim 'a queue smooths out any traffic problem' break under a sustained overload?",
      "options": [
        "Queues lose ordering whenever utilization rises above 0.5",
        "A queue absorbs bursts only; when average arrival rate exceeds total service capacity, depth grows without bound until retention or memory runs out",
        "Sustained load forces at-most-once delivery, which drops messages silently"
      ],
      "answer": 1,
      "explanation": "The sustained-overload answer is right because queues buffer bursts, but if average arrivals exceed service capacity, depth grows without bound. The tempting 'queues lose ordering above 0.5' option fails because ordering is not the reason overload breaks the design."
    },
    {
      "question": "A consumer dequeues a message, then crashes before acknowledging. With a visibility timeout in place, what happens to that message?",
      "options": [
        "It is deleted immediately because the dequeue already removed it",
        "It moves straight to the dead-letter queue on the first crash",
        "It becomes visible again after the timeout and another consumer picks it up, which is why at-least-once redelivery occurs"
      ],
      "answer": 2,
      "explanation": "The visibility-timeout answer is right because an unacknowledged message becomes visible again and another consumer can process it. The tempting 'deleted immediately' option fails because deletion follows acknowledgment, not the initial dequeue."
    },
    {
      "question": "A design sets a backpressure rule: when queue depth passes 100,000, shed low-priority marketing alerts and keep transactional ones. What is the purpose of this rule?",
      "options": [
        "It lowers effective arrival rate under overload so utilization stays below 1 instead of letting depth grow forever",
        "It increases the per-worker service rate so workers process faster",
        "It converts at-least-once delivery into exactly-once delivery"
      ],
      "answer": 0,
      "explanation": "The shedding answer is right because dropping low-priority arrivals lowers effective load before the queue grows forever. The tempting 'increases per-worker service rate' option fails because backpressure changes admitted work, not worker speed."
    }
  ],
  "i5-rate-limiting": [
    {
      "question": "A per-client token bucket has r = 500 QPS and b = 1,000, starting full. A client sends 50,000 requests in one second. Roughly how many reach the downstream service?",
      "options": [
        "About 1,500: the 1,000 burst plus 500 refilled over that second",
        "All 50,000, since the bucket only smooths the average rate",
        "Exactly 500, because burst capacity is ignored once the bucket starts full"
      ],
      "answer": 0,
      "explanation": "The 1,500-request answer is right because the full bucket admits 1,000 immediately and refills 500 more during the second. The tempting 'all 50,000' option fails because the bucket enforces both burst capacity and refill rate."
    },
    {
      "question": "Why does the bound b + r*T matter when sizing a limiter against a downstream service?",
      "options": [
        "It gives the worst-case admitted requests in any window T, so summed across clients it must stay under the downstream's measured ceiling",
        "It sets the p99 latency the downstream will deliver regardless of load",
        "It guarantees no client ever receives a 429 response"
      ],
      "answer": 0,
      "explanation": "The worst-case-bound answer is right because b + r*T tells how many requests can pass in a time window and must fit below downstream capacity when summed. The tempting 'sets p99 latency' option fails because limiting admitted requests protects latency indirectly but does not guarantee a specific p99."
    },
    {
      "question": "A thousand healthy clients each stay under their 200 QPS per-client limit but retry at the same instant after a regional outage. What actually protects the service?",
      "options": [
        "A global concurrency limit K plus priority load shedding, since the per-client buckets are all satisfied",
        "The per-client token buckets, because each one is independently enforced",
        "Raising every client's burst capacity so the spike drains faster"
      ],
      "answer": 0,
      "explanation": "The global-gate answer is right because every per-client bucket can be valid while their synchronized retries still overload the shared service. The tempting 'per-client token buckets protect it' option fails because they do not cap aggregate concurrency across many clients."
    },
    {
      "question": "Why can a fixed-window counter admit close to twice the intended limit while a token bucket cannot?",
      "options": [
        "A full window's worth of requests can land at the end of one window and the start of the next, stacking two limits back to back",
        "Fixed windows refill faster than buckets, doubling throughput by design",
        "Token buckets count bytes while fixed windows count requests"
      ],
      "answer": 0,
      "explanation": "The boundary-burst answer is right because fixed windows can admit one full limit just before reset and another just after. The tempting 'fixed windows refill faster by design' option fails because the double admission comes from window alignment, not a higher configured rate."
    },
    {
      "question": "Why must the token bucket's level and timestamp live in a shared store like Redis across gateway nodes?",
      "options": [
        "If each of N nodes enforces its own local bucket, the real admitted rate becomes N times the intended cap",
        "Redis makes the refill rate r increase automatically with traffic",
        "Local counters would reject every request once a node restarts"
      ],
      "answer": 0,
      "explanation": "The shared-store answer is right because local buckets on N gateways multiply the intended cap by N. The tempting 'Redis makes r increase automatically' option fails because Redis centralizes state; it does not change the configured refill rate."
    },
    {
      "question": "What is the risk of returning a bare 429 without Retry-After and jitter guidance?",
      "options": [
        "Clients retry in lockstep and recreate the same spike one window later",
        "The downstream service interprets 429 as a success and double-processes",
        "Throughput drops to zero because clients stop retrying entirely"
      ],
      "answer": 0,
      "explanation": "The retry-storm answer is right because clients without Retry-After and jitter can retry together and recreate the spike. The tempting 'clients stop retrying entirely' option fails because a bare 429 often triggers default immediate or synchronized retry behavior."
    },
    {
      "question": "You keep r = 500 QPS but raise burst b from 1,000 to 20,000. What does the limiter still fail to protect against?",
      "options": [
        "A single large spike, since up to 20,000 requests can pass at once before the bucket drains",
        "The long-run sustained rate, which is now unbounded",
        "Any 429 responses, which can no longer be returned"
      ],
      "answer": 0,
      "explanation": "The large-spike answer is right because raising b to 20,000 permits a single client to dump 20,000 requests before the bucket drains. The tempting 'long-run sustained rate is now unbounded' option fails because r still fixes the long-run rate at 500 QPS."
    }
  ],
  "i6-search-indexing": [
    {
      "question": "A catalog has 20 million listings averaging 60 words each, served at 200 QPS. Why does an inverted index answer a query for \"wireless\" in ~15 ms when a full scan cannot keep up?",
      "options": [
        "The scan would read 1.2 billion words per query, while the index reads only the ~90,000 postings for listings that actually contain \"wireless\"",
        "The index caches the entire corpus in RAM so every word read is faster",
        "The index lowercases words, which makes string comparison cheaper across all 1.2 billion words"
      ],
      "answer": 0,
      "explanation": "The postings answer is right because an inverted index jumps to the 90,000 documents containing 'wireless' instead of scanning 1.2 billion tokens. The tempting 'index caches the entire corpus in RAM' option fails because the speedup is selective lookup, not assuming all text is memory-resident."
    },
    {
      "question": "Postings lists are stored sorted by document ID. What does this sort order buy the query path?",
      "options": [
        "It lets BM25 skip the IDF computation for common terms",
        "It lets two postings lists intersect in a single linear merge walk, with cost proportional to the lists' lengths rather than the corpus size",
        "It guarantees the highest-scoring document appears first without ranking"
      ],
      "answer": 1,
      "explanation": "The merge-walk answer is right because sorted document IDs let postings lists intersect linearly in list size. The tempting 'skip the IDF computation' option fails because sort order helps set intersection, not BM25's rarity calculation."
    },
    {
      "question": "In BM25, what does swapping a query term that matched 5 million documents for a synonym that matches only 5,000 do to a matching document's score?",
      "options": [
        "It lowers the score, because matching more documents means the term is more relevant",
        "It leaves the score unchanged, since BM25 depends only on term frequency in the document",
        "It raises the score, because IDF rewards rarer terms and a term in 5,000 documents has higher IDF than one in 5 million"
      ],
      "answer": 2,
      "explanation": "The IDF answer is right because BM25 gives rarer matching terms more weight, so a term in 5,000 docs scores higher than one in 5 million. The tempting 'depends only on term frequency' option fails because BM25 combines term frequency with inverse document frequency and length normalization."
    },
    {
      "question": "Why do real engines write changes into small immutable segments and merge them in the background instead of updating postings lists in place?",
      "options": [
        "Because editing one document's entry across thousands of large sorted postings lists on every write would thrash the whole index",
        "Because immutable segments make queries read exactly one index file",
        "Because in-place updates would violate the BM25 scoring formula"
      ],
      "answer": 0,
      "explanation": "The immutable-segment answer is right because in-place updates would rewrite many large sorted postings lists for each document change. The tempting 'queries read exactly one index file' option fails because real engines query multiple segments until merges compact them."
    },
    {
      "question": "A news corpus has 50 million articles at 400 words each. Using a compressed index near 20-30% of raw text, why does the design call for sharding into 8-12 shards rather than one index?",
      "options": [
        "Because BM25 only works correctly when documents are split across shards",
        "Because the index runs ~200-400 GB, and holding each shard near 30-50 GB lets a query fan out and intersect postings across shards in parallel under the latency budget",
        "Because freshness requires one shard per refresh interval"
      ],
      "answer": 1,
      "explanation": "The shard-size answer is right because a 200 to 400 GB index needs 8 to 12 shards to keep each shard near 30 to 50 GB and query in parallel. The tempting 'BM25 only works when split' option fails because sharding is for capacity and latency, not BM25 correctness."
    },
    {
      "question": "If you tighten the freshness budget from 60 seconds to 1 second, what is the main consequence for the index design?",
      "options": [
        "The compressed index size grows tenfold because more segments are stored",
        "BM25 must be replaced with a recency-only ranker",
        "The in-memory segment must refresh far more often and merge more frequently, raising merge load and write-path cost to make new documents searchable sooner"
      ],
      "answer": 2,
      "explanation": "The freshness-cost answer is right because a 1-second budget forces more frequent refreshes and merges, raising write-path cost. The tempting 'compressed index grows tenfold' option fails because freshness changes segment churn, not the total corpus size by itself."
    },
    {
      "question": "Why does the inverted index fail for a query like \"tickets about angry customers who never said angry\"?",
      "options": [
        "The index matches analyzed tokens, not meaning, so a request defined by absence of a word and by semantics needs vector or semantic search instead",
        "The corpus is too large for postings lists to fit in memory",
        "BM25 cannot score negated terms, though the index still matches them"
      ],
      "answer": 0,
      "explanation": "The token-versus-meaning answer is right because an inverted index matches analyzed terms, while the query asks for semantics and absence of a word. The tempting 'corpus is too large' option fails because the failure is representational, not index memory size."
    }
  ],
  "i7-observability": [
    {
      "question": "Checkout shows p50 latency of 40 ms and p99 of 620 ms. Why do you set the alert on p99 rather than the average?",
      "options": [
        "The average is harder to compute than a quantile in most metric systems",
        "A healthy average hides a bad tail, so 1 in 100 users waits 15x longer than the mean suggests",
        "p99 always equals the maximum observed latency, which is the only value users notice"
      ],
      "answer": 1,
      "explanation": "The p99 answer is right because the average can hide the slowest 1 percent of user requests, as 620 ms versus 40 ms shows. The tempting 'p99 always equals the maximum' option fails because p99 is a high quantile, not the single worst request."
    },
    {
      "question": "For one slow request the trace shows gateway 8 ms, search 60 ms, and cache 780 ms. What does this tell you that the latency metric alone could not?",
      "options": [
        "Which specific hop owns the lost time, so you know where to read logs next",
        "The exact error code returned to the client",
        "How many other requests were slow at the same moment"
      ],
      "answer": 0,
      "explanation": "The hop-localization answer is right because the trace shows cache owns 780 ms of the request, which a single latency metric cannot attribute. The tempting 'exact error code' option fails because traces show timing across spans, while logs or responses carry precise error details."
    },
    {
      "question": "At 1,200 QPS with 3 spans per request and ~400 bytes per span, raw trace data is about 124 GB/day. Why does sampling at 1 percent on success while keeping 100 percent of errors cut this to near 1.3 GB/day without losing debug value?",
      "options": [
        "Error spans are larger, so dropping successes removes most of the bytes",
        "Most requests succeed, so sampling them away removes nearly all volume while every failed request you actually need is still kept",
        "Sampling compresses each span to under 4 bytes regardless of content"
      ],
      "answer": 1,
      "explanation": "The success-sampling answer is right because successes dominate volume, and keeping all errors preserves the traces most useful for debugging. The tempting 'error spans are larger' option fails because the storage cut comes from dropping most successful traces, not span-size differences."
    },
    {
      "question": "A third-party payments SDK drops the incoming trace header. What breaks in the three-signal funnel?",
      "options": [
        "Metrics stop being recorded for the payments service entirely",
        "Payments spans orphan from the trace, so the slow hop becomes invisible end to end even though its metric and log still exist",
        "Log lines lose their timestamps and cannot be ordered"
      ],
      "answer": 1,
      "explanation": "The orphan-span answer is right because losing trace-header propagation breaks the end-to-end chain through payments. The tempting 'metrics stop being recorded' option fails because metrics can still exist even when the trace relationship is missing."
    },
    {
      "question": "Your team wants to label a metric with user ID to debug per-user latency. Why is this risky?",
      "options": [
        "User ID is a string, and metrics can only store numeric labels",
        "High cardinality multiplies the number of distinct time series into the millions, which can cost more than the service it watches",
        "Per-user labels make quantiles impossible to compute"
      ],
      "answer": 1,
      "explanation": "The high-cardinality answer is right because user_id labels can create millions of time series and overwhelm the metrics store. The tempting 'metrics can only store numeric labels' option fails because label values can be strings; the danger is cardinality."
    },
    {
      "question": "You keep a 1 percent trace sampling rate and QPS doubles from 1,200 to 2,400. What happens to your trace storage cost?",
      "options": [
        "It stays flat because the sampling rate is unchanged",
        "It roughly doubles, because sampled volume scales with total request volume",
        "It quadruples, because storage grows with the square of QPS"
      ],
      "answer": 1,
      "explanation": "The doubled-storage answer is right because 1 percent of twice as many requests is still twice as many sampled traces. The tempting 'sampling rate is unchanged so cost stays flat' option fails because rate is a fraction of total traffic."
    },
    {
      "question": "You start debugging a latency spike. In the metric, trace, and log funnel, what is the correct order and why?",
      "options": [
        "Logs first to read raw detail, then metrics to confirm, then traces to aggregate",
        "Metrics first to see what and when, then a trace to find which hop, then the log to confirm why",
        "Traces first since they contain everything, making metrics and logs redundant"
      ],
      "answer": 1,
      "explanation": "The funnel-order answer is right because metrics identify the symptom and time window, traces locate the slow hop, and logs explain the local cause. The tempting 'traces contain everything' option fails because traces are sampled and do not replace aggregate alerts or detailed service logs."
    }
  ],
  "i8-reliability": [
    {
      "question": "A payments API runs 12 app replicas (4 per zone, 3 zones) carrying 4,000 rps total. One zone dies. Why does provisioning each replica for 600 rps survive the failure with headroom?",
      "options": [
        "After a zone loss, 8 replicas carry 4,000 rps at 500 rps each, which is under the 600 rps ceiling",
        "After a zone loss, 4 replicas carry 4,000 rps at 1,000 rps each, which exceeds the ceiling",
        "The load balancer drops 4,000 rps to 2,667 rps automatically when a zone fails"
      ],
      "answer": 0,
      "explanation": "The zone-loss answer is right because losing one of three zones leaves 8 replicas, and 4,000 rps / 8 is 500 rps each, below 600. The tempting '4 replicas carry 4,000 rps' option fails because only one zone dies, not two."
    },
    {
      "question": "A request path is load balancer (99.99%), app tier (99.95%), and database (99.9%) in series. Why is the database the right tier to make redundant first?",
      "options": [
        "The database has the highest availability, so improving it is cheapest",
        "Series availability multiplies to 99.84%, and the database's 99.9% term contributes the largest share of the lost availability",
        "Redundancy only helps the first component in a series path"
      ],
      "answer": 1,
      "explanation": "The series-availability answer is right because component availabilities multiply, and the 99.9 percent database contributes the largest loss term. The tempting 'database has the highest availability' option fails because it has the lowest availability of the three listed tiers."
    },
    {
      "question": "Three app replicas sit in a single rack sharing one power supply. Why does the formula 1 - (1 - A)^N overstate the system's availability here?",
      "options": [
        "The formula uses the wrong exponent for three copies",
        "The formula assumes copies fail independently, but a rack power fault kills all three at once as a correlated failure",
        "The formula only applies to database replicas, not app replicas"
      ],
      "answer": 1,
      "explanation": "The correlated-failure answer is right because the formula assumes independent replica failures, while one rack power supply can kill all three at once. The tempting 'wrong exponent' option fails because the math form is fine only when independence is true."
    },
    {
      "question": "A database follower replicates the primary with 30-second async lag. The primary dies and the follower is promoted. What does this mean for RPO?",
      "options": [
        "RPO is zero because the follower is an exact copy",
        "Up to 30 seconds of writes can be lost, so RPO equals roughly 30 seconds",
        "RPO equals the time to detect the failure plus the promotion time"
      ],
      "answer": 1,
      "explanation": "The RPO answer is right because async lag means the promoted follower may lack up to 30 seconds of acknowledged primary writes. The tempting 'failure detection plus promotion time' option fails because that describes RTO, not data loss."
    },
    {
      "question": "A read-heavy API serves 9,000 rps across 1 primary and 2 followers, reads split evenly. The primary fails and a follower is promoted. What is the surviving per-node read load?",
      "options": [
        "3,000 rps per node, unchanged because failover adds capacity",
        "4,500 rps per node, since 2 surviving nodes split all 9,000 rps",
        "9,000 rps on the single promoted node while the other follower idles"
      ],
      "answer": 1,
      "explanation": "The 4,500-rps answer is right because after promotion there are two surviving read-serving nodes sharing 9,000 rps. The tempting '3,000 unchanged' option fails because failover removes one node of capacity."
    },
    {
      "question": "A storage cluster uses replication factor 3 for independent disk failures. The same buggy storage daemon runs on all 3 nodes and a poisoned object crashes it. What does replication factor 3 buy in this case?",
      "options": [
        "Full protection, since 3 copies always survive any single fault",
        "Nothing, because the shared software fault is correlated and takes all 3 copies at once",
        "Triple the recovery speed, since 3 copies rebuild in parallel"
      ],
      "answer": 1,
      "explanation": "The correlated-software answer is right because the same daemon bug can crash all replicas on the poisoned object. The tempting 'full protection from any single fault' option fails because replication factor protects independent faults, not shared software defects."
    },
    {
      "question": "Switching a follower from async replication with 30-second lag to synchronous replication changes the system. What is the main reliability effect?",
      "options": [
        "RPO drops toward zero because writes commit on the follower before acknowledging, at the cost of higher write latency",
        "RTO drops to zero because no promotion step is needed",
        "Blast radius shrinks because synchronous replication isolates zones"
      ],
      "answer": 0,
      "explanation": "The synchronous-replication answer is right because committing on the follower before acknowledgment reduces data loss toward zero but adds write latency. The tempting 'RTO drops to zero' option fails because failover detection and promotion are still required."
    }
  ],
  "a0-interview-playbook": [
    {
      "question": "For the URL shortener at 100M new links/day with reads 100x writes, the estimate yields about 116,000 reads/s but only 1,160 writes/s at peak. Why does this push a cache and read replicas into the high-level design rather than write sharding?",
      "options": [
        "Because caches are always cheaper than databases regardless of traffic shape",
        "Because the read load is two orders of magnitude larger than the write load, so the read path is the component closest to a single node's throughput ceiling",
        "Because write sharding is only used for relational databases"
      ],
      "answer": 1,
      "explanation": "The read-path answer is right because 116,000 reads/sec is two orders of magnitude larger than 1,160 writes/sec, so cache and replicas are the pressure point. The tempting 'caches are always cheaper' option fails because the playbook chooses components from traffic shape, not a blanket price rule."
    },
    {
      "question": "A candidate spends the 15-minute deep dive optimizing how the API server parses requests, while the design must serve 116,000 cache reads/s. What rule does this violate?",
      "options": [
        "The deep-dive component should be the one whose required throughput sits closest to a single node's ceiling, chosen by the estimate, not by familiarity",
        "The deep dive should always cover the database first",
        "Request parsing should never be discussed in an interview"
      ],
      "answer": 0,
      "explanation": "The estimate-driven answer is right because the deep dive should follow the component closest to capacity, here 116,000 cache reads/sec. The tempting 'always cover the database first' option fails because the bottleneck is chosen by numbers, not interview habit."
    },
    {
      "question": "In the tiny case, a read costs 1 ms on a cache hit and 10 ms on a miss with a 90% hit rate. What is the average read latency, and what does it imply about database load?",
      "options": [
        "10 ms average, and the database handles all 116,000 reads/s",
        "1.9 ms average, and only about 11,600 of the 116,000 reads/s reach the database",
        "1 ms average, and the database is never touched"
      ],
      "answer": 1,
      "explanation": "The 1.9 ms answer is right because 90 percent at 1 ms plus 10 percent at 10 ms averages 1.9 ms, with only 10 percent of reads hitting the database. The tempting '10 ms and all reads reach the database' option fails because it ignores the cache hit rate."
    },
    {
      "question": "If the read-to-write ratio for the URL shortener changes from 100:1 to 2:1, what happens to the deep-dive target?",
      "options": [
        "Nothing changes, because the structure fixes the deep-dive component in advance",
        "Reads drop to roughly 2,300/s, the cache stops being the bottleneck, and the durable write path becomes the component to deep-dive",
        "The cache becomes even more critical because writes are now negligible"
      ],
      "answer": 1,
      "explanation": "The write-path answer is right because reducing the read-to-write ratio from 100:1 to 2:1 removes the read-path dominance and shifts attention to durable creates. The tempting 'nothing changes' option fails because the playbook recomputes the deep dive when assumptions change."
    },
    {
      "question": "For class registration, 40,000 students hit submit near 8:00 AM. Sustained that is 667 QPS over a minute, but if half arrive in the first 10 seconds the burst is 2,000 QPS. Why does the burst number, not the average, drive the design?",
      "options": [
        "Because averages are never used in capacity estimation",
        "Because the system must hold under peak load, so the burst decides whether a queue is needed in front of seat assignment",
        "Because 2,000 is a round number that is easier to provision for"
      ],
      "answer": 1,
      "explanation": "The burst answer is right because seat assignment must survive the 10-second surge, where the queue may be needed. The tempting 'averages are never used' option fails because averages are useful for baselines, but they do not replace burst sizing."
    },
    {
      "question": "Using peak QPS = daily_requests / 86,400 x peak_factor, what is the peak QPS for 100M requests/day with a peak factor of 2?",
      "options": [
        "About 1,160 QPS",
        "About 2,315 QPS",
        "About 100,000 QPS"
      ],
      "answer": 1,
      "explanation": "The 2,315-QPS answer is right because 100 million / 86,400 is about 1,160 average QPS and the peak factor of 2 doubles it. The tempting '1,160 QPS' option fails because it omits the specified peak factor."
    },
    {
      "question": "Why does the playbook fold the capacity estimate into the first 10-minute block, before any boxes are drawn?",
      "options": [
        "Because estimates take longer than design and need a head start",
        "Because the QPS and storage numbers decide which components appear in the high-level design and which one gets the deep dive",
        "Because interviewers grade the estimate separately from the architecture"
      ],
      "answer": 1,
      "explanation": "The numbers-before-boxes answer is right because QPS and storage determine which components belong in the design and which component deserves the deep dive. The tempting 'estimates need a head start' option fails because ordering is about design evidence, not time management."
    }
  ],
  "a1-news-feed": [
    {
      "question": "An author with 90 million followers posts under pure fan-out on write. Why does this break the design?",
      "options": [
        "The post is too large to fit in a single timeline cache entry",
        "It triggers 90 million per-follower timeline inserts, a write storm that lags delivery by minutes and wastes storage on inactive followers",
        "Reads become a fan-in over 90 million authors, which exceeds the read budget"
      ],
      "answer": 1,
      "explanation": "The write-storm answer is right because pure fan-out on write would enqueue 90 million timeline inserts for one post. The tempting 'reads become fan-in over 90 million authors' option fails because fan-out on write makes reads cheap; the explosion is on writes."
    },
    {
      "question": "Per user, fan-out on write costs O(R) writes per post and O(1) per read, while fan-out on read costs O(1) per post and O(F) lookups per read. With post rate p and read rate q, which comparison decides which model does less total work?",
      "options": [
        "Compare p * R against q * F",
        "Compare R against F directly, ignoring the rates",
        "Compare p * q against R * F"
      ],
      "answer": 0,
      "explanation": "The pR-versus-qF answer is right because total work depends on rates as well as follower and following counts. The tempting 'compare R against F directly' option fails because a rarely posting author and a constantly read feed have different costs even with the same graph sizes."
    },
    {
      "question": "For 300 million daily users each opening the feed 10 times a day, the module estimates roughly 35,000 reads per second average and near 70,000 at peak. What does this number argue for?",
      "options": [
        "Fan-out on read, because writes are rare and reads can afford the fan-in",
        "Paying on the write side so each read stays a single cache hit, since the read path runs hot",
        "Sharding the follow graph, since the graph lookups dominate"
      ],
      "answer": 1,
      "explanation": "The write-side-payment answer is right because tens of thousands of feed opens per second make O(1) reads valuable. The tempting 'fan-out on read because writes are rare' option fails because the module's estimate shows the read path is hot enough to justify precomputed timelines."
    },
    {
      "question": "Why does the hybrid design exclude accounts above a follower threshold (near 50,000) from fan-out and pull their posts at read time?",
      "options": [
        "Because high-follower accounts post less often, so precomputing wastes cache space",
        "Because it caps the worst-case per-post write count, replacing a write storm with a bounded read-time merge over the few hot users a viewer follows",
        "Because read-time pull is always cheaper than fan-out for every author"
      ],
      "answer": 1,
      "explanation": "The threshold answer is right because excluding huge accounts caps per-post write amplification and shifts their few posts into bounded read-time merge work. The tempting 'high-follower accounts post less often' option fails because the threshold is about worst-case follower count, not an assumption about their posting rate."
    },
    {
      "question": "A live-blogging tool has authors who post far more often than viewers read. Why does fan-out on write stop being the right default here even for ordinary authors?",
      "options": [
        "Because the follow graph is too small to shard",
        "Because precomputing timelines wastes work on posts that few readers fetch, so the write cost p * R outruns the read savings",
        "Because read latency requirements relax when the workload is write-heavy"
      ],
      "answer": 1,
      "explanation": "The write-heavy answer is right because if authors post far more often than readers open feeds, precomputing timelines wastes writes nobody reads. The tempting 'read latency requirements relax' option fails because the model changes due to p * R outrunning q * F, not because reads can be slow."
    },
    {
      "question": "In the photo-app case (10M users, 8 opens/day, 250 followed, median author posts twice/day to 180 followers), what is the purpose of computing read QPS and fan-out write QPS before choosing a model?",
      "options": [
        "To pick the model that pays on the cheaper side given the actual read-to-write ratio",
        "To determine the size of each post in kilobytes",
        "To decide how many replicas the follow graph needs"
      ],
      "answer": 0,
      "explanation": "The estimate-first answer is right because read QPS and fan-out write QPS reveal which side is cheaper for this photo app. The tempting 'decide replicas for the follow graph' option fails because the calculation is choosing the feed materialization model, not sizing graph replicas."
    },
    {
      "question": "The build project's sanity check sets every author's follower count below the hot-user threshold. What should the design then do?",
      "options": [
        "Switch entirely to fan-out on read, since no author qualifies for pull",
        "Collapse to pure fan-out on write, with the read-time pull contributing zero extra lookups",
        "Lower the threshold until at least one author qualifies as hot"
      ],
      "answer": 1,
      "explanation": "The pure-fan-out answer is right because with no author above threshold, there is no hot-user pull set at read time. The tempting 'switch entirely to fan-out on read' option fails because below-threshold authors are exactly the ones fan-out on write handles well."
    }
  ],
  "a2-chat": [
    {
      "question": "Why is the chat connection tier sized by peak concurrent connections rather than by message request rate?",
      "options": [
        "A WebSocket holds a socket open with its own memory and file descriptor even while idle between messages, so the binding limit is sockets per server, not requests per second",
        "Messages arrive faster than connections open, so request rate always dominates the sizing",
        "Connection servers are stateless, so request rate is the only number that matters"
      ],
      "answer": 0,
      "explanation": "The socket-capacity answer is right because WebSockets consume memory and file descriptors for every connected device, even when idle. The tempting 'message request rate always dominates' option fails because connection servers can hit socket limits while CPU remains low."
    },
    {
      "question": "A chat app has 10 million devices online at peak and each chat server holds 50,000 concurrent sockets. Roughly how many chat servers does the connection tier need?",
      "options": [
        "About 200 servers",
        "About 2,000 servers",
        "About 50 servers"
      ],
      "answer": 0,
      "explanation": "The 200-server answer is right because 10 million concurrent devices divided by 50,000 sockets per server is 200. The tempting '2,000 servers' option fails by adding an extra factor of ten not present in the capacity figure."
    },
    {
      "question": "Why must the sender's acknowledgment follow the durable write to the conversation partition instead of an in-memory receipt?",
      "options": [
        "If the server crashes after acknowledging from memory but before the write commits, the accepted message is silently lost",
        "In-memory receipts are slower than durable writes, so they hurt latency",
        "The sequence number can only be read from memory after the acknowledgment is sent"
      ],
      "answer": 0,
      "explanation": "The durable-ack answer is right because acknowledging before the partition write commits can lose an accepted message on server crash. The tempting 'in-memory receipts are slower' option fails because the issue is correctness after failure, not speed."
    },
    {
      "question": "Within a single conversation, what fixes the order every device renders, and why can't wall-clock timestamps do that job across senders?",
      "options": [
        "A strictly increasing sequence number from the partition leader fixes order; clocks on different senders skew, so two timestamps can disagree with true arrival order",
        "The earliest client timestamp wins, because phones are time-synced to the second",
        "The server that receives the message first stamps order using its own CPU clock, which never skews"
      ],
      "answer": 0,
      "explanation": "The sequence-number answer is right because the conversation partition leader can assign one increasing order for all devices. The tempting 'earliest client timestamp wins' option fails because sender clocks can skew and disagree about true arrival order."
    },
    {
      "question": "Average message size rises from 100 bytes to 4 KB because users start sending images inline, at 100 billion messages a day with replication factor 3. What does the estimate imply for the design?",
      "options": [
        "Daily storage jumps to roughly 1.2 PB, which forces image bodies onto object storage with only a reference kept in the message row",
        "Daily storage stays near 30 TB because replication already accounts for image size",
        "The connection tier must double, because larger messages need more sockets"
      ],
      "answer": 0,
      "explanation": "The object-storage answer is right because 4 KB inline messages at 100 billion per day with replication factor 3 reach petabyte-scale daily growth. The tempting 'connection tier must double' option fails because larger message bodies primarily stress storage and media handling, not socket count."
    },
    {
      "question": "What changes about ordering guarantees when a conversation is sharded across many partitions for a 50-million-viewer livestream chat?",
      "options": [
        "A total order holds only within each shard; a single global order across all viewers stops being a goal because no one partition can absorb the write rate",
        "Ordering becomes stronger because more partitions assign more sequence numbers",
        "Ordering is unaffected, since the partition leader still assigns one global sequence"
      ],
      "answer": 0,
      "explanation": "The per-shard-order answer is right because splitting a livestream chat across partitions gives each shard its own sequence, not one global sequence. The tempting 'ordering becomes stronger' option fails because more partitions remove the single ordering authority."
    },
    {
      "question": "When a recipient is offline at send time, how does the design deliver the message without losing it?",
      "options": [
        "The message stays durably in the conversation partition, and the device pulls what it missed against a per-device cursor when it reconnects",
        "The sender's server retries the push every second until the recipient comes online",
        "The message is dropped and the sender is asked to resend after the recipient reconnects"
      ],
      "answer": 0,
      "explanation": "The durable-cursor answer is right because offline devices can replay missed messages from the conversation log using their cursor. The tempting 'sender retries every second' option fails because delivery should not depend on the original sender's connection staying alive."
    }
  ],
  "a3-video-streaming": [
    {
      "question": "A platform serves 1M daily viewers at 3 Mbps with a 95% CDN cache hit rate. A new designer provisions 3 Tbps at the origin to cover the full viewer load. Why is this wrong?",
      "options": [
        "The origin only serves the 5% of requests that miss the edge cache, so origin bandwidth scales with miss traffic, not total viewers",
        "CDN edge nodes forward all viewer requests to origin, so 3 Tbps is correct",
        "Adaptive bitrate caps every viewer at 1 Mbps, so the real load is one-third of the estimate"
      ],
      "answer": 0,
      "explanation": "The origin-miss answer is right because a 95 percent CDN hit rate leaves only 5 percent of viewer traffic reaching origin. The tempting 'CDN forwards all viewer requests to origin' option fails because edge caches serve hits directly."
    },
    {
      "question": "Halving segment length from 4 seconds to 1 second improves startup latency. What is the cost?",
      "options": [
        "Transcode core-hours quadruple because each segment is re-encoded from scratch",
        "HTTP request volume and manifest entries roughly quadruple, raising segment QPS against the CDN",
        "Cache hit rate drops to 25% because segments are four times smaller"
      ],
      "answer": 1,
      "explanation": "The segment-QPS answer is right because one-second segments create about four times as many segment requests and manifest entries as four-second segments. The tempting 'transcode core-hours quadruple' option fails because segment length changes packaging and request count, not necessarily total encoded video duration."
    },
    {
      "question": "Why does the store-once-serve-everywhere model break down for live streaming?",
      "options": [
        "Live video cannot be cached at the edge because it has no manifest",
        "Transcode moves onto the hot path since you cannot pre-encode a stream that does not exist yet, so each added rendition adds glass-to-glass latency",
        "Object storage cannot accept writes and reads at the same time during a live event"
      ],
      "answer": 1,
      "explanation": "The live-transcode answer is right because live video cannot be fully pre-encoded before viewers request it, so rendition generation sits on the hot path. The tempting 'live video has no manifest' option fails because live streaming still uses manifests; the issue is timing of encoding."
    },
    {
      "question": "In adaptive bitrate, the player picks the highest rendition with bitrate r <= B x safety where B is measured throughput and safety is about 0.9. What does the 0.9 safety factor buy?",
      "options": [
        "It reserves headroom so a brief bandwidth dip does not immediately stall playback",
        "It compensates for the CDN charging 10% egress overhead",
        "It caps resolution at 90% of the display's native resolution"
      ],
      "answer": 0,
      "explanation": "The safety-factor answer is right because choosing 90 percent of measured bandwidth leaves room for short dips before stalling. The tempting 'CDN egress overhead' option fails because the factor protects playback continuity, not provider billing."
    },
    {
      "question": "A course platform records lectures each watched by only a handful of students at scattered times. Why might a CDN add cost without cutting origin load here?",
      "options": [
        "Lectures are too long to fit in an edge cache",
        "CDNs cannot serve 1080p content, only 720p and below",
        "With few viewers per video at scattered times the cache hit rate falls below 50%, so most requests still pull from origin"
      ],
      "answer": 2,
      "explanation": "The scattered-viewing answer is right because a few viewers per lecture at different times produce a low edge hit rate, so origin still serves most requests. The tempting 'lectures are too long for edge cache' option fails because cache usefulness depends on reuse, not just object duration."
    },
    {
      "question": "Estimating transcode for 500 hours of daily upload at ~3 core-hours per source hour gives ~63 cores running flat out. Why does the module size the worker pool near 130 cores instead?",
      "options": [
        "To double capacity as headroom for upload bursts above the daily average",
        "Because each core can only encode one rendition rung at a time",
        "Because replication factor 3 triples the encoding work"
      ],
      "answer": 0,
      "explanation": "The headroom answer is right because daily averages hide upload bursts, so roughly doubling 63 cores gives worker slack. The tempting 'one core can only encode one rendition rung' option fails because the 3 core-hours per source hour estimate already bundles the encoding work."
    },
    {
      "question": "In the worked egress estimate, 1M viewers each stream 675 MB, giving 675 TB delivered per day. At a 95% hit rate, what does the ~34 TB/day figure represent?",
      "options": [
        "The origin egress, since only the 5% miss traffic reaches origin",
        "The CDN edge egress served from cache",
        "The storage growth per day from new transcoded segments"
      ],
      "answer": 0,
      "explanation": "The origin-egress answer is right because 5 percent of 675 TB is about 34 TB, the traffic that misses the CDN. The tempting 'CDN edge egress' option fails because edge egress is the large served-from-cache portion, not the miss traffic."
    }
  ],
  "a4-ride-sharing": [
    {
      "question": "At 200,000 active drivers each pinging location every 4 seconds, what bounds the geo-index write load, and roughly what is it?",
      "options": [
        "About 50,000 writes/s, set by drivers divided by ping interval",
        "About 750 writes/s, set by ride requests times cells per query",
        "About 5,000 writes/s, set by the request peak per minute"
      ],
      "answer": 0,
      "explanation": "The ping-rate answer is right because 200,000 drivers sending every 4 seconds create about 50,000 location writes per second. The tempting 'ride requests times cells per query' option fails because that sizes proximity reads, not driver-position writes."
    },
    {
      "question": "Why does a proximity query read the 8 neighbor cells in addition to the rider's own cell?",
      "options": [
        "To double-count drivers so the matcher has redundancy",
        "Because a driver just across a cell boundary is physically close but sits in a different bucket",
        "Because neighbor cells store the surge multiplier for the zone"
      ],
      "answer": 1,
      "explanation": "The neighbor-cell answer is right because a nearby driver can fall just across a grid boundary from the rider's cell. The tempting 'double-count drivers for redundancy' option fails because the goal is spatial completeness, not duplicate candidates."
    },
    {
      "question": "Shrinking each grid cell from a 1 km square to a 150 m square has what main effect on a single-cell lookup?",
      "options": [
        "It guarantees more candidates per cell so the ring never widens",
        "It has no effect because cell size is independent of candidate count",
        "Fewer drivers land per cell, so a lookup may return zero and force widening the ring, adding reads"
      ],
      "answer": 2,
      "explanation": "The sparse-cell answer is right because smaller cells hold fewer drivers and often require widening the search ring. The tempting 'cell size is independent of candidate count' option fails because candidate count is directly tied to cell area and density."
    },
    {
      "question": "A uniform geohash grid breaks at an airport let-out. What is the failure and a fix?",
      "options": [
        "One cell holds thousands of drivers while neighbors hold zero; an adaptive grid or quadtree that splits dense regions fixes the skew",
        "The grid runs out of geohash characters; switching to base-64 ids fixes it",
        "Surge pricing overwrites the cell buckets; disabling surge near airports fixes it"
      ],
      "answer": 0,
      "explanation": "The adaptive-grid answer is right because airport demand creates one overloaded cell and empty neighbors, so dense regions need splitting. The tempting 'grid runs out of geohash characters' option fails because the failure is skew, not identifier length."
    },
    {
      "question": "In the 50,000-driver city case (peak 5,000 requests/min, 4s ping interval), which component saturates a single shard first?",
      "options": [
        "Reads, because each request fans out to 9 cells",
        "Writes, because 12,500 location writes/s exceed the ~750 cell reads/s",
        "Neither; the relational bounding-box query handles both comfortably"
      ],
      "answer": 1,
      "explanation": "The write-saturation answer is right because 50,000 drivers at 4-second pings produce 12,500 writes/sec, far above about 750 cell reads/sec. The tempting 'reads saturate because each request fans out to 9 cells' option fails because the actual read count is still lower than the write rate in this case."
    },
    {
      "question": "Why hold live driver positions in an in-memory cell index rather than a relational table with a bounding-box WHERE query?",
      "options": [
        "Relational tables cannot store latitude and longitude columns",
        "SQL cannot express distance, so proximity is impossible in a database",
        "At thousands of writes/s over a moving fleet, the disk-backed index thrashes on reads that scan constantly-changing rows"
      ],
      "answer": 2,
      "explanation": "The in-memory-index answer is right because thousands of moving-location writes make a disk-backed relational index churn while reads scan changing rows. The tempting 'SQL cannot express distance' option fails because SQL can express geospatial predicates; the problem is hot-path update cost."
    },
    {
      "question": "If the ping interval drops from 4 seconds to 30 seconds while the expiry stays short, what goes wrong with matching?",
      "options": [
        "The index returns stale candidates who have moved far since their last ping, so ETAs drift",
        "Write load rises so high that the shard fails on writes",
        "Surge multipliers exceed their bound and prices spike"
      ],
      "answer": 0,
      "explanation": "The stale-candidate answer is right because 30-second pings make positions old enough that drivers may have moved far from the indexed cell. The tempting 'write load rises' option fails because a longer interval lowers write load while hurting freshness."
    }
  ],
  "a5-payments": [
    {
      "question": "After the first attempt commits but the network drops the response, the client retries with the same idempotency key. What does the payment service return and write?",
      "options": [
        "A second debit and credit, so the rider is charged twice but the ledger still balances",
        "The stored result from the first attempt and zero new ledger rows",
        "A FAILED status, forcing the client to start a fresh transfer with a new key"
      ],
      "answer": 1,
      "explanation": "The stored-response answer is right because the same idempotency key maps the retry to the first committed transfer and writes no new ledger rows. The tempting 'second debit and credit' option fails because balanced duplicate ledger rows can still charge the rider twice."
    },
    {
      "question": "Why must the idempotency insert and the two ledger rows commit inside a single database transaction?",
      "options": [
        "So that a crash cannot leave a recorded charge without a deduplication record, or a dedup record without the matching money movement",
        "Because separate transactions run faster and reduce lock contention on the ledger table",
        "Because the ledger table cannot accept more than one row per database transaction"
      ],
      "answer": 0,
      "explanation": "The transaction-boundary answer is right because the idempotency record and ledger rows must appear together or not at all after a crash. The tempting 'separate transactions run faster' option fails because speed is irrelevant if it permits a dedup record without money movement or the reverse."
    },
    {
      "question": "In the tiny case, 5 million transfers per day write 2 ledger rows each at about 120 bytes per row. Which quantity is the named bottleneck the estimate surfaces?",
      "options": [
        "Read QPS against the transfers table during reconciliation",
        "Ledger write volume, since each transfer appends two immutable rows",
        "Idempotency key generation cost on the client device"
      ],
      "answer": 1,
      "explanation": "The ledger-volume answer is right because each transfer appends two immutable ledger rows, so storage and write volume grow with transfers. The tempting 'read QPS during reconciliation' option fails because the tiny-case estimate is explicitly about daily transfer writes."
    },
    {
      "question": "A client library is changed to generate a fresh idempotency key on every retry instead of reusing one. What breaks?",
      "options": [
        "Nothing, because the ledger's sum-to-zero invariant still holds per transfer",
        "The server sees each retry as a distinct request and charges the payer once per retry",
        "Reconciliation speeds up because each key now maps to exactly one row"
      ],
      "answer": 1,
      "explanation": "The duplicate-key answer is right because a fresh key makes each retry look like new logical work, so the payer is charged again. The tempting 'sum-to-zero invariant still holds' option fails because each duplicate transfer can balance internally while still representing an extra real charge."
    },
    {
      "question": "Why is true exactly-once delivery replaced by at-least-once delivery plus deduplication in this design?",
      "options": [
        "Exactly-once delivery is impossible over an unreliable network, so the system deduplicates by key to reach exactly-once effect",
        "At-least-once is cheaper to license than exactly-once message brokers",
        "Deduplication is only needed for cross-currency transfers, not same-currency ones"
      ],
      "answer": 0,
      "explanation": "The dedup-effect answer is right because unreliable networks cannot guarantee exactly one delivery, so the service makes repeated deliveries have one effect. The tempting 'brokers are cheaper to license' option fails because this is a correctness pattern, not a procurement choice."
    },
    {
      "question": "The idempotency record is set to expire after one hour, but a client retries the same payment the next day. What is the consequence?",
      "options": [
        "The retry is rejected as a stale key and no money moves, which is the safe outcome",
        "The expired record is gone, so the design treats the late retry as a new payment and double-charges",
        "The ledger automatically merges the duplicate rows during nightly reconciliation"
      ],
      "answer": 1,
      "explanation": "The expiry-risk answer is right because after the idempotency record disappears, the service can no longer recognize the next-day retry as duplicate. The tempting 'rejected as a stale key' option fails because the described design expired the evidence needed to reject or replay safely."
    },
    {
      "question": "What single SQL-level invariant lets an auditor confirm the ledger never created or destroyed money for a given transfer?",
      "options": [
        "The transfers table status column equals SETTLED",
        "The sum of debits equals the sum of credits for that transfer (they net to zero)",
        "The idempotency key column is non-null"
      ],
      "answer": 1,
      "explanation": "The net-zero answer is right because a double-entry ledger proves each transfer's debits and credits balance. The tempting 'status equals SETTLED' option fails because a status flag can say settled even if ledger rows do not net to zero."
    }
  ],
  "a6-final-review": [
    {
      "question": "A messaging app has 20M DAU sending 40 messages each per day, with a peak factor of 2.5. The write path's single primary handles 5,000 writes/sec. Why is the write path the bottleneck?",
      "options": [
        "Peak QPS is (20M * 40 / 86,400) * 2.5 ≈ 23,148 writes/sec, far above the 5,000/sec primary capacity, so headroom is 0.22",
        "Average QPS is about 9,259 writes/sec, which already exceeds 5,000/sec at the mean",
        "The read path always saturates before the write path in a messaging system"
      ],
      "answer": 0,
      "explanation": "The peak-QPS answer is right because the stated peak factor makes the write requirement about 23,148/sec, far above the 5,000/sec primary. The tempting 'average QPS is about 9,259' option also signals trouble, but it fails as the audit answer because it omits the required peak calculation and undercounts the defended load."
    },
    {
      "question": "A feed service runs at 2,000 average writes/sec against a 5,000/sec primary and is declared safe. Why does this defense fail the audit?",
      "options": [
        "Storage per year was not multiplied by the replication factor",
        "Applying a 3x peak factor gives 6,000 writes/sec in the busy hour, past the 5,000/sec capacity, so the design saturates at peak",
        "2,000 writes/sec is already above capacity once you add read traffic"
      ],
      "answer": 1,
      "explanation": "The peak-factor answer is right because 2,000 average writes/sec becomes 6,000 at a 3x busy hour, exceeding the 5,000/sec primary. The tempting 'storage was not multiplied by replication' option fails because the audit failure is throughput headroom, not stored bytes."
    },
    {
      "question": "A read path serves 10,000 QPS with a 95% cache hit rate, and the database primary handles 5,000 reads/sec. Read traffic rises 10x to 100,000 QPS with the hit rate fixed. What happens to the bottleneck?",
      "options": [
        "Nothing changes; the cache absorbs all additional load regardless of volume",
        "Cache misses climb to 5,000 reads/sec, hitting the primary's ceiling, so the bottleneck moves from the write path to the database read path",
        "The load balancer becomes the bottleneck because it now routes 100,000 QPS"
      ],
      "answer": 1,
      "explanation": "The read-bottleneck answer is right because 5 percent misses on 100,000 QPS equals 5,000 database reads/sec, exactly the primary ceiling. The tempting 'cache absorbs all additional load' option fails because a fixed hit rate still leaves a miss fraction that scales with traffic."
    },
    {
      "question": "Why must a tradeoff defense name a concrete number rather than a phrase like 'for scale'?",
      "options": [
        "Numbers make the slide look more professional to staff engineers",
        "A reviewer can only verify the tradeoff if the accepted bound is stated, such as 200 ms replication lag in exchange for serving reads from 5 replicas",
        "Concrete numbers are required by the headroom formula for every component"
      ],
      "answer": 1,
      "explanation": "The concrete-bound answer is right because a reviewer can verify a tradeoff only when the accepted lag, latency, or capacity number is stated. The tempting 'numbers make the slide professional' option fails because the point is falsifiability, not presentation polish."
    },
    {
      "question": "A headroom audit assumes 5,000 writes/sec for a primary that actually runs heavy multi-table transactions capping it at 800 writes/sec. What goes wrong?",
      "options": [
        "Nothing; 5,000 is the standard figure for any relational primary",
        "The audit names the wrong bottleneck because the capacity number is not measured for this system, so the defense collapses when a reviewer asks where 5,000 came from",
        "The storage estimate becomes incorrect, but the bottleneck is still right"
      ],
      "answer": 1,
      "explanation": "The measured-capacity answer is right because a primary limited to 800 heavy writes/sec invalidates a headroom audit that assumed 5,000. The tempting '5,000 is standard for any relational primary' option fails because capacity must be measured for this workload."
    },
    {
      "question": "A link-preview service serves 8,000 reads/sec with a 90% cache hit rate against a 5,000-reads/sec primary. The hit rate drops to 50%. What is the new database read load and headroom?",
      "options": [
        "4,000 reads/sec reach the primary, giving headroom 1.25, so the database becomes the next component to watch",
        "8,000 reads/sec reach the primary, giving headroom 0.625, so the cache is now useless",
        "800 reads/sec reach the primary, giving headroom 6.25, so nothing changes"
      ],
      "answer": 0,
      "explanation": "The 4,000-read answer is right because a 50 percent hit rate on 8,000 reads/sec leaves 4,000 database reads/sec and 1.25 headroom against 5,000. The tempting '800 reads/sec' option fails because it reuses the old 90 percent hit rate after the question changed it."
    },
    {
      "question": "Why is a component headroom ratio of exactly 1.0 treated as failure rather than safety in a design defense?",
      "options": [
        "Because the formula rounds 1.0 down to zero by convention",
        "Because retries, variance, and busy-hour spikes push real load above the estimate, so a ratio of 1.0 leaves no margin and saturates under normal jitter",
        "Because 1.0 means the storage estimate has not been computed yet"
      ],
      "answer": 1,
      "explanation": "The no-margin answer is right because retries, variance, and peak jitter push real load above an estimate with exactly 1.0 headroom. The tempting 'formula rounds 1.0 down to zero' option fails because the failure is operational margin, not arithmetic convention."
    }
  ]
};
