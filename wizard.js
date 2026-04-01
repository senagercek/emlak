(function () {
  var root = document.querySelector("[data-wizard-root]");
  var panels = document.querySelectorAll("[data-wizard-panel]");
  var dots = document.querySelectorAll("[data-wizard-dot]");
  var bar = document.querySelector("[data-wizard-bar-fill]");
  if (!root || !panels.length) return;

  var step = 0;
  var total = panels.length;

  function go(n) {
    step = Math.max(0, Math.min(total - 1, n));
    panels.forEach(function (p, i) {
      p.classList.toggle("is-active", i === step);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle("is-current", i === step);
      d.classList.toggle("is-done", i < step);
    });
    if (bar) bar.style.width = ((step + 1) / total) * 100 + "%";
    root.querySelectorAll("[data-wizard-next]").forEach(function (btn) {
      btn.textContent = step === total - 1 ? "Yayınla" : "İleri";
    });
    root.querySelectorAll("[data-wizard-prev]").forEach(function (btn) {
      btn.hidden = step === 0;
    });
  }

  root.addEventListener("click", function (e) {
    var nextEl = e.target.closest("[data-wizard-next]");
    var prevEl = e.target.closest("[data-wizard-prev]");
    if (nextEl) {
      if (step === total - 1) {
        alert("Önizleme: Yayınlama backend olmadan simüle edildi.");
        return;
      }
      go(step + 1);
    }
    if (prevEl) go(step - 1);
  });

  go(0);
})();
