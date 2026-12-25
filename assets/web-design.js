/* Layer One, web design page: the hero recordings and the "look inside" dialog. No dependencies. */
(function () {
  "use strict";
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Hero: plays each recording once, then moves to the next. Off-screen, paused or reduced motion: it waits. */
  var stage = document.querySelector("[data-wd-stage]");
  if (stage) {
    var slides = all(".wd-slide", stage), tabs = all("[data-go]", stage), toggle = stage.querySelector("[data-wd-toggle]");
    var now = 0, seen = false, paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var film = function (i) { return slides[i].querySelector("video"); };
    var sync = function () {
      slides.forEach(function (s, i) { var v = film(i); if (i === now && seen && !paused) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); });
      toggle.classList.toggle("is-paused", paused);
      toggle.setAttribute("aria-label", paused ? "Play the recordings" : "Pause the recordings");
    };
    var show = function (i) {
      now = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle("is-on", n === now); });
      tabs.forEach(function (t, n) { t.setAttribute("aria-pressed", n === now ? "true" : "false"); t.style.setProperty("--p", 0); });
      stage.style.setProperty("--f", tabs[now].getAttribute("data-f"));
      try { film(now).currentTime = 0; } catch (e) {}
      var row = tabs[now].closest("ul"), li = tabs[now].parentNode;
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: li.offsetLeft - row.offsetLeft, behavior: "smooth" });
      sync();
    };
    slides.forEach(function (s, i) {
      var v = film(i);
      v.addEventListener("ended", function () { if (i === now && !paused) show(now + 1); });
      v.addEventListener("timeupdate", function () { if (i === now && v.duration) tabs[i].style.setProperty("--p", v.currentTime / v.duration); });
    });
    tabs.forEach(function (t, i) { t.addEventListener("click", function () { paused = false; show(i); }); });
    toggle.addEventListener("click", function () { paused = !paused; sync(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; sync(); }, { threshold: 0.2 }).observe(stage);
    else { seen = true; sync(); }
  }

  /* Look inside: without JavaScript or <dialog>, the link opens the screenshot itself. */
  var dlg = document.querySelector(".wd-dialog"), links = all("[data-open]");
  if (!dlg || !dlg.showModal) return;
  var at = 0, body = dlg.querySelector("[data-body]");
  function fill(i) {
    at = (i + links.length) % links.length;
    body.replaceChildren(document.getElementById("t-" + links[at].getAttribute("data-open")).content.cloneNode(true));
    dlg.scrollTop = 0;
    body.querySelector("h2").focus({ preventScroll: true });
  }
  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); dlg.showModal(); fill(i);
    });
  });
  dlg.querySelector("[data-prev]").addEventListener("click", function () { fill(at - 1); });
  dlg.querySelector("[data-next]").addEventListener("click", function () { fill(at + 1); });
  dlg.querySelector("[data-close]").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") fill(at + 1); if (e.key === "ArrowLeft") fill(at - 1); });
  dlg.addEventListener("close", function () { links[at].focus(); });
})();
