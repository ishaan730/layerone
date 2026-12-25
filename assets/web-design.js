/* Layer One, web design service: the landing page and its case studies. No dependencies.
   Everything here adds to pages that already read in full without it. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var ease = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  document.documentElement.classList.add("wd-js");

  /* ---------- One loop for everything tied to scrolling ---------- */
  var onScroll = [], queued = false;
  function tick() { queued = false; for (var i = 0; i < onScroll.length; i++) onScroll[i](window.innerHeight); }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
  addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); addEventListener("load", queue);

  /* ---------- Films: play in view, load late, one button to stop them all ---------- */
  var stopped = still, films = $$("video[data-film]"), stops = $$("[data-stop]");
  function run(v) {
    if (v._in && !stopped) { if (!v.src) v.src = v.getAttribute("data-film"); var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
  }
  function label() { stops.forEach(function (b) { b.setAttribute("aria-pressed", stopped ? "true" : "false"); b.querySelector("span").textContent = stopped ? "Play motion" : "Pause motion"; }); }
  if (films.length) {
    var filmIO = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target._in = e.isIntersecting; run(e.target); }); }, { threshold: 0.25 });
    films.forEach(function (v) { filmIO.observe(v); });
  }
  stops.forEach(function (b) { b.addEventListener("click", function () { stopped = !stopped; label(); films.forEach(run); document.dispatchEvent(new CustomEvent("wd-motion")); }); });
  label();

  /* ---------- Sections arrive once ---------- */
  if (!still) {
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px" });
    $$("[data-in]").forEach(function (e) { seen.observe(e); });
  } else $$("[data-in]").forEach(function (e) { e.classList.add("in"); });

  /* ---------- Page to page: the screen you pick grows into the next page's screen ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-morph]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    $$("[data-screen]").forEach(function (s) { s.style.viewTransitionName = "none"; });
    var box = $("[data-from]", a.closest("[data-morph-box]") || a) || a;
    box.style.viewTransitionName = "wd-screen";
  });
  addEventListener("pageshow", function (e) { if (e.persisted) $$("[data-from]").forEach(function (s) { s.style.viewTransitionName = ""; }); });

  /* ---------- The shelf: fifteen sheets, one open. Only transforms move, so it stays smooth ---------- */
  var shelf = $("[data-shelf]");
  if (shelf) (function (root) {
    var sheets = $$(".wd-sheet-p", root), N = sheets.length, at = 0, chosen = false, held = false, visible = true, settle = 0;
    var small = matchMedia("(max-width: 899px)");
    var parts = sheets.map(function (li) { return { li: li, spine: $(".wd-spine", li), leaf: $(".wd-leaf", li), shot: $(".wd-leaf-shot", li), img: $("img", li), video: null }; });
    function picture(p) { if (!p.img.getAttribute("src")) p.img.src = p.img.getAttribute(small.matches ? "data-small" : "data-src"); }
    function mark() { parts.forEach(function (p, i) { if (i === at) p.spine.setAttribute("aria-current", "true"); else p.spine.removeAttribute("aria-current"); }); }
    function play() {
      clearTimeout(settle);
      var p = parts[at];
      if (stopped || !visible) { if (p.video) p.video.pause(); return; }
      settle = setTimeout(function () { // wait until the sheets have stopped moving before asking for a film
        if (!p.video) {
          var v = p.video = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("aria-hidden", "true"); v.src = p.shot.getAttribute(small.matches ? "data-film-s" : "data-film");
          v.addEventListener("playing", function () { v.classList.add("on"); });
          v.addEventListener("ended", function () { if (chosen || held) { v.currentTime = 0; v.play().catch(function () {}); } else open((at + 1) % N); });
          p.shot.appendChild(v);
        }
        var go = p.video.play(); if (go) go.catch(function () {});
      }, p.video ? 0 : 520);
    }
    function open(i) {
      if (i === at) return;
      var was = parts[at], now = parts[i], from = at; at = i; picture(now);
      parts.forEach(function (p, n) {
        p.li.style.setProperty("--wait", Math.min(Math.abs(n - (i > from ? from : i)) * 14, 160) + "ms");
        p.li.classList.toggle("after", n > i); p.li.classList.toggle("open", n === i); p.leaf.inert = n !== i;
      });
      if (was.video) { var old = was.video; was.video = null; old.pause(); setTimeout(function () { old.removeAttribute("src"); old.load(); old.remove(); }, 900); }
      mark(); play();
    }
    parts.forEach(function (p, i) {
      var t = 0, wasOpen = true;
      p.li.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { clearTimeout(t); t = setTimeout(function () { chosen = true; open(i); }, 90); } });
      p.li.addEventListener("pointerleave", function () { clearTimeout(t); });
      p.spine.addEventListener("pointerdown", function () { wasOpen = i === at; });
      p.spine.addEventListener("click", function (e) { // the first press opens the sheet, the next one goes to the case study
        if (e.detail && !wasOpen && !e.metaKey && !e.ctrlKey) { e.preventDefault(); chosen = true; open(i); }
        wasOpen = true;
      });
      p.spine.addEventListener("focus", function () { if (p.spine.matches(":focus-visible")) { chosen = true; open(i); } });
      p.spine.addEventListener("keydown", function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
        e.preventDefault(); parts[(i + d + N) % N].spine.focus();
      });
    });
    root.addEventListener("pointerover", function (e) { held = !!e.target.closest(".wd-shelf"); }); root.addEventListener("pointerleave", function () { held = false; });
    new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; play(); }, { threshold: 0.15 }).observe($(".wd-shelf", root));
    document.addEventListener("wd-motion", play);
    var rest = function () { parts.forEach(picture); }; if (document.readyState === "complete") rest(); else addEventListener("load", rest);
    mark(); window.__shelf = function () { return { at: at, playing: !!(parts[at].video && !parts[at].video.paused), chosen: chosen }; };
  })(shelf);

  /* ---------- Stacked chapters: the one beneath steps back as the next arrives ---------- */
  var chapters = $$("[data-chapter]");
  if (chapters.length && !still) onScroll.push(function (vh) {
    if (innerWidth < 900) { chapters.forEach(function (c) { c.style.removeProperty("--away"); }); return; }
    var tops = chapters.map(function (c) { return c.parentNode.getBoundingClientRect().top; });
    chapters.forEach(function (c, i) { var next = tops[i + 1]; c.style.setProperty("--away", next === undefined ? 0 : ease(1 - next / vh).toFixed(4)); c.style.setProperty("--come", ease(1 - tops[i] / vh).toFixed(4)); });
  });

  /* ---------- Case study: the opening screen lies back, then stands up ---------- */
  var tilt = $("[data-tilt]");
  if (tilt && !still) onScroll.push(function (vh) { var r = tilt.parentNode.getBoundingClientRect(); tilt.style.setProperty("--k", (1 - ease((vh - r.top) / (vh * 0.85))).toFixed(4)); });

  /* ---------- Case study: layers. The top sheet lifts, faces you, then leaves ---------- */
  var layers = $("[data-layers]");
  if (layers) {
    var sheets = $$("[data-sheet]", layers), notes = $$("[data-note]", layers), n = sheets.length, on = -1;
    var mark = function (i) { if (i === on) return; on = i; notes.forEach(function (e, k) { e.classList.toggle("on", k === i); }); };
    if (!still) onScroll.push(function (vh) {
      if (innerWidth < 900) { sheets.forEach(function (s) { s.style.transform = s.style.opacity = s.style.visibility = ""; }); return; }
      var r = layers.getBoundingClientRect(), p = clamp(-r.top / (r.height - vh), 0, 1) * (n - 0.35) - 0.35;
      mark(clamp(Math.round(p), 0, n - 1));
      sheets.forEach(function (s, i) {
        var d = i - p, up = d < 0 ? 1 : 1 - ease((d - 0.12) / 0.62), out = ease((-d - 0.3) / 0.62);
        var flat = clamp(up, 0, 1), deep = Math.max(0, d);
        s.style.zIndex = n - i; s.style.opacity = 1 - ease((out - 0.7) / 0.3); s.style.visibility = out >= 1 ? "hidden" : "visible";
        s.style.transform = "translate3d(" + ((1 - flat) * 5) + "%," + ((1 - flat) * (6 + deep * 9.5) - out * 118) + "%," + (flat * 60 - (1 - flat) * deep * 40) + "px) rotateX(" + ((1 - flat) * 56 - out * 18) + "deg) rotateZ(" + ((1 - flat) * -34) + "deg) scale(" + (1 - (1 - flat) * 0.26) + ")";
      });
    });
    notes.forEach(function (b, i) { var t = $("button", b); if (t) t.addEventListener("click", function () { var r = layers.getBoundingClientRect(), len = r.height - innerHeight; scrollTo({ top: scrollY + r.top + len * clamp((i + 0.35) / (n - 0.35), 0, 1), behavior: still ? "auto" : "smooth" }); }); });
  }

  /* ---------- Case study: chapter links follow the page ---------- */
  var chap = $$("[data-chap] a");
  if (chap.length) {
    var secs = chap.map(function (a) { return $(a.getAttribute("href")); }), was = -1;
    onScroll.push(function (vh) {
      var i = -1; secs.forEach(function (s, k) { if (s.getBoundingClientRect().top < vh * 0.45) i = k; });
      if (i !== was) { was = i; chap.forEach(function (a, k) { if (k === i) { a.setAttribute("aria-current", "true"); var ul = a.closest("ul"); if (ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.parentNode.offsetLeft - 20, behavior: still ? "auto" : "smooth" }); } else a.removeAttribute("aria-current"); }); }
    });
  }

  /* ---------- Case study: the working site, loaded only when asked for ---------- */
  $$("[data-live]").forEach(function (box) {
    var b = $("[data-live-open]", box), x = $("[data-live-close]", box.parentNode);
    b.addEventListener("click", function () {
      var f = document.createElement("iframe"); f.src = box.getAttribute("data-live"); f.title = box.getAttribute("data-title"); f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups");
      box.classList.add("loading"); f.addEventListener("load", function () { box.classList.remove("loading"); box.classList.add("live"); f.focus({ preventScroll: true }); });
      $("[data-live-slot]", box).appendChild(f); x.hidden = false;
    });
    x.addEventListener("click", function () { $("iframe", box).remove(); box.classList.remove("live", "loading"); x.hidden = true; b.focus({ preventScroll: true }); });
  });

  /* ---------- The index: filter by industry, films on hover ---------- */
  var chips = $$("[data-filter]"), cards = $$("[data-ind]"), count = $("[data-count]");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var k = c.getAttribute("data-filter"), shown = 0;
      var apply = function () { cards.forEach(function (d) { var ok = k === "all" || d.getAttribute("data-ind") === k; d.hidden = !ok; if (ok) { shown++; d.classList.add("in"); } }); chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); }); if (count) count.textContent = shown + (shown === 1 ? " project" : " projects"); };
      if (document.startViewTransition && !still) { cards.forEach(function (d) { d.style.viewTransitionName = "card-" + d.id; }); document.startViewTransition(apply).finished.finally(function () { cards.forEach(function (d) { d.style.viewTransitionName = ""; }); }); } else apply();
    });
  });
  if (window.matchMedia("(hover: hover)").matches) cards.forEach(function (d) {
    var v = $("video", d); if (!v) return;
    d.addEventListener("pointerenter", function () { if (stopped) return; if (!v.src) v.src = v.getAttribute("data-hover"); var p = v.play(); if (p) p.then(function () { v.classList.add("on"); }).catch(function () {}); });
    d.addEventListener("pointerleave", function () { v.classList.remove("on"); v.pause(); });
  });

  /* ---------- Look inside: without <dialog>, the link opens the screenshot itself ---------- */
  var dlg = $(".wd-dialog"), links = $$("[data-open]");
  if (dlg && dlg.showModal) {
    var pos = 0, body = $("[data-body]", dlg);
    var fill = function (i) { pos = (i + links.length) % links.length; body.replaceChildren(document.getElementById("t-" + links[pos].getAttribute("data-open")).content.cloneNode(true)); dlg.scrollTop = 0; $("h2", body).focus({ preventScroll: true }); };
    links.forEach(function (a, i) { a.addEventListener("click", function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); dlg.showModal(); fill(i); }); });
    $("[data-dprev]", dlg).addEventListener("click", function () { fill(pos - 1); });
    $("[data-dnext]", dlg).addEventListener("click", function () { fill(pos + 1); });
    $("[data-close]", dlg).addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") fill(pos + 1); if (e.key === "ArrowLeft") fill(pos - 1); });
    dlg.addEventListener("close", function () { links[pos].focus(); });
  }
  queue();
})();
