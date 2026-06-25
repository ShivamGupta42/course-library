export const labDefinitions = [
  {
    "id": "binary-capacity",
    "title": "Binary State Capacity",
    "description": "Compute how many states can be represented with a number of bits.",
    "scenario": "A system designer chooses how many bits are needed for flags, IDs, or compact encodings.",
    "experiment": [
      "Calculate states for 8 bits.",
      "Add one bit at a time and observe multiplicative growth.",
      "Compare 16, 32, and 64 bits as identifier spaces."
    ],
    "reflectionPrompts": [
      "Why does one extra bit double capacity?",
      "When do representation limits become product or security limits?"
    ],
    "realWorld": "Used in protocol design, file formats, permissions, hashes, IDs, and memory layout.",
    "inputs": [
      {
        "id": "bits",
        "label": "Bits",
        "unit": "",
        "min": 1,
        "max": 64,
        "value": 8
      }
    ],
    "outputs": [
      {
        "label": "States",
        "formula": "Math.pow(2, bits)",
        "unit": ""
      },
      {
        "label": "Bytes if stored densely",
        "formula": "bits / 8",
        "unit": "bytes"
      }
    ],
    "metaphor": "Like assigning locker combinations: each extra bit doubles the doors you can label before two labels collide.",
    "insight": "Capacity grows exponentially with the bit count. Compare 8, 16, and 32 bits, then explain why a small field-size change can turn an ID space from cramped to effectively unreachable.",
    "tryNext": [
      "Add one bit and state why the state count doubles rather than rises by one.",
      "Cut the bit count in half and compare the new state count to the old one as a ratio.",
      "Name a system where a too-small ID field would cause collisions, wraparound, or a security limit."
    ]
  },
  {
    "id": "nlogn",
    "title": "n log n Cost Estimate",
    "description": "Estimate operations for algorithms such as sorting.",
    "scenario": "A backend job sorts or indexes records and needs a rough growth estimate before launch.",
    "experiment": [
      "Calculate cost for 100,000 items.",
      "Increase n by 10x and compare the operation estimate.",
      "Change the multiplier to represent a slower comparison or heavier record."
    ],
    "reflectionPrompts": [
      "Why is 10x input more than 10x work for n log n?",
      "What constants, cache effects, or I/O costs are hidden by this model?"
    ],
    "realWorld": "Used for sorting, indexing, search pipelines, capacity planning, and algorithm selection.",
    "inputs": [
      {
        "id": "n",
        "label": "Input size",
        "unit": "",
        "min": 1,
        "max": 1000000000,
        "value": 100000
      },
      {
        "id": "k",
        "label": "Cost multiplier",
        "unit": "",
        "min": 0.000001,
        "max": 1000,
        "value": 1
      }
    ],
    "outputs": [
      {
        "label": "Estimated operations",
        "formula": "k * n * Math.log2(n)",
        "unit": ""
      }
    ],
    "metaphor": "Like sorting exam papers by repeatedly splitting piles and merging them back in order.",
    "insight": "The log factor is small but persistent. A 10x larger input costs more than 10x work because each item participates in more split-and-merge levels.",
    "tryNext": [
      "Increase n by 10x and compare the operation estimate to a linear 10x expectation.",
      "Set the multiplier k to 5 and separate algorithmic growth from heavier per-record work.",
      "Name a case where disk I/O or cache misses would dominate this clean n log n estimate."
    ]
  },
  {
    "id": "network-transfer",
    "title": "Network Transfer Time",
    "description": "Combine latency and bandwidth into elapsed transfer time.",
    "scenario": "A web app uploads a payload and must estimate whether the user waits seconds or minutes.",
    "experiment": [
      "Calculate the default transfer time.",
      "Double bandwidth and see whether latency still matters.",
      "Shrink payload size and observe when latency dominates."
    ],
    "reflectionPrompts": [
      "When is bandwidth the bottleneck, and when is latency the bottleneck?",
      "What extra delays would TLS, retries, congestion, or server processing add?"
    ],
    "realWorld": "Used in API design, uploads, streaming, CDN planning, and mobile performance budgets.",
    "inputs": [
      {
        "id": "sizeMbps",
        "label": "Payload size",
        "unit": "Mbit",
        "min": 0.001,
        "max": 1000000,
        "value": 80
      },
      {
        "id": "bandwidthMbps",
        "label": "Bandwidth",
        "unit": "Mbit/s",
        "min": 0.001,
        "max": 1000000,
        "value": 20
      },
      {
        "id": "latencyMs",
        "label": "Round-trip latency",
        "unit": "ms",
        "min": 0,
        "max": 10000,
        "value": 50
      }
    ],
    "outputs": [
      {
        "label": "Transfer time",
        "formula": "latencyMs / 1000 + sizeMbps / bandwidthMbps",
        "unit": "s"
      }
    ],
    "metaphor": "Like mailing a large project file: latency is the first reply delay, bandwidth is the width of the pipe after transfer starts.",
    "insight": "Transfer time has a fixed latency part and a payload-over-bandwidth part. Small payloads barely respond to more bandwidth, while large payloads expose bandwidth immediately.",
    "tryNext": [
      "Double bandwidth while holding payload and latency fixed, then decide whether the fixed RTT still dominates.",
      "Shrink the payload to near zero and explain why transfer time approaches the latency term.",
      "Name one real network feature, such as TLS setup, retries, or congestion, that this formula leaves out."
    ]
  }
];
