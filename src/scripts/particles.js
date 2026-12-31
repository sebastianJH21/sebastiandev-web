const canvas = document.getElementById('particles');
const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;

if (ctx) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const style = getComputedStyle(document.documentElement);
  const colors = [
    style.getPropertyValue('--lavender').trim() || '#e0d2ff',
    style.getPropertyValue('--mint').trim() || '#b9ecd9',
    '#ffffff',
  ];

  const LAYERS = [
    { size: [0.5, 1.1], speed: [1, 3], alpha: [0.06, 0.13], parallax: 4 },
    { size: [0.8, 1.6], speed: [3, 7], alpha: [0.1, 0.2], parallax: 9 },
    { size: [1.2, 2.2], speed: [6, 12], alpha: [0.14, 0.26], parallax: 16 },
  ];
  const DENSITY = 1 / 9000;
  const MAX_DPR = 2;

  let width = 0, height = 0, dpr = 1;
  let particles = [];
  let pointerX = 0, pointerY = 0;
  let rafId = null;

  const rand = (min, max) => min + Math.random() * (max - min);

  const buildParticles = () => {
    const isMobile = width < 700;
    const total = Math.min(Math.round(width * height * DENSITY * (isMobile ? 0.5 : 1)), 260);
    particles = Array.from({ length: total }, () => {
      const layerIndex = Math.floor(Math.random() * LAYERS.length);
      const layer = LAYERS[layerIndex];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(layer.size[0], layer.size[1]),
        vx: rand(-1, 1) * layer.speed[0] / 60,
        vy: rand(-1, 1) * layer.speed[1] / 60,
        baseAlpha: rand(layer.alpha[0], layer.alpha[1]),
        color: colors[Math.floor(Math.random() * colors.length)],
        parallax: layer.parallax,
        twinkle: Math.random() < 0.3,
        phase: Math.random() * Math.PI * 2,
      };
    });
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles();
  };

  const drawFrame = time => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      if (!reducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width; else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height; else if (p.y > height) p.y = 0;
      }
      const alpha = p.twinkle && !reducedMotion
        ? p.baseAlpha * (0.5 + 0.5 * Math.sin(time / 1200 + p.phase))
        : p.baseAlpha;
      const offsetX = finePointer && !reducedMotion ? pointerX * p.parallax : 0;
      const offsetY = finePointer && !reducedMotion ? pointerY * p.parallax : 0;
      ctx.beginPath();
      ctx.arc(p.x + offsetX, p.y + offsetY, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  };

  const loop = time => {
    drawFrame(time);
    rafId = requestAnimationFrame(loop);
  };

  const start = () => {
    resize();
    if (reducedMotion) {
      drawFrame(0);
      return;
    }
    rafId = requestAnimationFrame(loop);
  };

  const stop = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  };

  window.addEventListener('resize', resize, { passive: true });

  if (finePointer && !reducedMotion) {
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX / width - 0.5;
      pointerY = event.clientY / height - 0.5;
    }, { passive: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (reducedMotion) return;
    if (document.hidden) stop();
    else if (!rafId) rafId = requestAnimationFrame(loop);
  });

  const init = () => start();
  window.addEventListener('load', () => {
    if ('requestIdleCallback' in window) requestIdleCallback(init, { timeout: 2000 });
    else setTimeout(init, 200);
  });
}
