export const course = {
  "title": "Generative AI",
  "slug": "generative-ai",
  "audience": "software engineers building real LLM-powered systems",
  "promise": "ship reliable AI systems end to end — pipelines, retrieval, agents, and evals — instead of chasing prompt tricks.",
  "bigQuestion": "How do you turn an unpredictable language model into a dependable component of a real software system?",
  "anchorProfile": {
    "audience": "software engineers building real LLM-powered systems",
    "anchorDomain": "a real prompt, model output, and its token/cost/latency",
    "metaphorDomain": "everyday software systems and infrastructure",
    "tinyCase": "a single prompt-and-output or a 3-step pipeline",
    "artifact": "a working script or pipeline with an eval",
    "verificationMode": "eval",
    "labInteraction": "numeric token/cost/latency sliders",
    "diagrams": [
      "pipeline",
      "topology",
      "sequence"
    ]
  },
  "habits": [
    "Treat the model as one component in a system, not the whole answer",
    "Define the eval before you tune the prompt",
    "Track tokens, cost, and latency on every call",
    "Design for failure: fallback, retry, and guardrails by default"
  ],
  "tracks": [
    {
      "id": "foundations",
      "title": "Foundations",
      "modules": [
        {
          "id": "00-orientation",
          "title": "Think in Systems, Not Prompts",
          "summary": "set up an AI engineering workflow that treats the model as one component among many",
          "file": "00-orientation.html",
          "concepts": [
            "system boundary",
            "component",
            "pipeline"
          ]
        },
        {
          "id": "01-how-llms-work",
          "title": "How LLMs Work",
          "summary": "build a working mental model of tokens and next-token prediction",
          "file": "01-how-llms-work.html",
          "concepts": [
            "token",
            "next-token prediction",
            "sampling"
          ]
        },
        {
          "id": "02-prompting-fundamentals",
          "title": "Prompting Fundamentals",
          "summary": "write prompts as specifications with clear instructions, examples, and structure",
          "file": "02-prompting-fundamentals.html",
          "concepts": [
            "instruction",
            "few-shot example",
            "system prompt"
          ]
        },
        {
          "id": "03-context-tokenization",
          "title": "Context Windows and Tokenization",
          "summary": "budget the context window and reason about how text becomes tokens",
          "file": "03-context-tokenization.html",
          "concepts": [
            "context window",
            "tokenization",
            "context budget"
          ]
        },
        {
          "id": "04-embeddings-vector-search",
          "title": "Embeddings and Vector Search",
          "summary": "represent text as vectors and retrieve by semantic similarity",
          "file": "04-embeddings-vector-search.html",
          "concepts": [
            "embedding",
            "similarity",
            "vector store"
          ]
        },
        {
          "id": "05-rag-basics",
          "title": "Retrieval-Augmented Generation Basics",
          "summary": "ground model answers in retrieved documents to reduce hallucination",
          "file": "05-rag-basics.html",
          "concepts": [
            "retrieval",
            "grounding",
            "context injection"
          ]
        },
        {
          "id": "06-structured-output-tools",
          "title": "Structured Output and Tool Calling",
          "summary": "force JSON schemas and wire function/tool calls into the model loop",
          "file": "06-structured-output-tools.html",
          "concepts": [
            "JSON schema",
            "function calling",
            "tool result"
          ]
        },
        {
          "id": "07-evaluating-outputs",
          "title": "Evaluating LLM Outputs",
          "summary": "measure quality with reference datasets, rubrics, and LLM judges",
          "file": "07-evaluating-outputs.html",
          "concepts": [
            "eval set",
            "rubric",
            "LLM judge"
          ]
        },
        {
          "id": "08-cost-latency-basics",
          "title": "Cost and Latency Basics",
          "summary": "estimate token cost and response time before they surprise you in production",
          "file": "08-cost-latency-basics.html",
          "concepts": [
            "token cost",
            "latency",
            "throughput"
          ]
        }
      ]
    },
    {
      "id": "toolkit",
      "title": "Core Toolkit",
      "modules": [
        {
          "id": "i0-advanced-rag",
          "title": "Advanced RAG",
          "summary": "improve retrieval with chunking, reranking, and hybrid search",
          "file": "i0-advanced-rag.html",
          "concepts": [
            "chunking",
            "reranking",
            "hybrid search"
          ]
        },
        {
          "id": "i1-agents-tool-use",
          "title": "Agents and Tool Use",
          "summary": "build a model loop that plans, calls tools, and acts on results",
          "file": "i1-agents-tool-use.html",
          "concepts": [
            "agent loop",
            "tool",
            "action"
          ]
        },
        {
          "id": "i2-memory-state",
          "title": "Memory and Conversation State",
          "summary": "manage conversation history, summaries, and persistent memory",
          "file": "i2-memory-state.html",
          "concepts": [
            "conversation state",
            "summarization",
            "long-term memory"
          ]
        },
        {
          "id": "i3-orchestration-pipelines",
          "title": "Multi-Step Orchestration and Pipelines",
          "summary": "compose several model and tool calls into a reliable pipeline",
          "file": "i3-orchestration-pipelines.html",
          "concepts": [
            "orchestration",
            "step",
            "data flow"
          ]
        },
        {
          "id": "i4-finetune-prompt-rag",
          "title": "Fine-Tuning vs Prompting vs RAG",
          "summary": "choose between prompting, retrieval, and fine-tuning for a given problem",
          "file": "i4-finetune-prompt-rag.html",
          "concepts": [
            "fine-tuning",
            "tradeoff",
            "adaptation"
          ]
        },
        {
          "id": "i5-guardrails-safety",
          "title": "Guardrails and Safety",
          "summary": "validate inputs and outputs to keep the system safe and on-task",
          "file": "i5-guardrails-safety.html",
          "concepts": [
            "input validation",
            "output filtering",
            "prompt injection"
          ]
        },
        {
          "id": "i6-caching-batching",
          "title": "Caching and Batching for Throughput",
          "summary": "raise throughput and cut cost with caching and request batching",
          "file": "i6-caching-batching.html",
          "concepts": [
            "cache",
            "batching",
            "throughput"
          ]
        },
        {
          "id": "i7-observability-evals",
          "title": "Observability and Evals at Scale",
          "summary": "trace requests and run evals continuously in production",
          "file": "i7-observability-evals.html",
          "concepts": [
            "tracing",
            "regression eval",
            "monitoring"
          ]
        },
        {
          "id": "i8-streaming-ux",
          "title": "Streaming and UX",
          "summary": "stream tokens and design responsive UX around model latency",
          "file": "i8-streaming-ux.html",
          "concepts": [
            "streaming",
            "perceived latency",
            "partial output"
          ]
        }
      ]
    },
    {
      "id": "advanced",
      "title": "Advanced and Projects",
      "modules": [
        {
          "id": "a0-rag-assistant",
          "title": "Build a RAG Assistant",
          "summary": "build an end-to-end retrieval assistant grounded in your own documents",
          "file": "a0-rag-assistant.html",
          "concepts": [
            "ingestion",
            "retrieval",
            "grounded answer"
          ]
        },
        {
          "id": "a1-tool-using-agent",
          "title": "Build a Tool-Using Agent",
          "summary": "build an agent that selects tools and completes a multi-step task",
          "file": "a1-tool-using-agent.html",
          "concepts": [
            "tool selection",
            "agent loop",
            "task completion"
          ]
        },
        {
          "id": "a2-eval-harness",
          "title": "Build an Eval Harness",
          "summary": "build a reusable harness that scores outputs against a reference dataset",
          "file": "a2-eval-harness.html",
          "concepts": [
            "test case",
            "scorer",
            "regression"
          ]
        },
        {
          "id": "a3-production-patterns",
          "title": "Production Patterns",
          "summary": "add fallback, retry, and circuit-breaking to survive real-world failures",
          "file": "a3-production-patterns.html",
          "concepts": [
            "fallback",
            "retry",
            "circuit breaker"
          ]
        },
        {
          "id": "a4-multimodal-systems",
          "title": "Multimodal Systems",
          "summary": "combine text, images, and audio in a single AI pipeline",
          "file": "a4-multimodal-systems.html",
          "concepts": [
            "modality",
            "image input",
            "fusion"
          ]
        },
        {
          "id": "a5-capstone-system",
          "title": "Capstone AI System",
          "summary": "design and ship a complete AI system with retrieval, tools, and evals",
          "file": "a5-capstone-system.html",
          "concepts": [
            "architecture",
            "integration",
            "deployment"
          ]
        },
        {
          "id": "a6-design-review",
          "title": "Final Design Review",
          "summary": "critique a real AI system for reliability, cost, safety, and evals",
          "file": "a6-design-review.html",
          "concepts": [
            "design critique",
            "reliability",
            "tradeoff"
          ]
        }
      ]
    }
  ]
};
