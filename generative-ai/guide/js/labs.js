export const labDefinitions = [
  {
    "id": "token-cost-estimator",
    "title": "Token Cost Estimator",
    "description": "Estimate the monthly cost of an LLM feature from request volume, tokens per request, and price per 1k tokens.",
    "scenario": "You are about to ship an LLM feature and finance wants the monthly bill before launch, not after the first invoice.",
    "experiment": [
      "Calculate the cost at the default settings.",
      "Double tokens_per_req and watch cost scale linearly.",
      "Cut price_per_1k in half (a cheaper model) and compare to halving request volume."
    ],
    "reflectionPrompts": [
      "Which lever — volume, tokens, or price — moves your bill the most right now?",
      "Where would prompt trimming or a smaller model save more than caching?"
    ],
    "realWorld": "Used to size LLM budgets, compare models, and decide whether a feature is economically viable at scale.",
    "inputs": [
      {
        "id": "requests",
        "label": "Requests per month",
        "unit": "req",
        "min": 0,
        "max": 10000000,
        "value": 100000
      },
      {
        "id": "tokens_per_req",
        "label": "Tokens per request",
        "unit": "tokens",
        "min": 0,
        "max": 200000,
        "value": 1500
      },
      {
        "id": "price_per_1k",
        "label": "Price per 1k tokens",
        "unit": "USD",
        "min": 0,
        "max": 1,
        "value": 0.002
      }
    ],
    "outputs": [
      {
        "label": "Monthly cost",
        "formula": "requests*tokens_per_req/1000*price_per_1k",
        "unit": "USD"
      }
    ],
    "metaphor": "Like a metered utility bill: every token is a unit of water through the pipe.",
    "insight": "Cost is volume times request size times price. If the bill is too high, the cheapest fix is the largest term you can change without harming the feature.",
    "tryNext": [
      "Double tokens_per_req while holding requests and price fixed; explain why the monthly cost doubles.",
      "Halve price_per_1k, then halve request volume; compare which lever is operationally easier to change.",
      "Name one case where cached prefixes, hidden reasoning tokens, or output tokens would make this estimate too low."
    ]
  },
  {
    "id": "context-budget",
    "title": "Context Budget",
    "description": "Add up retrieved documents plus the base prompt to see whether you fit inside a model's context window.",
    "scenario": "Your RAG assistant keeps truncating answers and you suspect the retrieved context is overflowing the window.",
    "experiment": [
      "Calculate total tokens at the default settings.",
      "Raise num_docs until total exceeds a typical 8k window and note where it breaks.",
      "Shrink tokens_per_doc (tighter chunking) and see how many more docs you can afford."
    ],
    "reflectionPrompts": [
      "What is left for the model's answer after the prompt and documents are loaded?",
      "Would fewer, better-ranked docs beat more, weaker ones here?"
    ],
    "realWorld": "Used to size RAG context, choose chunk sizes, and avoid silent truncation in long-document workflows.",
    "inputs": [
      {
        "id": "num_docs",
        "label": "Documents retrieved",
        "unit": "docs",
        "min": 0,
        "max": 200,
        "value": 8
      },
      {
        "id": "tokens_per_doc",
        "label": "Tokens per document",
        "unit": "tokens",
        "min": 0,
        "max": 8000,
        "value": 500
      },
      {
        "id": "prompt_tokens",
        "label": "Base prompt tokens",
        "unit": "tokens",
        "min": 0,
        "max": 20000,
        "value": 800
      }
    ],
    "outputs": [
      {
        "label": "Total context tokens",
        "formula": "num_docs*tokens_per_doc + prompt_tokens",
        "unit": "tokens"
      }
    ],
    "metaphor": "Like packing a suitcase with a fixed size: every document you add leaves less room for the reply.",
    "insight": "Context fit is a hard feasibility gate. Extra retrieved documents can fit the math while still leaving less room for the answer and more irrelevant text for the model to read.",
    "tryNext": [
      "Raise num_docs until total tokens cross 8,192; record the first setting that breaks the window.",
      "Halve tokens_per_doc and note how many additional chunks fit before the budget fails again.",
      "Name one case where a context fits the window but still answers wrong because the retrieved chunks are irrelevant."
    ]
  },
  {
    "id": "rag-recall-tradeoff",
    "title": "RAG Recall Tradeoff",
    "description": "Compute retrieval precision from how many chunks you pull versus how many are actually relevant.",
    "scenario": "Your assistant cites irrelevant passages, and you want to know if you are retrieving too many low-quality chunks.",
    "experiment": [
      "Calculate precision at the default settings.",
      "Increase chunks_retrieved while holding relevant_chunks fixed and watch precision fall.",
      "Find the smallest chunks_retrieved that still captures all relevant chunks."
    ],
    "reflectionPrompts": [
      "Where is the tradeoff between retrieving more (recall) and staying precise?",
      "What would reranking change about these numbers?"
    ],
    "realWorld": "Used to tune top-k, justify reranking, and balance recall against context cost in RAG systems.",
    "inputs": [
      {
        "id": "chunks_retrieved",
        "label": "Chunks retrieved",
        "unit": "chunks",
        "min": 1,
        "max": 100,
        "value": 10
      },
      {
        "id": "relevant_chunks",
        "label": "Relevant chunks",
        "unit": "chunks",
        "min": 0,
        "max": 100,
        "value": 4
      }
    ],
    "outputs": [
      {
        "label": "Precision",
        "formula": "relevant_chunks/chunks_retrieved",
        "unit": ""
      }
    ],
    "metaphor": "Like search results for a bug report: adding pages can include the fix, but it also pushes unrelated tickets into the pile.",
    "insight": "Precision is the relevant share of what you retrieved. Pulling more chunks helps only if the added chunks contain evidence the answer needs.",
    "tryNext": [
      "Increase chunks_retrieved from 4 to 20 while relevant_chunks stays fixed; explain why precision falls.",
      "Raise relevant_chunks while k is fixed; decide whether the bottleneck is recall or ranking.",
      "Name one query where a reranker could improve the final answer without changing the initial candidate count."
    ]
  },
  {
    "id": "throughput-batching",
    "title": "Throughput and Batching",
    "description": "Estimate the wall-clock time to process a batch of requests given per-request latency and batch size.",
    "scenario": "You have a backlog of requests to embed overnight and need to know whether bigger batches finish in time.",
    "experiment": [
      "Calculate effective time at the default settings.",
      "Increase batch and watch total time fall.",
      "Double requests and decide how much you must raise batch to hold time constant."
    ],
    "reflectionPrompts": [
      "Where do diminishing returns from larger batches start to appear?",
      "What real limits (rate limits, memory) would stop you from batching infinitely?"
    ],
    "realWorld": "Used to plan embedding jobs, batch inference, and throughput targets under rate limits.",
    "inputs": [
      {
        "id": "requests",
        "label": "Total requests",
        "unit": "req",
        "min": 1,
        "max": 1000000,
        "value": 10000
      },
      {
        "id": "latency_s",
        "label": "Latency per request",
        "unit": "s",
        "min": 0,
        "max": 60,
        "value": 0.5
      },
      {
        "id": "batch",
        "label": "Batch size",
        "unit": "req",
        "min": 1,
        "max": 1000,
        "value": 20
      }
    ],
    "outputs": [
      {
        "label": "Effective processing time",
        "formula": "requests*latency_s/batch",
        "unit": "s"
      }
    ],
    "metaphor": "Like grouping embedding jobs into upload batches: one request carries several items, but each item waits for the batch to fill.",
    "insight": "Batching divides a backlog across larger units of work. It raises throughput, but rate limits, memory, and per-item waiting time cap how far you can push it.",
    "tryNext": [
      "Double batch while requests and latency_s stay fixed; compute the expected wall-clock drop.",
      "Double requests and solve for the batch size needed to keep effective processing time unchanged.",
      "Name one real limit, such as rate limits or memory, that prevents batch from scaling forever."
    ]
  }
];
