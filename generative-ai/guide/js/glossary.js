export const glossary = [
  {
    "term": "Token",
    "definition": "The unit of text a model reads and generates — roughly a word piece — and the unit you are billed on."
  },
  {
    "term": "Embedding",
    "definition": "A numeric vector that represents the meaning of text so similar content sits close together in vector space."
  },
  {
    "term": "Context window",
    "definition": "The maximum number of tokens a model can read at once, shared between the prompt, retrieved context, and the response."
  },
  {
    "term": "RAG",
    "definition": "Retrieval-augmented generation: fetching relevant documents and injecting them into the prompt so the model answers from grounded context."
  },
  {
    "term": "Chunking",
    "definition": "Splitting documents into smaller passages so they can be embedded, retrieved, and fit inside the context window."
  },
  {
    "term": "Reranking",
    "definition": "A second-pass model that reorders retrieved chunks by relevance to keep only the strongest context."
  },
  {
    "term": "Function calling",
    "definition": "Letting the model emit a structured call to a tool or API, whose result is fed back into the conversation."
  },
  {
    "term": "Hallucination",
    "definition": "When a model produces fluent but false or unsupported output, often because it lacked grounding."
  },
  {
    "term": "Temperature",
    "definition": "A sampling parameter that controls randomness: lower is more deterministic, higher is more varied."
  },
  {
    "term": "Eval",
    "definition": "A repeatable test that scores model outputs against a reference dataset or rubric to measure quality and catch regressions."
  }
];
