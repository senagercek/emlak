(function () {
  var toggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  var navActions = document.querySelector(".nav-actions");

  if (!toggle || !navLinks) return;

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
    if (navActions) navActions.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("is-open", !open);
    if (navActions) navActions.classList.toggle("is-open", !open);
    document.body.classList.toggle("nav-open", !open);
  });

  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 720) closeMenu();
  });
})();
