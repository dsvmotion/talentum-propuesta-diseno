(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer:fine)").matches;

  /* Lenis */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }
  }

  /* Overlay menu */
  var overlay = document.querySelector(".overlay");
  var openBtn = document.querySelector(".menu-open");
  var closeBtn = document.querySelector(".overlay-close");
  function openMenu() {
    if (!overlay) return;
    overlay.removeAttribute("hidden");
    document.body.classList.add("nav-open");
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    if (reduce) { overlay.classList.add("is-open"); overlay.style.transform = "none"; return; }
    if (window.gsap) {
      gsap.to(overlay, { y: 0, duration: 0.7, ease: "power3.out", overwrite: true });
      gsap.fromTo(overlay.querySelectorAll("nav a"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, delay: 0.15, ease: "power3.out" });
    } else {
      overlay.style.transform = "none";
    }
    overlay.classList.add("is-open");
  }
  function closeMenu() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    var done = function () { overlay.setAttribute("hidden", ""); overlay.style.transform = ""; };
    if (reduce || !window.gsap) { overlay.style.transform = "translateY(-101%)"; done(); return; }
    gsap.to(overlay, { y: "-101%", duration: 0.5, ease: "power3.inOut", overwrite: true, onComplete: done });
  }
  if (openBtn) openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (overlay) overlay.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Forms: mock only */
  document.querySelectorAll("form").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = f.querySelector(".form-note");
      if (!n) { n = document.createElement("p"); n.className = "form-note"; f.appendChild(n); }
      n.textContent = "Esta es una maqueta: la solicitud no se envía.";
    });
  });

  /* Grain canvas */
  var grain = document.querySelector("canvas.grain");
  if (grain && !reduce) {
    var ctx = grain.getContext("2d");
    var w, h, tile;
    function resize() {
      w = grain.width = 128;
      h = grain.height = 128;
      var id = ctx.createImageData(w, h);
      for (var i = 0; i < id.data.length; i += 4) {
        var v = 80 + Math.random() * 140;
        id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
        id.data[i + 3] = 40;
      }
      ctx.putImageData(id, 0, 0);
    }
    resize();
  }

  /* Cursor */
  var cur = document.querySelector(".cursor");
  if (cur && fine && !reduce) {
    document.body.classList.add("has-cursor");
    var x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener("pointermove", function (e) { x = e.clientX; y = e.clientY; }, { passive: true });
    function loop() {
      cx += (x - cx) * 0.25;
      cy += (y - cy) * 0.25;
      cur.style.left = cx + "px";
      cur.style.top = cy + "px";
      requestAnimationFrame(loop);
    }
    loop();
    document.querySelectorAll("a, button, .prow, input, textarea, select").forEach(function (el) {
      el.addEventListener("pointerenter", function () { cur.classList.add("is-on"); });
      el.addEventListener("pointerleave", function () { cur.classList.remove("is-on"); });
    });
  }

  /* Magnetic CTA — desktop only, rare enough */
  if (fine && !reduce) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
        btn.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* GSAP reveals, parallax, counters */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    if (!reduce) {
      document.querySelectorAll(".hero-title .line > span, .section-title .line > span, .page-hero h1").forEach(function (el) {
        if (el.matches(".page-hero h1") && !el.querySelector("span")) {
          /* leave page heroes as a block reveal */
        }
      });
      gsap.utils.toArray(".hero-title .line > span").forEach(function (el) {
        gsap.fromTo(el, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power3.out", delay: 0.1 });
      });
      var heroBits = document.querySelectorAll(".hero-actions");
      if (heroBits.length) gsap.from(heroBits, { y: 12, duration: 0.7, delay: 0.5, ease: "power3.out" });
      /* Do not fade the hero photo or lead: they are LCP candidates. */

      gsap.utils.toArray(".section-title .line > span").forEach(function (el) {
        gsap.fromTo(el, { yPercent: 110 }, {
          yPercent: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el.closest(".section-title") || el, start: "top 85%" }
        });
      });
      gsap.utils.toArray("[data-enter]").forEach(function (el) {
        gsap.fromTo(el, { opacity: 0, y: 28 }, {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" }
        });
      });

      document.querySelectorAll("[data-parallax] img, .hero-photo img").forEach(function (img) {
        gsap.to(img, {
          yPercent: 8, ease: "none",
          scrollTrigger: { trigger: img.closest("figure") || img, start: "top bottom", end: "bottom top", scrub: true }
        });
      });

      document.querySelectorAll("[data-count]").forEach(function (el) {
        var end = parseInt(el.getAttribute("data-count"), 10);
        var obj = { n: 0 };
        ScrollTrigger.create({
          trigger: el, start: "top 85%", once: true,
          onEnter: function () {
            gsap.to(obj, { n: end, duration: 1.4, ease: "power3.out", onUpdate: function () { el.textContent = Math.round(obj.n).toLocaleString("es-ES"); } });
          }
        });
      });

      var tools = document.querySelector(".tools");
      if (tools) {
        ScrollTrigger.create({ trigger: tools, start: "top 80%", onEnter: function () { tools.classList.add("in"); } });
      }
    } else {
      document.querySelectorAll("[data-enter]").forEach(function (el) { el.style.opacity = 1; });
    }
  }

  /* View Transitions on internal links */
  if (!reduce && document.startViewTransition) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto") || a.target === "_blank") return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      document.startViewTransition(function () { window.location.href = a.href; });
    });
  }
})();
