(function () {
  "use strict";

  var TERMS = {
    "bit": "The unit of information from one ideal binary question. A fair coin flip has one bit of entropy.",
    "surprise": "The information content of an outcome: -log2 p(x). Rare outcomes carry more surprise.",
    "entropy": "Expected surprise: H(X) = -sum p(x) log2 p(x). It measures average uncertainty in bits.",
    "perplexity": "The effective number of equally likely choices: 2^H for entropy measured in bits.",
    "redundancy": "Predictable structure that makes a source compressible below a naive fixed-width code.",
    "joint entropy": "The uncertainty in a pair or collection of random variables, written H(X,Y).",
    "conditional entropy": "The uncertainty left in X after observing Y, written H(X|Y).",
    "chain rule": "The identity H(X,Y) = H(X) + H(Y|X), and its multi-variable generalization.",
    "mutual information": "The uncertainty reduction from observing another variable: I(X;Y) = H(X) - H(X|Y).",
    "independence": "Two variables are independent when learning one does not change the distribution of the other.",
    "kl divergence": "Relative entropy D_KL(p||q), the extra expected code length when q is used for data from p.",
    "cross-entropy": "Expected code length or log loss when a model distribution q encodes data from p.",
    "typical set": "The high-probability set of length-n sequences whose per-symbol surprise is close to entropy.",
    "source coding": "The task of representing messages from a source with as few bits as possible.",
    "prefix code": "A code where no codeword is the prefix of another, enabling instant unique decoding.",
    "huffman coding": "A greedy algorithm that produces an optimal symbol-by-symbol prefix code for known probabilities.",
    "arithmetic coding": "A coding method that represents an entire sequence as an interval and can approach entropy closely.",
    "channel": "A probabilistic mapping from inputs to outputs, used to model noise and communication.",
    "binary symmetric channel": "A channel that flips each transmitted bit with probability p.",
    "channel capacity": "The highest reliable communication rate through a channel, measured in bits per channel use.",
    "hamming distance": "The number of positions where two strings differ.",
    "error-correcting code": "A code that adds structured redundancy so a receiver can detect or correct corrupted messages.",
    "data processing inequality": "Processing cannot increase information about the original source: if X -> Y -> Z, then I(X;Z) <= I(X;Y).",
    "fano inequality": "A lower bound connecting classification error to remaining conditional entropy.",
    "maximum entropy": "A principle for choosing the least-committed distribution subject to known constraints.",
    "bayes update": "Combining a prior and likelihood to obtain a posterior distribution.",
    "posterior": "The updated probability of a hypothesis after observing evidence.",
    "sufficient statistic": "A statistic that preserves all information in the data about a parameter.",
    "information bottleneck": "The trade-off of compressing X while preserving information about a relevant variable Y.",
    "elbo": "Evidence lower bound, a variational objective containing an expected fit term and a KL regularizer.",
    "awgn": "Additive white Gaussian noise, a standard continuous channel model.",
    "directed information": "An information measure for causal or feedback settings where timing matters.",
  };

  var DISPLAY = {
    "kl divergence": "KL Divergence",
    "data processing inequality": "Data Processing Inequality",
    "fano inequality": "Fano Inequality",
    "bayes update": "Bayes Update",
    "information bottleneck": "Information Bottleneck",
    "elbo": "ELBO",
    "awgn": "AWGN",
  };

  function norm(s) { return String(s).trim().toLowerCase(); }
  function displayName(name) {
    var key = norm(name);
    if (DISPLAY[key]) return DISPLAY[key];
    return key.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }
  function lookup(name) { return TERMS[norm(name)] || null; }

  var activePop = null;

  function hidePop() {
    if (activePop) {
      activePop.remove();
      activePop = null;
    }
  }

  function showPop(termEl) {
    hidePop();
    var name = termEl.getAttribute("data-term") || termEl.textContent;
    var def = lookup(name);
    if (!def) return;
    var pop = document.createElement("div");
    pop.className = "term-pop";
    pop.id = "term-pop-live";
    pop.setAttribute("role", "tooltip");
    pop.innerHTML = '<span class="term-pop-name">' + window.escapeHtml(displayName(name)) + "</span>" + window.escapeHtml(def);
    document.body.appendChild(pop);
    var rect = termEl.getBoundingClientRect();
    var left = Math.min(rect.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12);
    pop.style.left = Math.max(8, left) + "px";
    pop.style.top = rect.bottom + window.scrollY + 8 + "px";
    activePop = pop;
  }

  function enhanceTerms(container) {
    container.querySelectorAll(".term:not([data-enhanced])").forEach(function (termEl) {
      var name = termEl.getAttribute("data-term") || termEl.textContent;
      if (!lookup(name)) return;
      termEl.setAttribute("data-enhanced", "1");
      termEl.setAttribute("tabindex", "0");
      termEl.addEventListener("mouseenter", function () { showPop(termEl); });
      termEl.addEventListener("mouseleave", hidePop);
      termEl.addEventListener("focus", function () { showPop(termEl); });
      termEl.addEventListener("blur", hidePop);
      termEl.addEventListener("keydown", function (e) { if (e.key === "Escape") hidePop(); });
    });
  }

  function enhanceGlossary(container) {
    container.querySelectorAll("[data-glossary]:not([data-enhanced])").forEach(function (host) {
      host.setAttribute("data-enhanced", "1");
      var search = document.createElement("input");
      search.type = "search";
      search.className = "glossary-search";
      search.placeholder = "Search the glossary";
      search.setAttribute("aria-label", "Search the glossary");

      var list = document.createElement("dl");
      list.className = "glossary-list";
      Object.keys(TERMS).sort().forEach(function (key) {
        var entry = document.createElement("div");
        entry.className = "glossary-entry";
        entry.setAttribute("data-key", key + " " + TERMS[key].toLowerCase());
        entry.innerHTML = "<dt>" + window.escapeHtml(displayName(key)) + "</dt><dd>" + window.escapeHtml(TERMS[key]) + "</dd>";
        list.appendChild(entry);
      });

      var empty = document.createElement("p");
      empty.className = "glossary-empty";
      empty.hidden = true;
      empty.textContent = "No terms match.";

      search.addEventListener("input", function () {
        var q = norm(search.value);
        var shown = 0;
        list.querySelectorAll(".glossary-entry").forEach(function (entry) {
          var ok = !q || entry.getAttribute("data-key").indexOf(q) !== -1;
          entry.hidden = !ok;
          if (ok) shown++;
        });
        empty.hidden = shown !== 0;
      });

      host.appendChild(search);
      host.appendChild(list);
      host.appendChild(empty);
    });
  }

  function enhance(container) {
    enhanceTerms(container);
    enhanceGlossary(container);
  }

  window.ITGlossary = { enhance: enhance };
})();
