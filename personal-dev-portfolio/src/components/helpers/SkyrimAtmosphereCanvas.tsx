// ============================================================================
// PARALLAX STARLIGHT & DRIFTING ASH/SNOW PARTICLE CANVAS
// ============================================================================
import React, { useEffect, useRef } from 'react';

export function SkyrimAtmosphereCanvas({ coords }) {
  const canvasRef = useRef(null);
  const coordsRef = useRef(coords);

  useEffect(() => {
    coordsRef.current = coords;
  }, [coords]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create stars & gentle drifting snow/ash motes
    const particles = Array.from({ length: 130 }, (_, i) => {
      const isStar = i < 85;
      return {
        isStar,
        x: Math.random() * 2400 - 400,
        y: Math.random() * 2400 - 400,
        radius: isStar ? Math.random() * 1.4 + 0.4 : Math.random() * 2.1 + 0.7,
        alpha: Math.random() * 0.65 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
        vx: isStar ? 0 : (Math.random() - 0.35) * 0.28,
        vy: isStar ? 0 : Math.random() * 0.32 + 0.12,
        depth: isStar ? 0.18 : 0.35, // Parallax multiplier
      };
    });

    let smoothX = coordsRef.current.x;
    let smoothY = coordsRef.current.y;

    const render = () => {
      // Smoothly interpolate camera parallax offset
      smoothX += (coordsRef.current.x - smoothX) * 0.06;
      smoothY += (coordsRef.current.y - smoothY) * 0.06;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.phase += p.twinkleSpeed;
        p.x += p.vx;
        p.y += p.vy;

        if (!p.isStar) {
          if (p.y > canvas.height + 300) p.y = -300;
          if (p.x > canvas.width + 300) p.x = -300;
          if (p.x < -300) p.x = canvas.width + 300;
        }

        const parallaxX = p.x - smoothX * canvas.width * p.depth;
        const parallaxY = p.y - smoothY * canvas.height * p.depth;

        // Wrap within viewport bounds smoothly
        const drawX = ((parallaxX % canvas.width) + canvas.width) % canvas.width;
        const drawY = ((parallaxY % canvas.height) + canvas.height) % canvas.height;

        const pulseAlpha = p.alpha * (0.72 + 0.28 * Math.sin(p.phase));

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        if (p.isStar) {
          ctx.fillStyle = `rgba(226, 232, 240, ${pulseAlpha})`;
        } else {
          ctx.fillStyle = `rgba(212, 175, 55, ${pulseAlpha * 0.55})`;
        }
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 w-full h-full"
    />
  );
}