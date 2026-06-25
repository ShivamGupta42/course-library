(function () {
  "use strict";

  var LETTERS = ["A", "B", "C", "D", "E", "F"];
  var PREFIX = "it_quiz_";

  function key(id) { return PREFIX + id; }
  function load(id) {
    try { return JSON.parse(localStorage.getItem(key(id)) || "null"); } catch (e) { return null; }
  }
  function save(id, value) {
    try { localStorage.setItem(key(id), JSON.stringify(value)); } catch (e) {}
  }
  function clear(id) {
    try { localStorage.removeItem(key(id)); } catch (e) {}
  }

  function enhance(container) {
    container.querySelectorAll(".quiz:not([data-enhanced])").forEach(function (quiz, seq) {
      quiz.setAttribute("data-enhanced", "1");
      var id = quiz.getAttribute("data-quiz-id") || ("auto-" + seq);
      var optionEls = Array.prototype.slice.call(quiz.querySelectorAll(".quiz-options > li"));
      if (!optionEls.length) return;
      var options = optionEls.map(function (li) {
        return { html: li.innerHTML, correct: li.getAttribute("data-correct") === "true" };
      });
      var correctIndex = options.findIndex(function (o) { return o.correct; });
      var explanation = quiz.querySelector(".quiz-explain");
      var explanationHtml = explanation ? explanation.innerHTML : "";
      if (explanation) explanation.hidden = true;

      var list = quiz.querySelector(".quiz-options");
      list.innerHTML = "";
      var buttons = options.map(function (opt, idx) {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.innerHTML = '<span class="opt-key">' + (LETTERS[idx] || String(idx + 1)) + '</span>' +
          '<span class="opt-text">' + opt.html + '</span>' +
          '<span class="opt-mark" aria-hidden="true"></span>';
        btn.addEventListener("click", function () { choose(idx); });
        li.appendChild(btn);
        list.appendChild(li);
        return btn;
      });

      var feedback = document.createElement("div");
      feedback.className = "quiz-feedback";
      feedback.setAttribute("role", "status");
      feedback.hidden = true;
      quiz.appendChild(feedback);

      function reveal(idx) {
        buttons.forEach(function (btn, i) {
          var mark = btn.querySelector(".opt-mark");
          btn.disabled = true;
          if (i === correctIndex) {
            btn.classList.add("correct");
            if (mark) mark.textContent = "OK";
          } else if (i === idx) {
            btn.classList.add("incorrect");
            if (mark) mark.textContent = "X";
          }
        });
        var ok = idx === correctIndex;
        feedback.hidden = false;
        feedback.innerHTML = '<strong>' + (ok ? "Correct." : "Not quite.") + '</strong> ' +
          explanationHtml + ' <button type="button" class="link-btn quiz-retry">Try again</button>';
        feedback.querySelector(".quiz-retry").addEventListener("click", function () {
          clear(id);
          buttons.forEach(function (btn) {
            btn.disabled = false;
            btn.classList.remove("correct", "incorrect");
            var mark = btn.querySelector(".opt-mark");
            if (mark) mark.textContent = "";
          });
          feedback.hidden = true;
        });
      }

      function choose(idx) {
        save(id, { chosen: idx, correct: idx === correctIndex });
        reveal(idx);
      }

      var prior = load(id);
      if (prior && typeof prior.chosen === "number") reveal(prior.chosen);
    });
  }

  window.ITQuiz = { enhance: enhance };
})();
