(function (window) {
  var KEY = "emlakjet_favs";

  function getAll() {
    try {
      var raw = localStorage.getItem(KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function save(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  window.EmlakFav = {
    getAll: getAll,
    has: function (id) {
      return getAll().some(function (x) {
        return String(x.id) === String(id);
      });
    },
    toggle: function (item) {
      var list = getAll();
      var id = String(item.id);
      var i = list.findIndex(function (x) {
        return String(x.id) === id;
      });
      if (i >= 0) {
        list.splice(i, 1);
        save(list);
        return false;
      }
      list.push({
        id: id,
        title: item.title || "İlan",
        loc: item.loc || "",
        price: item.price || "",
        img: item.img || "",
        href: item.href || "#"
      });
      save(list);
      return true;
    },
    remove: function (id) {
      var list = getAll().filter(function (x) {
        return String(x.id) !== String(id);
      });
      save(list);
    }
  };
})(window);
