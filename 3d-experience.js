import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

(() => {
  "use strict";
  const canvas = document.getElementById("atelierCanvas");
  if (!canvas || !window.WebGLRenderingContext) return;

  const host = canvas.parentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer, scene, camera, ornament, frame = 0, width = 0, height = 0;
  let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
  let observer;

  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 10);
    ornament = new THREE.Group();
    scene.add(ornament);

    scene.add(new THREE.AmbientLight(0xffe8c5, 2.0));
    const key = new THREE.PointLight(0xffd28a, 35, 30);
    key.position.set(4, 5, 7);
    scene.add(key);
    const fill = new THREE.PointLight(0x9e4b5f, 18, 25);
    fill.position.set(-5, -3, 3);
    scene.add(fill);

    const gold = new THREE.MeshStandardMaterial({ color: 0xd8b36b, metalness: 0.82, roughness: 0.24 });
    const paleGold = new THREE.MeshStandardMaterial({ color: 0xf4dfad, metalness: 0.7, roughness: 0.2 });
    const ruby = new THREE.MeshStandardMaterial({ color: 0x8d263f, metalness: 0.48, roughness: 0.28 });
    const darkGold = new THREE.MeshStandardMaterial({ color: 0x8e6837, metalness: 0.82, roughness: 0.32 });

    function addTorus(radius, tube, material, rotation = 0, z = 0) {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 120), material);
      mesh.rotation.z = rotation;
      mesh.position.z = z;
      ornament.add(mesh);
      return mesh;
    }
    addTorus(2.45, 0.035, gold);
    addTorus(2.25, 0.018, paleGold, Math.PI / 8, 0.04);
    addTorus(1.52, 0.026, darkGold, 0, 0.08);
    addTorus(0.62, 0.045, paleGold, 0, 0.16);

    // Fine radial embroidery stitches.
    const stitchGeometry = new THREE.CylinderGeometry(0.012, 0.012, 0.48, 6);
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const stitch = new THREE.Mesh(stitchGeometry, i % 2 ? gold : paleGold);
      stitch.position.set(Math.cos(angle) * 1.96, Math.sin(angle) * 1.96, 0.08);
      stitch.rotation.z = -angle + Math.PI / 2;
      ornament.add(stitch);
    }

    // Petal-shaped loops create a floral, hand-embroidered motif.
    const petalCurve = new THREE.EllipseCurve(0, 0, 0.58, 1.02, 0, Math.PI * 2, false, 0);
    const petalPoints = petalCurve.getPoints(80).map(p => new THREE.Vector3(p.x, p.y, 0));
    const petalGeometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(petalPoints, true), 100, 0.025, 8, true);
    for (let i = 0; i < 8; i++) {
      const petal = new THREE.Mesh(petalGeometry, i % 2 ? paleGold : gold);
      petal.rotation.z = (i / 8) * Math.PI * 2;
      petal.position.z = 0.2 + i * 0.002;
      ornament.add(petal);
    }

    const beadGeometry = new THREE.SphereGeometry(0.075, 16, 12);
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const bead = new THREE.Mesh(beadGeometry, i % 3 === 0 ? ruby : paleGold);
      bead.position.set(Math.cos(angle) * 2.45, Math.sin(angle) * 2.45, 0.12);
      ornament.add(bead);
    }
    const centre = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 24), ruby);
    centre.position.z = 0.35;
    ornament.add(centre);
    const centreHighlight = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 16), paleGold);
    centreHighlight.position.z = 0.63;
    ornament.add(centreHighlight);

    // A few soft floating gold particles add depth without distracting from the copy.
    const particlePositions = [];
    for (let i = 0; i < 110; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.9 + Math.random() * 1.25;
      particlePositions.push(Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 1.8);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xe8c98d, size: 0.035, transparent: true, opacity: 0.72 }));
    ornament.add(particles);

    function resize() {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 11.8 : 10;
      camera.updateProjectionMatrix();
      draw();
    }
    function draw() { renderer.render(scene, camera); }
    function animate() {
      frame = requestAnimationFrame(animate);
      ornament.rotation.y += (targetX - ornament.rotation.y) * 0.035;
      ornament.rotation.x += (targetY - ornament.rotation.x) * 0.035;
      ornament.rotation.z += reducedMotion ? 0 : 0.0018;
      particles.rotation.z -= reducedMotion ? 0 : 0.0007;
      draw();
    }
    function onPointerMove(event) {
      const rect = host.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
      targetX = pointerX * 0.42;
      targetY = pointerY * 0.28;
      if (reducedMotion) { ornament.rotation.y = targetX; ornament.rotation.x = targetY; draw(); }
    }
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; }, { passive: true });
    observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    if (!reducedMotion) animate();
  } catch (error) {
    console.warn("3D atelier could not start; the section remains readable.", error);
    host.classList.add("atelier-3d-fallback");
  }

  window.addEventListener("pagehide", () => {
    if (frame) cancelAnimationFrame(frame);
    if (observer) observer.disconnect();
    if (renderer) renderer.dispose();
  }, { once: true });
})();
