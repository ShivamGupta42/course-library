const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const manifestPath = path.join(root, "js", "manifest.js");
const code = fs.readFileSync(manifestPath, "utf8");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(code, context, { filename: manifestPath });

const courses = context.window.GUIDE_COURSES;
const manifest = context.window.GUIDE_MANIFEST;

if (!Array.isArray(courses) || courses.length < 1) {
  throw new Error("GUIDE_COURSES is missing or empty");
}
if (!Array.isArray(manifest) || manifest.length < 1) {
  throw new Error("GUIDE_MANIFEST is missing or empty");
}

const diagramDir = path.join(root, "assets", "diagrams");
const diagramSources = new Set();
if (!fs.existsSync(diagramDir)) {
  throw new Error("Missing module-specific diagram directory");
}
if (!fs.existsSync(path.join(root, "assets", "course-visual-models.svg"))) {
  throw new Error("Missing course-level visual model asset");
}
if (fs.existsSync(path.join(root, "assets", "generated-course-diagrams.png"))) {
  throw new Error("shared generated-course-diagrams.png should not be used for lesson diagrams");
}

// Anti-templating gate: per-module wrapper content must be genuinely
// module-specific, not one sentence with the title swapped in. We normalize by
// removing the module title, then require the remainder to be unique per module.
const norm = (text, title) =>
  String(text || "")
    .replace(/<[^>]+>/g, " ")
    .toLowerCase()
    .split(String(title || "").toLowerCase())
    .join(" ")
    .replace(/&amp;|&nbsp;/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const firstSeen = { metaphor: new Map(), example: new Map(), test: new Map(), campus: new Map(), boundary: new Map(), diagram: new Map() };
const quizStemOwner = new Map();
const bannedStemFragments = [
  "what shows real understanding of",
  "what is the best first check for",
  "which metaphor fits this module best",
  "what should you do when intuition breaks in",
  "what is a good transfer task for",
];
const grab = (re, html) => {
  const m = html.match(re);
  return m ? m[1] : "";
};
const checkUnique = (bucket, label, value, modId, file) => {
  if (!value) {
    throw new Error(`Missing ${label} text in ${file}`);
  }
  if (bucket.has(value)) {
    throw new Error(`Templated ${label} in ${file}: identical (after removing title) to ${bucket.get(value)}. Make it module-specific.`);
  }
  bucket.set(value, modId);
};

const ids = new Set();
for (const mod of manifest) {
  if (!mod.id || !mod.file || !mod.title) {
    throw new Error(`Invalid module entry: ${JSON.stringify(mod)}`);
  }
  if (ids.has(mod.id)) {
    throw new Error(`Duplicate module id: ${mod.id}`);
  }
  ids.add(mod.id);
  const filePath = path.join(root, "content", mod.file);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing content file for ${mod.id}: ${mod.file}`);
  }
  const html = fs.readFileSync(filePath, "utf8");
  if (new RegExp(String.fromCharCode(70, 101, 121, 110, 109, 97, 110), "i").test(html)) {
    throw new Error(`Named teaching-method branding should not appear in ${mod.file}`);
  }
  if (!html.includes('id="main-heading"')) {
    throw new Error(`Missing main heading in ${mod.file}`);
  }
  const hasCI = (s) => html.toLowerCase().includes(s.toLowerCase());
  if (!hasCI("How to reason about this")) {
    throw new Error(`Missing "How to reason about this" section in ${mod.file}`);
  }
  for (const section of [
    "Figure it out from scratch",
    "Start With a Real Question",
    "Say It in Plain Words",
    "What It Is Made Of",
    "Now Write the Equation",
    "Try the Simplest Case",
    "Find Where It Breaks",
    "Explain It to a Friend",
  ]) {
    if (!hasCI(section)) {
      throw new Error(`Missing first-principles section ${section} in ${mod.file}`);
    }
  }
  // Natural lesson structure (no worksheet labels): prose tagged with data attributes.
  if (!html.includes("data-lesson-diagram") || !html.includes("data-example") || !html.includes("data-metaphor") || !html.includes("data-test")) {
    throw new Error(`Missing lesson diagram prose (data-example/metaphor/test) in ${mod.file}`);
  }
  if (!html.includes("data-real-world-anchor") || !html.includes("data-campus") || !html.includes("data-boundary")) {
    throw new Error(`Missing real-world anchor prose (data-campus/boundary) in ${mod.file}`);
  }
  if (!hasCI("Where this shows up")) {
    throw new Error(`Missing "Where this shows up" heading in ${mod.file}`);
  }
  // Hands-on first-principles project: the learner must build something, not just read.
  if (!html.includes("data-build-project") || !hasCI("Build it yourself")) {
    throw new Error(`Missing "Build it yourself" project (data-build-project) in ${mod.file}`);
  }
  {
    const proj = grab(/<section class="build-project"[^>]*>([\s\S]*?)<\/section>/, html);
    if (!/You have it when/i.test(proj) || !/Push further/i.test(proj)) {
      throw new Error(`"Build it yourself" in ${mod.file} needs a success check ("You have it when") and a "Push further" stretch.`);
    }
    if (!/<ol[\s\S]*?<li>[\s\S]*?<\/ol>/.test(proj)) {
      throw new Error(`"Build it yourself" in ${mod.file} needs an ordered list of build steps.`);
    }
  }
  if (!html.includes("Check your understanding") || !html.includes("Show you understand")) {
    throw new Error(`Missing learning evidence prompts in ${mod.file}`);
  }
  // No scaffolding slop: no "Visual anchor" kicker, no worksheet card labels.
  if (/Visual anchor/i.test(html) || /class="kicker"/.test(html)) {
    throw new Error(`Scaffolding kicker (e.g. "Visual anchor") must not appear in ${mod.file}`);
  }
  for (const lbl of ["College metaphor", "Simple example", "What to test", "Useful metaphor"]) {
    if (new RegExp(`<h[1-6][^>]*>\\s*${lbl}`, "i").test(html)) {
      throw new Error(`Worksheet label "${lbl}" must be prose with a data- attribute, not a heading, in ${mod.file}`);
    }
  }
  // Writing voice: no em-dash connectors or throat-clearing/binary-contrast slop in learner-facing prose.
  const prose = html.replace(/<pre[\s\S]*?<\/pre>/g, " ").replace(/<code>[\s\S]*?<\/code>/g, " ");
  if (/\w\s+—\s+\w/.test(prose)) {
    throw new Error(`Em-dash connector found in ${mod.file}; rewrite with a comma or period.`);
  }
  for (const slop of [/it turns out/i, /here'?s the thing/i, /that said,/i, /\bnot\b[^.]{1,40}\bbut\b[^.]{1,40}\bit'?s\b/i]) {
    if (slop.test(prose)) {
      throw new Error(`Slop phrase ${slop} found in ${mod.file}; apply the Writing Voice rules.`);
    }
  }
  const diagramMatch = html.match(/<img src="assets\/diagrams\/([^"]+\.(?:svg|png|jpg|jpeg|webp))"/i);
  if (!diagramMatch) {
    throw new Error(`Missing module-specific diagram image in ${mod.file}`);
  }
  if (!new RegExp(`^${mod.id}\\.(svg|png|jpg|jpeg|webp)$`).test(diagramMatch[1])) {
    throw new Error(`${mod.file} should use assets/diagrams/${mod.id}.<svg|png|webp>`);
  }
  if (!fs.existsSync(path.join(diagramDir, diagramMatch[1]))) {
    throw new Error(`${mod.file} references missing diagram ${diagramMatch[1]}`);
  }
  if (html.includes("generated-course-diagrams")) {
    throw new Error(`${mod.file} should not reuse the shared course diagram sheet`);
  }
  diagramSources.add(diagramMatch[1]);
  if (/Dual-Expert Review Upgrade|Worked Example|Retrieval Prompts|Practice Ladder|Portfolio Deliverable/.test(html)) {
    throw new Error(`Author-facing section label remains in ${mod.file}`);
  }
  const quizMatches = html.match(/<div class="quiz"[\s\S]*?<div class="quiz-explain">[\s\S]*?<\/div>\s*<\/div>/g) || [];
  if (quizMatches.length < 5 || quizMatches.length > 7) {
    throw new Error(`${mod.file} needs 5-7 quiz questions, found ${quizMatches.length}`);
  }
  for (const quiz of quizMatches) {
    const correctCount = (quiz.match(/data-correct="true"/g) || []).length;
    if (correctCount !== 1) {
      throw new Error(`Quiz in ${mod.file} must have exactly one correct option`);
    }
  }

  // Wrapper prose must be module-specific (not title-swapped boilerplate).
  checkUnique(firstSeen.example, "example", norm(grab(/<p data-example>([\s\S]*?)<\/p>/, html), mod.title), mod.id, mod.file);
  checkUnique(firstSeen.metaphor, "metaphor", norm(grab(/<p data-metaphor>([\s\S]*?)<\/p>/, html), mod.title), mod.id, mod.file);
  checkUnique(firstSeen.test, "change-one-thing prompt", norm(grab(/<p data-test>([\s\S]*?)<\/p>/, html), mod.title), mod.id, mod.file);
  checkUnique(firstSeen.campus, "campus example", norm(grab(/<p data-campus>([\s\S]*?)<\/p>/, html), mod.title), mod.id, mod.file);
  checkUnique(firstSeen.boundary, "boundary note", norm(grab(/<p data-boundary>([\s\S]*?)<\/p>/, html), mod.title), mod.id, mod.file);

  // Quiz stems must be unique across the whole course and not generic study-skill templates.
  const stems = [...html.matchAll(/<p class="quiz-q">([\s\S]*?)<\/p>/g)].map((m) => m[1].replace(/<[^>]+>/g, " ").trim());
  for (const stem of stems) {
    const low = stem.toLowerCase();
    for (const banned of bannedStemFragments) {
      if (low.includes(banned)) {
        throw new Error(`${mod.file} uses a generic study-skill quiz stem ("${stem.slice(0, 50)}..."). Ask about this module's actual content.`);
      }
    }
    const key = norm(stem, mod.title);
    if (quizStemOwner.has(key)) {
      throw new Error(`${mod.file} repeats a quiz stem (after removing title) already used in ${quizStemOwner.get(key)}.`);
    }
    quizStemOwner.set(key, mod.file);
  }

  // Lesson diagram must carry module-specific labels, not a shared template with the title swapped in.
  const dPathU = path.join(diagramDir, diagramMatch[1]);
  if (fs.existsSync(dPathU)) {
    if (diagramMatch[1].endsWith(".svg")) {
      const svg = fs.readFileSync(dPathU, "utf8");
      const labels = [...svg.matchAll(/<(?:text|tspan)[^>]*>([^<]+)<\/(?:text|tspan)>/g)].map((m) => norm(m[1], mod.title)).filter(Boolean);
      checkUnique(firstSeen.diagram, "diagram label set", [...new Set(labels)].sort().join("|"), mod.id, mod.file);
    } else {
      const buf = fs.readFileSync(dPathU);
      if (buf.length <= 5000) throw new Error(`${mod.file} diagram ${diagramMatch[1]} too small`);
      checkUnique(firstSeen.diagram, "diagram image", crypto.createHash("sha1").update(buf).digest("hex"), mod.id, mod.file);
    }
  }
}

if (diagramSources.size !== manifest.length) {
  throw new Error(`Expected ${manifest.length} unique module diagrams, found ${diagramSources.size}`);
}

if (!fs.existsSync(path.join(root, "..", "COURSE_REVIEW.md"))) {
  throw new Error("Missing COURSE_REVIEW.md");
}
if (!fs.existsSync(path.join(root, "..", "DESIGN_SYSTEM.md"))) {
  throw new Error("Missing DESIGN_SYSTEM.md");
}
// The implicit concept-acquisition mechanics are spread across the required module sections.

const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
if (!indexHtml.includes('class="skip-link"')) {
  throw new Error("index.html needs a skip link");
}
if (!indexHtml.includes('id="home-course-map"')) {
  throw new Error("index.html needs a course-map diagram");
}
if (!indexHtml.includes("data-visual-guide")) {
  throw new Error("index.html needs subject-specific visual guide diagrams");
}
const styles = fs.readFileSync(path.join(root, "css", "styles.css"), "utf8");
for (const token of ["--space-2", "--radius-2", "--shadow-1", "--focus", "--color-bg", "--target-min"]) {
  if (!styles.includes(token)) {
    throw new Error(`Missing design token: ${token}`);
  }
}
if (!styles.includes(".course-map")) {
  throw new Error("styles need course-map diagram rules");
}
if (!styles.includes(".visual-guide")) {
  throw new Error("styles need visual-guide diagram rules");
}
if (!styles.includes(".lesson-diagram") || !styles.includes(".diagram-art")) {
  throw new Error("styles need lesson diagram rules");
}
if (!styles.includes(".real-world-anchor") || !styles.includes(".anchor-grid")) {
  throw new Error("styles need real-world anchor rules");
}

for (const required of ["index.html", "css/styles.css", "js/app.js", "js/labs.js", "js/quiz.js", "js/glossary.js"]) {
  const filePath = path.join(root, required);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required file: ${required}`);
  }
}

// --- Figure-it-out-from-scratch card format: bold lead + tight bullets ---
for (const mod of manifest) {
  const cfile = path.join(root, "content", mod.file);
  if (!fs.existsSync(cfile)) continue;
  const chtml = fs.readFileSync(cfile, "utf8");
  const sec = (chtml.match(/<section class="first-principles-path">[\s\S]*?<\/section>/) || [""])[0];
  const grid = (sec.match(/<div class="first-principles-grid">[\s\S]*?<div class="teach-back">/) || sec.match(/<div class="first-principles-grid">[\s\S]*/) || [""])[0];
  const leads = (grid.match(/class="card-lead"/g) || []).length;
  const pts = (grid.match(/class="card-points"/g) || []).length;
  if (leads < 6) throw new Error(`${mod.file}: Figure-it-out grid needs 6 card-lead leads, found ${leads}`);
  if (pts < 6) throw new Error(`${mod.file}: Figure-it-out grid needs 6 card-points bullet lists, found ${pts}`);
  const proseWords = (h) => h.replace(/<code>[\s\S]*?<\/code>/g, " ").replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  for (const m of grid.matchAll(/<p class="card-lead">([\s\S]*?)<\/p>/g)) {
    if (proseWords(m[1]) > 22) throw new Error(`${mod.file}: card-lead too long (${proseWords(m[1])} prose words, max 22)`);
  }
  for (const m of grid.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
    if (proseWords(m[1]) > 16) throw new Error(`${mod.file}: Figure-it-out bullet too long (${proseWords(m[1])} prose words, max 16)`);
  }
}

// quiz-explain coverage: every inline quiz must carry explanatory feedback
for (const mod of manifest) {
  const cfile = path.join(root, "content", mod.file);
  if (!fs.existsSync(cfile)) continue;
  const chtml = fs.readFileSync(cfile, "utf8");
  const parts = chtml.split('class="quiz"').slice(1);
  for (const part of parts) {
    const seg = part.split('class="quiz"')[0].slice(0, 1400);
    if (!/quiz-explain/.test(seg)) throw new Error(`${mod.file}: a quiz block lacks quiz-explain (explanatory feedback)`);
  }
}

console.log(`Static check passed: ${manifest.length} modules across ${courses.length} tracks.`);
