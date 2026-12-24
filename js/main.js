/* =========================================================
   Smeet Jariwala | Portfolio interactions
   ---------------------------------------------------------
   1. Live clock (IST)              6. Avatar eyes + personality
   2. Dynamic Island navbar         7. Scroll reveal + counters
   3. Live Activities (island)      8. Solar system
   4. Scroll progress + section     9. Links, copy email
   5. Night / away status          10. Contact form, 11. Footer
   ========================================================= */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobileNav = () => window.matchMedia("(max-width: 820px)").matches;
  const params = new URLSearchParams(location.search);

  /* ---------------------------------------------------------
     0. CERTIFICATES: built from SITE_CONFIG.certificates (js/config.js)
     --------------------------------------------------------- */
  const certBox = $("#certBox");
  const CERTS = (Array.isArray(CFG.certificates) ? CFG.certificates : []).filter(c => c && c.title);
  (function buildCertificates() {
    const sec = $("#certificates");
    if (!sec) return;
    if (!CERTS.length) {                       // no certificates → keep the section hidden, Contact becomes 05
      const lab = $("#connect .label");
      if (lab) lab.textContent = lab.textContent.replace(/^\s*06/, "05");
      $$(".js-contact-no").forEach(e => (e.textContent = "05"));
      return;
    }
    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
    const initials = name => {
      const parts = String(name || "").replace(/([a-z])([A-Z])/g, "$1 $2").split(/[\s\-_.&,]+/).filter(Boolean);
      return ((parts[0] || "?")[0] + (parts[1] ? parts[1][0] : (parts[0] || "")[1] || "")).toUpperCase();
    };
    const titleHTML = t => {
      const w = String(t).trim().split(/\s+/);
      if (w.length < 2) return `<em>${esc(t)}</em>`;
      const last = w.pop();
      return `${esc(w.join(" "))} <em>${esc(last)}</em>`;
    };
    const slug = v => String(v || "other").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const isImg = f => /\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i.test(f || "");
    const pad = n => String(n).padStart(2, "0");
    const arrow = `<svg aria-hidden="true"><use href="#i-arrow-ur"/></svg>`;
    const n = CERTS.length;
    const LIMIT = Math.max(1, parseInt(CFG.certificatesShown, 10) || 4);   // rows visible before "Show more"

    const seal = c => {
      const words = (c.badge ? `${c.badge} · ${c.title} · ` : "Verified · Certified · ").toUpperCase();
      const first = String(c.badge || "").trim().split(/\s+/)[0];
      const centre = c.badge && first.length <= 4
        ? `<text class="seal__num" x="60" y="70" text-anchor="middle">${esc(first.toLowerCase())}</text>`
        : `<path d="M47 61 l9 9 l18 -20" class="seal__tick"/>`;
      return `
        <svg class="crow__seal" viewBox="0 0 120 120" aria-hidden="true">
          <circle class="seal__bg" cx="60" cy="60" r="56"/><circle class="seal__ring" cx="60" cy="60" r="55"/>
          <defs><path id="sealPath" d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0"/></defs>
          <text><textPath href="#sealPath" textLength="252" lengthAdjust="spacing">${esc(words)}</textPath></text>${centre}
        </svg>`;
    };

    // extra documents (LOR, offer letter …): `docs: [...]`, older `extra: {...}` still works
    const docsOf = c => (Array.isArray(c.docs) ? c.docs : c.extra ? [c.extra] : []).filter(d => d && d.file);
    const gh = `<svg aria-hidden="true"><use href="#i-github"/></svg>`;
    const linksHTML = c => {
      const L = (Array.isArray(c.links) ? c.links : []).filter(l => l && l.url);
      if (!L.length) return "";
      return `<p class="crow__links">${L.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${l.kind === "live" ? '<i class="crow__live" aria-hidden="true"></i>' : gh}${esc(l.label || "Code")} ${arrow}</a>`).join("")}</p>`;
    };
    const row = (c, i) => {
      const logo = c.logo ? `<img src="${esc(c.logo)}" alt="">` : esc(c.mark || initials(c.issuer || c.title));
      const thumb = c.thumb || (isImg(c.file) ? c.file : "");
      const isLetter = /letter/i.test(c.badge || "");
      const kind = isLetter ? "letter" : "certificate";
      const pic = thumb
        ? `<img src="${esc(thumb)}" alt="${esc(c.title)} ${kind}" loading="lazy" decoding="async">`
        : `<span class="crow__ph"><span class="crow__logo">${logo}</span><span>${c.file ? "PDF · opens in a new tab" : c.verify ? "Verified online" : "Certificate coming soon"}</span></span>`;
      const label = c.file || c.verify ? `View ${kind}` : "Coming soon";
      const facts = (Array.isArray(c.facts) ? c.facts : []).filter(f => f && f[0] && f[1]);
      return `
      <article class="crow" data-cat="${slug(c.category)}">
        <div class="crow__media">
          <button class="crow__frame" type="button" data-cert="${i}" aria-label="${esc(label)}: ${esc(c.title)}">
            <span class="crow__paper">${pic}</span>
          </button>${c.featured ? seal(c) : ""}
          <p class="crow__cap" aria-hidden="true"><span>No. <b>${pad(i + 1)}</b> / ${pad(n)}</span><span>${thumb ? "Click to enlarge" : esc(c.issuer || "")}</span></p>
        </div>
        <div class="crow__body">
          <div class="crow__kick">${c.category ? `<span>${esc(c.category)}</span>` : ""}${c.category && c.date ? "<i></i>" : ""}${c.date ? `<span>${esc(c.date)}</span>` : ""}${c.badge ? `<span class="crow__badge${isLetter ? " crow__badge--soft" : ""}">${esc(c.badge)}</span>` : ""}</div>
          <h3 class="crow__title">${titleHTML(c.title)}</h3>
          ${c.issuer ? `<div class="crow__iss"><span class="crow__logo">${logo}</span><span>${esc(c.issuer)}</span></div>` : ""}
          ${c.description ? `<p class="crow__desc">${esc(c.description)}</p>` : ""}
          ${c.built ? `<div class="crow__built"><small>${esc(c.builtLabel || "What I built")}</small><p>${esc(c.built).replace(/^([^:]{2,40}):\s/, "<b>$1</b>: ")}</p>${linksHTML(c)}</div>` : ""}
          ${facts.length ? `<dl class="crow__facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
          <div class="crow__acts">
            <button class="crow__btn${c.file || c.verify ? "" : " crow__btn--soon"}" type="button" data-cert="${i}">${esc(label)}${c.file || c.verify ? " " + arrow : ""}</button>
            ${c.verify ? `<a class="crow__verify" href="${esc(c.verify)}" target="_blank" rel="noopener noreferrer">Verify ${arrow}</a>` : ""}
            ${docsOf(c).map((d, k) => `<button class="crow__verify crow__extra" type="button" data-cert="${i}" data-doc="${k}">${esc(d.button || "View " + (d.label || "document"))} ${arrow}</button>`).join("")}
          </div>
          ${c.id ? `<p class="crow__id">${esc(c.idLabel || (isLetter ? "Student ID" : "Credential ID"))} · ${esc(c.id)}</p>` : ""}
        </div>
      </article>`;
    };

    const list = $(".certs__list", sec);
    list.innerHTML = CERTS.map(row).join("");
    const rows = $$(".crow", list);

    // count
    $(".js-cert-count", sec).textContent = pad(n);
    $(".js-cert-word", sec).textContent = n === 1 ? "certificate" : "certificates";

    // reveal (picture from its side, details rise)
    const io = ("IntersectionObserver" in window && !reduceMotion) ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }) : null;

    // filters + "show more"
    let filter = "all", open = false;
    const more = $(".certs__more", sec), moreBtn = $("button", more);
    function render() {
      const match = rows.filter(r => filter === "all" || r.dataset.cat === filter);
      const cap = filter === "all" && !open ? LIMIT : Infinity;
      rows.forEach(r => { r.hidden = true; r.classList.remove("is-first"); });
      match.forEach((r, k) => {
        r.hidden = k >= cap;
        r.classList.toggle("is-flip", k % 2 === 1);                 // zigzag follows what's visible
        if (k === 0) r.classList.add("is-first");
        if (!r.hidden) { if (io) io.observe(r); else r.classList.add("is-in"); }
      });
      const extra = match.length - LIMIT;
      more.hidden = !(filter === "all" && extra > 0);
      moreBtn.setAttribute("aria-expanded", String(open));
      $("span", moreBtn).textContent = open ? "Show less" : `Show ${extra} more ${extra === 1 ? "certificate" : "certificates"}`;
      $("i", moreBtn).textContent = open ? "↑" : "↓";
    }
    moreBtn.addEventListener("click", () => {
      open = !open;
      render();
      if (open) { const r = rows[LIMIT]; if (r) setTimeout(() => $(".crow__btn", r).focus({ preventScroll: true }), 50); }
      else rows[LIMIT - 1].scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    });

    const cats = [];
    CERTS.forEach(c => { const k = slug(c.category); if (c.category && !cats.some(x => x.k === k)) cats.push({ k, name: c.category }); });
    const fWrap = $(".certs__filters", sec);
    if (cats.length > 1) {
      const count = k => CERTS.filter(c => slug(c.category) === k).length;
      fWrap.innerHTML = `<button class="cf is-on" type="button" data-f="all" aria-pressed="true">All <i>${n}</i></button>` +
        cats.map(c => `<button class="cf" type="button" data-f="${c.k}" aria-pressed="false">${esc(c.name)} <i>${count(c.k)}</i></button>`).join("");
      fWrap.hidden = false;
      fWrap.addEventListener("click", e => {
        const b = e.target.closest(".cf"); if (!b) return;
        $$(".cf", fWrap).forEach(x => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
        filter = b.dataset.f; open = false;
        render();
      });
    }
    render();

    sec.hidden = false;
    $$(".js-cert-nav").forEach(li => (li.hidden = false));

    // open / view
    sec.addEventListener("click", e => {
      const b = e.target.closest("[data-cert]"); if (!b) return;
      const base = CERTS[+b.dataset.cert];
      // a second document (e.g. Letter of Recommendation) opens in the same viewer
      const doc = b.dataset.doc != null ? docsOf(base)[+b.dataset.doc] : null;
      const c = doc
        ? { title: `${base.issuer || base.title}: ${doc.label || "Document"}`, issuer: base.issuer, date: base.date, file: doc.file }
        : base;
      if (!c.file && c.verify) { window.open(c.verify, "_blank", "noopener"); return; }
      if (!c.file) { showActivity({ kind: "soon", title: "Certificate coming soon", sub: c.issuer || "Being uploaded ✦" }); return; }
      if (!isImg(c.file)) {                          // PDF or verification link → new tab
        window.open(c.file, "_blank", "noopener");
        showActivity({ kind: "brand", brand: "cv", title: "Opening certificate", sub: c.issuer || "" });
        return;
      }
      const cvImg = $(".cv-box__img", certBox), cvIn = $(".cv-box__inner", certBox);
      cvIn.classList.remove("is-portrait");
      cvImg.onload = () => cvIn.classList.toggle("is-portrait", cvImg.naturalHeight > cvImg.naturalWidth);
      cvImg.src = c.file;
      cvImg.alt = doc ? c.title : `${c.title} certificate`;
      $("#cvTitle").textContent = c.title;
      $("#cvMeta").textContent = [c.issuer, c.date].filter(Boolean).join(" · ");
      $(".cv-box__dl", certBox).href = c.file;
      const ver = $(".cv-box__verify", certBox);
      ver.hidden = !c.verify;
      if (c.verify) ver.href = c.verify;
      certBox.hidden = false;
      certBox._from = b;
      $(".cv-box__close", certBox).focus();
    });
  })();
  if (certBox) {
    const closeBox = () => { if (certBox.hidden) return; certBox.hidden = true; if (certBox._from) certBox._from.focus(); };
    certBox.addEventListener("click", e => { if (e.target === certBox || e.target.closest(".cv-box__close")) closeBox(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeBox(); });
  }

  /* ---------------------------------------------------------
     0b. MOMENTS: photo strip built from SITE_CONFIG.moments (js/config.js)
     Always slides right → left at a calm, constant speed. Hover = black & white + story.
     --------------------------------------------------------- */
  (function buildMoments() {
    const sec = $("#moments"), box = $("#photoBox");
    const PH = (Array.isArray(CFG.moments) ? CFG.moments : []).filter(p => p && p.photo);
    if (!sec || !PH.length) return;                       // empty list → section stays hidden
    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
    const strip = $(".moments__strip", sec), track = $(".moments__track", sec);
    const tile = (p, i, copy) => `
      <figure class="mph${p.wide === "pano" ? " mph--wide mph--pano" : p.wide ? " mph--wide" : ""}" data-i="${i}" ${copy ? 'aria-hidden="true"' : 'tabindex="0" role="button" aria-label="Open photo: ' + esc(p.caption || p.story || "") + '"'}>
        <div class="mph__img"><img src="${esc(p.photo)}" alt="${copy ? "" : esc(p.story || p.caption || "")}" loading="lazy" decoding="async" draggable="false">
          ${p.story ? `<div class="mph__story"><p>${esc(p.story)}</p><span>Click to view ↗</span></div>` : ""}</div>
        <figcaption>${p.caption ? `<span class="mph__cap">${esc(p.caption)}</span>` : ""}${p.place ? `<span class="mph__meta">${esc(p.place)}</span>` : ""}</figcaption>
      </figure>`;
    // two identical sets side by side → a seamless endless loop
    let one = PH.map((p, i) => tile(p, i, false)).join("");
    let copy = PH.map((p, i) => tile(p, i, true)).join("");
    if (PH.length < 5) { one += PH.map((p, i) => tile(p, i, true)).join(""); copy += copy; }   // few photos → fill the width
    track.innerHTML = `<div class="moments__set">${one}</div><div class="moments__set" aria-hidden="true">${copy}</div>`;
    sec.hidden = false;

    // constant speed on every screen: about 52px per second (calm mid speed, never stops)
    const SPEED = Math.max(20, parseInt(CFG.momentsSpeed, 10) || 52);
    const setSpeed = () => track.style.setProperty("--dur", Math.max(10, Math.round(track.scrollWidth / 2 / SPEED)) + "s");
    setSpeed();
    window.addEventListener("resize", setSpeed);
    $$("img", track).forEach(im => im.addEventListener("load", setSpeed, { once: true }));

    // hover that follows the moving photos: the strip never stops, so re-check what's under the mouse
    if (window.matchMedia("(hover: hover)").matches) {
      let px = -1, py = -1, cur = null;
      const setHover = el => { if (el === cur) return; if (cur) cur.classList.remove("is-hover"); cur = el; if (cur) cur.classList.add("is-hover"); };
      const check = () => { if (px < 0) return setHover(null); const el = document.elementFromPoint(px, py); setHover(el && strip.contains(el) ? el.closest(".mph") : null); };
      let timer = 0;
      strip.addEventListener("pointerenter", () => { if (!timer) timer = setInterval(check, 120); });
      strip.addEventListener("pointermove", e => { px = e.clientX; py = e.clientY; check(); });
      strip.addEventListener("pointerleave", () => { px = py = -1; check(); clearInterval(timer); timer = 0; });
      window.addEventListener("scroll", () => { if (px >= 0) check(); }, { passive: true });
    }

    // click / tap / Enter → bigger view
    if (!box) return;
    const open = (i, from) => {
      const p = PH[i], img = $(".cv-box__img", box), inner = $(".cv-box__inner", box);
      inner.classList.remove("is-portrait");
      img.onload = () => inner.classList.toggle("is-portrait", img.naturalHeight > img.naturalWidth);
      img.src = p.full || p.photo;
      img.alt = p.story || p.caption || "";
      $("#pbStory").textContent = p.story || p.caption || "";
      $("#pbPlace").textContent = p.place || "";
      box.hidden = false;
      box._from = from;
      $(".cv-box__close", box).focus();
    };
    track.addEventListener("click", e => { const f = e.target.closest(".mph"); if (f) open(+f.dataset.i, f); });
    track.addEventListener("keydown", e => { const f = e.target.closest(".mph"); if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+f.dataset.i, f); } });
    const close = () => { if (box.hidden) return; box.hidden = true; if (box._from && box._from.focus) box._from.focus({ preventScroll: true }); };
    box.addEventListener("click", e => { if (e.target === box || e.target.closest(".cv-box__close")) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  })();

  /* ---------------------------------------------------------
     PROJECT POSTERS: click → full-size view (same viewer style as certificates)
     --------------------------------------------------------- */
  const POSTER = { list: [], i: -1, go: () => {}, isOpen: () => false };   // the island's viewer mode talks to this
  (() => {
    const box = $("#posterBox");
    if (!box) return;
    const img = $(".cv-box__img", box), link = $(".pp-open", box);
    const list = $$("[data-poster]");
    POSTER.list = list;
    POSTER.isOpen = () => !box.hidden;
    const show = (b, nav) => {
      const card = b.closest(".project");
      const title = card ? $(".project__title", card) : null;
      const arrow = card ? $(".round-arrow", card) : null;
      const pic = $("img", b);
      img.src = b.dataset.full || pic.currentSrc || pic.src;   // always the full HD file in the big view
      img.alt = pic.alt;
      $("#ppTitle").textContent = title ? title.textContent : "";
      const href = arrow && arrow.getAttribute("href");
      link.hidden = !href || href === "#";
      if (!link.hidden) link.href = href;
      POSTER.i = list.indexOf(b);
      POSTER.title = title ? title.textContent : "";
      POSTER.thumb = pic.currentSrc || pic.src;
      if (nav) { img.classList.remove("is-swap"); void img.offsetWidth; img.classList.add("is-swap"); }
      box.hidden = false;
      box._from = b;
      if (!nav) $(".cv-box__close", box).focus();
      document.dispatchEvent(new CustomEvent("poster:change"));
    };
    POSTER.go = d => { if (box.hidden || !list.length) return; show(list[(POSTER.i + d + list.length) % list.length], true); };
    list.forEach(b => b.addEventListener("click", () => show(b, false)));
    const close = () => {
      if (box.hidden) return;
      box.hidden = true;
      if (box._from) box._from.focus({ preventScroll: true });
      document.dispatchEvent(new CustomEvent("poster:close"));
    };
    box.addEventListener("click", e => { if (e.target === box || e.target.closest(".cv-box__close")) close(); });
    document.addEventListener("keydown", e => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") { e.preventDefault(); POSTER.go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); POSTER.go(-1); }
    });
    // swipe left / right on phones
    let sx = null, sy = 0;
    box.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) POSTER.go(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  /* ---------------------------------------------------------
     1. LIVE CLOCK (Indian Standard Time)
     --------------------------------------------------------- */
  const tz = "Asia/Kolkata";
  const dateFmt = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", day: "2-digit", month: "short", year: "numeric" });
  const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  const shortFmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: true });
  const hourFmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" });

  const istHour = () => parseInt(hourFmt.format(new Date()), 10) % 24;
  const istShort = () => shortFmt.format(new Date()).toUpperCase();

  function tick() {
    const now = new Date();
    const p = {};
    dateFmt.formatToParts(now).forEach(x => (p[x.type] = x.value));
    const dateStr = `${p.weekday}, ${p.day} ${p.month}, ${p.year}`.toUpperCase();
    const shortFull = istShort();
    $$(".js-strip-date").forEach(e => (e.textContent = dateStr));
    $$(".js-strip-time").forEach(e => (e.textContent = timeFmt.format(now).toUpperCase()));
    $$(".js-short-time").forEach(e => (e.textContent = shortFull.replace(/\s?[AP]M$/, "")));
    $$(".js-footer-time").forEach(e => (e.textContent = shortFull));
  }
  tick();
  setInterval(tick, 1000);
  $$(".js-year").forEach(e => (e.textContent = new Date().getFullYear()));

  /* ---------------------------------------------------------
     2. DYNAMIC ISLAND NAVBAR
     --------------------------------------------------------- */
  const island = $("#island");
  const full = $(".island__full", island);
  const mini = $(".island__mini", island);
  const act = $(".island__activity", island);
  const mobile = $(".island__mobile", island);
  const bar = $(".island__bar", island);
  const menuBtn = $("#menuBtn");
  const viewer = $(".island__viewer", island);

  let hovering = false, compact = false, pinned = false, open = false, activity = false, viewing = false;
  let lastY = window.scrollY;

  function sizeIsland() {
    if (isMobileNav()) {
      island.style.removeProperty("--iw");
      const h = activity ? act.offsetHeight : viewing ? viewer.offsetHeight : open ? mobile.scrollHeight : bar.offsetHeight;
      island.style.setProperty("--ih", h + "px");
      return;
    }
    const layer = activity ? act : viewing ? viewer : compact ? mini : full;
    const h = layer.offsetHeight;
    island.style.setProperty("--iw", Math.ceil(layer.scrollWidth) + "px");
    island.style.setProperty("--ih", Math.ceil(h) + "px");
  }

  function setCompact(state) {
    if (state === compact) return;
    compact = state;
    island.classList.toggle("is-compact", compact);
    full.setAttribute("aria-hidden", compact ? "true" : "false");
    sizeIsland();
  }

  function evaluateIsland() {
    const y = window.scrollY;
    island.classList.toggle("is-scrolled", y > 30);
    if (isMobileNav()) { setCompact(false); lastY = y; return; }
    const goingDown = y > lastY + 2;
    const goingUp = y < lastY - 6;
    if (y < 140) { pinned = false; setCompact(false); }
    else if (hovering || island.matches(":focus-within") || pinned) setCompact(false);
    else if (goingDown) setCompact(true);
    else if (goingUp) setCompact(false);
    if (goingDown && y - lastY > 40) pinned = false;
    lastY = y;
  }

  island.addEventListener("mouseenter", () => {
    hovering = true;
    if (isMobileNav()) return;
    setCompact(false);
  });
  island.addEventListener("mouseleave", () => {
    hovering = false;
    if (isMobileNav()) return;
    if (window.scrollY > 140 && !pinned) setCompact(true);
  });
  island.addEventListener("focusin", () => { if (!isMobileNav()) setCompact(false); });
  mini.addEventListener("click", () => { pinned = true; setCompact(false); });

  function setOpen(state) {
    open = state;
    island.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    sizeIsland();
  }
  menuBtn.addEventListener("click", e => { e.stopPropagation(); setOpen(!open); });
  $$(".island__panel a, .island__mobile .island__brand").forEach(a => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("click", e => { if (open && !island.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && open) { setOpen(false); menuBtn.focus(); } });

  /* ---------------------------------------------------------
     3. LIVE ACTIVITIES: the island morphs to show what just happened
     --------------------------------------------------------- */
  const actIcon = $(".act__icon", act);
  const actTitle = $(".act__title", act);
  const actSub = $(".act__sub", act);
  const live = $("#liveRegion");
  const BRAND = { whatsapp: "b-whatsapp", linkedin: "b-linkedin", github: "b-github", instagram: "b-instagram", email: "b-gmail", cv: "b-pdf" };
  const ICON = { success: "i-check", info: "i-arrow-ur", soon: "i-clock", error: "i-alert", night: "i-moon", sun: "i-sun" };
  let actTimer;

  function showActivity({ kind = "info", title = "", sub = "", brand = "", duration = 2600 }) {
    clearTimeout(actTimer);
    if (open) setOpen(false);
    actIcon.dataset.kind = kind === "night" ? "info" : kind;
    if (kind === "brand") actIcon.innerHTML = `<svg><use href="#${BRAND[brand] || "i-arrow-ur"}"/></svg>`;
    else if (kind === "avatar") actIcon.innerHTML = `<img src="assets/img/avatar-thumb.webp" alt="">`;
    else if (kind === "loading") actIcon.innerHTML = "";
    else actIcon.innerHTML = `<svg><use href="#${ICON[kind] || "i-arrow-ur"}"/></svg>`;
    actTitle.textContent = title;
    actSub.textContent = sub;
    actSub.style.display = sub ? "" : "none";
    live.textContent = `${title}. ${sub}`;

    // restart the pop animation
    island.classList.remove("is-activity");
    void island.offsetWidth;
    activity = true;
    island.classList.add("is-activity");
    sizeIsland();
    if (duration) actTimer = setTimeout(hideActivity, duration);
  }
  function hideActivity() {
    clearTimeout(actTimer);
    activity = false;
    island.classList.remove("is-activity");
    sizeIsland();
  }
  island.addEventListener("click", e => { if (activity && act.contains(e.target)) hideActivity(); });

  /* ---------------------------------------------------------
     4. SCROLL PROGRESS RING + CURRENT SECTION
     --------------------------------------------------------- */
  const rings = $$(".ring__bar");
  const secEls = $$(".js-sec");
  const mName = $(".js-mname");
  const SEC = {
    home: ["Hello", "Smeet"], about: ["01 · About", "About"], skills: ["02 · Skills", "Skills"],
    work: ["03 · Work", "Work"], journey: ["04 · Journey", "Journey"], certificates: ["05 · Certificates", "Certificates"], connect: ["06 · Contact", "Contact"]
  };
  let currentSec = "home";

  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    rings.forEach(r => (r.style.strokeDashoffset = (100 - p).toFixed(2)));
  }

  function setSectionLabel(id) {
    let [desk, mob] = SEC[id] || SEC.home;
    // use the section's own label ("06 / Connect") so the number is always right
    const lab = id !== "home" && $(`[data-section="${id}"] .label`);
    if (lab) desk = lab.textContent.trim().replace(/\s*\/\s*/, " · ");
    secEls.forEach(e => (e.textContent = desk));
    if (mName && mName.textContent !== mob) {
      mName.classList.add("is-swap");
      setTimeout(() => { mName.textContent = mob; mName.classList.remove("is-swap"); }, 180);
    }
    if (compact) sizeIsland();
  }

  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => { evaluateIsland(); updateProgress(); scrollTicking = false; });
  }, { passive: true });

  window.addEventListener("resize", () => { if (!isMobileNav() && open) setOpen(false); sizeIsland(); fitWordmark(); updateProgress(); });

  // Scroll spy: navbar order matches page order (Home → About → Skills → Work → Journey → Contact)
  const navLinks = $$("[data-nav]");
  function setActive(id) {
    navLinks.forEach(a => a.classList.toggle("is-active", a.dataset.nav === id));
    if (id !== currentSec) { currentSec = id; setSectionLabel(id); }
  }
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.dataset.section); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("[data-section]").forEach(s => spy.observe(s));
  }
  setActive("home");
  updateProgress();

  /* ---------------------------------------------------------
     5. NIGHT / AWAY STATUS (12 AM – 7 AM in India)
     --------------------------------------------------------- */
  const forced = params.get("night");               // ?night=1 or ?night=0 to preview
  const isNight = () => (forced === "1" ? true : forced === "0" ? false : istHour() < 7);

  function applyStatus(night) {
    $$(".js-status-dot").forEach(d => d.classList.toggle("is-away", night));
    $$(".js-status-strip").forEach(e => (e.textContent = night ? "ASLEEP · REPLIES AFTER 7 AM" : "AVAILABLE FOR WORK"));
    $$(".js-status-form").forEach(e => (e.textContent = night ? "Asleep · back at 7 AM" : "Available"));
    $$(".strip__right").forEach(e => (e.dataset.short = night ? "ASLEEP" : "AVAILABLE"));
    sizeIsland();
  }

  /* ---------------------------------------------------------
     6. AVATAR: eyes follow cursor/touch + personality
     --------------------------------------------------------- */
  const sticker = $("#avatar");
  const eyes = $$(".eye", sticker);
  const pupils = eyes.map(e => $(".pupil", e));
  const psst = $(".psst");
  const moodNote = $(".js-mood");
  const hero = $("#home");
  const MOOD_CLASSES = ["is-drowsy", "is-asleep", "is-happy", "is-boop", "is-wink", "is-surprised"];

  let mood = "normal";       // normal | drowsy | nap | night | woke | happy | boop | note
  let moodTimer = null;
  let tracking = true;
  let lastPointer = 0;
  let lastActive = performance.now();
  let boops = 0, boopReset;

  function setNote(html) {
    if (html) { moodNote.innerHTML = html; psst.classList.add("has-mood"); }
    else { psst.classList.remove("has-mood"); moodNote.innerHTML = ""; }
  }

  function baseMood() { return isNight() ? "night" : "normal"; }

  function setMood(next, { note = "", duration = 0 } = {}) {
    clearTimeout(moodTimer);
    mood = next;
    sticker.classList.remove(...MOOD_CLASSES);
    tracking = true;
    switch (next) {
      case "drowsy": sticker.classList.add("is-drowsy"); break;
      case "nap":
      case "night": sticker.classList.add("is-asleep"); tracking = false; break;
      case "woke": sticker.classList.add("is-surprised"); break;
      case "happy": sticker.classList.add("is-happy"); tracking = false; break;
      case "boop": sticker.classList.add("is-boop"); tracking = false; break;
    }
    if (next === "night" && !note) note = nightNote();
    setNote(note);
    if (duration) moodTimer = setTimeout(() => setMood(baseMood()), duration);
  }

  const nightNote = () => `shh… Smeet is asleep 🌙<br>it's ${istShort()} in India`;

  function blink(times = 1) {
    if (mood === "nap" || mood === "night" || mood === "happy") return;
    const once = (n) => {
      sticker.classList.add("is-blink");
      setTimeout(() => {
        sticker.classList.remove("is-blink");
        if (n > 1) setTimeout(() => once(n - 1), 150);
      }, 120);
    };
    once(times);
  }

  function wink(note, duration = 1700) {
    if (mood !== "normal" && mood !== "note") return;
    sticker.classList.add("is-wink");
    setTimeout(() => sticker.classList.remove("is-wink"), 420);
    if (note) { mood = "note"; setNote(note); clearTimeout(moodTimer); moodTimer = setTimeout(() => setMood(baseMood()), duration); }
  }

  // ---- Eye tracking ----
  function lookAt(x, y) {
    if (!tracking) return;
    eyes.forEach((eye, i) => {
      const r = eye.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = x - cx, dy = y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const max = r.width * 0.17;
      const k = Math.min(1, dist / 160);
      pupils[i].style.setProperty("--px", (dx / dist) * max * k + "px");
      pupils[i].style.setProperty("--py", (dy / dist) * max * k + "px");
    });
  }
  function lookDir(pairs) { // [[x,y],[x,y]] normalised -1..1 per eye
    eyes.forEach((eye, i) => {
      const max = eye.getBoundingClientRect().width * 0.17;
      const [nx, ny] = pairs[i] || pairs[0];
      pupils[i].style.setProperty("--px", nx * max + "px");
      pupils[i].style.setProperty("--py", ny * max + "px");
    });
  }

  let raf = null, px = 0, py = 0;
  function queueLook(x, y) {
    px = x; py = y; lastPointer = performance.now();
    if (raf) return;
    raf = requestAnimationFrame(() => { lookAt(px, py); raf = null; });
  }
  window.addEventListener("pointermove", e => queueLook(e.clientX, e.clientY), { passive: true });
  window.addEventListener("touchstart", e => { const t = e.touches[0]; if (t) queueLook(t.clientX, t.clientY); }, { passive: true });
  window.addEventListener("touchmove", e => { const t = e.touches[0]; if (t) queueLook(t.clientX, t.clientY); }, { passive: true });
  document.addEventListener("mouseleave", () => tracking && lookDir([[0, 0]]));

  // ---- Activity → wake up from idle naps ----
  function onUserActive() {
    lastActive = performance.now();
    if (mood === "drowsy") { setMood("normal"); blink(2); }
    else if (mood === "nap") {
      setMood("woke", { note: "oh! hi there 👋<br>I wasn't sleeping, promise", duration: 2600 });
      blink(2);
    }
  }
  ["pointermove", "scroll", "keydown", "touchstart", "wheel"].forEach(ev =>
    window.addEventListener(ev, onUserActive, { passive: true }));

  // ---- Click / tap the avatar ----
  sticker.addEventListener("click", () => {
    lastActive = performance.now();
    if (mood === "night") {
      setMood("woke", { note: "oh! you woke me up 😳<br>I'll reply in the morning", duration: 5000 });
      blink(2);
      return;
    }
    if (mood === "nap" || mood === "drowsy") { onUserActive(); return; }
    boops++;
    clearTimeout(boopReset);
    boopReset = setTimeout(() => (boops = 0), 4000);
    const lines = ["boop! 😆", "hey, that tickles!", "okay okay 🙈", "stop it, I'm shy ☺️", "you're persistent, I like that.<br>let's work together?"];
    setMood("boop", { note: lines[Math.min(boops - 1, lines.length - 1)], duration: 1600 });
    lookDir([[0.9, 0.25], [-0.9, 0.25]]);          // cross-eyed
    setTimeout(() => { if (mood === "boop") sticker.classList.remove("is-boop"); }, 600);
  });

  // ---- Little reactions in the hero ----
  const viewBtn = $(".hero__actions .btn--ink");
  const cvBtn = $(".hero__actions .btn--ghost");
  if (viewBtn) viewBtn.addEventListener("mouseenter", () => wink("ooh, good choice 😉"));
  if (cvBtn) cvBtn.addEventListener("mouseenter", () => wink("my whole story,<br>in one PDF 📄"));
  $$(".project").forEach(card => card.addEventListener("mouseenter", () => wink()));
  const photo = $(".photo-card img");
  if (photo) photo.addEventListener("mouseenter", () => { if (mood === "normal") { mood = "note"; setNote("yep, that's the real me 😄"); clearTimeout(moodTimer); moodTimer = setTimeout(() => setMood(baseMood()), 1800); } });

  // ---- "Welcome back" + happy after a message ----
  let wentDeep = false, happyName = null;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      if (happyName) {
        setMood("happy", { note: `thanks for the message,<br>${happyName}! 🎉`, duration: 4200 });
        happyName = null; wentDeep = false;
      } else if (wentDeep && mood === "normal") {
        wentDeep = false;
        setTimeout(() => wink("oh, you're back! 👋", 2200), 350);
      }
    }, { threshold: 0.45 }).observe(hero);
  }
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0 && window.scrollY / max > 0.55) wentDeep = true;
  }, { passive: true });

  // ---- Background loops: idle look-around, blinking, drowsiness, night ----
  if (!reduceMotion) {
    const spots = [[0, 0], [-.8, -.2], [.8, -.3], [.3, .7], [-.5, .5], [0, -.8], [.9, .2]];
    setInterval(() => {
      if (!tracking || performance.now() - lastPointer < 2600) return;
      lookDir([spots[Math.floor(Math.random() * spots.length)]]);
    }, 1700);

    (function blinkLoop() {
      setTimeout(() => { if (mood === "normal" || mood === "note" || mood === "woke") blink(Math.random() < .25 ? 2 : 1); blinkLoop(); },
        2600 + Math.random() * 3200);
    })();
  }

  setInterval(() => {
    const idle = performance.now() - lastActive;
    const night = isNight();
    if (night && (mood === "normal" || mood === "drowsy" || mood === "nap")) setMood("night");
    else if (!night && mood === "night") setMood("normal");
    else if (mood === "night") setNote(nightNote());     // keep the time fresh
    if (mood === "normal" && idle > 20000) setMood("drowsy", { note: "getting a little sleepy…" });
    else if (mood === "drowsy" && idle > 38000) setMood("nap", { note: "zzz… wake me up?<br>(move your mouse)" });
  }, 1000);

  applyStatus(isNight());
  setInterval(() => applyStatus(isNight()), 60000);
  if (isNight()) setMood("night");

  /* ---------------------------------------------------------
     7. SCROLL REVEAL + COUNTERS
     --------------------------------------------------------- */
  function countUp(el, to, dur = 1300) {
    if (reduceMotion) { el.textContent = to.toLocaleString("en-US"); return; }
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3))).toLocaleString("en-US");
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = "0";
    requestAnimationFrame(step);
  }

  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.filter(en => en.isIntersecting).forEach((en, i) => {
        const el = en.target;
        el.style.transitionDelay = Math.min(i * 70, 350) + "ms";
        el.classList.add("is-in");
        $$("[data-count]", el).forEach(c => countUp(c, +c.dataset.count));
        io.unobserve(el);
        setTimeout(() => (el.style.transitionDelay = ""), 1400);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-in"));
  }

  /* ---------------------------------------------------------
     SKILLS MOTION: pills pop in column by column (CFG.skillsMotion)
     --------------------------------------------------------- */
  (function skillsMotion() {
    const box = $(".skills"); if (!box) return;
    const MODES = ["wave", "float", "magnet", "off"];
    const ask = new URLSearchParams(location.search).get("skills");
    let mode = MODES.includes(ask) ? ask : (MODES.includes(CFG.skillsMotion) ? CFG.skillsMotion : "wave");
    const pick = ask !== null;                                     // ?skills=choose shows the style switcher
    const cols = $$(".skills__col", box);
    function apply() {
      box.classList.toggle("skills--float", mode === "float");
      box.classList.toggle("skills--magnet", mode === "magnet");
      box.classList.toggle("skills--off", mode === "off");
      if (mode !== "magnet") $$(".pill", box).forEach(p => p.style.translate = "");
    }
    // delay = row in the column + how many columns sit to its left in the same line → a diagonal wave
    function go(col) {
      const top = col.offsetTop, left = cols.filter(c => c.offsetTop === top && c.offsetLeft < col.offsetLeft).length;
      $$(".pill", col).forEach((p, r) => {
        p.style.setProperty("--d", (0.15 + (r + left) * 0.09).toFixed(2) + "s");
        p.style.setProperty("--fd", (-Math.random() * 4.2).toFixed(2) + "s");
      });
      col.classList.add("is-go");
    }
    apply();
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { go(e.target); io.unobserve(e.target); } }), { threshold: 0.35 });
      cols.forEach(c => io.observe(c));
    } else cols.forEach(go);
    // C · magnetic (mouse only): each pill leans up to 6px towards the cursor
    if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let raf = 0, mx = 0, my = 0;
      const pills = $$(".pill", box);
      const pull = () => {
        raf = 0;
        pills.forEach(p => {
          const b = p.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
          const dx = mx - cx, dy = my - cy, dist = Math.hypot(dx, dy), reach = b.width / 2 + 70;
          if (dist < reach) { const k = (1 - dist / reach) * 0.22; p.style.translate = `${Math.max(-6, Math.min(6, dx * k)).toFixed(1)}px ${Math.max(-6, Math.min(6, dy * k)).toFixed(1)}px`; }
          else p.style.translate = "";
        });
      };
      box.addEventListener("mousemove", e => { if (mode !== "magnet") return; mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(pull); });
      box.addEventListener("mouseleave", () => pills.forEach(p => p.style.translate = ""));
    }
    if (pick) {
      const bar = document.createElement("div");
      bar.className = "pp-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Skills motion");
      bar.innerHTML = '<span>Skills</span><button type="button" data-sm="wave">A · Wave</button><button type="button" data-sm="float">B · Float</button><button type="button" data-sm="magnet">C · Magnetic</button><button type="button" data-sm="off">Off</button>';
      const mark = () => $$("button", bar).forEach(b => b.classList.toggle("on", b.dataset.sm === mode));
      bar.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        mode = b.dataset.sm; apply(); mark();
        cols.forEach(c => c.classList.remove("is-go")); void box.offsetWidth; cols.forEach(go);   // replay the entrance
      });
      mark(); document.body.appendChild(bar);
    }
  })();

  /* ---------------------------------------------------------
     8. SOLAR SYSTEM: stops when the cursor enters, so planets are easy to click
     --------------------------------------------------------- */
  const system = $("#system");
  // Keep every orbit on the same clock: the speeds/angles are tuned so no 3 planets ever line up,
  // which only holds while all orbits start together.
  function syncOrbits() {
    if (!document.getAnimations) return;
    const anims = document.getAnimations().filter(a => a.effect && a.effect.target && system.contains(a.effect.target));
    const ref = anims.find(a => a.startTime !== null);
    if (ref) anims.forEach(a => { if (a.startTime !== null) a.startTime = ref.startTime; });
  }
  window.addEventListener("load", syncOrbits);
  system.addEventListener("mouseenter", () => system.classList.add("is-paused"));
  system.addEventListener("mouseleave", () => system.classList.remove("is-paused"));
  $$(".planet", system).forEach(p => {
    // bring this planet's orbit to the front so its tooltip is never hidden behind the sun or other planets
    const layers = [p.closest(".orbit"), p.closest(".arm")];
    const front = on => layers.forEach(l => l && l.classList.toggle("is-front", on));
    p.addEventListener("mouseenter", () => front(true));
    p.addEventListener("mouseleave", () => front(false));
    p.addEventListener("focus", () => { system.classList.add("is-paused"); front(true); });
    p.addEventListener("blur", () => { system.classList.remove("is-paused"); front(false); });
  });

  // Particles: each planet leaves little particles in its own brand colour (CFG.particles)
  //   "loop" = A Moon dust → B Comet trail → C Sparkles, switching every CFG.particlesLoopSeconds of orbit movement
  (function particles() {
    const MODES = ["loop", "trail", "dust", "spark", "mix", "rev", "off"];
    const ask = new URLSearchParams(location.search).get("particles");
    let mode = MODES.includes(ask) ? ask : (MODES.includes(CFG.particles) ? CFG.particles : "loop");
    const chooser = ask !== null;                                  // ?particles=choose shows the style switcher
    if (mode === "off" && !chooser) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const LOOP = ["dust", "trail", "spark"];                       // A → B → C → A …
    let loopI = 0, loopAcc = 0;
    const cv = document.createElement("canvas");
    cv.className = "system__particles"; cv.setAttribute("aria-hidden", "true");
    system.insertBefore(cv, $(".sun-ring", system));            // behind the orbits and planets
    const ctx = cv.getContext("2d"), PAD = 40;
    const COL = { whatsapp: "37,211,102", email: "234,67,53", linkedin: "10,102,194", github: "28,27,25", instagram: "221,42,123", cv: "210,85,43" };
    const planets = $$(".planet", system).map(el => {
      const o = el.closest(".orbit");
      const ring = o.classList.contains("orbit--1") ? 0 : o.classList.contains("orbit--2") ? 1 : 2;
      return { el, ring, c: COL[el.dataset.link] || "210,85,43", x: 0, y: 0, r: 0, a: null, d: 0, dir: 1, moving: 1, hover: false, style: "trail", dust: 0, moons: [] };
    });
    planets.forEach(p => {
      p.el.addEventListener("mouseenter", () => p.hover = true);
      p.el.addEventListener("mouseleave", () => p.hover = false);
      for (let i = 0; i < 7; i++) p.moons.push({ ang: Math.random() * 6.283, sp: (.5 + Math.random() * .7) * (i % 2 ? 1 : -1), off: 7 + Math.random() * 12, sz: .9 + Math.random() * 1.5, tw: Math.random() * 6.283 });
    });
    // the loop follows the real orbit movement (it waits while the orbit is paused):
    // 15 s on a 45 s orbit = every 120° of the inner orbit. Orbit speeds themselves are not touched.
    const ref = planets.find(p => p.ring === 0);
    const innerDur = parseFloat(getComputedStyle($(".orbit--1", system)).getPropertyValue("--d")) || 45;
    const loopSec = Math.max(3, Number(CFG.particlesLoopSeconds) || 15);
    const STEP = 6.283 * Math.min(1, loopSec / innerDur);
    function styleFor(p) {
      if (mode === "loop") return LOOP[loopI];
      if (mode === "mix") return ["dust", "trail", "spark"][p.ring];      // inner A · middle B · outer C
      if (mode === "rev") return ["spark", "trail", "dust"][p.ring];      // inner C · middle B · outer A
      return mode;                                                         // dust / trail / spark / off
    }
    let parts = [], W = 0, H = 0, cx = 0, cy = 0, last = performance.now(), visible = false;
    function size() {
      const r = system.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width + PAD * 2; H = r.height + PAD * 2;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function locate(dt) {
      const s = system.getBoundingClientRect();
      cx = s.width / 2 + PAD; cy = s.height / 2 + PAD;
      planets.forEach(p => {
        const b = p.el.getBoundingClientRect();
        p.x = b.left - s.left + b.width / 2 + PAD; p.y = b.top - s.top + b.height / 2 + PAD; p.r = b.width / 2;
        const a = Math.atan2(p.y - cy, p.x - cx);
        p.d = 0;
        if (p.a !== null && dt > 0) {
          let d = a - p.a; if (d > Math.PI) d -= 6.283; if (d < -Math.PI) d += 6.283;
          p.d = d;
          if (Math.abs(d) > 1e-5) p.dir = d > 0 ? 1 : -1;
          p.moving += ((Math.abs(d) > 1e-5 ? 1 : 0) - p.moving) * Math.min(1, dt * 4);
        }
        p.a = a;
      });
    }
    function add(p, n, fn) { while (n > 0) { if (Math.random() < n) fn(p); n--; } }
    function trail(p) {
      const ta = p.a + p.dir * Math.PI / 2, bx = -Math.cos(ta), by = -Math.sin(ta);
      const nx = Math.cos(p.a), ny = Math.sin(p.a), spread = (Math.random() - .5) * p.r * 1.1;
      parts.push({ x: p.x + bx * p.r * .3 + nx * spread, y: p.y + by * p.r * .3 + ny * spread,
        vx: bx * (1 + Math.random() * 3) + nx * (Math.random() - .5) * 2.4, vy: by * (1 + Math.random() * 3) + ny * (Math.random() - .5) * 2.4,
        life: 0, max: 2.6 + Math.random() * 2.4, sz: .7 + Math.random() * 1.6, c: p.c, star: false });
    }
    function spark(p) {
      const ang = Math.random() * 6.283, d = p.r + 2 + Math.random() * 6, big = Math.random() < .35;
      parts.push({ x: p.x + Math.cos(ang) * d, y: p.y + Math.sin(ang) * d,
        vx: Math.cos(ang) * (5 + Math.random() * 7), vy: Math.sin(ang) * (5 + Math.random() * 7) - 4,
        life: 0, max: 1.4 + Math.random() * 1.4, sz: big ? 3.2 + Math.random() * 2 : 1 + Math.random() * 1.3, c: p.c, star: big });
    }
    function star(x, y, r) {
      ctx.beginPath(); ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
    }
    function frame(t) {
      requestAnimationFrame(frame);
      const dt = Math.min(.05, (t - last) / 1000); last = t;
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      locate(dt);
      if (mode === "loop") {                                         // count the real turn (stops while the orbit is paused)
        loopAcc += Math.abs(ref.d);
        if (loopAcc >= STEP) { loopAcc -= STEP; loopI = (loopI + 1) % LOOP.length; }
      }
      const k = W < 460 ? .6 : 1;
      planets.forEach(p => {
        p.style = styleFor(p);
        p.dust += ((p.style === "dust" ? 1 : 0) - p.dust) * Math.min(1, dt * 2.5);    // moons fade in / out smoothly
        if (p.dust > .01) p.moons.forEach(m => {
          m.ang += m.sp * dt * (p.hover ? 2.4 : 1); m.tw += dt * 2;
          const R = p.r + m.off;
          ctx.fillStyle = `rgba(${p.c},${((.35 + .35 * (Math.sin(m.tw) * .5 + .5)) * p.dust).toFixed(3)})`;
          ctx.beginPath(); ctx.arc(p.x + Math.cos(m.ang) * R, p.y + Math.sin(m.ang) * R * .82, m.sz, 0, 6.283); ctx.fill();
        });
        if (p.style === "trail") add(p, (p.hover ? 60 : 26) * (.25 + .75 * p.moving) * k * dt, trail);
        else if (p.style === "spark") add(p, (p.hover ? 26 : 9) * k * dt, spark);
      });
      for (let i = parts.length - 1; i >= 0; i--) {                  // old particles live out their life → soft switch
        const q = parts[i]; q.life += dt;
        if (q.life >= q.max) { parts.splice(i, 1); continue; }
        q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= .985; q.vy *= .985;
        const f = q.life / q.max, fade = f < .15 ? f / .15 : 1 - (f - .15) / .85;
        ctx.fillStyle = `rgba(${q.c},${(fade * .7).toFixed(3)})`;
        if (q.star) star(q.x, q.y, q.sz * (1 - f * .4));
        else { ctx.beginPath(); ctx.arc(q.x, q.y, q.sz * (1 - f * .5), 0, 6.283); ctx.fill(); }
      }
      if (parts.length > 900) parts.splice(0, parts.length - 900);
    }
    size(); window.addEventListener("resize", size);
    new IntersectionObserver(e => { visible = e[0].isIntersecting; if (!visible) planets.forEach(p => p.a = null); }).observe(system);
    if (chooser) {
      const bar = document.createElement("div");
      bar.className = "pp-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Particle style");
      bar.innerHTML = '<span>Particles</span><button type="button" data-pp="loop">Loop</button><button type="button" data-pp="dust">A</button><button type="button" data-pp="trail">B</button><button type="button" data-pp="spark">C</button><button type="button" data-pp="off">Off</button>';
      const mark = () => $$("button", bar).forEach(b => b.classList.toggle("on", b.dataset.pp === mode));
      bar.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; mode = b.dataset.pp; if (mode === "loop") { loopI = 0; loopAcc = 0; } mark(); });
      mark(); document.body.appendChild(bar);
    }
    requestAnimationFrame(frame);
  })();

  /* ---------------------------------------------------------
     9. LINKS FROM CONFIG + COPY EMAIL (all feedback goes to the island)
     --------------------------------------------------------- */
  const NAMES = { whatsapp: "WhatsApp", linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", cv: "CV", email: "Email" };
  function resolve(key) {
    if (key.startsWith("project:")) return (CFG.projects || {})[key.split(":")[1]] || "";
    switch (key) {
      case "email": return CFG.email ? `mailto:${CFG.email}` : "";
      case "whatsapp": {
        const n = String(CFG.whatsapp || "").replace(/\D/g, "");
        return n ? `https://wa.me/${n}?text=${encodeURIComponent(CFG.whatsappMessage || "Hi Smeet!")}` : "";
      }
      default: return CFG[key] || "";
    }
  }
  const host = url => { try { return new URL(url, location.href).hostname.replace(/^www\./, ""); } catch (_) { return ""; } };

  $$("[data-link]").forEach(a => {
    const key = a.dataset.link;
    const url = resolve(key);
    const isProject = key.startsWith("project:");
    if (url) {
      a.href = url;
      if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      if (key === "cv") { a.setAttribute("download", ""); a.target = "_blank"; }
      a.addEventListener("click", () => {
        if (key === "email") showActivity({ kind: "brand", brand: "email", title: "Opening your mail app", sub: CFG.email });
        else if (key === "cv") showActivity({ kind: "brand", brand: "cv", title: "Downloading CV", sub: "Smeet Jariwala · PDF" });
        else if (isProject) showActivity({ kind: "info", title: "Opening project", sub: host(url) });
        else showActivity({ kind: "brand", brand: key, title: `Opening ${NAMES[key]}`, sub: key === "whatsapp" ? "Say hi 👋" : host(url) });
      });
    } else {
      a.href = "#";
      a.addEventListener("click", e => {
        e.preventDefault();
        if (key === "cv") showActivity({ kind: "soon", title: "CV coming soon", sub: "Email me for a copy" });
        else if (isProject) showActivity({ kind: "soon", title: "Case study coming soon", sub: "Being written ✦" });
        else showActivity({ kind: "soon", title: `${NAMES[key] || "Link"} coming soon`, sub: "Not added yet" });
      });
    }
  });
  if (CFG.email) $$('[data-text="email"]').forEach(e => (e.textContent = CFG.email));

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (_) {
      const t = document.createElement("textarea");
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      t.remove(); return ok;
    }
  }
  $$("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const ok = await copyText(CFG.email || "");
      const label = $("span", btn);
      if (ok) {
        showActivity({ kind: "success", title: "Email copied", sub: CFG.email });
        btn.classList.add("is-copied"); label.textContent = "Copied ✓";
        setTimeout(() => { btn.classList.remove("is-copied"); label.textContent = "Copy email"; }, 2200);
      } else {
        showActivity({ kind: "error", title: "Couldn't copy", sub: CFG.email });
      }
    });
  });

  /* ---------------------------------------------------------
     10. CONTACT FORM
     --------------------------------------------------------- */
  const form = $("#form");
  const err = $("#formError");
  const success = $("#formSuccess");
  const sendBtn = $("#sendBtn");
  const fName = $("#f-name"), fEmail = $("#f-email"), fMsg = $("#f-msg");

  function fieldError(input, msg) {
    input.closest(".field").classList.add("has-error");
    err.textContent = "→ " + msg;
    input.focus();
  }
  [fName, fEmail].forEach(i => i.addEventListener("input", () => { i.closest(".field").classList.remove("has-error"); err.textContent = ""; }));

  function showSuccess(name, text) {
    const first = name.split(" ")[0] || "friend";
    $("#successName").textContent = first;
    if (text) $("#successText").textContent = text;
    form.hidden = true;
    success.hidden = false;
    $("#contact-form").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    happyName = first;                       // the avatar will thank them in the hero
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const name = fName.value.trim();
    const email = fEmail.value.trim();
    const msg = fMsg.value.trim();
    const topic = (form.querySelector('input[name="topic"]:checked') || {}).value || "General";

    if (!name) return fieldError(fName, "Please enter your name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fieldError(fEmail, "Please enter a valid email address");
    err.textContent = "";

    if (form._gotcha && form._gotcha.value) { showSuccess(name); return; }

    if (CFG.formEndpoint) {
      sendBtn.disabled = true;
      $(".btn__text", sendBtn).textContent = "Sending…";
      showActivity({ kind: "loading", title: "Sending message…", sub: `to ${CFG.email || "Smeet"}`, duration: 0 });
      try {
        const res = await fetch(CFG.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        if (!res.ok) throw new Error("Request failed");
        showActivity({ kind: "avatar", title: "Message sent!", sub: "Smeet will reply within 24 hrs", duration: 3800 });
        showSuccess(name);
      } catch (_) {
        showActivity({ kind: "error", title: "Couldn't send", sub: "Please email me directly", duration: 3600 });
        err.textContent = "→ Couldn't send right now. Please email me directly at " + (CFG.email || "my email") + ".";
      } finally {
        sendBtn.disabled = false;
        $(".btn__text", sendBtn).textContent = "Send message";
      }
    } else {
      const subject = `Portfolio enquiry: ${topic}, from ${name}`;
      const body = `Hi Smeet,\n\n${msg || "I'd love to connect with you."}\n\n—\nName: ${name}\nEmail: ${email}\nReaching out for: ${topic}`;
      showActivity({ kind: "brand", brand: "email", title: "Opening your mail app", sub: "Just press send ✉️", duration: 3400 });
      window.location.href = `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showSuccess(name, "Your email app should open with the message ready. Just press send, and I'll reply within 24 hours.");
    }
  });

  $("#sendAnother").addEventListener("click", () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
    fName.focus();
  });

  /* ---------------------------------------------------------
     12. ISLAND EXTRAS: poster viewer mode, quick actions, dark mode
     --------------------------------------------------------- */
  // poster viewer mode: name + "01 / 04" + ‹ › live in the island while a poster is open
  const ivTitle = $(".iv__title", viewer), ivCount = $(".iv__count", viewer), ivImg = $(".iv__thumb img", viewer);
  const pad2 = n => String(n).padStart(2, "0");
  function setViewing(state) {
    viewing = state;
    island.classList.toggle("is-viewer", viewing);
    viewer.setAttribute("aria-hidden", viewing ? "false" : "true");
    $$(".iv__btn", viewer).forEach(b => (b.tabIndex = viewing ? 0 : -1));
    if (viewing && open) setOpen(false);
    sizeIsland();
  }
  document.addEventListener("poster:change", () => {
    ivTitle.textContent = POSTER.title || "";
    ivCount.textContent = `${pad2(POSTER.i + 1)} / ${pad2(POSTER.list.length)}`;
    ivImg.src = POSTER.thumb || "";
    ivImg.style.animation = "none"; void ivImg.offsetWidth; ivImg.style.animation = "";
    live.textContent = `${POSTER.title}, poster ${POSTER.i + 1} of ${POSTER.list.length}`;
    if (!viewing) setViewing(true); else sizeIsland();
  });
  document.addEventListener("poster:close", () => setViewing(false));
  $$(".iv__btn", viewer).forEach(b => b.addEventListener("click", e => { e.stopPropagation(); POSTER.go(+b.dataset.pv); }));

  // dark mode: sun / moon in the island, remembered for the next visit
  const themeMeta = $('meta[name="theme-color"]');
  const themeBtns = $$(".js-theme");
  const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
  function paintThemeBtns() {
    const d = isDark();
    themeBtns.forEach(b => { b.setAttribute("aria-pressed", String(d)); b.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); });
    if (themeMeta) themeMeta.setAttribute("content", d ? "#151412" : "#F3EFE7");
  }
  let themeAnimT;
  function setTheme(dark) {
    const root = document.documentElement;
    if (!reduceMotion) { root.classList.add("theme-anim"); clearTimeout(themeAnimT); themeAnimT = setTimeout(() => root.classList.remove("theme-anim"), 600); }
    if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    try { localStorage.setItem("sj-theme", dark ? "dark" : "light"); } catch (_) {}
    paintThemeBtns();
    showActivity(dark ? { kind: "night", title: "Dark mode on", sub: "Saved for your next visit" } : { kind: "sun", title: "Light mode on", sub: "Back to paper" });
  }
  themeBtns.forEach(b => b.addEventListener("click", e => { e.stopPropagation(); setTheme(!isDark()); }));
  paintThemeBtns();

  /* ---------------------------------------------------------
     11. FOOTER WORDMARK: always fits on one line
     --------------------------------------------------------- */
  const mark = $("#wordmark");
  function fitWordmark() {
    if (!mark) return;
    const wrap = mark.parentElement;
    mark.style.fontSize = "100px";
    const w = mark.scrollWidth;
    const target = wrap.clientWidth * 0.96;
    mark.style.fontSize = Math.max(40, Math.min(190, (100 * target) / w)).toFixed(1) + "px";
  }

  sizeIsland();
  fitWordmark();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { sizeIsland(); fitWordmark(); });
  window.addEventListener("load", () => { sizeIsland(); fitWordmark(); updateProgress(); });
})();
