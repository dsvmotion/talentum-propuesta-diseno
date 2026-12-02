(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stage = document.querySelector("[data-hero-scene]");
  if (!stage) return;

  var mobile = window.matchMedia("(max-width:900px)").matches;
  if (reduce || mobile) {
    stage.classList.add("is-static");
    return;
  }
  if (!window.WebGLRenderingContext) {
    stage.classList.add("is-static");
    return;
  }

  var started = false;
  function boot() {
    if (started) return;
    started = true;
    var src = "js/vendor/three.min.js";
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = init;
    s.onerror = function () { stage.classList.add("is-static"); };
    document.head.appendChild(s);
  }

  if (document.readyState === "complete") {
    if ("requestIdleCallback" in window) requestIdleCallback(boot, { timeout: 1200 });
    else setTimeout(boot, 400);
  } else {
    window.addEventListener("load", function () {
      if ("requestIdleCallback" in window) requestIdleCallback(boot, { timeout: 1200 });
      else setTimeout(boot, 400);
    });
  }

  function init() {
    if (!window.THREE) { stage.classList.add("is-static"); return; }
    var THREE = window.THREE;
    var canvas = stage.querySelector("canvas");
    if (!canvas) { stage.classList.add("is-static"); return; }

    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0xf8f8f8, 1);
    renderer.setPixelRatio(Math.min(1.6, window.devicePixelRatio || 1));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0.05, 6.1);

    var group = new THREE.Group();
    scene.add(group);

    scene.add(new THREE.AmbientLight(0xf3f1ee, 0.9));
    var key = new THREE.DirectionalLight(0xffffff, 0.55);
    key.position.set(3, 4, 6);
    scene.add(key);
    var accent = new THREE.PointLight(0xff6600, 1.25, 14);
    accent.position.set(-2.4, 1.4, 3.2);
    scene.add(accent);
    var fill = new THREE.PointLight(0x245c4a, 0.45, 12);
    fill.position.set(2.8, -1.2, 2.2);
    scene.add(fill);

    function applyColorSpace(tex) {
      if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      else if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
      tex.needsUpdate = true;
    }

    function roundedTex(url, done) {
      var img = new Image();
      img.onload = function () {
        var c = document.createElement("canvas");
        var max = 1024;
        var scale = Math.min(1, max / Math.max(img.width, img.height));
        c.width = Math.max(2, Math.round(img.width * scale));
        c.height = Math.max(2, Math.round(img.height * scale));
        var ctx = c.getContext("2d");
        var r = Math.min(c.width, c.height) * 0.045;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(0, 0, c.width, c.height, r);
        else {
          ctx.moveTo(r, 0);
          ctx.arcTo(c.width, 0, c.width, c.height, r);
          ctx.arcTo(c.width, c.height, 0, c.height, r);
          ctx.arcTo(0, c.height, 0, 0, r);
          ctx.arcTo(0, 0, c.width, 0, r);
        }
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, 0, 0, c.width, c.height);
        var tex = new THREE.CanvasTexture(c);
        tex.minFilter = THREE.LinearFilter;
        applyColorSpace(tex);
        done(tex, img.width / img.height);
      };
      img.onerror = function () { done(null, 1.8); };
      img.src = url;
    }

    var jobs = [
      { src: "img/hero-estudio.jpg", w: 5.15, pos: [0.2, 0, 0], rot: [0, -0.16, 0] },
      { src: "img/estudio-conversacion.jpg", w: 3.1, pos: [-2.6, 0.35, -1.5], rot: [0.04, 0.42, 0] },
      { src: "img/estudio-muro.jpg", w: 2.5, pos: [2.55, -0.35, -2.1], rot: [-0.05, -0.5, 0] },
      { src: "img/leaf-t.png", w: 1.15, pos: [-1.7, -0.85, 1.15], rot: [0.1, 0.25, -0.08], alpha: true }
    ];
    var pending = jobs.length;

    jobs.forEach(function (job) {
      roundedTex(job.src, function (tex, aspect) {
        if (tex) {
          var h = job.w / aspect;
          var geo = new THREE.PlaneGeometry(job.w, h);
          var mat = new THREE.MeshStandardMaterial({
            map: tex,
            transparent: !!job.alpha,
            roughness: 0.72,
            metalness: 0.04,
            depthWrite: !job.alpha
          });
          var mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(job.pos[0], job.pos[1], job.pos[2]);
          mesh.rotation.set(job.rot[0], job.rot[1], job.rot[2]);
          group.add(mesh);
        }
        pending -= 1;
        if (pending === 0) firstFrame();
      });
    });

    var pointer = { x: 0, y: 0 };
    var target = { x: 0, y: 0 };
    var scrollZ = 0;
    var visible = true;
    var raf = 0;
    var last = 0;

    function resize() {
      var w = stage.clientWidth;
      var h = stage.clientHeight;
      if (w < 2 || h < 2) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    function onPointer(e) {
      var r = stage.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }
    stage.addEventListener("pointermove", onPointer, { passive: true });
    stage.addEventListener("pointerleave", function () { target.x = 0; target.y = 0; });

    function onScroll() {
      var r = stage.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      var p = 1 - Math.min(1, Math.max(0, (r.bottom) / (vh + r.height)));
      scrollZ = p;
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    var io = new IntersectionObserver(function (entries) {
      visible = entries[0] && entries[0].isIntersecting;
      if (visible) loop();
    }, { threshold: 0.05 });
    io.observe(stage);

    window.addEventListener("resize", resize);

    function firstFrame() {
      resize();
      onScroll();
      renderer.render(scene, camera);
      stage.classList.add("is-live");
      loop();
    }

    function loop(t) {
      if (!visible) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      pointer.x += (target.x - pointer.x) * 0.07;
      pointer.y += (target.y - pointer.y) * 0.07;
      group.rotation.y = pointer.x * 0.28 + scrollZ * 0.18;
      group.rotation.x = -pointer.y * 0.16 + scrollZ * 0.08;
      group.position.z = scrollZ * 1.15;
      group.position.y = scrollZ * -0.15;
      camera.position.z = 6.1 - scrollZ * 1.15;
      accent.intensity = 1.05 + Math.sin((t || 0) * 0.0016) * 0.18;
      renderer.render(scene, camera);
    }
  }
})();
