(function () {
  var tabs = document.querySelectorAll("[data-auth-tab]");
  var panels = document.querySelectorAll("[data-auth-panel]");
  if (!tabs.length || !panels.length) return;

  function activate(name) {
    tabs.forEach(function (t) {
      t.classList.toggle("is-active", t.getAttribute("data-auth-tab") === name);
    });
    panels.forEach(function (p) {
      p.classList.toggle("is-active", p.getAttribute("data-auth-panel") === name);
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      activate(t.getAttribute("data-auth-tab"));
    });
  });

  activate("login");
})();
