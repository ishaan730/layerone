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
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    $$("[data-screen]").forEach(function (s) { s.style.viewTransitionName = "none"; });
    var box = $("[data-from]", a.closest("[data-morph-box]") || a) || a;
    box.style.viewTransitionName = "wd-screen";
  });
  addEventListener("pageshow", function (e) { if (e.persisted) $$("[data-from]").forEach(function (s) { s.style.viewTransitionName = ""; }); });

  /* ---------- The wheel ---------- */
  var hero = $("[data-wheel]");
  if (hero) wheel(hero);
  function wheel(root) {
    var links = $$("[data-w]", root), N = links.length, canvas = $("canvas", root), flat = $("[data-flat]", root);
    var data = links.map(function (a) { var d = a.dataset; return { slug: d.w, f: d.f, ft: d.ft, idea: d.idea, line: d.line, field: d.field, font: d.font, weight: d.weight, stretch: d.stretch, href: a.href, name: d.name, film: d.src, img: d.img }; });
    var cap = { box: $("[data-cap]", root), name: $("[data-name]", root), idea: $("[data-idea]", root), line: $("[data-line]", root), open: $("[data-open-case]", root) };
    var at = -1, target = 0, cur = still ? 0 : -5.5, idle = 0, drag = null, visible = true, waiting = 0;
    var mod = function (n) { return ((n % N) + N) % N; };
    function caption(i) {
      if (i === at) return;
      var first = at < 0; at = i; var d = data[i];
      root.style.setProperty("--f", d.f); root.style.setProperty("--ft", d.ft);
      document.body.style.setProperty("--wbar", d.f); document.body.style.setProperty("--wbart", d.ft);
      links.forEach(function (a, n) { if (n === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      var put = function () {
        cap.name.textContent = d.name + ", " + d.field.charAt(0).toLowerCase() + d.field.slice(1);
        if (/^(AI|EV)/.test(d.field)) cap.name.textContent = d.name + ", " + d.field;
        cap.idea.textContent = d.idea; cap.idea.style.fontFamily = d.font; cap.idea.style.fontWeight = d.weight; cap.idea.style.fontStretch = d.stretch;
        cap.line.textContent = d.line; cap.open.href = d.href; cap.box.classList.remove("swap");
      };
      if (flat) { flat.src = d.img; flat.alt = d.name + " home page"; }
      clearTimeout(waiting);
      if (first || still) put(); else { cap.box.classList.add("swap"); waiting = setTimeout(put, 170); }
    }
    function go(n) { target = n; idle = 0; if (still || !gl) { cur = target; caption(mod(Math.round(target))); if (gl) draw(); } }
    function near(i) { var t = Math.round(target), d = mod(i - t); return t + (d > N / 2 ? d - N : d); }
    $("[data-prev]", root).addEventListener("click", function () { go(Math.round(target) - 1); });
    $("[data-next]", root).addEventListener("click", function () { go(Math.round(target) + 1); });
    links.forEach(function (a, i) {
      a.addEventListener("focus", function () { if (a.matches(":focus-visible")) go(near(i)); });
      a.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { clearTimeout(a._t); a._t = setTimeout(function () { go(near(i)); }, 110); } });
      a.addEventListener("pointerleave", function () { clearTimeout(a._t); });
    });

    var gl = canvas.getContext && canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) { root.classList.add("no-gl"); caption(0); return; }
    var W = 1.6, GAP = 1.075, STEP = Math.PI * 2 / N, R = N * W * GAP / (Math.PI * 2), ARC = STEP / GAP, SEG = 28, FOV = 0.268, TILT = 0.225, step = 0.016;
    function shader(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, "#version 300 es\nin vec2 p;uniform float a,arc,R,tilt,D,asp,fov,lift;uniform vec2 look;out vec2 uv;out float dep;out float side;" +
      "void main(){float t=a+(p.x-.5)*arc;vec3 v=vec3(sin(t)*(R+lift),p.y-.5,cos(t)*(R+lift));side=cos(t);float c=cos(tilt),s=sin(tilt);" +
      "v=vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);v-=vec3(0.,-R*s,R*c);float cy=cos(look.x),sy=sin(look.x);v=vec3(v.x*cy+v.z*sy,v.y,-v.x*sy+v.z*cy);float cx=cos(look.y),sx=sin(look.y);v=vec3(v.x,v.y*cx-v.z*sx,v.y*sx+v.z*cx);" +
      "float w=D-v.z;dep=w;uv=vec2(p.x,1.-p.y);gl_Position=vec4(v.x/(fov*asp),v.y/fov-.09*w,(w-6.)/12.*w,w);}"));
    gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, "#version 300 es\nprecision highp float;in vec2 uv;in float dep;in float side;uniform sampler2D A,B;uniform float mixv,D,R,on;uniform vec3 fog;out vec4 o;" +
      "void main(){vec2 q=abs((uv-.5)*vec2(1.6,1.))-vec2(.8,.5)+.028;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.028;float aa=fwidth(d);float m=1.-smoothstep(-aa,aa,d);if(m<.004)discard;" +
      "vec3 c=mix(texture(A,uv).rgb,texture(B,uv).rgb,mixv);if(gl_FrontFacing)c=mix(c,fog,.55);float k=clamp((dep-D)/(R*2.),0.,1.);c=mix(c,fog,k*.62);c*=mix(.72,1.,smoothstep(-.2,1.,side));o=vec4(c*m*on,m*on);}"));
    gl.linkProgram(pr); gl.useProgram(pr);
    var u = {}; ["a", "arc", "R", "tilt", "D", "asp", "fov", "lift", "look", "A", "B", "mixv", "fog", "on"].forEach(function (n) { u[n] = gl.getUniformLocation(pr, n); });
    var vs = []; for (var i = 0; i <= SEG; i++) vs.push(i / SEG, 0, i / SEG, 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vs), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1);
    var hex = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; }); };
    var fog = hex(data[0].f), aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    function tex(px, mips) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(px));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      return t;
    }
    data.forEach(function (d, i) {
      d.tex = tex(hex(d.f).map(function (v) { return v * 255 | 0; }).concat(255), false); d.on = 0;
      var im = new Image(); im.decoding = "async";
      im.onload = function () {
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        d.ready = true; if (still) draw();
      };
      im.src = d.img;
    });
    var vid = document.createElement("video"); vid.muted = true; vid.playsInline = true; vid.preload = "auto"; var vtex = tex([0, 0, 0, 255], false), vi = -1, vmix = 0, vok = false;
    var ended = false; vid.addEventListener("ended", function () { ended = true; });
    var w = 0, h = 0, D = 2.5, look = [0, 0], lookTo = [0, 0], halfW = 0.3;
    function size() {
      var dpr = Math.min(2, devicePixelRatio || 1); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; gl.viewport(0, 0, canvas.width, canvas.height);
      D = Math.max(1 / (0.78 * 2 * FOV), W / (0.86 * 2 * FOV * (w / h))); halfW = (W / 2) / (D * FOV * (w / h)); if (still) draw();
    }
    function draw() {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.arc, ARC); gl.uniform1f(u.R, R); gl.uniform1f(u.tilt, TILT); gl.uniform1f(u.D, D); gl.uniform1f(u.asp, w / h); gl.uniform1f(u.fov, FOV); gl.uniform2f(u.look, look[0], look[1]); gl.uniform3fv(u.fog, fog);
      data.map(function (d, i) { return [i, (i - cur) * STEP]; }).sort(function (a, b) { return Math.cos(a[1]) - Math.cos(b[1]); }).filter(function (q) { return Math.cos(q[1]) > 0.02; }).forEach(function (q) {
        var d = data[q[0]]; if (d.ready) d.on = still ? 1 : Math.min(1, d.on + step * 2.4);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, vtex);
        gl.uniform1f(u.a, q[1]); gl.uniform1f(u.mixv, q[0] === vi ? vmix : 0); gl.uniform1f(u.on, d.on * Math.min(1, (Math.cos(q[1]) - 0.02) * 5));
        gl.uniform1f(u.lift, 0.16 * Math.max(0, 1 - Math.abs(Math.atan2(Math.sin(q[1]), Math.cos(q[1]))) / STEP));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2);
      });
    }
    var last = 0, going = false;
    function loop(t) {
      if (!visible || still || document.hidden) { going = false; vid.pause(); return; }
      var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step = dt;
      if (!drag) cur += (target - cur) * (1 - Math.exp(-dt * 5.2));
      var i = mod(Math.round(cur)); caption(i);
      var goal = hex(data[i].f); for (var k = 0; k < 3; k++) fog[k] += (goal[k] - fog[k]) * (1 - Math.exp(-dt * 5));
      look[0] += (lookTo[0] - look[0]) * (1 - Math.exp(-dt * 4)); look[1] += (lookTo[1] - look[1]) * (1 - Math.exp(-dt * 4));
      var calm = !drag && Math.abs(cur - target) < 0.03;
      if (calm && !stopped) {
        idle += dt;
        if (vi !== i && idle > 0.25 && vmix <= 0) { vi = i; vok = false; ended = false; vid.src = data[i].film; var p = vid.play(); if (p) p.catch(function () {}); }
        else if (vi === i && vid.paused && !ended) { var p2 = vid.play(); if (p2) p2.catch(function () {}); }
        if (ended && vi === i) { ended = false; go(Math.round(target) + 1); }
      } else if (stopped) vid.pause();
      if (vi === i && calm && vid.readyState >= 2) {
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, vtex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid); vok = true;
      }
      vmix = clamp(vmix + (vi === i && calm && vok ? dt * 5 : -dt * 5), 0, 1); if (vmix === 0 && vi !== i) { vi = -1; if (!vid.paused) vid.pause(); }
      draw(); requestAnimationFrame(loop);
    }
    function start() { if (!going && !still) { going = true; last = performance.now(); requestAnimationFrame(loop); } }
    canvas.addEventListener("pointerdown", function (e) { if (e.button) return; drag = { x: e.clientX, c: cur, moved: 0, v: 0, lx: e.clientX, t: e.timeStamp }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse") { var r = canvas.getBoundingClientRect(); lookTo = [((e.clientX - r.left) / r.width - 0.5) * 0.09, ((e.clientY - r.top) / r.height - 0.5) * 0.05]; var nx = Math.abs((e.clientX - r.left) / r.width * 2 - 1); canvas.style.cursor = drag ? "grabbing" : nx < halfW ? "pointer" : "grab"; }
      if (!drag) return;
      var per = w * halfW * 1.05; cur = drag.c - (e.clientX - drag.x) / per; drag.moved = Math.max(drag.moved, Math.abs(e.clientX - drag.x));
      var dt = Math.max(1, e.timeStamp - drag.t); drag.v = drag.v * 0.6 + (-(e.clientX - drag.lx) / per / dt * 1000) * 0.4; drag.lx = e.clientX; drag.t = e.timeStamp; if (still) { caption(mod(Math.round(cur))); draw(); }
    });
    function up(e) {
      if (!drag) return; var d = drag; drag = null; idle = 0;
      if (d.moved > 6) { target = Math.round(cur + clamp(d.v * 0.32, -4, 4)); if (still) go(target); return; }
      if (e.type === "pointercancel") return;
      var r = canvas.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width * 2 - 1;
      if (Math.abs(nx) < halfW) open(); else go(Math.round(target) + (nx > 0 ? 1 : -1));
    }
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    function open() { cap.open.click(); }
    cap.open.addEventListener("click", function () { // hand the front screen over as a picture the next page can grow
      if (!data[at].ready) return;
      var g = $("[data-from]", root), hw = w * halfW, hh = h / (D * FOV * 2);
      g.style.backgroundImage = 'url("' + data[at].img + '")'; g.style.width = hw + "px"; g.style.height = hh + "px"; g.style.left = canvas.offsetLeft + (w - hw) / 2 + "px"; g.style.top = canvas.offsetTop + (h - hh) / 2 + h * 0.045 + "px"; g.hidden = false; setTimeout(function () { g.hidden = true; }, 1500);
    });
    canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); visible = false; root.classList.add("no-gl"); });
    new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; if (visible) start(); }).observe(canvas);
    document.addEventListener("visibilitychange", start); document.addEventListener("wd-motion", start);
    addEventListener("resize", size); size(); if (still) go(0); else { target = 0; start(); }
    root.classList.add("has-gl"); window.__wheel = function () { return { cur: cur, target: target, at: at, playing: !vid.paused, mix: vmix }; };
  }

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
