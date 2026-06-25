# UI/UX Review

## Reviewer Lens

Product designer for a static self-study course library.

## Findings

1. The course structure is strong, but the six newer courses were too card-heavy: every section had the same framed treatment, which made modules, quizzes, labs, and reading feel equally important.
2. Information Theory had a stronger navigation model, but the new first-principles and expert-review sections needed clearer visual hierarchy.
3. The courses had good subject color, but no written design contract, so future courses could drift in spacing, card styling, and accessibility behavior.
4. Keyboard users needed consistent skip links and focus states across the library.
5. Module cards needed stronger current/completed affordances and stable spacing for scanning.

## Usability Correction

After review against mature online-course patterns, the design system was tightened back toward a simpler course-platform structure: persistent outline navigation, compact course map, visible progress, obvious continue action, and a focused reader. The goal is not to make the courses look more designed; it is to make the next study action obvious.

## Improvements Made

- Added a shared tiny design system document.
- Added a skip link to the split-layout course template and kept section jump links available on mobile.
- Promoted first-principles and expert-review sections into first-class learning panels.
- Reduced full-page card heaviness by making the main reading column more open while keeping interactive tools framed.
- Moved the sibling courses onto persistent outline navigation so they match the Information Theory course and Educative-style reading flow.
- Added course-map diagrams so learners can understand the full path before choosing a module.
- Added representation-gallery diagrams so each course gives concrete visual anchors for expert reasoning.
- Added reader focus/scroll behavior after module-card clicks so the interaction has an immediate visible result.
- Added continue/resume actions in progress panels.
- Expanded lab cards with concrete scenarios, experiment steps, reflection prompts, and real-world transfer.
- Standardized spacing, radius, shadow, focus, semantic color aliases, text measure, and minimum target-size tokens.
- Kept each subject's accent palette so courses remain distinguishable.
- Extended static and smoke checks so the design-system artifact, skip link, progress label, course map, representation gallery, lab invalid state, mobile jump links, and completion button state stay present.

## Follow-Up Opportunities

- Add a course-library index page that links all seven courses from one dashboard.
- Add optional compact/detailed module-card density once more courses exist.
- Add visual regression screenshots when the browser tooling is available in the product-design workflow.
