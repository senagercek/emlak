(function () {
  var grid = document.getElementById("favorites-grid");
  var empty = document.getElementById("favorites-empty");
  if (!grid || !empty || !window.EmlakFav) return;

  function escapeHtml(s) {
    var d = document.createElement("div");
    d.textContent = s == null ? "" : String(s);
    return d.innerHTML;
  }

  function escapeAttr(s) {
    return String(s == null ? "" : s).replace(/"/g, "&quot;");
  }

  function render() {
    var items = EmlakFav.getAll();
    grid.innerHTML = "";
    if (!items.length) {
      grid.hidden = true;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    grid.hidden = false;
    items.forEach(function (it) {
      var card = document.createElement("article");
      card.className = "fav-card fade-in";
      card.innerHTML =
        '<a class="media" href="' +
        (it.href || "#") +
        '"><img src="' +
        (it.img || "") +
        '" alt="" loading="lazy"/></a><div class="body"><h3 style="margin:0 0 .35rem;font-size:1rem"><a href="' +
        (it.href || "#") +
        '">' +
        escapeHtml(it.title) +
        '</a></h3><p style="margin:0 0 .35rem;font-size:.875rem;color:var(--text-muted)">' +
        escapeHtml(it.loc) +
        '</p><p style="margin:0;font-weight:700">' +
        escapeHtml(it.price) +
        '</p><button type="button" class="btn btn-secondary btn-block" style="margin-top:.75rem" data-remove="' +
        escapeAttr(it.id) +
        '">Favoriden çıkar</button></div>';
      grid.appendChild(card);
    });

    grid.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EmlakFav.remove(btn.getAttribute("data-remove"));
        render();
      });
    });
  }

  render();
})();
