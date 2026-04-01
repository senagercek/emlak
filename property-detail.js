(function () {
  var btn = document.getElementById("detail-fav");
  if (!btn || !window.EmlakFav) return;

  function payload() {
    return {
      id: btn.getAttribute("data-fav-id"),
      title: btn.getAttribute("data-fav-title") || "",
      loc: btn.getAttribute("data-fav-loc") || "",
      price: btn.getAttribute("data-fav-price") || "",
      img: btn.getAttribute("data-fav-img") || "",
      href: btn.getAttribute("data-fav-href") || "property-detail.html"
    };
  }

  function sync() {
    btn.classList.toggle("is-on", EmlakFav.has(payload().id));
  }

  sync();
  btn.addEventListener("click", function () {
    var p = payload();
    var on = EmlakFav.toggle(p);
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
})();
