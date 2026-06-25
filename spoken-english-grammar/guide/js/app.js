import { course } from './manifest.js';
import { labDefinitions } from './labs.js';
import { quizBank } from './quiz.js';
import { glossary } from './glossary.js';

const els = {
  title: document.querySelector('[data-course-title]'),
  content: document.querySelector('[data-module-content]'),
  outlineNav: document.querySelector('[data-outline-nav]'),
  progress: document.querySelector('[data-progress]'),
  progressText: document.querySelector('[data-progress-text]'),
  progressPill: document.querySelector('[data-progress-pill]'),
  continueLink: document.querySelector('[data-continue-link]'),
  sidebarToggle: document.querySelector('[data-sidebar-toggle]'),
  sidebarScrim: document.querySelector('[data-sidebar-scrim]')
};

const storageKey = `${course.slug}:completed-modules`;
let completed = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));

const visualGuides = {
  'spoken-english-grammar': {
    title: 'Visual Models',
    lede: 'Speaking improves fastest when each grammar choice is a picture: a sentence split into slots, a tense built from layers, and a spoken slip caught and repaired.',
    cards: [
      {
        title: 'Sentence anatomy',
        label: 'One sentence split into subject, verb, and object slots',
        nodes: ['subject', 'verb', 'object'],
        transfer: 'Use to check word order, agreement, and what each word is doing in any sentence you say.'
      },
      {
        title: 'Tense stack',
        label: 'A spoken verb form built from time and aspect layers',
        nodes: ['time reference', 'aspect', 'spoken form'],
        transfer: 'Use to choose between simple, continuous, and perfect forms when the moment shifts.'
      },
      {
        title: 'Self-correction loop',
        label: 'Catch the slip, name the rule, fix one feature, say it clean',
        nodes: ['spot the slip', 'name the rule', 'say it clean'],
        transfer: 'Use after any answer to repair your own grammar instead of waiting for a correction.'
      }
    ]
  },
  'college-physics': {
    title: 'Visual Models',
    lede: 'Physics becomes easier when each problem starts as a picture of objects, interactions, and conserved quantities.',
    cards: [
      {
        title: 'Free-body diagram',
        label: 'Object isolated with external forces',
        nodes: ['system', 'forces', 'sum F = ma'],
        transfer: 'Use before any dynamics calculation so invisible assumptions become visible.'
      },
      {
        title: 'Conservation ledger',
        label: 'Initial quantity, transfer, and final quantity',
        nodes: ['initial', 'work or impulse', 'final'],
        transfer: 'Use for energy, momentum, angular momentum, and charge accounting.'
      },
      {
        title: 'Field sketch',
        label: 'Source, field, and test object',
        nodes: ['source', 'field pattern', 'test object'],
        transfer: 'Use in gravity, electric fields, waves, fluids, and heat flow.'
      }
    ]
  },
  'college-chemistry': {
    title: 'Visual Models',
    lede: 'Chemistry reasoning gets sharper when particles, charge, energy, and measurable amounts are kept in the same view.',
    cards: [
      {
        title: 'Particle model',
        label: 'Atoms become bonded structures and reactions',
        nodes: ['atoms', 'bonds', 'reaction'],
        transfer: 'Use to keep formulas connected to actual matter rather than symbol pushing.'
      },
      {
        title: 'Matter balance',
        label: 'Convert amount, find constraint, predict yield',
        nodes: ['moles', 'limiting reagent', 'yield'],
        transfer: 'Use in stoichiometry, titration, synthesis, and process chemistry.'
      },
      {
        title: 'Energy landscape',
        label: 'Reactants cross a barrier toward products',
        nodes: ['reactants', 'activation barrier', 'products'],
        transfer: 'Use in kinetics, thermochemistry, catalysis, and equilibrium arguments.'
      }
    ]
  },
  'college-maths': {
    title: 'Visual Models',
    lede: 'Mathematics is a conversation between definitions, examples, counterexamples, and proof structure.',
    cards: [
      {
        title: 'Definition test',
        label: 'Check an object against every condition',
        nodes: ['definition', 'example', 'counterexample'],
        transfer: 'Use whenever a theorem has hidden hypotheses or edge cases.'
      },
      {
        title: 'Function machine',
        label: 'Input passes through a rule to produce output',
        nodes: ['input', 'rule', 'output'],
        transfer: 'Use for algebra, calculus, transformations, and probability models.'
      },
      {
        title: 'Proof ladder',
        label: 'Assumptions support lemmas that support a conclusion',
        nodes: ['assumptions', 'lemmas', 'conclusion'],
        transfer: 'Use to turn an intuition into a checkable argument.'
      }
    ]
  },
  'college-biology': {
    title: 'Visual Models',
    lede: 'Biology learning improves when scale, mechanism, evidence, and variation stay connected.',
    cards: [
      {
        title: 'Scale ladder',
        label: 'Mechanisms link molecule, cell, organism, and ecosystem',
        nodes: ['molecule', 'cell', 'system'],
        transfer: 'Use to avoid explaining a whole organism with a single molecule or gene.'
      },
      {
        title: 'Controlled comparison',
        label: 'Control and treatment isolate a causal claim',
        nodes: ['control', 'treatment', 'evidence'],
        transfer: 'Use in lab design, clinical reasoning, ecology, and genetics.'
      },
      {
        title: 'Evolution loop',
        label: 'Variation is filtered by environment and inherited',
        nodes: ['variation', 'selection', 'inheritance'],
        transfer: 'Use to explain adaptation, resistance, and population change.'
      }
    ]
  },
  'college-computer-science': {
    title: 'Visual Models',
    lede: 'Computer science problems become tractable when behavior, state, resources, and failure modes are explicit.',
    cards: [
      {
        title: 'Interface contract',
        label: 'Inputs transform through state into outputs',
        nodes: ['input', 'state invariant', 'output'],
        transfer: 'Use before coding APIs, data structures, compilers, and distributed systems.'
      },
      {
        title: 'Resource trace',
        label: 'Work grows with input size and reveals bottlenecks',
        nodes: ['n', 'time and memory', 'bottleneck'],
        transfer: 'Use for algorithms, systems performance, databases, and cloud services.'
      },
      {
        title: 'Failure model',
        label: 'Threats meet guards and tests',
        nodes: ['threat', 'guardrail', 'test'],
        transfer: 'Use in security, reliability, debugging, and product engineering.'
      }
    ]
  },
  'game-theory': {
    title: 'Visual Models',
    lede: 'Game theory becomes usable when players, actions, information, payoffs, and deviations are visible.',
    cards: [
      {
        title: 'Payoff matrix',
        label: 'Each action pair maps to each player payoff',
        nodes: ['players', 'actions', 'payoffs'],
        transfer: 'Use for simultaneous moves, dominance, best responses, and mixed strategies.'
      },
      {
        title: 'Game tree',
        label: 'Choices unfold through time and information sets',
        nodes: ['move', 'belief', 'response'],
        transfer: 'Use for bargaining, entry games, repeated play, and signaling.'
      },
      {
        title: 'Mechanism sketch',
        label: 'Types enter rules that produce outcomes and incentives',
        nodes: ['types', 'rules', 'incentives'],
        transfer: 'Use in auctions, matching markets, voting, and platform design.'
      }
    ]
  }
};

function allModules() {
  return course.tracks.flatMap((track) => track.modules.map((module) => ({ ...module, trackId: track.id, trackTitle: track.title })));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify([...completed]));
  renderProgress();
  renderOutline();
}

function nextModule() {
  return allModules().find((module) => !completed.has(module.id)) || allModules()[0];
}

function renderProgress() {
  const total = allModules().length;
  const done = completed.size;
  const pct = Math.round((done / total) * 100);
  els.progress.value = done;
  els.progress.max = total;
  els.progressText.textContent = `${done}/${total} modules complete · ${pct}%`;
  els.progressPill.textContent = `${done}/${total} done`;
  const next = nextModule();
  if (next) {
    els.continueLink.textContent = done === total ? 'Review course outline' : `Continue: ${next.title}`;
    els.continueLink.href = `?module=${next.id}`;
    els.continueLink.dataset.moduleLink = next.id;
  }
}

function renderOutline(activeId = requestedModuleId()) {
  const homeCurrent = activeId ? '' : ' aria-current="page"';
  els.outlineNav.innerHTML = `
    <a class="outline-home" href="./"${homeCurrent} data-home-link>
      <span class="outline-num" aria-hidden="true">0</span>
      <span>Course home</span>
    </a>
    ${course.tracks.map((track, index) => {
      const done = track.modules.filter((module) => completed.has(module.id)).length;
      const expanded = !activeId || track.modules.some((module) => module.id === activeId) || index === 0;
      return `
        <section class="outline-track${expanded ? '' : ' is-collapsed'}" data-outline-track="${track.id}">
          <button class="outline-track-toggle" type="button" aria-expanded="${expanded}" data-track-toggle="${track.id}">
            <span class="outline-caret" aria-hidden="true">${expanded ? 'v' : '>'}</span>
            <span>${track.title}</span>
            <small>${done}/${track.modules.length}</small>
          </button>
          <div class="outline-list">
            ${track.modules.map((module, moduleIndex) => {
              const current = module.id === activeId;
              const complete = completed.has(module.id);
              return `
                <a class="outline-link${current ? ' is-current' : ''}${complete ? ' is-complete' : ''}" href="?module=${module.id}" data-module-link="${module.id}"${current ? ' aria-current="page"' : ''}>
                  <span class="outline-num" aria-hidden="true">${complete ? 'OK' : moduleIndex}</span>
                  <span class="outline-text">${module.title}<br><small>${module.concepts.slice(0, 2).join(' · ')}</small></span>
                </a>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('')}
  `;
}

function renderCourseMap() {
  return `
    <div class="course-map" role="img" aria-label="Course map diagram" data-course-map>
      ${course.tracks.map((track, index) => {
        const first = track.modules[0];
        const last = track.modules[track.modules.length - 1];
        const concepts = [...new Set(track.modules.flatMap((module) => module.concepts).slice(0, 4))];
        return `
          <article class="map-track">
            <div class="map-step" aria-hidden="true">${index + 1}</div>
            <div>
              <h3>${track.title}</h3>
              <p>${first.title} -> ${last.title}</p>
              <div class="map-tags">${concepts.map((concept) => `<span>${concept}</span>`).join('')}</div>
              <small>${track.modules.length} modules</small>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function renderVisualGuide() {
  const guide = visualGuides[course.slug];
  if (!guide) return '';
  return `
    <section class="visual-guide-section" aria-labelledby="visual-guide-title" data-visual-guide>
      <div class="section-heading">
        <h2 id="visual-guide-title">Visual Models</h2>
        <p>${escapeHtml(guide.lede)}</p>
      </div>
      <figure class="visual-sheet">
        <img src="./assets/course-visual-models.svg" alt="Course-specific visual model overview for Game Theory">
        <figcaption>Use these as examples of the sketch quality expected inside lessons: labeled parts, visible assumptions, and a clear check.</figcaption>
      </figure>
      <div class="visual-guide">
        ${guide.cards.map((card) => `
          <article class="visual-card">
            <p class="visual-card-kicker">Model</p>
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.transfer)}</p>
          </article>
        `).join('')}
      </div>
    </section>
  `;
}

function renderHome(activeTrackId = course.tracks[0].id, options = {}) {
  document.title = `${course.title} Course`;
  els.title.textContent = course.title;
  renderOutline(null);
  els.content.innerHTML = `
    <section class="home">
      <p class="kicker">${course.audience}</p>
      <h1 class="home-title">${course.title}</h1>
      <p class="home-lede">${course.promise}</p>
      <div class="question-panel home-question">
        <h2>Guiding Question</h2>
        <p>${course.bigQuestion}</p>
      </div>
      <div class="home-cta">
        <a class="primary" href="?module=${allModules()[0].id}" data-module-link="${allModules()[0].id}">Start Module 0</a>
        <a class="secondary" href="?module=${nextModule().id}" data-module-link="${nextModule().id}">Resume / continue</a>
      </div>
      <section class="section" id="modules">
        <div class="section-heading">
          <h2>Course Outline</h2>
          <p>Use the map and outline to choose the next lesson, then work in the focused reader.</p>
        </div>
        ${renderCourseMap()}
        ${renderVisualGuide()}
        <div class="track-tabs" role="tablist" aria-label="Course tracks" data-track-tabs>
          ${course.tracks.map((track) => `
            <button class="track-tab${track.id === activeTrackId ? ' is-active' : ''}" role="tab" aria-selected="${track.id === activeTrackId}" tabindex="${track.id === activeTrackId ? '0' : '-1'}" data-track="${track.id}">
              ${track.title}
            </button>
          `).join('')}
        </div>
        <div data-track-panels>
          ${course.tracks.map((track) => `
            <section class="module-grid" role="tabpanel" data-panel="${track.id}" ${track.id === activeTrackId ? '' : 'hidden'}>
              ${track.modules.map((module) => `
                <a class="module-card" href="?module=${module.id}" data-module-link="${module.id}" data-testid="module-card">
                  <span class="module-status" data-status="${module.id}">${completed.has(module.id) ? 'Done' : 'Open'}</span>
                  <h3>${module.title}</h3>
                  <p>${module.summary}</p>
                  <small>${module.concepts.join(' · ')}</small>
                </a>
              `).join('')}
            </section>
          `).join('')}
        </div>
      </section>
      <section class="section" id="labs">
        <h2>Interactive Labs</h2>
        <div data-labs>${renderLabs()}</div>
      </section>
      <section class="section" id="glossary">
        <h2>Glossary</h2>
        <dl class="glossary">${renderGlossary()}</dl>
      </section>
    </section>
  `;
  wireHomeTabs();
  renderProgress();
  if (options.focus) els.content.focus({ preventScroll: true });
}

function wireHomeTabs() {
  const tabHost = els.content.querySelector('[data-track-tabs]');
  if (!tabHost) return;
  const activate = (trackId, focus = false) => {
    tabHost.querySelectorAll('[role="tab"]').forEach((tab) => {
      const active = tab.dataset.track === trackId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    els.content.querySelectorAll('[data-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.panel !== trackId;
    });
  };
  tabHost.addEventListener('click', (event) => {
    const button = event.target.closest('[data-track]');
    if (button) activate(button.dataset.track);
  });
  tabHost.addEventListener('keydown', (event) => {
    const tabs = [...tabHost.querySelectorAll('[role="tab"]')];
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    const keyMap = { ArrowRight: 1, ArrowLeft: -1, Home: 'home', End: 'end' };
    if (!(event.key in keyMap)) return;
    event.preventDefault();
    let next = current;
    if (keyMap[event.key] === 'home') next = 0;
    else if (keyMap[event.key] === 'end') next = tabs.length - 1;
    else next = (current + keyMap[event.key] + tabs.length) % tabs.length;
    activate(tabs[next].dataset.track, true);
  });
}

async function loadModule(moduleId, options = {}) {
  const module = allModules().find((item) => item.id === moduleId);
  if (!module) return renderHome();
  const response = await fetch(`./content/${module.file}`);
  const article = await response.text();
  els.content.innerHTML = `
    <section class="module-content">
      ${article}
      <div class="module-actions">
        <button class="primary" aria-pressed="${completed.has(module.id)}" data-complete-module="${module.id}">${completed.has(module.id) ? 'Module complete' : 'Mark complete'}</button>
      </div>
    </section>
    <section class="section" data-quiz data-testid="quiz"></section>
  `;
  els.content.dataset.activeModule = module.id;
  renderOutline(module.id);
  renderQuiz(module.id);
  renderProgress();
  if (!options.replace) history.pushState({}, '', `?module=${module.id}`);
  if (options.focusReader) {
    els.content.focus({ preventScroll: true });
    els.content.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderQuiz(moduleId) {
  const questions = quizBank[moduleId] || [];
  const quiz = els.content.querySelector('[data-quiz]');
  if (!quiz) return;
  quiz.innerHTML = `
    <h2>Check Your Understanding</h2>
    ${questions.map((question, qIndex) => `
      <fieldset class="quiz-card" data-question="${qIndex}">
        <legend>${question.question}</legend>
        ${question.options.map((option, oIndex) => `
          <label>
            <input type="radio" name="q-${qIndex}" value="${oIndex}">
            <span>${option}</span>
          </label>
        `).join('')}
        <p class="quiz-feedback" aria-live="polite"></p>
      </fieldset>
    `).join('')}
    <button class="secondary" data-check-quiz>Check answers</button>
  `;
}

function renderLabs() {
  return labDefinitions.map((lab, index) => `
    <form class="lab-card" novalidate data-lab="${lab.id}" data-testid="lab-card">
      <h3>${lab.title}</h3>
      <p>${lab.description}</p>
      ${lab.scenario ? `<p class="lab-scenario"><strong>Scenario:</strong> ${lab.scenario}</p>` : ''}
      ${lab.metaphor ? `<p class="lab-metaphor"><strong>Simple metaphor:</strong> ${lab.metaphor}</p>` : ''}
      ${Array.isArray(lab.experiment) ? `
        <div class="lab-experiment">
          <h4>Try This</h4>
          <ol>${lab.experiment.map((step) => `<li>${step}</li>`).join('')}</ol>
        </div>
      ` : ''}
      <div class="input-grid">
        ${lab.inputs.map((input) => `
          <label for="${lab.id}-${input.id}">
            <span>${input.label}${input.unit ? ` (${input.unit})` : ''}</span>
            <input id="${lab.id}-${input.id}" name="${input.id}" type="number" min="${input.min}" max="${input.max}" step="any" value="${input.value}" aria-invalid="false" aria-describedby="${lab.id}-output" data-testid="${index === 0 ? 'first-lab-input' : ''}">
          </label>
        `).join('')}
      </div>
      <button class="secondary" type="submit">Calculate</button>
      <div id="${lab.id}-output" class="lab-output" aria-live="polite" data-testid="${index === 0 ? 'first-lab-output' : ''}"></div>
      ${lab.insight ? `<div class="lab-insight"><h4>Read the Result</h4><p>${lab.insight}</p></div>` : ''}
      ${Array.isArray(lab.tryNext) ? `
        <div class="lab-reflection">
          <h4>Try Next</h4>
          <ul>${lab.tryNext.map((prompt) => `<li>${prompt}</li>`).join('')}</ul>
        </div>
      ` : ''}
      ${Array.isArray(lab.reflectionPrompts) ? `
        <div class="lab-reflection">
          <h4>Reflect</h4>
          <ul>${lab.reflectionPrompts.map((prompt) => `<li>${prompt}</li>`).join('')}</ul>
        </div>
      ` : ''}
      ${lab.realWorld ? `<p class="lab-real-world"><strong>Where this shows up:</strong> ${lab.realWorld}</p>` : ''}
    </form>
  `).join('');
}

function renderGlossary() {
  return glossary.map((item) => `
    <dt>${item.term}</dt>
    <dd>${item.definition}</dd>
  `).join('');
}

function evaluateFormula(formula, values) {
  const names = Object.keys(values);
  const args = Object.values(values);
  return Function(...names, `"use strict"; return (${formula});`)(...args);
}

function formatNumber(value) {
  if (Math.abs(value) >= 100000 || (Math.abs(value) > 0 && Math.abs(value) < 0.001)) return value.toExponential(4);
  return Number(value.toFixed(5)).toLocaleString();
}

function requestedModuleId() {
  return new URLSearchParams(location.search).get('module');
}

function route(options = {}) {
  const requested = requestedModuleId();
  if (requested) loadModule(requested, { replace: true, focusReader: options.focusReader });
  else renderHome(course.tracks[0].id, { focus: options.focusReader });
}

function closeSidebar() {
  document.body.classList.remove('sidebar-open');
  els.sidebarToggle?.setAttribute('aria-expanded', 'false');
  if (els.sidebarScrim) els.sidebarScrim.hidden = true;
}

document.addEventListener('click', (event) => {
  const trackToggle = event.target.closest('[data-track-toggle]');
  if (trackToggle) {
    const wrap = trackToggle.closest('[data-outline-track]');
    const collapsed = wrap.classList.toggle('is-collapsed');
    trackToggle.setAttribute('aria-expanded', String(!collapsed));
    trackToggle.querySelector('.outline-caret').textContent = collapsed ? '>' : 'v';
    return;
  }

  const moduleLink = event.target.closest('[data-module-link]');
  if (moduleLink) {
    event.preventDefault();
    closeSidebar();
    loadModule(moduleLink.dataset.moduleLink, { focusReader: true });
    return;
  }

  const homeLink = event.target.closest('[data-home-link]');
  if (homeLink) {
    event.preventDefault();
    closeSidebar();
    history.pushState({}, '', './');
    renderHome(course.tracks[0].id, { focus: true });
    return;
  }

  const sectionLink = event.target.closest('[data-home-section]');
  if (sectionLink) {
    event.preventDefault();
    const id = sectionLink.dataset.homeSection;
    history.pushState({}, '', `./#${id}`);
    renderHome(course.tracks[0].id);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
});

els.sidebarToggle?.addEventListener('click', () => {
  const open = !document.body.classList.contains('sidebar-open');
  document.body.classList.toggle('sidebar-open', open);
  els.sidebarToggle.setAttribute('aria-expanded', String(open));
  if (els.sidebarScrim) els.sidebarScrim.hidden = !open;
});

els.sidebarScrim?.addEventListener('click', closeSidebar);

els.content.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target.closest('[data-lab]');
  if (!form) return;
  const lab = labDefinitions.find((item) => item.id === form.dataset.lab);
  const output = form.querySelector('.lab-output');
  const values = {};
  form.querySelectorAll('input').forEach((input) => input.setAttribute('aria-invalid', 'false'));
  for (const inputDef of lab.inputs) {
    const input = form.elements[inputDef.id];
    const value = Number(input.value);
    if (!Number.isFinite(value) || value < inputDef.min || value > inputDef.max) {
      input.setAttribute('aria-invalid', 'true');
      output.innerHTML = `<p class="error">Enter a valid ${inputDef.label.toLowerCase()} between ${inputDef.min} and ${inputDef.max}.</p>`;
      return;
    }
    values[inputDef.id] = value;
  }
  const rows = lab.outputs.map((item) => {
    const value = evaluateFormula(item.formula, values);
    if (!Number.isFinite(value)) return `<p class="error">${item.label}: result is not real for these inputs.</p>`;
    return `<p><strong>${item.label}:</strong> ${formatNumber(value)} ${item.unit}</p>`;
  });
  const insight = lab.insight ? `<div class="lab-output-insight"><strong>Insight:</strong> ${lab.insight}</div>` : "";
  output.innerHTML = rows.join('') + insight;
});

els.content.addEventListener('click', (event) => {
  if (event.target.matches('[data-check-quiz]')) {
    const moduleId = els.content.dataset.activeModule;
    const questions = quizBank[moduleId] || [];
    els.content.querySelectorAll('.quiz-card').forEach((card, index) => {
      const selected = card.querySelector('input:checked');
      const feedback = card.querySelector('.quiz-feedback');
      if (!selected) {
        feedback.textContent = 'Choose an answer first.';
        feedback.className = 'quiz-feedback warn';
        return;
      }
      const correct = Number(selected.value) === questions[index].answer;
      feedback.textContent = (correct ? 'Correct.' : 'Review this one.') + (questions[index].explanation ? ' ' + questions[index].explanation : '');
      feedback.className = `quiz-feedback ${correct ? 'ok' : 'warn'}`;
    });
    return;
  }

  const completeButton = event.target.closest('[data-complete-module]');
  if (completeButton) {
    completed.add(completeButton.dataset.completeModule);
    completeButton.textContent = 'Module complete';
    completeButton.setAttribute('aria-pressed', 'true');
    saveProgress();
  }
});

window.addEventListener('popstate', () => route({ focusReader: true }));

renderOutline();
renderProgress();
route({ focusReader: false });
