document.addEventListener("DOMContentLoaded", () => {
  // Three.js Background Animation - Cyber Robot Head with Egocentric POV Headmount
  const canvas = document.getElementById("scene");
  if (canvas && window.THREE) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.2, 7.5);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const robotGroup = new THREE.Group();
    scene.add(robotGroup);

    // 1. Helmet / Head Base
    const headGeo = new THREE.BoxGeometry(1.7, 1.9, 1.8, 4, 4, 4);
    const headMat = new THREE.MeshStandardMaterial({
      color: "#0f172a",
      metalness: 0.85,
      roughness: 0.25,
      wireframe: false,
    });
    const head = new THREE.Mesh(headGeo, headMat);
    robotGroup.add(head);

    // Wireframe Overlay for Cyber Aesthetic
    const wireGeo = new THREE.BoxGeometry(1.72, 1.92, 1.82, 2, 2, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: "#f59e0b",
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireframe = new THREE.Mesh(wireGeo, wireMat);
    robotGroup.add(wireframe);

    // 2. Cyber Visor (Eyes/Goggles)
    const visorGeo = new THREE.BoxGeometry(1.65, 0.45, 0.5);
    const visorMat = new THREE.MeshStandardMaterial({
      color: "#fbbf24",
      emissive: "#d97706",
      emissiveIntensity: 0.95,
      metalness: 0.9,
      roughness: 0.1,
    });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 0.1, 0.75);
    robotGroup.add(visor);

    // 3. Egocentric Headmount Camera Assembly (Center Forehead POV Cam)
    const mountBaseGeo = new THREE.CylinderGeometry(0.28, 0.35, 0.45, 24);
    const mountMat = new THREE.MeshStandardMaterial({
      color: "#334155",
      metalness: 0.9,
      roughness: 0.2,
    });
    const mountBase = new THREE.Mesh(mountBaseGeo, mountMat);
    mountBase.rotation.x = Math.PI / 2;
    mountBase.position.set(0, 0.75, 0.9);
    robotGroup.add(mountBase);

    // Outer Camera Ring
    const lensRingGeo = new THREE.TorusGeometry(0.22, 0.04, 16, 32);
    const lensRingMat = new THREE.MeshStandardMaterial({
      color: "#fbbf24",
      emissive: "#f59e0b",
      emissiveIntensity: 0.5,
      metalness: 0.95,
      roughness: 0.1,
    });
    const lensRing = new THREE.Mesh(lensRingGeo, lensRingMat);
    lensRing.position.set(0, 0.75, 1.13);
    robotGroup.add(lensRing);

    // Glowing Camera Lens (Egocentric POV Eye)
    const lensGlassGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.05, 32);
    const lensGlassMat = new THREE.MeshStandardMaterial({
      color: "#38bdf8",
      emissive: "#0284c7",
      emissiveIntensity: 1.2,
      roughness: 0.0,
    });
    const lensGlass = new THREE.Mesh(lensGlassGeo, lensGlassMat);
    lensGlass.rotation.x = Math.PI / 2;
    lensGlass.position.set(0, 0.75, 1.14);
    robotGroup.add(lensGlass);

    // Lens Recording Status Indicator (Red Dot)
    const recDotGeo = new THREE.SphereGeometry(0.04, 16, 16);
    const recDotMat = new THREE.MeshBasicMaterial({ color: "#ef4444" });
    const recDot = new THREE.Mesh(recDotGeo, recDotMat);
    recDot.position.set(0.26, 0.92, 1.05);
    robotGroup.add(recDot);

    // 4. Headband / Headmount Straps
    const strapGeo = new THREE.TorusGeometry(1.15, 0.07, 16, 64);
    const strapMat = new THREE.MeshStandardMaterial({
      color: "#f59e0b",
      metalness: 0.6,
      roughness: 0.4,
    });
    const strap = new THREE.Mesh(strapGeo, strapMat);
    strap.rotation.x = Math.PI / 2;
    strap.position.set(0, 0.45, 0);
    robotGroup.add(strap);

    // 5. Side Audio/Sensor Nodes (Earpieces)
    const earGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.25, 24);
    const earMat = new THREE.MeshStandardMaterial({
      color: "#475569",
      metalness: 0.85,
      roughness: 0.2,
    });

    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(0.92, 0.1, 0);
    robotGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(-0.92, 0.1, 0);
    robotGroup.add(rightEar);

    // Floating Particles HUD Effect
    const particles = new THREE.BufferGeometry();
    const count = 350;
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
        opacity: 0.6,
      })
    );
    scene.add(dots);

    // Lighting
    scene.add(new THREE.AmbientLight("#94a3b8", 0.6));

    const keyLight = new THREE.PointLight("#f59e0b", 22, 25);
    keyLight.position.set(3, 3, 5);
    scene.add(keyLight);

    const cyanRimLight = new THREE.PointLight("#38bdf8", 12, 20);
    cyanRimLight.position.set(-4, -1, 3);
    scene.add(cyanRimLight);

    robotGroup.position.set(2.1, 0.1, 0);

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
      mx = (event.clientX / window.innerWidth - 0.5) * 0.5;
      my = (event.clientY / window.innerHeight - 0.5) * 0.3;
    });

    const clock = new THREE.Clock();
    function tick() {
      const t = clock.getElapsedTime();

      // Floating and tracking animation
      robotGroup.position.y = 0.1 + Math.sin(t * 1.5) * 0.12;
      robotGroup.rotation.y += (mx - robotGroup.rotation.y) * 0.05;
      robotGroup.rotation.x += (my - robotGroup.rotation.x) * 0.05;

      // Pulse red recording dot
      recDotMat.opacity = 0.4 + Math.sin(t * 4) * 0.6;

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

  // Guidelines Tab Switcher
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
      links.style.background = "#0f172a";
      links.style.padding = "16px";
      links.style.borderRadius = "12px";
      links.style.border = "1px solid rgba(245, 158, 11, 0.25)";
    });
  }
});
