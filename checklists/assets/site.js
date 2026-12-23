(function () {
  "use strict";
  // Remember ticked boxes in the visitor's own browser (optional; safe to delete this block).
  var key = "edgeless-checklist:" + location.pathname, saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}
  document.querySelectorAll(".sec input[type=checkbox]").forEach(function (b) {
    if (saved[b.id]) { b.checked = true; b.parentNode.classList.add("done"); }
    b.addEventListener("change", function () {
      b.parentNode.classList.toggle("done", b.checked);
      if (b.checked) saved[b.id] = 1; else delete saved[b.id];
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
    });
  });
  // Pale watercolor parallax, as on the edgeless.technology template.
  var wash = document.querySelector(".pw-wash"), mark = document.querySelector(".pw-e");
  if (wash && mark && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    var ticking = false;
    var update = function () {
      var y = window.scrollY || window.pageYOffset, max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight), p = Math.min(1, Math.max(0, y / max));
      wash.style.backgroundPosition = "center " + (-y * 0.5) + "px";
      mark.style.transform = "translate3d(0," + ((0.5 - p) * 260) + "px,0)";
      ticking = false;
    };
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }
})();
