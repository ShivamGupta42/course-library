# Tiny Course Design System

This design system keeps the course usable as a study tool: calm enough for long reading, dense enough for scanning, and explicit about mastery work.

## Product Designer Review

- The course should feel like a learning workbench, not a marketing site.
- Course navigation should follow familiar online-course patterns: persistent outline first, visible progress, clear next action, and a focused reader. The default shell is an Educative-style left outline on desktop and an outline drawer on mobile.
- Module cards need stable dimensions, strong current/completed states, and short metadata that can be scanned quickly.
- Course maps should give a compact visual diagram of the three-track journey without becoming decorative clutter.
- Representation galleries should add subject-specific diagrams that teach learners how experts sketch models, evidence, and transfer checks.
- The first-principles path and dual-expert review are core learning features, so they should read as structured panels rather than ordinary body sections.
- Sidebar tools, labs, quizzes, glossary, and progress should stay visually distinct from the main reading flow.
- Keyboard focus, skip links, and responsive spacing are part of the design contract, not decoration.

## Tokens

- Color: neutral paper/background/text aliases plus one subject accent and one secondary accent: `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-border`, `--color-brand`, `--color-brand-soft`, `--color-accent`, `--color-accent-text`, `--color-success`, `--color-warning`, and `--color-danger`.
- Spacing: 4, 8, 12, 16, 24, 32, and 48 px steps.
- Radius: 6 px for small controls, 8 px for cards and panels.
- Shadow: one subtle elevation for cards and one stronger elevation for sticky/overlay surfaces.
- Measure: body text should stay near 76 characters for sustained reading.

## Components

- Header: sticky, compact, high-contrast brand mark, simple section navigation, and mobile outline toggle.
- Hero: title, promise, and guiding question only. No extra promotional copy.
- Course outline sidebar: persistent track/module navigation with active, completed, and collapsed states.
- Course map: a compact visual journey from foundations through toolkit to project work.
- Representation gallery: three compact subject diagrams that connect the course primitives to real reasoning workflows.
- Module card: subject track, status badge, title, summary, and current/complete state.
- Reading section: unframed primary column with generous line height.
- first-principles path: accented learning panel with six primitive-to-formal cards and a teach-back block.
- Expert review: left-accent panel separating subject-matter and learning-design lenses.
- Lab/quiz cards: framed interactive tools with visible validation, scenario, experiment steps, reflection prompts, real-world transfer, and feedback states.
- Sidebar footer: progress and continue action remain visible near the outline; labs and glossary stay in the home reader area to avoid crowding navigation.

## Interaction Rules

- Preserve all existing module routing, progress persistence, tabs, labs, quizzes, and glossary behavior.
- Module selection must visibly move the learner into the reader; a click should never feel inert.
- Progress panels should include a continue/resume action, not only a percentage.
- Every interactive element must have a visible focus state.
- Main content must be reachable by skip link.
- Progress controls need accessible labels, and completion controls need a stateful pressed label.
- Lab validation must expose invalid input state and explain the error near the tool output.
- Mobile layout stacks hero, module list, reader, quiz, and sidebar tools without horizontal scrolling; section jump links remain available on small screens.

## Course-Specific Accent

- Course: Information Theory
- Primary accent: `#0f766e`
- Secondary accent: `#1f5f9f`
- Learning promise: Learn uncertainty, coding, channels, inference, and limits through calculation and teach-back.
