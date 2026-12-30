// Lightweight, zero-dependency Canvas confetti & star-sparkle burst engine

let activeCanvas = null;
let activeCtx = null;
let particles = [];
let rafId = null;

function ensureCanvas() {
  if (typeof window === 'undefined') return null;
  if (!activeCanvas) {
    activeCanvas = document.createElement('canvas');
    activeCanvas.setAttribute('aria-hidden', 'true');
    Object.assign(activeCanvas.style, {
      position: 'fixed',
      inset: '0',
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: '9999',
    });
    document.body.appendChild(activeCanvas);
    activeCtx = activeCanvas.getContext('2d');
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (activeCanvas.width !== Math.floor(w * dpr) || activeCanvas.height !== Math.floor(h * dpr)) {
    activeCanvas.width = Math.floor(w * dpr);
    activeCanvas.height = Math.floor(h * dpr);
    activeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  return activeCtx;
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fill();
}

function tick() {
  if (!activeCtx || !activeCanvas) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  activeCtx.clearRect(0, 0, w, h);

  particles = particles.filter((p) => p.life > 0 && p.y < h + 60);

  for (const p of particles) {
    p.vx *= 0.985;
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.vRot;
    p.life -= p.decay;

    activeCtx.save();
    activeCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
    activeCtx.translate(p.x, p.y);
    activeCtx.rotate(p.rotation);
    activeCtx.fillStyle = p.color;

    if (p.shape === 'star') {
      drawStar(activeCtx, 0, 0, 5, p.size, p.size * 0.45);
    } else if (p.shape === 'circle') {
      activeCtx.beginPath();
      activeCtx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
      activeCtx.fill();
    } else {
      activeCtx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
    }
    activeCtx.restore();
  }

  if (particles.length > 0) {
    rafId = window.requestAnimationFrame(tick);
  } else {
    activeCtx.clearRect(0, 0, w, h);
    rafId = null;
  }
}

export function burstConfetti({
  x = typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
  y = typeof window !== 'undefined' ? window.innerHeight * 0.42 : 300,
  count = 55,
  spread = 360,
  colors = ['#FF6B9D', '#FFD166', '#06D6A0', '#4CC9F0', '#A855F7'],
  shapes = ['rect', 'circle', 'star'],
  speed = 11,
} = {}) {
  const ctx = ensureCanvas();
  if (!ctx) return;

  for (let i = 0; i < count; i++) {
    const angle = ((Math.random() - 0.5) * spread - 90) * (Math.PI / 180);
    const velocity = (0.45 + Math.random() * 0.95) * speed;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - Math.random() * 3.5,
      gravity: 0.22 + Math.random() * 0.12,
      size: 5 + Math.random() * 5.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22,
      life: 1,
      decay: 0.011 + Math.random() * 0.009,
    });
  }

  if (!rafId) {
    rafId = window.requestAnimationFrame(tick);
  }
}

export function celebrationConfetti(colors) {
  if (typeof window === 'undefined') return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  burstConfetti({ x: w * 0.22, y: h * 0.35, count: 48, colors, speed: 12 });
  burstConfetti({ x: w * 0.5, y: h * 0.28, count: 65, colors, speed: 14 });
  burstConfetti({ x: w * 0.78, y: h * 0.35, count: 48, colors, speed: 12 });
}
