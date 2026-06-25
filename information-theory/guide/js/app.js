(function () {
  "use strict";

  var MANIFEST = window.GUIDE_MANIFEST || [];
  var COURSES = window.GUIDE_COURSES || [];
  var STORE_KEY = "it_guide_v1";
  var THEME_KEY = "it_guide_theme";

  function el(id) { return document.getElementById(id); }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
  window.escapeHtml = window.escapeHtml || escapeHtml;

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var state = raw ? JSON.parse(raw) : {};
      return {
        completed: Array.isArray(state.completed) ? state.completed : [],
        visited: Array.isArray(state.visited) ? state.visited : [],
        last: state.last || null,
      };
    } catch (e) {
      return { completed: [], visited: [], last: null };
    }
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = loadState();

  function moduleById(id) { return MANIFEST.find(function (m) { return m.id === id; }); }
  function indexById(id) { return MANIFEST.findIndex(function (m) { return m.id === id; }); }
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    var btn = el("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme");
        var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        var effective = current === "auto" ? (prefersDark ? "dark" : "light") : current;
        var next = effective === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      });
    }
  }

  function initFileBanner() {
    if (location.protocol === "file:") {
      var banner = el("file-banner");
      if (banner) banner.hidden = false;
    }
  }

  function buildSidebar() {
    var nav = el("module-nav");
    if (!nav) return;
    var html = '<a class="nav-item nav-home" href="#/" data-home><span class="nav-num" aria-hidden="true">0</span><span class="nav-text">Home & dashboard</span></a>';

    COURSES.forEach(function (course) {
      var listId = "navlist-" + course.id;
      var items = course.modules.map(function (m) {
        return '<a class="nav-item" href="#/' + m.id + '" data-nav="' + m.id + '" data-course="' + course.id + '">' +
          '<span class="nav-num" aria-hidden="true">' + m.num + '</span>' +
          '<span class="nav-text">' + escapeHtml(m.title) +
          '<br><span class="nav-mins">~' + m.minutes + ' min' + (m.labs ? ' - labs' : '') + '</span></span>' +
          '<span class="nav-check" aria-hidden="true"></span>' +
          '</a>';
      }).join("");
      html += '<div class="nav-course is-collapsed" data-course="' + course.id + '">' +
        '<button type="button" class="nav-course-toggle" aria-expanded="false" aria-controls="' + listId + '">' +
        '<span class="nav-course-caret" aria-hidden="true"></span>' +
        '<span class="nav-level">' + escapeHtml(course.level) + '</span>' +
        '<span class="nav-course-name">' + escapeHtml(course.title) + '</span>' +
        '<span class="nav-course-count" data-course-count="' + course.id + '"></span>' +
        '</button>' +
        '<div class="nav-course-list" id="' + listId + '">' + items + '</div>' +
        '</div>';
    });
    nav.innerHTML = html;
    nav.querySelectorAll(".nav-course-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var wrap = btn.closest(".nav-course");
        var expand = wrap.classList.contains("is-collapsed");
        setCourseExpanded(wrap.getAttribute("data-course"), expand);
      });
    });
  }

  function setCourseExpanded(courseId, expanded) {
    var wrap = document.querySelector('.nav-course[data-course="' + courseId + '"]');
    if (!wrap) return;
    wrap.classList.toggle("is-collapsed", !expanded);
    var btn = wrap.querySelector(".nav-course-toggle");
    if (btn) btn.setAttribute("aria-expanded", String(!!expanded));
  }

  function syncTrackNav(activeCourseId) {
    COURSES.forEach(function (course) {
      setCourseExpanded(course.id, course.id === activeCourseId);
    });
  }

  function refreshProgressUI() {
    var total = MANIFEST.length;
    var done = state.completed.length;
    var count = el("progress-count");
    if (count) count.textContent = done + " / " + total;
    var bar = el("progress-bar");
    if (bar) bar.style.width = total ? Math.round(done * 100 / total) + "%" : "0%";

    document.querySelectorAll(".nav-item[data-nav]").forEach(function (item) {
      var id = item.getAttribute("data-nav");
      var complete = state.completed.indexOf(id) !== -1;
      item.classList.toggle("is-complete", complete);
      var check = item.querySelector(".nav-check");
      if (check) check.textContent = complete ? "OK" : "";
    });

    COURSES.forEach(function (course) {
      var cDone = course.modules.filter(function (m) {
        return state.completed.indexOf(m.id) !== -1;
      }).length;
      var node = document.querySelector('[data-course-count="' + course.id + '"]');
      if (node) node.textContent = cDone + "/" + course.modules.length;
    });
  }

  function currentRoute() {
    return location.hash.replace(/^#\/?/, "");
  }

  function setActiveNav(id) {
    document.querySelectorAll(".nav-item").forEach(function (a) { a.removeAttribute("aria-current"); });
    var active = id ? document.querySelector('.nav-item[data-nav="' + id + '"]') : document.querySelector(".nav-item[data-home]");
    if (active) active.setAttribute("aria-current", "page");
  }

  function render() {
    var id = currentRoute();
    closeSidebar();
    if (!id) return renderHome();
    var mod = moduleById(id);
    if (!mod) return renderHome();
    renderModule(mod);
  }

  function renderHome() {
    var content = el("content");
    var tpl = el("home-template");
    content.innerHTML = "";
    content.appendChild(tpl.content.cloneNode(true));
    document.title = "Information Theory: First Principles to Practice";
    setActiveNav(null);

    var last = state.last && moduleById(state.last);
    var activeCourseId = last ? last.course : (COURSES[0] && COURSES[0].id);
    syncTrackNav(activeCourseId);

    var host = el("home-courses");
    renderCourseMap();
    if (host) {
      var tabs = COURSES.map(function (course) {
        var done = course.modules.filter(function (m) { return state.completed.indexOf(m.id) !== -1; }).length;
        var on = course.id === activeCourseId;
        return '<button type="button" role="tab" class="home-tab" id="hometab-' + course.id + '" data-track="' + course.id + '"' +
          ' aria-controls="homepanel-' + course.id + '" aria-selected="' + (on ? "true" : "false") + '" tabindex="' + (on ? "0" : "-1") + '">' +
          '<span class="home-tab-label">' + escapeHtml(course.level) + '</span>' +
          '<span class="home-tab-count">' + done + "/" + course.modules.length + '</span>' +
          '</button>';
      }).join("");
      var panels = COURSES.map(function (course) {
        var done = course.modules.filter(function (m) { return state.completed.indexOf(m.id) !== -1; }).length;
        var cards = course.modules.map(function (m) {
          var complete = state.completed.indexOf(m.id) !== -1;
          return '<a class="home-card' + (complete ? ' is-complete' : '') + '" href="#/' + m.id + '">' +
            '<div class="home-card-top"><span class="home-card-num">' + (complete ? "OK" : m.num) + '</span>' +
            '<span class="home-card-title">' + escapeHtml(m.title) + '</span></div>' +
            '<div class="home-card-summary">' + escapeHtml(m.summary) + '</div>' +
            '<div class="home-card-foot"><span>~' + m.minutes + ' min</span>' + (m.labs ? '<span class="tag tag-lab">Lab</span>' : '<span class="tag tag-reading">Reading</span>') + '</div>' +
            '</a>';
        }).join("");
        return '<section class="home-course" id="homepanel-' + course.id + '" role="tabpanel" aria-labelledby="hometab-' + course.id + '" data-panel="' + course.id + '"' + (course.id === activeCourseId ? "" : " hidden") + '>' +
          '<div class="home-course-head"><span class="course-badge">' + escapeHtml(course.level) + '</span>' +
          '<h2 class="home-course-title">' + escapeHtml(course.title) + '</h2>' +
          '<span class="home-course-progress">' + done + " / " + course.modules.length + ' done</span></div>' +
          '<p class="home-course-blurb">' + escapeHtml(course.blurb) + '</p>' +
          '<div class="home-grid">' + cards + '</div>' +
          '</section>';
      }).join("");
      host.innerHTML = '<div class="home-tabs" role="tablist" aria-label="Choose a learning track">' + tabs + '</div>' + panels;
      wireHomeTabs(host);
    }

    var resume = el("home-resume");
    if (resume && last) {
      resume.hidden = false;
      resume.href = "#/" + last.id;
      resume.textContent = "Resume: " + last.title;
    }
    enhance(content);
    refreshProgressUI();
    content.focus({ preventScroll: true });
  }

  function renderCourseMap() {
    var host = el("home-course-map");
    if (!host) return;
    host.innerHTML = COURSES.map(function (course, index) {
      var first = course.modules[0];
      var last = course.modules[course.modules.length - 1];
      var labs = course.modules.filter(function (m) { return m.labs; }).length;
      return '<article class="map-track">' +
        '<div class="map-step" aria-hidden="true">' + (index + 1) + '</div>' +
        '<div><h3>' + escapeHtml(course.title) + '</h3>' +
        '<p>' + escapeHtml(first.title) + ' -> ' + escapeHtml(last.title) + '</p>' +
        '<div class="map-tags"><span>' + course.modules.length + ' modules</span><span>' + labs + ' labs</span><span>' + escapeHtml(course.level) + '</span></div>' +
        '</div></article>';
    }).join("");
  }

  function wireHomeTabs(host) {
    var tabs = Array.prototype.slice.call(host.querySelectorAll(".home-tab"));
    function activate(tab, focus) {
      var id = tab.getAttribute("data-track");
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.setAttribute("tabindex", on ? "0" : "-1");
      });
      host.querySelectorAll("[data-panel]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-panel") !== id;
      });
      syncTrackNav(id);
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        var nextIndex = index;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });
  }

  function renderModule(mod) {
    var content = el("content");
    content.innerHTML = '<p class="module-loading">Loading module...</p>';
    setActiveNav(mod.id);
    syncTrackNav(mod.course);
    state.last = mod.id;
    if (state.visited.indexOf(mod.id) === -1) state.visited.push(mod.id);
    saveState();
    refreshProgressUI();

    fetch("content/" + mod.file)
      .then(function (res) {
        if (!res.ok) throw new Error("Could not load " + mod.file);
        return res.text();
      })
      .then(function (html) {
        content.innerHTML = html + moduleFooter(mod);
        document.title = mod.title + " - Information Theory";
        enhance(content);
        content.focus({ preventScroll: true });
      })
      .catch(function (err) {
        content.innerHTML = '<div class="error-box"><h1 id="main-heading">Module failed to load</h1><p>' + escapeHtml(err.message) + '</p></div>';
      });
  }

  function moduleFooter(mod) {
    var idx = indexById(mod.id);
    var prev = MANIFEST[idx - 1];
    var next = MANIFEST[idx + 1];
    var complete = state.completed.indexOf(mod.id) !== -1;
    return '<footer class="module-footer">' +
      '<button class="btn btn-primary" type="button" data-complete="' + mod.id + '">' + (complete ? "Module complete" : "Mark module complete") + '</button>' +
      '<div class="pager">' +
      (prev ? '<a class="btn" href="#/' + prev.id + '">Previous</a>' : '<a class="btn" href="#/">Home</a>') +
      (next ? '<a class="btn" href="#/' + next.id + '">Next</a>' : '<a class="btn" href="#/">Back to dashboard</a>') +
      '</div></footer>';
  }

  function enhance(container) {
    enhanceTabs(container);
    enhanceCopy(container);
    enhanceComplete(container);
    if (window.ITQuiz) window.ITQuiz.enhance(container);
    if (window.ITGlossary) window.ITGlossary.enhance(container);
    if (window.ITLabs) window.ITLabs.enhance(container);
  }

  function enhanceComplete(container) {
    container.querySelectorAll("[data-complete]:not([data-enhanced])").forEach(function (btn) {
      btn.setAttribute("data-enhanced", "1");
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-complete");
        if (state.completed.indexOf(id) === -1) state.completed.push(id);
        btn.textContent = "Module complete";
        saveState();
        refreshProgressUI();
      });
    });
  }

  function enhanceCopy(container) {
    container.querySelectorAll("pre:not([data-enhanced])").forEach(function (pre) {
      pre.setAttribute("data-enhanced", "1");
      var wrap = document.createElement("div");
      wrap.className = "copy-wrap";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var text = pre.innerText;
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy"; }, 1200);
        }).catch(function () {
          btn.textContent = "Select";
        });
      });
      wrap.appendChild(btn);
    });
  }

  function enhanceTabs(container) {
    container.querySelectorAll(".tabs:not([data-enhanced])").forEach(function (tabs) {
      tabs.setAttribute("data-enhanced", "1");
      var panels = Array.prototype.slice.call(tabs.querySelectorAll(".tab"));
      if (!panels.length) return;
      var list = document.createElement("div");
      list.className = "tab-list";
      list.setAttribute("role", "tablist");
      panels.forEach(function (panel, i) {
        var label = panel.getAttribute("data-label") || "Tab " + (i + 1);
        panel.classList.add("tab-panel");
        panel.hidden = i !== 0;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn";
        btn.textContent = label;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(i === 0));
        btn.addEventListener("click", function () {
          panels.forEach(function (p) { p.hidden = p !== panel; });
          list.querySelectorAll(".tab-btn").forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
        });
        list.appendChild(btn);
      });
      tabs.insertBefore(list, tabs.firstChild);
    });
  }

  function openSidebar() {
    document.body.classList.add("sidebar-open");
    var scrim = el("sidebar-scrim");
    if (scrim) scrim.hidden = false;
    var btn = el("sidebar-toggle");
    if (btn) btn.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    document.body.classList.remove("sidebar-open");
    var scrim = el("sidebar-scrim");
    if (scrim) scrim.hidden = true;
    var btn = el("sidebar-toggle");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function initSidebar() {
    var btn = el("sidebar-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        if (document.body.classList.contains("sidebar-open")) closeSidebar();
        else openSidebar();
      });
    }
    var scrim = el("sidebar-scrim");
    if (scrim) scrim.addEventListener("click", closeSidebar);
  }

  function initReset() {
    var btn = el("reset-progress");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!confirm("Reset all local progress for this guide?")) return;
      state = { completed: [], visited: [], last: null };
      saveState();
      refreshProgressUI();
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initFileBanner();
    buildSidebar();
    initSidebar();
    initReset();
    refreshProgressUI();
    window.addEventListener("hashchange", render);
    render();
  });
})();
