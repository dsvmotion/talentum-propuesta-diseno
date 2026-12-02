(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer:fine)").matches;

  /* ---------- network: teams and systemic relations ---------- */
  function network(canvas) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d", { alpha: true });
    var nodes = [];
    var links = [];
    var w = 0, h = 0, dpr = 1, raf = 0, t = 0;
    var mx = -9999, my = -9999, scrollN = 0;
    var running = true;

    function clusters() {
      /* 5 teams (clusters) + weaker inter-team ties = systemic field */
      var teams = 5;
      var list = [];
      var cx = w * 0.72, cy = h * 0.50;
      if (w < 800) { cx = w * 0.58; cy = h * 0.38; }
      for (var i = 0; i < teams; i++) {
        var ang = (i / teams) * Math.PI * 2 - 0.4;
        var rad = Math.min(w, h) * (w < 800 ? 0.26 : 0.30);
        var tx = cx + Math.cos(ang) * rad;
        var ty = cy + Math.sin(ang) * rad * 0.78;
        var n = 7 + (i % 3);
        for (var j = 0; j < n; j++) {
          var a = (j / n) * Math.PI * 2 + i;
          list.push({
            x: tx + Math.cos(a) * (28 + (j * 7) % 18),
            y: ty + Math.sin(a) * (24 + (j * 6) % 16),
            ox: 0, oy: 0,
            vx: 0, vy: 0,
            r: 1.6 + (j === 0 ? 1.6 : 0),
            team: i,
            hub: j === 0
          });
        }
      }
      list.forEach(function (n) { n.ox = n.x; n.oy = n.y; });
      return list;
    }

    function connect(list) {
      var L = [];
      for (var i = 0; i < list.length; i++) {
        for (var j = i + 1; j < list.length; j++) {
          var a = list[i], b = list[j];
          var dx = a.x - b.x, dy = a.y - b.y;
          var d = Math.hypot(dx, dy);
          if (a.team === b.team && d < 110) L.push({ a: i, b: j, w: 1, intra: true });
          else if (a.hub && b.hub && d < 340) L.push({ a: i, b: j, w: 0.5, intra: false });
        }
      }
      return L;
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = clusters();
      links = connect(nodes);
    }

    function step() {
      t += 0.016;
      var sx = scrollN * 24;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var px = n.ox + Math.sin(t * 0.35 + n.team + i * 0.2) * 6;
        var py = n.oy + Math.cos(t * 0.28 + i * 0.15) * 5 + sx * (n.team % 2 ? 0.15 : -0.1);
        if (fine && !reduce) {
          var dx = n.x - mx, dy = n.y - my;
          var d = Math.hypot(dx, dy) || 1;
          if (d < 140) {
            var f = (140 - d) / 140 * 0.9;
            px += (dx / d) * f * 14;
            py += (dy / d) * f * 14;
          }
        }
        n.x += (px - n.x) * 0.08;
        n.y += (py - n.y) * 0.08;
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (var i = 0; i < links.length; i++) {
        var L = links[i], a = nodes[L.a], b = nodes[L.b];
        var near = 0;
        if (fine) {
          var mxid = ((a.x + b.x) / 2 - mx);
          var myid = ((a.y + b.y) / 2 - my);
          var md = Math.hypot(mxid, myid);
          if (md < 120) near = (120 - md) / 120;
        }
        var alpha = (L.intra ? 0.32 : 0.18) + near * 0.4;
        ctx.strokeStyle = L.intra || near > 0.2 ? "rgba(62,224,212," + alpha + ")" : "rgba(232,234,238," + (alpha * 0.8) + ")";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (var j = 0; j < nodes.length; j++) {
        var n = nodes[j];
        var pulse = n.hub ? 1 + Math.sin(t * 1.6 + n.team) * 0.15 : 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = n.hub ? "rgba(62,224,212,0.95)" : "rgba(232,234,238,0.7)";
        ctx.fill();
        if (n.hub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 4.2, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(62,224,212,0.18)";
          ctx.stroke();
        }
      }
    }

    function loop() {
      if (!running) return;
      if (!reduce) step();
      draw();
      raf = requestAnimationFrame(loop);
    }

    resize();
    if (reduce) { draw(); return; }
    loop();

    window.addEventListener("resize", function () {
      clearTimeout(network._rt);
      network._rt = setTimeout(resize, 120);
    }, { passive: true });

    window.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    }, { passive: true });

    window.addEventListener("scroll", function () {
      var hero = canvas.parentElement;
      if (!hero) return;
      var top = hero.getBoundingClientRect().top;
      scrollN = Math.max(0, Math.min(1, -top / (hero.offsetHeight || 1)));
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      running = document.visibilityState !== "hidden";
      if (running && !reduce) loop();
    });
  }

  /* ---------- Lenis ---------- */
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

  network(document.querySelector(".hero-canvas"));

  /* ---------- menu ---------- */
  var overlay = document.querySelector(".overlay");
  var openBtn = document.querySelector(".menu-open");
  var closeBtn = document.querySelector(".overlay-close");
  function openMenu() {
    if (!overlay) return;
    overlay.removeAttribute("hidden");
    document.body.classList.add("nav-open");
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    overlay.classList.add("is-open");
    if (reduce || !window.gsap) { overlay.style.transform = "none"; return; }
    gsap.to(overlay, { y: 0, duration: 0.6, ease: "power3.out", overwrite: true });
    gsap.fromTo(overlay.querySelectorAll("nav a"), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.045, delay: 0.12, ease: "power3.out" });
  }
  function closeMenu() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    var done = function () { overlay.setAttribute("hidden", ""); overlay.style.transform = ""; };
    if (reduce || !window.gsap) { overlay.style.transform = "translateY(-101%)"; done(); return; }
    gsap.to(overlay, { y: "-101%", duration: 0.45, ease: "power3.inOut", overwrite: true, onComplete: done });
  }
  if (openBtn) openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (overlay) overlay.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---------- form ---------- */
  document.querySelectorAll("form").forEach(function (f) {
    f.querySelectorAll("input,textarea,select").forEach(function (el) {
      el.addEventListener("focus", function () { el.parentElement && el.classList.add("is-focus"); });
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = f.querySelector(".form-note");
      if (!n) { n = document.createElement("p"); n.className = "form-note"; f.appendChild(n); }
      n.textContent = "Esta es una maqueta: la solicitud no se envía.";
      if (window.gsap && !reduce) gsap.fromTo(n, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" });
    });
  });

  /* ---------- spotlight on modules ---------- */
  if (fine) {
    document.querySelectorAll(".mod").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- magnetic CTA, desktop ---------- */
  if (fine && !reduce) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---------- method panels ---------- */
  var nav = document.querySelector(".tools-nav");
  if (nav) {
    var buttons = nav.querySelectorAll("button");
    var panels = document.querySelectorAll(".tool-panel");
    function show(id) {
      buttons.forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-tool") === id); b.setAttribute("aria-selected", b.getAttribute("data-tool") === id ? "true" : "false"); });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-tool") !== id; });
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-tool")); }); });
  }

  /* ---------- GSAP ---------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (!reduce) {
      var heroLines = document.querySelectorAll(".hero-title .line > span");
      if (heroLines.length) {
        gsap.fromTo(heroLines, { yPercent: 110 }, { yPercent: 0, duration: 0.95, ease: "power3.out", stagger: 0.07, delay: 0.05 });
      }
      /* do not fade hero lead/photo — LCP */
      document.querySelectorAll(".section-h .line > span").forEach(function (el) {
        gsap.fromTo(el, { yPercent: 110 }, {
          yPercent: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el.closest(".section-h") || el, start: "top 86%" }
        });
      });
      gsap.utils.toArray("[data-enter]").forEach(function (el) {
        gsap.fromTo(el, { opacity: 0, y: 22 }, {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" }
        });
      });
      document.querySelectorAll("[data-count]").forEach(function (el) {
        var end = parseInt(el.getAttribute("data-count"), 10);
        var obj = { n: 0 };
        ScrollTrigger.create({
          trigger: el, start: "top 85%", once: true,
          onEnter: function () {
            gsap.to(obj, {
              n: end, duration: 1.3, ease: "power3.out",
              onUpdate: function () { el.textContent = Math.round(obj.n).toLocaleString("es-ES"); }
            });
          }
        });
      });
      /* pin method tools on desktop */
      var pin = document.querySelector(".method-pin");
      if (pin && window.matchMedia("(min-width:861px)").matches) {
        ScrollTrigger.create({
          trigger: pin,
          start: "top 88px",
          end: "+=420",
          pin: true,
          pinSpacing: true,
          onUpdate: function (self) {
            var buttons = pin.querySelectorAll(".tools-nav button");
            if (!buttons.length) return;
            var i = Math.min(buttons.length - 1, Math.floor(self.progress * buttons.length));
            if (buttons[i] && !buttons[i].classList.contains("is-on")) buttons[i].click();
          }
        });
      }
    } else {
      document.querySelectorAll("[data-enter]").forEach(function (el) { el.style.opacity = 1; });
    }
  }

  /* page leave */
  if (!reduce) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto") || a.target === "_blank") return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!window.gsap) return;
      e.preventDefault();
      gsap.to("body", { opacity: 0.01, duration: 0.22, ease: "power2.out", onComplete: function () { window.location.href = a.href; } });
    });
  }
})();
