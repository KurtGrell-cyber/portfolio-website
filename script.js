"use strict";

/* ---------- Typing effect ---------- */
(function typing() {
  const el = document.getElementById("typed");
  const roles = ["Python Developer", "Automation Engineer", "Backend Developer", "Bot Developer"];
  let r = 0, i = 0, deleting = false;
  function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, i);
    if (!deleting && i < word.length) { i++; setTimeout(tick, 80); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1400); }
    else if (i > 0) { i--; setTimeout(tick, 40); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
  }
  tick();
})();

/* ---------- Three.js animated background ---------- */
function initThree() {
  const canvas = document.getElementById("bg");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 6;

  // Particle field
  const count = 900;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 22;
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0x22d3ee, size: 0.035, transparent: true, opacity: 0.8 })
  );
  scene.add(particles);

  // Glowing wireframe icosahedron
  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.1, 1),
    new THREE.MeshBasicMaterial({ color: 0x7c6cf6, wireframe: true, transparent: true, opacity: 0.55 })
  );
  scene.add(ico);

  let mx = 0, my = 0;
  window.addEventListener("mousemove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5);
    my = (e.clientY / window.innerHeight - 0.5);
  });

  function animate() {
    requestAnimationFrame(animate);
    ico.rotation.x += 0.0025;
    ico.rotation.y += 0.0035;
    particles.rotation.y += 0.0006;
    camera.position.x += (mx * 1.4 - camera.position.x) * 0.05;
    camera.position.y += (-my * 1.4 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* ---------- Canvas fallback (if the Three.js CDN is unavailable) ---------- */
function initFallback() {
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");
  let w, h, pts;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    pts = Array.from({ length: 90 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
    }));
  }
  resize();
  window.addEventListener("resize", resize);
  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x = (p.x + p.vx + w) % w;
      p.y = (p.y + p.vy + h) % h;
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 130) {
          ctx.strokeStyle = `rgba(124,108,246,${0.18 * (1 - d / 130)})`;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
    }
    ctx.fillStyle = "#22d3ee";
    for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill(); }
    requestAnimationFrame(loop);
  }
  loop();
}

window.addEventListener("load", () => {
  if (window.THREE) initThree();
  else initFallback();
});
