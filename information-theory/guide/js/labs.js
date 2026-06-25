(function () {
  "use strict";

  function log2(x) { return Math.log(x) / Math.log(2); }
  function fmt(x, digits) {
    if (!isFinite(x)) return "n/a";
    return Number(x).toFixed(digits == null ? 4 : digits);
  }
  function h2(p) {
    if (p <= 0 || p >= 1) return 0;
    return -p * log2(p) - (1 - p) * log2(1 - p);
  }
  function parseNumbers(text) {
    return String(text)
      .split(/[\s,;]+/)
      .map(function (x) { return Number(x.trim()); })
      .filter(function (x) { return isFinite(x) && x > 0; });
  }
  function metric(label, value, note) {
    return '<div class="metric"><div class="metric-label">' + label + '</div>' +
      '<div class="metric-value">' + value + '</div>' +
      (note ? '<div class="metric-note">' + note + '</div>' : '') +
      '</div>';
  }
  function validation(message) {
    return '<div class="metric"><div class="metric-label">Input needed</div>' +
      '<div class="metric-value">Check values</div>' +
      '<div class="metric-note">' + window.escapeHtml(message) + '</div></div>';
  }
  function experimentFrame(scenario, steps) {
    return '<div class="lab-frame">' +
      '<p><strong>Scenario:</strong> ' + window.escapeHtml(scenario) + '</p>' +
      '<h4>Try This</h4>' +
      '<ol>' + steps.map(function (step) { return '<li>' + window.escapeHtml(step) + '</li>'; }).join("") + '</ol>' +
      '<div class="lab-insight"><h4>Read the Result</h4><p>Compare at least two settings. The useful insight is the direction of change, the assumption that caused it, and where the model would stop being trustworthy.</p></div>' +
      '</div>';
  }
  function clampNumber(value, min, max, fallback) {
    var n = Number(value);
    if (!isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function enhanceEntropy(host) {
    var values = host.getAttribute("data-values") || "0.5, 0.25, 0.125, 0.125";
    host.innerHTML = experimentFrame(
      "A source emits symbols with uneven frequencies, and you need to estimate the minimum average number of bits per symbol.",
      [
        "Start with the default distribution and read entropy, perplexity, and redundancy together.",
        "Make the weights more uniform and watch entropy approach its maximum.",
        "Make one symbol dominate and explain why the source becomes easier to compress."
      ]
    ) + '<div class="calc-grid">' +
      '<div><div class="field"><label>Weights or probabilities</label>' +
      '<textarea data-input spellcheck="false">' + values + '</textarea></div>' +
      '<p class="objective">Enter positive numbers. The lab normalizes them into probabilities.</p></div>' +
      '<div><div class="result-grid" data-results></div><div class="bar-list" data-bars></div></div>' +
      '</div>';
    var input = host.querySelector("[data-input]");
    var results = host.querySelector("[data-results]");
    var bars = host.querySelector("[data-bars]");
    function update() {
      var raw = parseNumbers(input.value);
      if (raw.length < 2) {
        results.innerHTML = validation("Enter at least two positive weights or probabilities.");
        bars.innerHTML = "";
        return;
      }
      var sum = raw.reduce(function (a, b) { return a + b; }, 0);
      var ps = raw.map(function (x) { return x / sum; });
      var H = ps.reduce(function (acc, p) { return acc - p * log2(p); }, 0);
      var maxH = ps.length ? log2(ps.length) : 0;
      var perplexity = Math.pow(2, H);
      var redundancy = maxH ? (1 - H / maxH) : 0;
      results.innerHTML =
        metric("Entropy", fmt(H), "bits per symbol") +
        metric("Perplexity", fmt(perplexity, 2), "effective choices") +
        metric("Max entropy", fmt(maxH), "uniform over " + ps.length) +
        metric("Redundancy", fmt(redundancy * 100, 1) + "%", "relative to uniform");
      bars.innerHTML = ps.map(function (p, i) {
        return '<div class="bar-row"><span>x' + (i + 1) + '</span><span class="bar-track"><span class="bar-fill" style="width:' + Math.max(2, p * 100) + '%"></span></span><span>' + fmt(p, 3) + '</span></div>';
      }).join("");
    }
    input.addEventListener("input", update);
    update();
  }

  function enhanceChannel(host) {
    var id = "bsc-p-" + Math.random().toString(36).slice(2);
    var initial = Number(host.getAttribute("data-p") || "0.1");
    host.innerHTML = experimentFrame(
      "A binary communication link flips bits, and you need to decide how much reliable information can still pass through it.",
      [
        "Move p from 0 toward 0.5 and watch capacity fall.",
        "Find a p where capacity is still high enough for a practical code rate.",
        "Explain why p = 0.5 destroys the signal even though bits are still arriving."
      ]
    ) + '<div class="calc-grid">' +
      '<div><div class="field"><label for="' + id + '-range">Bit flip probability p</label>' +
      '<input id="' + id + '-range" data-range type="range" min="0" max="0.5" step="0.001" value="' + initial + '">' +
      '<label for="' + id + '-number">Exact p value</label>' +
      '<input id="' + id + '-number" data-number type="number" min="0" max="0.5" step="0.001" value="' + initial + '"></div>' +
      '<p class="objective">Binary symmetric channel capacity: C = 1 - h2(p).</p></div>' +
      '<div class="result-grid" data-results></div></div>';
    var range = host.querySelector("[data-range]");
    var number = host.querySelector("[data-number]");
    var results = host.querySelector("[data-results]");
    function update(source) {
      var p = clampNumber(source.value, 0, 0.5, 0);
      range.value = p;
      number.value = p;
      var noise = h2(p);
      var cap = 1 - noise;
      results.innerHTML =
        metric("Noise entropy", fmt(noise), "h2(p) bits") +
        metric("Capacity", fmt(cap), "bits per channel use") +
        metric("Reliable rate", fmt(cap * 100, 1) + "%", "of raw bit rate") +
        metric("Interpretation", p === 0.5 ? "pure noise" : (p === 0 ? "perfect" : "usable"), "lower p leaves more signal");
    }
    range.addEventListener("input", function () { update(range); });
    number.addEventListener("input", function () { update(number); });
    update(number);
  }

  function huffmanLengths(weights) {
    var nodes = weights.map(function (w, i) { return { w: w, ids: [i] }; });
    var lengths = weights.map(function () { return 0; });
    if (nodes.length === 1) return [1];
    while (nodes.length > 1) {
      nodes.sort(function (a, b) { return a.w - b.w; });
      var a = nodes.shift();
      var b = nodes.shift();
      a.ids.concat(b.ids).forEach(function (id) { lengths[id] += 1; });
      nodes.push({ w: a.w + b.w, ids: a.ids.concat(b.ids) });
    }
    return lengths;
  }

  function enhanceHuffman(host) {
    var values = host.getAttribute("data-values") || "A:45\nB:13\nC:12\nD:16\nE:9\nF:5";
    host.innerHTML = experimentFrame(
      "A file contains repeated symbols, and you are designing a prefix code that gives short codes to frequent symbols.",
      [
        "Compare entropy lower bound with Huffman average length.",
        "Make the distribution more skewed and watch common symbols receive shorter code lengths.",
        "Try nearly equal weights and notice why there is less compression advantage."
      ]
    ) + '<div class="calc-grid">' +
      '<div><div class="field"><label>Symbol weights</label><textarea data-input spellcheck="false">' + values + '</textarea></div>' +
      '<p class="objective">Use one symbol per line as <code>symbol:weight</code>. We report code lengths, not a canonical bit assignment.</p></div>' +
      '<div><div class="result-grid" data-results></div><div data-table></div></div>' +
      '</div>';
    var input = host.querySelector("[data-input]");
    var results = host.querySelector("[data-results]");
    var table = host.querySelector("[data-table]");
    function parse() {
      return input.value.split(/\n+/).map(function (line, idx) {
        var parts = line.split(":");
        var symbol = (parts[0] || ("x" + (idx + 1))).trim();
        var weight = Number((parts[1] || "").trim());
        return symbol && isFinite(weight) && weight > 0 ? { symbol: symbol, weight: weight } : null;
      }).filter(Boolean);
    }
    function update() {
      var rows = parse();
      if (rows.length < 2) {
        results.innerHTML = validation("Enter at least two lines in the form symbol:weight.");
        table.innerHTML = "";
        return;
      }
      var total = rows.reduce(function (a, r) { return a + r.weight; }, 0);
      var ps = rows.map(function (r) { return r.weight / total; });
      var lengths = huffmanLengths(rows.map(function (r) { return r.weight; }));
      var H = ps.reduce(function (acc, p) { return acc - p * log2(p); }, 0);
      var L = ps.reduce(function (acc, p, i) { return acc + p * lengths[i]; }, 0);
      results.innerHTML =
        metric("Entropy lower bound", fmt(H), "bits per symbol") +
        metric("Huffman average", fmt(L), "bits per symbol") +
        metric("Overhead", fmt(L - H), "bits over entropy") +
        metric("Efficiency", fmt(H / L * 100, 1) + "%", "entropy / average length");
      table.innerHTML = '<table><thead><tr><th>Symbol</th><th>p</th><th>Length</th><th>Contribution</th></tr></thead><tbody>' +
        rows.map(function (r, i) {
          return '<tr><td><code>' + window.escapeHtml(r.symbol) + '</code></td><td>' + fmt(ps[i], 4) + '</td><td>' + lengths[i] + '</td><td>' + fmt(ps[i] * lengths[i], 4) + '</td></tr>';
        }).join("") + '</tbody></table>';
    }
    input.addEventListener("input", update);
    update();
  }

  function enhanceBayes(host) {
    var prior = Number(host.getAttribute("data-prior") || "0.01");
    var hit = Number(host.getAttribute("data-hit") || "0.95");
    var falseAlarm = Number(host.getAttribute("data-false") || "0.05");
    host.innerHTML = experimentFrame(
      "A classifier or medical test reports positive evidence, and you need to separate signal strength from base rates.",
      [
        "Start with a rare prior and observe how false alarms limit the posterior.",
        "Increase sensitivity and then lower false alarms to compare which matters more.",
        "Raise the prior and explain why the same evidence carries a different meaning."
      ]
    ) + '<div class="calc-grid">' +
      '<div>' +
      '<div class="field"><label>Prior P(H)</label><input data-prior type="number" min="0.0001" max="0.9999" step="0.0001" value="' + prior + '"></div>' +
      '<div class="field"><label>Sensitivity P(E|H)</label><input data-hit type="number" min="0.0001" max="0.9999" step="0.0001" value="' + hit + '"></div>' +
      '<div class="field"><label>False alarm P(E|not H)</label><input data-false type="number" min="0.0001" max="0.9999" step="0.0001" value="' + falseAlarm + '"></div>' +
      '</div><div class="result-grid" data-results></div></div>';
    var inputs = Array.prototype.slice.call(host.querySelectorAll("input"));
    var results = host.querySelector("[data-results]");
    function update() {
      var pH = clampNumber(host.querySelector("[data-prior]").value, 0.0001, 0.9999, prior);
      var pEH = clampNumber(host.querySelector("[data-hit]").value, 0.0001, 0.9999, hit);
      var pEnH = clampNumber(host.querySelector("[data-false]").value, 0.0001, 0.9999, falseAlarm);
      var evidence = pH * pEH + (1 - pH) * pEnH;
      var post = pH * pEH / evidence;
      var gain = log2(post / pH);
      results.innerHTML =
        metric("Posterior P(H|E)", fmt(post * 100, 2) + "%", "after seeing evidence") +
        metric("Evidence P(E)", fmt(evidence * 100, 2) + "%", "base-rate adjusted") +
        metric("Information gain", fmt(gain), "bits for H") +
        metric("Likelihood ratio", fmt(pEH / pEnH, 2) + "x", "evidence strength");
    }
    inputs.forEach(function (input) { input.addEventListener("input", update); });
    update();
  }

  function enhance(container) {
    container.querySelectorAll(".entropy-lab:not([data-enhanced])").forEach(function (host) {
      host.setAttribute("data-enhanced", "1");
      enhanceEntropy(host);
    });
    container.querySelectorAll(".channel-lab:not([data-enhanced])").forEach(function (host) {
      host.setAttribute("data-enhanced", "1");
      enhanceChannel(host);
    });
    container.querySelectorAll(".huffman-lab:not([data-enhanced])").forEach(function (host) {
      host.setAttribute("data-enhanced", "1");
      enhanceHuffman(host);
    });
    container.querySelectorAll(".bayes-lab:not([data-enhanced])").forEach(function (host) {
      host.setAttribute("data-enhanced", "1");
      enhanceBayes(host);
    });
  }

  window.ITLabs = { enhance: enhance };
})();
