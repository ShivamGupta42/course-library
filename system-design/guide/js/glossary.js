export const glossary = [
  { "term": "Latency", "definition": "The time to serve one request, usually reported at percentiles like p50 and p99." },
  { "term": "Throughput", "definition": "How many requests a system handles per second, often measured as QPS." },
  { "term": "Little's Law", "definition": "Concurrency equals arrival rate times average service time (L = lambda x W)." },
  { "term": "Sharding", "definition": "Splitting data across nodes by a partition key so no single node holds it all." },
  { "term": "Replication", "definition": "Keeping copies of data on multiple nodes for availability and read scaling." },
  { "term": "Quorum", "definition": "A required number of replicas for a read or write; R + W > N gives strong consistency." },
  { "term": "Cache-aside", "definition": "The app checks the cache, and on a miss reads the database and fills the cache." },
  { "term": "Idempotency", "definition": "A property where repeating the same request produces the same result, used to make retries safe." },
  { "term": "Backpressure", "definition": "Signaling upstream to slow down when a component cannot keep up, instead of silently dropping work." },
  { "term": "Fan-out", "definition": "Delivering one event to many recipients, either when it is written or when it is read." }
];
