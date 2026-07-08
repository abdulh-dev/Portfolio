// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ---------------------------------------------------------------
// Hero "signal" canvas — a quiet radar-style ping field.
// Respects prefers-reduced-motion (canvas is hidden via CSS in that case,
// but we also skip the animation loop entirely to save cycles).
// ---------------------------------------------------------------
const canvas = document.getElementById('signal-canvas');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && !prefersReducedMotion) {
  const ctx = canvas.getContext('2d');
  let width, height, dpr;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize);
  resize();

  // Sparse grid of "sensor" points; a subset pings at any time.
  const cols = 14;
  const rows = 6;
  const points = [];

  function buildPoints() {
    points.length = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        points.push({
          x: (width / (cols - 1)) * i,
          y: (height / (rows - 1)) * j + 20,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.6,
        });
      }
    }
  }
  buildPoints();
  window.addEventListener('resize', buildPoints);

  let t = 0;
  function draw() {
    t += 0.016;
    ctx.clearRect(0, 0, width, height);

    points.forEach((p) => {
      const pulse = (Math.sin(t * p.speed + p.phase) + 1) / 2; // 0..1
      if (pulse < 0.55) return; // most points stay dark most of the time

      const r = 1 + pulse * 2.2;
      const alpha = (pulse - 0.55) / 0.45;

      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(94, 234, 212, ${alpha * 0.55})`; // teal
      ctx.fill();

      // faint amber ring on strongest pulses
      if (pulse > 0.85) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 159, 28, ${(pulse - 0.85) * 2})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
