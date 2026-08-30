document.addEventListener("DOMContentLoaded", () => {
  // Three.js Background Animation
  const canvas = document.getElementById("scene");
  if (canvas && window.THREE) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.2, 7.2);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const group = new THREE.Group();
    scene.add(group);

    const amber = new THREE.Color("#f59e0b");
    const geo = new THREE.IcosahedronGeometry(1.55, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: amber,
      emissive: new THREE.Color("#d97706"),
      emissiveIntensity: 0.55,
      metalness: 0.35,
      roughness: 0.25,
      wireframe: true,
    });
    const core = new THREE.Mesh(geo, mat);
    group.add(core);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.035, 16, 120),
      new THREE.MeshStandardMaterial({
        color: "#fbbf24",
        emissive: amber,
        emissiveIntensity: 0.8,
        metalness: 0.6,
        roughness: 0.2,
      })
    );
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    const particles = new THREE.BufferGeometry();
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    particles.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dots = new THREE.Points(
      particles,
      new THREE.PointsMaterial({
        color: "#fbbf24",
        size: 0.035,
        transparent: true,
        opacity: 0.7,
      })
    );
    scene.add(dots);

    scene.add(new THREE.AmbientLight("#94a3b8", 0.5));
    const key = new THREE.PointLight("#f59e0b", 18, 20);
    key.position.set(2.5, 2, 4);
    scene.add(key);
    const fill = new THREE.PointLight("#38bdf8", 4, 18);
    fill.position.set(-4, -1, 2);
    scene.add(fill);

    group.position.set(2.1, 0.15, 0);

    function resize() {
      const hero = canvas.parentElement;
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    window.addEventListener("resize", resize);
    resize();

    let mx = 0;
    let my = 0;
    window.addEventListener("pointermove", (event) => {
      mx = (event.clientX / window.innerWidth - 0.5) * 0.4;
      my = (event.clientY / window.innerHeight - 0.5) * 0.3;
    });

    const clock = new THREE.Clock();
    function tick() {
      const t = clock.getElapsedTime();
      core.rotation.y = t * 0.28;
      core.rotation.x = t * 0.12;
      ring.rotation.z = t * 0.18;
      group.rotation.y += (mx - group.rotation.y) * 0.04;
      group.rotation.x += (my - group.rotation.x) * 0.04;
      dots.rotation.y = t * 0.02;
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    }
    tick();
  }

  // Card Tilt Animation
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const r = card.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
    });
  });

  // Task Category Guidelines Tab Switcher
  const tabs = document.querySelectorAll(".guide-tab");
  const panels = document.querySelectorAll(".guide-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");

      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      panels.forEach((panel) => {
        if (panel.getAttribute("data-panel") === target) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    });
  });

  // Application Form Handler
  const form = document.getElementById("apply-form");
  const status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      if (!name || !email) {
        status.textContent = "Please add your name and email.";
        return;
      }
      status.textContent = "Application noted. Join Discord while we process onboarding.";
      form.reset();
    });
  }

  // Mobile Navigation Menu Toggle
  const menuBtn = document.querySelector(".menu-btn");
  const links = document.querySelector(".nav-links");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", () => {
      const open = links.style.display === "flex";
      links.style.display = open ? "none" : "flex";
      links.style.flexDirection = "column";
      links.style.position = "absolute";
      links.style.top = "64px";
      links.style.right = "7%";
      links.style.background = "#111827";
      links.style.padding = "16px";
      links.style.borderRadius = "12px";
      links.style.border = "1px solid rgba(245, 158, 11, 0.25)";
    });
  }
});