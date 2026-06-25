# Information Theory Interactive Guide

This is a static, browser-based course inspired by the structure of the
PostgreSQL learning guide. It uses plain HTML, CSS, and JavaScript at runtime.
There is no build step and no dependency install required to read the guide.

## Quick start

From this directory:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/>.

The site can render most reading content from disk, but module routing uses
`fetch()`, so serving over HTTP is the reliable path.

## Curriculum

The single source of truth is `js/manifest.js`. It defines three tracks:

- **Beginner - Foundations:** the core vocabulary and calculations.
- **Intermediate - Proofs & Algorithms:** deeper proof tools and practical
  coding algorithms.
- **Advanced - Applied Labs & Reading Seminars:** projects and paper-reading
  workflows.

Each module is an HTML partial under `content/`. The router injects the partial
into `index.html`, then the enhancers attach behavior for:

- quizzes (`js/quiz.js`)
- glossary tooltips (`js/glossary.js`)
- entropy/channel/Huffman/Bayes labs (`js/labs.js`)
- tabs, copy buttons, progress, and theming (`js/app.js`)

## Adding a module

1. Add an entry to the appropriate track in `js/manifest.js`.
2. Create the referenced file under `content/`.
3. Use existing module markup patterns: `module-header`, `callout`, `lab`,
   `quiz`, and `term`.
4. Run the static and rendered smoke checks:

```bash
npm install
npm test
```

For a fast manifest-only check, run `node tests/static-check.js`.

## Design notes

- All state stays in browser `localStorage`.
- No external assets or CDNs are required.
- Math is written in simple text form so the guide remains dependency-free.
- Interactive labs favor intuition and quick checks over symbolic algebra.
- Playwright is a dev-only dependency for rendered smoke testing.
