(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Lenis only on desktop: native scroll is more reliable with pins on touch */
  var compact = window.matchMedia("(max-width:900px)").matches;
  var coarse = window.matchMedia("(pointer:coarse)").matches;
  var lenis = null;
  if (window.Lenis && !reduce && !compact) {
    lenis = new Lenis({ duration: 1.1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }
  }

  /* Drawer */
  var drawer = document.querySelector(".drawer");
  var openBtn = document.querySelector(".menu-btn");
  var closeBtn = document.querySelector(".drawer-close");
  function openMenu() {
    if (!drawer) return;
    drawer.removeAttribute("hidden");
    requestAnimationFrame(function () { drawer.classList.add("is-open"); });
    openBtn && openBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    openBtn && openBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(function () { if (!drawer.classList.contains("is-open")) drawer.setAttribute("hidden", ""); }, 520);
  }
  if (openBtn) openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (drawer) drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Leaf cursor (fine pointers only) */
  var leaf = document.querySelector(".leaf-follow");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (leaf && fine && !reduce) {
    var x = -80, y = -80, tx = -80, ty = -80, on = false;
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; leaf.classList.add("is-on"); }
    }, { passive: true });
    function tick() {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      leaf.style.transform = "translate(" + (x - 12) + "px," + (y - 40) + "px)";
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Playmobil / tactile 3D tilt */
  var stage = document.querySelector(".play-stage");
  var card = document.querySelector(".play-card");
  if (stage && card && fine && !reduce) {
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "rotateY(" + (px * 10) + "deg) rotateX(" + (-py * 8) + "deg)";
    });
    stage.addEventListener("pointerleave", function () {
      card.style.transform = "rotateY(0) rotateX(0)";
    });
  }

  /* Method tabs */
  var nav = document.querySelector(".tools-nav");
  if (nav) {
    var buttons = nav.querySelectorAll("button");
    var panels = document.querySelectorAll(".tool-panel");
    function show(id) {
      buttons.forEach(function (b) {
        var on = b.getAttribute("data-tool") === id;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-tool") !== id; });
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-tool")); }); });
  }

  /* Mock form */
  document.querySelectorAll("form[data-mock]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      var btn = form.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = "Enviando…"; }
      setTimeout(function () {
        if (note) note.textContent = "Maquetación: esta reserva no se envía. En el sitio real partiría una conversación.";
        if (btn) { btn.disabled = false; btn.textContent = "Reservar una primera conversación"; }
      }, 600);
    });
  });

  /* Magnetic CTAs (fine pointers) */
  if (fine && !reduce) {
    document.querySelectorAll(".cta").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + (dx * 0.16) + "px," + (dy * 0.2 - 2) + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* GSAP motion */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (!reduce && (compact || coarse)) {
      ScrollTrigger.normalizeScroll(true);
    }
    if (!reduce) {
      var heroLines = document.querySelectorAll(".hero-title .line > span");
      if (heroLines.length) {
        gsap.fromTo(heroLines, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.08 });
      }
      document.querySelectorAll(".section-h .line > span").forEach(function (el) {
        gsap.fromTo(el, { yPercent: 110 }, {
          yPercent: 0, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: el.closest(".section-h") || el, start: "top 86%" }
        });
      });
      gsap.utils.toArray("[data-enter]").forEach(function (el) {
        gsap.fromTo(el, { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, duration: 0.75, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" }
        });
      });
      document.querySelectorAll("[data-parallax] img").forEach(function (img) {
        gsap.fromTo(img, { scale: 1.08, y: 0 }, {
          scale: 1, y: 0, ease: "none",
          scrollTrigger: { trigger: img.closest("[data-parallax]"), start: "top bottom", end: "bottom top", scrub: true }
        });
      });
      document.querySelectorAll("[data-count]").forEach(function (el) {
        var end = parseInt(el.getAttribute("data-count"), 10);
        var obj = { n: 0 };
        ScrollTrigger.create({
          trigger: el, start: "top 85%", once: true,
          onEnter: function () {
            gsap.to(obj, {
              n: end, duration: 1.4, ease: "power3.out",
              onUpdate: function () { el.textContent = Math.round(obj.n).toLocaleString("es-ES"); }
            });
          }
        });
      });
      var pin = document.querySelector(".stats-frame");
      if (pin && window.matchMedia("(min-width:901px)").matches) {
        ScrollTrigger.create({
          trigger: pin,
          start: "top 88px",
          end: "+=200",
          pin: true,
          pinSpacing: true
        });
      }

      /* Method: pinned 3D card flight (portrait-adapted on compact) */
      var methodPin = document.querySelector(".method-pin");
      var methodStory = document.querySelector(".method-story") || methodPin;
      var mcards = methodPin ? methodPin.querySelectorAll(".method-stage .mcard") : [];
      var dots = methodPin ? methodPin.querySelectorAll(".method-dots span") : [];
      if (methodPin && mcards.length) {
        var fly = compact ? 280 : 420;
        var yaw = compact ? 28 : 42;
        gsap.set(mcards, { z: compact ? -180 : -280, rotationY: compact ? 18 : 28, rotationX: 8, y: compact ? 24 : 40, autoAlpha: 0, transformOrigin: "50% 50%" });
        gsap.set(mcards[0], { z: 0, rotationY: 0, rotationX: 0, y: 0, autoAlpha: 1 });
        var mtl = gsap.timeline({
          scrollTrigger: {
            trigger: methodStory,
            start: compact ? "top 64px" : "top 72px",
            end: compact ? "+=220%" : "+=280%",
            pin: true,
            pinSpacing: true,
            scrub: compact ? 0.45 : 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: function (self) {
              var i = Math.min(mcards.length - 1, Math.floor(self.progress * mcards.length * 0.999));
              dots.forEach(function (d, n) { d.classList.toggle("is-on", n === i); });
            }
          }
        });
        mcards.forEach(function (card, i) {
          var start = i / mcards.length;
          if (i > 0) {
            mtl.fromTo(card,
              { z: -fly, rotationY: i % 2 === 0 ? yaw : -yaw, rotationX: 10, y: compact ? 50 : 80, autoAlpha: 0 },
              { z: 0, rotationY: 0, rotationX: 0, y: 0, autoAlpha: 1, duration: 0.22, ease: "power2.out" },
              start
            );
          }
          if (i < mcards.length - 1) {
            mtl.to(card,
              { z: compact ? -140 : -180, rotationY: i % 2 === 0 ? -18 : 18, y: compact ? -18 : -30, autoAlpha: 0, duration: 0.18, ease: "power2.in" },
              i === 0 ? 0.02 : start + 0.18
            );
          }
        });
      }

      /* Programas: roulette in 3D that settles to the grid (stacked on compact) */
      var orbit = document.querySelector(".orbit-mods");
      var orbitWrap = document.querySelector(".orbit-story") || document.querySelector(".orbit-pin") || (orbit && orbit.closest(".section"));
      if (orbit && orbitWrap) {
        var oCards = orbit.querySelectorAll(".mod");
        gsap.set(orbit, { perspective: compact ? 1000 : 1400, transformStyle: "preserve-3d" });
        var otl = gsap.timeline({
          scrollTrigger: {
            trigger: orbitWrap,
            start: compact ? "top 64px" : "top 80px",
            end: compact ? "+=150%" : "+=180%",
            pin: true,
            pinSpacing: true,
            scrub: compact ? 0.45 : 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });
        otl.fromTo(oCards, {
          z: function (i) { return compact ? (-50 - i * 20) : (-260 - Math.abs(i - 1) * 40); },
          rotationY: function (i, _t, arr) { return compact ? (i % 2 === 0 ? 12 : -12) : (i - (arr.length - 1) / 2) * 38; },
          rotationX: compact ? 8 : 0,
          x: function (i, _t, arr) { return compact ? 0 : (i - (arr.length - 1) / 2) * 40; },
          y: function (i) { return compact ? (12 + i * 10) : 30; },
          autoAlpha: 1
        }, {
          z: 0, rotationY: 0, rotationX: 0, x: 0, y: 0, autoAlpha: 1,
          duration: 1,
          ease: "power2.inOut",
          stagger: 0.04
        });
      }

      /* Casos: rows arrive from depth */
      var files = document.querySelectorAll(".files .file");
      if (files.length) {
        gsap.fromTo(files, { z: -160, y: 36, rotationX: 8, autoAlpha: 0 }, {
          z: 0, y: 0, rotationX: 0, autoAlpha: 1,
          duration: 0.7, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: files[0].parentNode, start: "top 82%" }
        });
      }
    } else {
      document.querySelectorAll("[data-enter]").forEach(function (el) { el.style.opacity = 1; });
    }
  }

  /* Page leave */
  if (!reduce && window.gsap) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto") || a.target === "_blank") return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      gsap.to(document.body, { opacity: 0, duration: 0.28, ease: "power2.inOut", onComplete: function () { window.location.href = href; } });
    });
  }
})();
