# Information Theory Learning Guide

Information theory studies what information is, how much uncertainty remains,
how to compress messages, and how reliably messages can cross noisy channels.
Use this guide as the written companion to the interactive course in `guide/`.

## Core Concepts To Master

### 1. Bits and Entropy
- A bit is the answer to one ideal yes/no question.
- Entropy measures average surprise: `H(X) = -sum p(x) log2 p(x)`.
- Maximum entropy happens when outcomes are uniform.
- Low entropy means structure, predictability, or redundancy.

### 2. Joint, Conditional, and Mutual Information
- Joint entropy measures uncertainty in a pair of variables.
- Conditional entropy measures what remains uncertain after observing something.
- Mutual information measures uncertainty reduction: `I(X;Y) = H(X) - H(X|Y)`.
- Independence is exactly the case where mutual information is zero.

### 3. Relative Entropy and Cross-Entropy
- KL divergence measures the cost of using the wrong distribution.
- Cross-entropy is expected code length when you encode data from `p` using a
  code optimized for `q`.
- These ideas explain log loss, language-model perplexity, and many variational
  objectives.

### 4. Source Coding
- Compression exploits non-uniformity and patterns.
- Prefix codes make streams uniquely decodable.
- Huffman coding is optimal among symbol-by-symbol prefix codes.
- Arithmetic and Lempel-Ziv coding get closer to entropy limits in broader
  settings.

### 5. Channels and Capacity
- A channel maps inputs to outputs probabilistically.
- Capacity is the maximum reliable communication rate.
- For a binary symmetric channel with crossover probability `p`,
  `C = 1 - h2(p)` bits per use.
- Coding trades redundancy for reliability.

### 6. Inference and Learning
- Bayesian updating can be read as information gain.
- Sufficient statistics keep all information relevant to a parameter.
- The data processing inequality says processing cannot create information
  about a hidden source.
- Modern ML uses cross-entropy, KL, mutual information bounds, bottlenecks, and
  compression-like generalization arguments.

## Practical Exercises

### Exercise 1: Entropy Calculator
Open `guide/`, run the entropy lab in Module 1, and compare:
- `0.5, 0.5`
- `0.9, 0.1`
- `0.25, 0.25, 0.25, 0.25`

Write down which distribution needs the shortest average code and why.

### Exercise 2: Mutual Information By Hand
For two fair bits where `Y = X`, compute:
- `H(X)`
- `H(Y)`
- `H(X,Y)`
- `H(X|Y)`
- `I(X;Y)`

Repeat when `Y` is independent noise.

### Exercise 3: Compression Audit
Take a paragraph of English text and count letters. Estimate entropy using the
empirical frequency table. Compare the result with the naive fixed-width code
length for the alphabet.

### Exercise 4: Channel Capacity
Use the binary symmetric channel lab with crossover probabilities:
- `p = 0.01`
- `p = 0.10`
- `p = 0.25`
- `p = 0.50`

Explain why the capacity at `p = 0.50` is zero.

### Exercise 5: Information Gain in Diagnosis
Use the Bayes lab. Pick a low base-rate event and a noisy test. Observe how a
good likelihood ratio can still produce a modest posterior when the prior is
very small.

## Mastery Checklist

- You can compute entropy and interpret the units.
- You can move between `H(X,Y)`, `H(X|Y)`, and `I(X;Y)`.
- You can explain KL divergence as extra expected code length.
- You can design a Huffman code and compute its average length.
- You can explain why channel capacity is not the same as raw bandwidth.
- You can identify when an ML loss is a cross-entropy or KL objective.
- You can read an information-theory paper by tracking the random variables,
  assumptions, objective, theorem statement, and operational meaning.

## Suggested Reading

- Claude Shannon, "A Mathematical Theory of Communication" (1948).
- David MacKay, *Information Theory, Inference, and Learning Algorithms*.
- Thomas Cover and Joy Thomas, *Elements of Information Theory*.
- Robert Gallager, *Information Theory and Reliable Communication*.

## Dual-Expert Study Protocol

Each module now asks for both subject-matter precision and learning evidence.

| Cycle | Learner action |
| --- | --- |
| First pass | Read for operational meaning: what task does the quantity control? |
| Same day | Run the lab or work a small example. |
| Next day | Retrieve the definition and solve a changed example from memory. |
| End of week | Add one misconception, one edge case, and one portfolio artifact. |

Do not mark a module complete until you can explain the core quantity, compute a small example, and state when the interpretation fails.

## First-Principles Routine

For every module, complete this routine before marking it done:

1. State the puzzle without using course jargon.
2. Explain the idea in plain English.
3. Rebuild the idea from primitive objects and assumptions.
4. Introduce the formal tool only after the plain model is clear.
5. Work the smallest possible example.
6. Name the assumption that would break the explanation.
7. Teach it back in five sentences.
