(function () {
  var stack = document.getElementById("listing-stack");
  var sort = document.getElementById("listing-sort");
  if (!stack || !sort) return;

  function parsePrice(text) {
    var n = parseInt(String(text).replace(/[^\d]/g, ""), 10);
    return isNaN(n) ? 0 : n;
  }

  sort.addEventListener("change", function () {
    var cards = Array.prototype.slice.call(stack.querySelectorAll("[data-listing-card]"));
    var mode = sort.value;
    cards.sort(function (a, b) {
      if (mode === "new") {
        return parseInt(b.dataset.ts || "0", 10) - parseInt(a.dataset.ts || "0", 10);
      }
      var pa = parsePrice(a.dataset.price);
      var pb = parsePrice(b.dataset.price);
      if (mode === "price-asc") return pa - pb;
      if (mode === "price-desc") return pb - pa;
      return 0;
    });
    cards.forEach(function (c) {
      stack.appendChild(c);
    });
  });

  document.querySelectorAll("[data-segment]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var g = btn.closest(".filter-group");
      if (!g) return;
      g.querySelectorAll("[data-segment]").forEach(function (b) {
        b.classList.remove("is-selected");
      });
      btn.classList.add("is-selected");
    });
  });

  function syncFavButtons() {
    if (!window.EmlakFav) return;
    document.querySelectorAll("[data-fav-btn]").forEach(function (btn) {
      var id = btn.getAttribute("data-fav-id");
      btn.classList.toggle("is-on", EmlakFav.has(id));
    });
  }

  document.querySelectorAll("[data-fav-btn]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!window.EmlakFav) return;
      var id = btn.getAttribute("data-fav-id");
      var card = btn.closest("[data-listing-card]");
      var on = EmlakFav.toggle({
        id: id,
        title: card ? card.getAttribute("data-title") : "",
        loc: card ? card.getAttribute("data-loc") : "",
        price: card ? card.getAttribute("data-price-label") : "",
        img: card ? card.getAttribute("data-img") : "",
        href: card ? card.getAttribute("data-href") : "property-detail.html"
      });
      btn.classList.toggle("is-on", on);
    });
  });

  syncFavButtons();
})();
