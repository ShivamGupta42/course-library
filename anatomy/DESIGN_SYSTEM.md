# Tiny Course Design System

This course uses the established course-library learning workbench: persistent outline navigation, focused reader, progress, course map, representation gallery, labs, glossary, and accessible interactions.

## Product Designer Review

- The course must feel calm and clinical without feeling like a hospital form.
- The primary UX is reading plus reasoning, so the outline and reader stay dominant.
- Visual diagrams should teach structure: joint load map, symptom timeline, and rehab loop.
- Labs should feel like safe experiments, not medical self-diagnosis tools.
- Mobile must keep the outline drawer and section jumps available.

## Tokens

- Primary accent: `#0f766e`.
- Secondary accent: `#7c3aed`.
- Required semantic aliases live in `guide/css/styles.css`: colors, spacing, radius, shadow, measure, and minimum target size.

## Components

- Header, outline, mobile drawer, course map, representation gallery, track tabs, module cards, reader, first-principles panel, expert review, labs, quiz cards, glossary, progress, and callouts.

## Interaction Rules

- Module clicks move focus to the reader.
- Lab validation exposes invalid input state.
- Completion controls use stateful text and `aria-pressed`.
- Pain/cramp content keeps a medical boundary visible.
