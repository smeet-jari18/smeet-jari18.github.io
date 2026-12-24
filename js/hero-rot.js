/* =========================================================
   HERO ROTATING SENTENCES — type → hold → delete → loop
   Sentences yahan se badal sakte ho (lines array).
   Har line ka "c" = css variable name (--c1 … --c6),
   upar css/style.css mein define hain (light + dark shades).
   ========================================================= */
(function () {
  var lines = [
    { t: "I build AI products, idea to launch.",                   c: "--c1" }, // orange
    { t: "Exploring AI through hands-on, full-stack development.", c: "--c2" }, // purple
    { t: "Building Flutter apps with real-world workflows.",       c: "--c3" }, // teal
    { t: "I turn hackathon ideas into live apps.",                 c: "--c4" }, // pink
    { t: "Build thoughtfully. Test carefully. Keep learning.",     c: "--c5" }, // sky
    { t: "Ready to intern and contribute now.",                    c: "--c6" }  // yellow / gold
  ];
  var TYPE = 55, DELETE = 26, HOLD = 2000, GAP = 400;   // speed (ms)

  var lineEl = document.getElementById("rotLine");
  if (!lineEl) return;
  var typed   = document.getElementById("rotTyped");
  var measure = document.getElementById("rotMeasure");
  var listEl  = document.getElementById("allLines");
  var current = 0;

  /* screen readers ko saare sentences ek saath */
  if (listEl) {
    lines.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item.t;
      listEl.appendChild(li);
    });
  }

  /* font itna chhota/k bada ki sentence KABHI 2 line na bane */
  function fit() {
    var max = window.innerWidth > 560 ? 25 : 18;
    measure.style.fontSize = "100px";
    measure.textContent = lines[current].t;
    var widthAt100 = measure.getBoundingClientRect().width + 68; // 68 = cursor ki jagah
    var size = Math.min(max, (lineEl.clientWidth - 6) * 100 / widthAt100);
    lineEl.style.fontSize = size.toFixed(2) + "px";
  }

  function select(i) {
    current = i;
    lineEl.style.color = "var(" + lines[i].c + ")"; // theme badle to color apne aap badlega
    fit();
  }

  window.addEventListener("resize", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  select(0);

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  if (reduce) {
    /* motion band ho to bina typing ke, har 4 sec mein agla sentence */
    typed.textContent = lines[0].t;
    setInterval(function () {
      select((current + 1) % lines.length);
      typed.textContent = lines[current].t;
    }, 4000);
    return;
  }

  (async function loop() {
    for (var i = 0; ; i = (i + 1) % lines.length) {
      select(i);
      var s = lines[i].t;
      for (var a = 1; a <= s.length; a++) { typed.textContent = s.slice(0, a); await sleep(TYPE); }
      await sleep(HOLD);
      for (var b = s.length - 1; b >= 0; b--) { typed.textContent = s.slice(0, b); await sleep(DELETE); }
      await sleep(GAP);
    }
  })();
})();
