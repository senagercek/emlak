(function () {
  var stage = document.querySelector("[data-gallery-main]");
  var stageImg = stage ? stage.querySelector("img") : null;
  var thumbs = document.querySelectorAll("[data-gallery-thumb]");
  var lightbox = document.getElementById("lightbox");
  if (!stage || !stageImg || !thumbs.length) return;

  var list = Array.prototype.map.call(thumbs, function (t) {
    var im = t.querySelector("img");
    return im ? im.getAttribute("src") : "";
  }).filter(Boolean);

  if (!list.length) return;

  var idx = 0;

  function setMain(i) {
    idx = (i + list.length) % list.length;
    stageImg.src = list[idx];
    thumbs.forEach(function (t, j) {
      t.classList.toggle("is-active", j === idx);
    });
  }

  thumbs.forEach(function (t, j) {
    t.addEventListener("click", function () {
      setMain(j);
    });
  });

  stage.addEventListener("click", function () {
    if (lightbox) openLb();
  });

  var lbImg = lightbox ? lightbox.querySelector("[data-lightbox-img]") : null;
  var closeBtn = lightbox ? lightbox.querySelector("[data-lightbox-close]") : null;
  var prevBtn = lightbox ? lightbox.querySelector("[data-lightbox-prev]") : null;
  var nextBtn = lightbox ? lightbox.querySelector("[data-lightbox-next]") : null;
  var wrap = lightbox ? lightbox.querySelector(".lightbox-img-wrap") : null;

  function openLb() {
    if (!lightbox || !lbImg) return;
    lbImg.src = list[idx];
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function stepLb(d) {
    setMain(idx + d);
    if (lbImg) lbImg.src = list[idx];
  }

  if (closeBtn) closeBtn.addEventListener("click", closeLb);
  if (prevBtn)
    prevBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLb(-1);
    });
  if (nextBtn)
    nextBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLb(1);
    });
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLb();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });

  var startX = 0;
  if (wrap) {
    wrap.addEventListener(
      "touchstart",
      function (e) {
        startX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    wrap.addEventListener(
      "touchend",
      function (e) {
        if (!lightbox || !lightbox.classList.contains("is-open")) return;
        var endX = e.changedTouches[0].screenX;
        var dx = endX - startX;
        if (Math.abs(dx) < 50) return;
        if (dx < 0) stepLb(1);
        else stepLb(-1);
      },
      { passive: true }
    );
  }

  setMain(0);
})();
