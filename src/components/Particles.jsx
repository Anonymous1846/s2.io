import { useEffect, useRef } from 'react';

const COLORS = ['#00ff41', '#00d4ff', '#b967ff'];
const PARTICLE_COUNT = 80;
const CONNECTION_DISTANCE = 120;
const CONNECTION_DIST_SQ = CONNECTION_DISTANCE * CONNECTION_DISTANCE;
const MOUSE_RADIUS = 150;
const MOUSE_RADIUS_SQ = MOUSE_RADIUS * MOUSE_RADIUS;
const BUCKETS = 8; // opacity levels for batched line strokes (was one stroke per line)
const GLOW = 16; // half-size of glow sprite

// Pre-rendered glow per color. Replaces ctx.shadowBlur, which is very costly when set per particle per frame.
const glowSprites = COLORS.map((color) => {
  const c = document.createElement('canvas');
  c.width = c.height = GLOW * 2;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(GLOW, GLOW, 0, GLOW, GLOW, GLOW);
  grad.addColorStop(0, `${color}88`);
  grad.addColorStop(0.4, `${color}33`);
  grad.addColorStop(1, `${color}00`);
  g.fillStyle = grad;
  g.fillRect(0, 0, GLOW * 2, GLOW * 2);
  return c;
});

const Particles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    const mouse = { x: null, y: null };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    // 'mouseleave' never fires on window; mouseout with no relatedTarget means the pointer left the page
    const handleMouseOut = (e) => {
      if (!e.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
      }
    };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 1.5 + 0.5,
      color: Math.floor(Math.random() * COLORS.length),
    }));

    // Lines grouped by opacity bucket: one stroke call per bucket instead of one per line
    const strokeBuckets = (buckets, rgb, maxAlpha, width) => {
      ctx.lineWidth = width;
      for (let b = 0; b < BUCKETS; b++) {
        if (!buckets[b]) continue;
        ctx.strokeStyle = `rgba(${rgb}, ${((b + 0.5) / BUCKETS) * maxAlpha})`;
        ctx.stroke(buckets[b]);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Particle-particle connections
      const links = Array.from({ length: BUCKETS }, () => new Path2D());
      const used = new Array(BUCKETS).fill(false);
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < CONNECTION_DIST_SQ) {
            const opacity = 1 - Math.sqrt(d2) / CONNECTION_DISTANCE;
            const bucket = Math.min(BUCKETS - 1, Math.floor(opacity * BUCKETS));
            links[bucket].moveTo(a.x, a.y);
            links[bucket].lineTo(b.x, b.y);
            used[bucket] = true;
          }
        }
      }
      strokeBuckets(
        links.map((p, i) => (used[i] ? p : null)),
        '0, 255, 65',
        0.15,
        0.5
      );

      // Mouse connections
      if (mouse.x !== null) {
        const mouseLinks = Array.from({ length: BUCKETS }, () => new Path2D());
        const mUsed = new Array(BUCKETS).fill(false);
        for (const p of particles) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE_RADIUS_SQ) {
            const opacity = 1 - Math.sqrt(d2) / MOUSE_RADIUS;
            const bucket = Math.min(BUCKETS - 1, Math.floor(opacity * BUCKETS));
            mouseLinks[bucket].moveTo(p.x, p.y);
            mouseLinks[bucket].lineTo(mouse.x, mouse.y);
            mUsed[bucket] = true;
          }
        }
        strokeBuckets(
          mouseLinks.map((p, i) => (mUsed[i] ? p : null)),
          '0, 212, 255',
          0.3,
          0.8
        );
      }

      // Update + draw particles
      for (const p of particles) {
        // Mouse repulsion
        if (mouse.x !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE_RADIUS_SQ) {
            const dist = Math.sqrt(d2) || 1;
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
            p.vx += (dx / dist) * force * 0.3;
            p.vy += (dy / dist) * force * 0.3;
          }
        }

        // Damping
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.drawImage(glowSprites[p.color], p.x - GLOW, p.y - GLOW);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = COLORS[p.color];
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
      aria-hidden="true"
    />
  );
};

export default Particles;
