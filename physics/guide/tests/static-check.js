import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { course } from '../js/manifest.js';
import { quizBank } from '../js/quiz.js';
import { labDefinitions } from '../js/labs.js';
import { glossary } from '../js/glossary.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const modules = course.tracks.flatMap((track) => track.modules.map((module) => ({ ...module, trackId: track.id })));
const diagramSources = new Set();

// Natural-template sections (lowercase headings) plus the richer curriculum set.
const requiredSections = [
  'Picture the idea',
  'Figure it out from scratch',
  'Start With a Real Question',
  'Say It in Plain Words',
  'What It Is Made Of',
  'Now Write the Equation',
  'Try the Simplest Case',
  'Find Where It Breaks',
  'Explain It to a Friend',
  'How to reason about this',
  'Expert Check',
  'Study Move',
  'Core Ideas',
  'Where this shows up',
  'Try a Small Case',
  'Common Trap',
  'Check Your Understanding',
  'Practice in Levels',
  'Make It Yours',
  'Build it yourself'
];

function assert(condition, message) {
  if (!condition) failures.push(message);
}

// Anti-templating: per-module wrapper prose must be module-specific, not the
// module title swapped into one template. Compare with the title removed.
const norm = (text, title) =>
  String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .split(String(title || '').toLowerCase())
    .join(' ')
    .replace(/&amp;|&nbsp;/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const firstSeen = { example: new Map(), metaphor: new Map(), test: new Map(), campus: new Map(), boundary: new Map(), diagram: new Map() };
const grab = (re, html) => { const m = html.match(re); return m ? m[1] : ''; };
function checkUnique(bucket, label, value, file) {
  if (!value) { failures.push(`${file} missing ${label} prose`); return; }
  if (bucket.has(value)) failures.push(`${file} has templated ${label} (identical to ${bucket.get(value)} after removing the title)`);
  else bucket.set(value, file);
}
const bannedStems = ['what shows real understanding of', 'best first check for', 'which metaphor fits this module best', 'what should you do when intuition breaks in', 'good transfer task for'];
const quizStemOwner = new Map();

assert(course.title && course.promise && course.bigQuestion, 'course metadata is incomplete');
assert(course.tracks.length === 3, 'expected exactly 3 tracks');
assert(modules.length === 25, `expected 25 modules, found ${modules.length}`);
assert(new Set(modules.map((module) => module.id)).size === modules.length, 'module ids must be unique');
assert(labDefinitions.length >= 3, 'expected at least 3 lab definitions');
assert(glossary.length >= 5, 'expected at least 5 glossary terms');
assert(fs.existsSync(path.join(root, '..', 'COURSE_REVIEW.md')), 'missing COURSE_REVIEW.md');
assert(fs.existsSync(path.join(root, '..', 'DESIGN_SYSTEM.md')), 'missing DESIGN_SYSTEM.md');
const diagramDir = path.join(root, 'assets', 'diagrams');
assert(fs.existsSync(diagramDir), 'missing module-specific diagram directory');
assert(fs.existsSync(path.join(root, 'assets', 'course-visual-models.svg')), 'missing course-level visual model asset');
const courseVisualSvg = fs.existsSync(path.join(root, 'assets', 'course-visual-models.svg')) ? fs.readFileSync(path.join(root, 'assets', 'course-visual-models.svg'), 'utf8') : '';
assert(courseVisualSvg.includes(course.title) || course.tracks.some((t) => courseVisualSvg.includes(t.title)), 'course overview must show this course title or a track name, not another course');
assert(!fs.existsSync(path.join(root, 'assets', 'generated-course-diagrams.png')), 'shared generated-course-diagrams.png should not be used for lesson diagrams');

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert(indexHtml.includes('class="skip-link"'), 'index.html needs a skip link');
assert(indexHtml.includes('aria-label="Course completion progress"'), 'progress needs an accessible label');
const appJs = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
assert(appJs.includes('aria-invalid'), 'labs need aria-invalid feedback');
assert(appJs.includes('aria-pressed'), 'module completion button needs a pressed state');
assert(appJs.includes('data-course-map'), 'app needs to render a course-map diagram');
assert(appJs.includes('data-visual-guide'), 'app needs to render subject-specific visual guide diagrams');
const styles = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
for (const token of ['--space-2', '--radius-2', '--shadow-1', '--focus', '--color-bg', '--target-min']) {
  assert(styles.includes(token), `missing design token: ${token}`);
}
assert(styles.includes('.course-map'), 'styles need course-map diagram rules');
assert(styles.includes('.visual-guide'), 'styles need visual-guide diagram rules');
assert(styles.includes('.lesson-diagram'), 'styles need lesson-diagram rules');
assert(styles.includes('.diagram-art'), 'styles need diagram-art rules');
assert(styles.includes('.real-world-anchor'), 'styles need real-world anchor rules');
assert(styles.includes('.build-project'), 'styles need build-project rules');

for (const module of modules) {
  const file = path.join(root, 'content', module.file);
  assert(fs.existsSync(file), `missing content file: ${module.file}`);
  const html = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const lc = html.toLowerCase();
  assert(html.includes('<h1>') || html.includes('id="main-heading"'), `${module.file} needs a title`);
  assert(!/TODO|lorem|placeholder/i.test(html), `${module.file} contains placeholder text`);
  assert(!new RegExp(String.fromCharCode(70, 101, 121, 110, 109, 97, 110), 'i').test(html), `${module.file} should not expose named teaching-method branding`);
  for (const section of requiredSections) {
    assert(lc.includes(section.toLowerCase()), `${module.file} missing ${section}`);
  }
  // Natural structure: prose tagged with data attributes, no worksheet labels.
  for (const attr of ['data-lesson-diagram', 'data-example', 'data-metaphor', 'data-test', 'data-real-world-anchor', 'data-campus', 'data-boundary', 'data-build-project']) {
    assert(html.includes(attr), `${module.file} missing ${attr}`);
  }
  assert(!/Visual anchor/i.test(html) && !/class="kicker"/.test(html), `${module.file} must not show a scaffolding kicker like "Visual anchor"`);
  for (const lbl of ['College metaphor', 'Simple example', 'What to test', 'Useful metaphor']) {
    assert(!new RegExp(`<h[1-6][^>]*>\\s*${lbl}`, 'i').test(html), `${module.file} must not use the worksheet label "${lbl}" as a heading`);
  }
  // Writing voice.
  const prose = html.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<code>[\s\S]*?<\/code>/g, ' ');
  assert(!/\w\s+—\s+\w/.test(prose), `${module.file} has an em-dash connector; rewrite it`);
  for (const slop of [/it turns out/i, /here'?s the thing/i, /that said,/i]) {
    assert(!slop.test(prose), `${module.file} has a slop phrase (${slop})`);
  }
  // Diagram.
  const diagramMatch = html.match(/<img src="assets\/diagrams\/([^"]+\.(?:svg|png|jpg|jpeg|webp))"/i);
  assert(diagramMatch, `${module.file} needs a module-specific diagram image`);
  if (diagramMatch) {
    assert(new RegExp(`^${module.id}\\.(svg|png|jpg|jpeg|webp)$`).test(diagramMatch[1]), `${module.file} should use assets/diagrams/${module.id}.<svg|png|webp>`);
    const dPath = path.join(diagramDir, diagramMatch[1]);
    assert(fs.existsSync(dPath), `${module.file} references missing diagram ${diagramMatch[1]}`);
    diagramSources.add(diagramMatch[1]);
    if (fs.existsSync(dPath)) {
      if (diagramMatch[1].endsWith('.svg')) {
        const svg = fs.readFileSync(dPath, 'utf8');
        const labels = [...svg.matchAll(/<(?:text|tspan)[^>]*>([^<]+)<\/(?:text|tspan)>/g)].map((m) => norm(m[1], module.title)).filter(Boolean);
        checkUnique(firstSeen.diagram, 'diagram label set', [...new Set(labels)].sort().join('|'), module.file);
      } else {
        const buf = fs.readFileSync(dPath);
        assert(buf.length > 5000, `${module.file} diagram ${diagramMatch[1]} is too small to be a real image`);
        checkUnique(firstSeen.diagram, 'diagram image', crypto.createHash('sha1').update(buf).digest('hex'), module.file);
      }
    }
  }
  assert(!html.includes('generated-course-diagrams'), `${module.file} should not reuse the shared course diagram sheet`);
  assert(!/Dual-Expert Review Upgrade|Worked Example|Retrieval Prompts|Practice Ladder|Portfolio Deliverable/.test(html), `${module.file} exposes author-facing section labels`);
  // Module-specific prose (no title-swapped boilerplate).
  checkUnique(firstSeen.example, 'example', norm(grab(/<p data-example>([\s\S]*?)<\/p>/, html), module.title), module.file);
  checkUnique(firstSeen.metaphor, 'metaphor', norm(grab(/<p data-metaphor>([\s\S]*?)<\/p>/, html), module.title), module.file);
  checkUnique(firstSeen.test, 'change-one-thing prompt', norm(grab(/<p data-test>([\s\S]*?)<\/p>/, html), module.title), module.file);
  checkUnique(firstSeen.campus, 'campus example', norm(grab(/<p data-campus>([\s\S]*?)<\/p>/, html), module.title), module.file);
  checkUnique(firstSeen.boundary, 'boundary note', norm(grab(/<p data-boundary>([\s\S]*?)<\/p>/, html), module.title), module.file);
  // Project structure.
  const proj = grab(/<section class="build-project"[^>]*>([\s\S]*?)<\/section>/, html);
  assert(/You have it when/i.test(proj) && /Push further/i.test(proj) && /<ol[\s\S]*?<li>/.test(proj), `${module.file} build project needs steps, a success check, and a stretch`);
  // Quizzes (in quizBank): 5-7, reasoning-based, unique stems.
  const qs = quizBank[module.id];
  assert(Array.isArray(qs) && qs.length >= 5 && qs.length <= 7, `quiz for ${module.id} needs 5-7 questions`);
  for (const q of qs || []) {
    const stem = String(q.prompt || q.question || '');
    for (const banned of bannedStems) assert(!stem.toLowerCase().includes(banned), `quiz for ${module.id} uses a generic study-skill stem`);
    const key = norm(stem, module.title);
    if (key) { assert(!quizStemOwner.has(key), `quiz stem in ${module.id} repeats ${quizStemOwner.get(key)}`); quizStemOwner.set(key, module.id); }
  }
}

assert(diagramSources.size === modules.length, `expected ${modules.length} unique module diagrams, found ${diagramSources.size}`);

for (const [moduleId, questions] of Object.entries(quizBank)) {
  assert(modules.some((module) => module.id === moduleId), `quiz references unknown module ${moduleId}`);
  for (const question of questions) {
    assert(Number.isInteger(question.answer), `quiz answer for ${moduleId} must be numeric`);
    assert(question.options.length >= 3, `quiz for ${moduleId} needs at least 3 options`);
    assert(question.answer >= 0 && question.answer < question.options.length, `quiz answer index out of range for ${moduleId}`);
    // explanatory feedback: why the right answer is right and why a tempting wrong one fails
    assert(typeof question.explanation === 'string' && question.explanation.trim().length >= 40, `quiz item for ${moduleId} needs an explanation (why right + why a tempting wrong option fails)`);
  }
}

for (const lab of labDefinitions) {
  assert(lab.inputs.length > 0 && lab.outputs.length > 0, `lab ${lab.id} needs inputs and outputs`);
  assert(lab.scenario && lab.scenario.length > 20, `lab ${lab.id} needs a concrete scenario`);
  assert(Array.isArray(lab.experiment) && lab.experiment.length >= 3, `lab ${lab.id} needs a focused experiment sequence`);
  assert(Array.isArray(lab.reflectionPrompts) && lab.reflectionPrompts.length >= 2, `lab ${lab.id} needs reflection prompts`);
  assert(lab.realWorld && lab.realWorld.length > 20, `lab ${lab.id} needs real-world transfer context`);
  assert(lab.insight && lab.insight.length > 40, `lab ${lab.id} needs an insight interpretation`);
  assert(lab.metaphor && lab.metaphor.length > 20, `lab ${lab.id} needs a simple metaphor`);
  assert(Array.isArray(lab.tryNext) && lab.tryNext.length >= 3, `lab ${lab.id} needs try-next comparison prompts`);
  for (const input of lab.inputs) {
    assert(Number.isFinite(input.min) && Number.isFinite(input.max) && input.min < input.max, `lab ${lab.id} input ${input.id} has invalid range`);
  }
}


// --- Figure-it-out-from-scratch card format: bold lead + tight bullets ---
for (const module of modules) {
  const file = path.join(root, 'content', module.file);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  const sec = (html.match(/<section class="first-principles-path">[\s\S]*?<\/section>/) || [''])[0];
  const grid = (sec.match(/<div class="first-principles-grid">[\s\S]*?<\/div>\s*<div class="teach-back">/) || sec.match(/<div class="first-principles-grid">[\s\S]*/) || [''])[0];
  const leads = (grid.match(/class="card-lead"/g) || []).length;
  const points = (grid.match(/class="card-points"/g) || []).length;
  assert(leads >= 6, `${module.file}: Figure-it-out grid needs 6 card-lead leads, found ${leads}`);
  assert(points >= 6, `${module.file}: Figure-it-out grid needs 6 card-points bullet lists, found ${points}`);
  for (const m of grid.matchAll(/<p class="card-lead">([\s\S]*?)<\/p>/g)) {
    const w = m[1].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    assert(w <= 22, `${module.file}: card-lead too long (${w} words, max 22)`);
  }
  for (const m of grid.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
    const w = m[1].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    assert(w <= 16, `${module.file}: Figure-it-out bullet too long (${w} words, max 16)`);
  }
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join('\n'));
  process.exit(1);
}

console.log(`Static check passed: ${modules.length} modules, ${labDefinitions.length} labs, ${Object.keys(quizBank).length} quiz groups.`);
