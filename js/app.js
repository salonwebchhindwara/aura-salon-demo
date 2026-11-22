/* Shared logic for every page. Reads everything from js/config.js */
(function () {
  "use strict";
  var S = window.SITE;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* safe storage (can throw in private mode) */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    sget: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  var mode = store.get("mode");
  if (["women", "men", "all"].indexOf(mode) < 0) mode = "all";

  function wa(text) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); }
  function title(g) { return g === "women" ? "For Women" : "For Men"; }

  /* image with graceful fallback: if the URL fails, the gradient + icon remains */
  function pic(src, alt) {
    return '<img src="' + src + '" alt="' + alt + '" loading="lazy" width="640" height="480" onerror="this.remove()">';
  }

  /* ---------- static bindings ---------- */
  function bindConfig() {
    $$("[data-cfg]").forEach(function (el) { el.textContent = S[el.getAttribute("data-cfg")]; });
    $$("[data-tel]").forEach(function (el) { el.href = "tel:" + S.phone.replace(/\s/g, ""); });
    $$("[data-mail]").forEach(function (el) { el.href = "mailto:" + S.email; });
    $$("[data-ig]").forEach(function (el) { el.href = S.instagram; });
    $$("[data-fb]").forEach(function (el) { el.href = S.facebook; });
    $$("[data-wa]").forEach(function (el) {
      el.href = wa(el.getAttribute("data-wa") || "Hi, I would like to book an appointment.");
      el.target = "_blank"; el.rel = "noopener";
    });
    var y = $("#yr"); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- mode (women / men / all) ---------- */
  function setMode(m, remember) {
    mode = m;
    if (remember) { store.set("mode", m); store.set("chosen", "1"); }
    document.body.setAttribute("data-mode", m);
    $$("[data-setmode]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-setmode") === m);
      b.setAttribute("aria-pressed", b.getAttribute("data-setmode") === m);
    });
    renderServices();
    renderPrices();
  }

  function groups() { return mode === "all" ? ["women", "men"] : [mode]; }

  function renderServices() {
    var el = $("#svc"); if (!el) return;
    el.innerHTML = groups().map(function (g) {
      return '<div class="group ' + g + '"><h3 class="gt">' + title(g) + "</h3><div class=\"cards\">" +
        S.services[g].map(function (s) {
          var msg = "Hi, I would like to book " + s.name + " (" + title(g) + ").";
          return '<article class="card reveal"><div class="ph"><span class="ic">' + s.icon + "</span>" + pic(s.img, s.name) + "</div>" +
            '<div class="cb"><h4>' + s.name + "</h4><p>" + s.text + '</p><a class="lnk" target="_blank" rel="noopener" href="' + wa(msg) + '">Book Now →</a></div></article>';
        }).join("") + "</div></div>";
    }).join("");
    observeReveal();
  }

  function renderPrices() {
    var el = $("#prices"); if (!el) return;
    el.innerHTML = groups().map(function (g) {
      return '<div class="group ' + g + '"><h3 class="gt">' + title(g) + '</h3><div class="plist">' +
        S.prices[g].map(function (blk) {
          return '<div class="pbox reveal"><h4>' + blk.group + "</h4>" +
            blk.items.map(function (i) { return '<div class="prow"><span>' + i[0] + "</span><b>" + i[1] + "</b></div>"; }).join("") + "</div>";
        }).join("") + "</div></div>";
    }).join("");
    observeReveal();
  }

  /* ---------- page sections ---------- */
  function renderStats() {
    var el = $("#stats"); if (!el) return;
    el.innerHTML = S.stats.map(function (s) {
      return '<div><b data-n="' + s.n + '" data-dec="' + (s.dec || 0) + '" data-suf="' + s.suffix + '">0</b><span>' + s.label + "</span></div>";
    }).join("");
  }
  function renderWhy() {
    var el = $("#why"); if (!el) return;
    el.innerHTML = S.why.map(function (w) {
      return '<div class="wcard reveal"><span class="wi">' + w.icon + "</span><h4>" + w.title + "</h4><p>" + w.text + "</p></div>";
    }).join("");
  }
  function renderSlider() {
    var el = $("#slider"); if (!el) return;
    el.innerHTML = S.gallery.map(function (src, i) {
      return '<img class="slide' + (i ? "" : " on") + '" src="' + src + '" alt="' + S.brandFull + ' interior ' + (i + 1) + '"' +
        (i ? ' loading="lazy"' : "") + ' width="1200" height="800" onerror="this.remove()">';
    }).join("");
    var slides = $$(".slide", el), i = 0;
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setInterval(function () {
      slides = $$(".slide", el); if (!slides.length) return;
      slides[i % slides.length].classList.remove("on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("on");
    }, 4000);
  }
  function renderLocations() {
    var el = $("#locs"); if (!el) return;
    var map = $("#map");
    function showMap(q) { if (map) map.src = "https://www.google.com/maps?q=" + encodeURIComponent(q) + "&output=embed"; }
    el.innerHTML = S.locations.map(function (l, i) {
      return '<div class="loc reveal"><span class="num">0' + (i + 1) + "</span><h4>" + l.name + "</h4><p>" + l.address + "</p><p>" + S.hours + "</p>" +
        '<div class="lb"><a class="btn sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.map) + '">Get Directions</a>' +
        '<a class="btn sm ghost" href="tel:' + l.phone.replace(/\s/g, "") + '">Call Now</a>' +
        '<button class="btn sm ghost" data-map="' + i + '" type="button">Show Map</button></div></div>';
    }).join("");
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-map]"); if (b) showMap(S.locations[b.getAttribute("data-map")].map);
    });
    if (map) showMap(S.locations[0].map);
  }

  /* ---------- hero video ---------- */
  function setupVideo() {
    var hero = $(".hero"), v = $("#heroVideo"); if (!hero) return;
    /* Poster = CSS background (desktop crop + separate mobile crop). Shows while the video
       loads, or whenever the video is missing / blocked / data-saver / reduced-motion. */
    function abs(u) { return 'url("' + new URL(u, document.baseURI).href + '")'; }   /* absolute, so CSS does not resolve it from /css/ */
    hero.style.setProperty("--hero-img", abs(S.video.poster));
    hero.style.setProperty("--hero-img-m", abs(S.video.posterMobile || S.video.poster));
    if (!v) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var save = navigator.connection && navigator.connection.saveData;
    if (reduce || save) { v.remove(); return; }
    v.addEventListener("playing", function () { v.classList.add("on"); });   /* fade video in only once it really plays */
    v.addEventListener("error", function () { v.remove(); });
    v.src = S.video.src;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }

  /* ---------- scroll effects ---------- */
  var io;
  function observeReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach(function (e) { e.classList.add("show"); });
      $$("[data-n]").forEach(count);
      return;
    }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("show"); io.unobserve(en.target);
        $$("[data-n]", en.target).forEach(count);
      });
    }, { threshold: 0.12 });
    $$(".reveal:not(.show), #stats:not(.seen)").forEach(function (e) { if (e.id === "stats") e.classList.add("seen", "reveal"); io.observe(e); });
  }
  function count(el) {
    var end = parseFloat(el.getAttribute("data-n")), dec = +el.getAttribute("data-dec"), suf = el.getAttribute("data-suf"), t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      el.textContent = (end * p).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- header ---------- */
  function setupHeader() {
    var burger = $("#burger"), nav = $("#nav");
    if (burger) burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", open);
    });
    if (nav) nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });
    var hd = $(".top");
    window.addEventListener("scroll", function () { hd.classList.toggle("solid", window.scrollY > 40); }, { passive: true });
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-setmode]"); if (b) setMode(b.getAttribute("data-setmode"), true);
    });
  }

  /* ---------- first-visit popup ---------- */
  function setupGate() {
    var gate = $("#gate"); if (!gate) return;
    if (store.get("chosen") || store.sget("seen")) return;
    var last;
    function open() {
      last = document.activeElement;
      gate.hidden = false; document.body.classList.add("lock");
      var f = $("#gate button"); if (f) f.focus();
    }
    function close() {
      gate.hidden = true; document.body.classList.remove("lock");
      if (last && last.focus) last.focus();
    }
    gate.addEventListener("click", function (e) {
      var pick = e.target.closest("[data-pick]");
      if (pick) { setMode(pick.getAttribute("data-pick"), true); store.sset("seen", "1"); close(); return; }
      if (e.target.closest("[data-close]") || e.target === gate) {   /* closed without choosing -> show both + tags */
        store.sset("seen", "1"); setMode("all", false); close();
      }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !gate.hidden) { store.sset("seen", "1"); setMode("all", false); close(); } });
    open();
  }

  /* ---------- init ---------- */
  bindConfig();
  renderStats(); renderWhy(); renderSlider(); renderLocations(); setupVideo();
  setupHeader();
  setMode(mode, false);
  observeReveal();
  setupGate();
})();
