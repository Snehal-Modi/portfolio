/* Snehal Modi — Portfolio interactions (v2)
   theme switch, menu, scroll reveals, counters, project filters,
   3D tilt, magnetic buttons, mouse glow, "View" follower, copy email */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, body = doc.body;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  function $(s) { return doc.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(doc.querySelectorAll(s)); }

  $("#year").textContent = new Date().getFullYear();

  // ---------- theme ----------
  var themeBtn = $("#themeBtn");
  function setTheme(t) {
    root.dataset.theme = t;
    themeBtn.setAttribute("aria-label", "Switch to " + (t === "dark" ? "light" : "dark") + " theme");
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === "dark" ? "#0b0c0f" : "#f3f2ee";
  }
  setTheme(root.dataset.theme || "light");
  themeBtn.addEventListener("click", function () {
    var t = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(t);
    try { localStorage.setItem("theme", t); } catch (e) {}
  });

  // ---------- nav ----------
  var nav = $("#nav"), burger = $("#burger"), lastY = 0;
  function closeMenu() {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  }
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$(".nav__links a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  doc.addEventListener("click", function (e) { if (!nav.contains(e.target)) closeMenu(); });
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (!nav.classList.contains("is-open")) nav.classList.toggle("is-hidden", y > lastY && y > 600);
    lastY = y;
    if (y < 300) $$(".nav__links a.is-active").forEach(function (l) { l.classList.remove("is-active"); });
  }, { passive: true });

  var links = {};
  $$(".nav__links a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || !links[e.target.id]) return;
      Object.keys(links).forEach(function (k) { links[k].classList.remove("is-active"); });
      links[e.target.id].classList.add("is-active");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("section[id]").forEach(function (s) { spy.observe(s); });

  // ---------- reveal + counters ----------
  function count(el) {
    var end = parseFloat(el.dataset.count);
    if (reduce) { el.textContent = end; return; }
    var t0 = null;
    (function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      var c = e.target.matches("[data-count]") ? [e.target] : Array.prototype.slice.call(e.target.querySelectorAll("[data-count]"));
      c.forEach(count);
      io.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
  $$(".reveal").forEach(function (el) { io.observe(el); });

  // ---------- project filters ----------
  var chips = $$(".chip"), projs = $$(".proj");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.toggle("is-on", c === chip); });
      var f = chip.dataset.filter;
      projs.forEach(function (p, i) {
        var show = f === "all" || p.dataset.cat === f;
        p.classList.toggle("is-out", !show);
        if (show && !reduce) {
          p.animate(
            [{ opacity: 0, transform: "translateY(18px) scale(.98)" }, { opacity: 1, transform: "none" }],
            { duration: 520, delay: 40 * i, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }
          );
        }
        p.classList.add("is-in");
      });
    });
  });

  // ---------- scroll progress bar ----------
  var bar = $("#progress");
  function prog() { var h = root.scrollHeight - window.innerHeight; bar.style.transform = "scaleX(" + (h > 0 ? window.scrollY / h : 0) + ")"; }
  window.addEventListener("scroll", prog, { passive: true }); prog();

  // ---------- side rails: shapes that move only while the page scrolls ----------
  (function rails() {
    var L = $(".rail--l"), R = $(".rail--r");
    if (!L || !R || reduce) return;
    // [type, size px, x % across the rail, start y (0..1 of loop), speed, spin deg per px]
    var sets = [
      [["blob", 150, 30, .05, .10, 0], ["ring", 86, 38, .10, .32, .10], ["sq", 34, 62, .30, .55, .22], ["plus", 22, 30, .44, .42, .30],
       ["dots", 76, 36, .58, .24, 0], ["disc", 22, 66, .72, .62, 0], ["line", 40, 34, .86, .38, -.18], ["pill", 12, 60, .95, .5, .2]],
      [["blob", 150, 70, .55, .10, 0], ["sq", 40, 44, .06, .46, -.2], ["dots", 76, 50, .22, .22, 0], ["disc", 26, 36, .36, .58, 0],
       ["ring", 96, 56, .52, .30, -.09], ["plus", 22, 62, .68, .44, .28], ["pill", 12, 40, .78, .52, -.2], ["line", 36, 58, .9, .36, .2]]
    ];
    var items = [];
    [L, R].forEach(function (rail, side) {
      sets[side].forEach(function (c) {
        var el = doc.createElement("span");
        el.className = "shape shape--" + c[0];
        el.style.width = c[1] + "px"; el.style.height = (c[0] === "pill" ? c[1] * 3.4 : c[1]) + "px";
        el.style.left = "calc(" + c[2] + "% - " + c[1] / 2 + "px)";
        rail.appendChild(el);
        items.push({ el: el, y0: c[3], sp: c[4], rot: c[5], size: c[1] });
      });
      var dot = doc.createElement("span"); dot.className = "rail__dot"; rail.appendChild(dot);
      var word = doc.createElement("span"); word.className = "rail__word";
      word.textContent = side ? "AI · automation · apps" : "CRMs · websites · systems"; rail.appendChild(word);
      items.push({ dot: dot });
    });
    var cur = window.scrollY, target = cur, running = false;
    function draw() {
      var vh = window.innerHeight, loop = vh + 260, max = Math.max(1, root.scrollHeight - vh), prog = cur / max;
      items.forEach(function (it) {
        if (it.dot) { it.dot.style.transform = "translateY(" + prog * vh * 0.76 + "px)"; return; }
        var y = (((it.y0 * loop - cur * it.sp) % loop) + loop) % loop - 130;
        it.el.style.transform = "translate3d(0," + y + "px,0) rotate(" + cur * it.rot + "deg)";
      });
    }
    function tick() {
      cur += (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.3) { cur = target; draw(); running = false; return; }
      draw(); requestAnimationFrame(tick);
    }
    window.addEventListener("scroll", function () { target = window.scrollY; if (!running) { running = true; requestAnimationFrame(tick); } }, { passive: true });
    window.addEventListener("resize", draw);
    draw();
  })();

  if (!finePointer || reduce) return;
  // ---------- pointer turns into a "Visit site" pill over project images ----------
  var pill = doc.createElement("div"), pillText = doc.createElement("span");
  pill.className = "cursor-pill"; pill.setAttribute("aria-hidden", "true"); pill.appendChild(pillText); body.appendChild(pill);
  root.classList.add("has-pill");
  function movePill(e) { pill.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px) translate(-50%,-50%)"; }
  $$(".proj__media[data-hover]").forEach(function (el) {
    el.addEventListener("mouseenter", function (e) {
      pillText.textContent = el.dataset.hover;
      pill.classList.toggle("is-dark", !el.hasAttribute("href"));
      movePill(e); pill.classList.add("is-on");
    });
    el.addEventListener("mousemove", movePill);
    el.addEventListener("mouseleave", function () { pill.classList.remove("is-on"); });
  });
  window.addEventListener("scroll", function () { pill.classList.remove("is-on"); }, { passive: true });

  // ---------- buttons lean toward the mouse ----------
  $$(".magnetic").forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.18 + "px," + (e.clientY - r.top - r.height / 2) * 0.28 + "px)";
    });
    el.addEventListener("mouseleave", function () { el.style.transform = ""; });
  });
  // ---------- soft light follows the mouse on cards ----------
  $$(".tile, .proj").forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
})();
