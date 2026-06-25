# Guide tests

Run the dependency-free static check from `guide/`:

```bash
node tests/static-check.js
```

It verifies that every module in `js/manifest.js` has a content file and that
the app shell files exist.

For rendered smoke coverage, install dependencies and run:

```bash
npm install
npm run test:e2e
```

The Playwright smoke suite verifies routing, tab keyboard behavior, lab
validation, quiz interaction, and progress persistence.
