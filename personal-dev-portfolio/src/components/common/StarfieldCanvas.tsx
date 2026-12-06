import { useEffect, useRef } from 'react';
import type { Coords } from '../../types/portfolio';

interface StarfieldCanvasProps {
  coords: Coords;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  alpha: number;
  depth: number;
  isEmber: boolean;
}

export function StarfieldCanvas({ coords }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const coordsRef = useRef<Coords>(coords);

  useEffect(() => {
    coordsRef.current = coords;
  }, [coords]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles: Particle[] = Array.from({ length: 110 }, (_, idx) => {
      const isEmber = idx % 7 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: isEmber ? Math.random() * 1.8 + 0.8 : Math.random() * 1.5 + 0.4,
        speedY: isEmber ? -(Math.random() * 0.35 + 0.12) : Math.random() * 0.25 + 0.05,
        speedX: (Math.random() - 0.5) * 0.22,
        alpha: Math.random() * 0.65 + 0.2,
        depth: Math.random() * 0.8 + 0.2,
        isEmber,
      };
    });

    let smoothOffsetX = 0;
    let smoothOffsetY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric radial glow
      const gradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );
      gradient.addColorStop(0, 'rgba(20, 30, 48, 0.35)');
      gradient.addColorStop(1, 'rgba(5, 7, 10, 0.95)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const targetX = -coordsRef.current.x * 75;
      const targetY = -coordsRef.current.y * 75;
      smoothOffsetX += (targetX - smoothOffsetX) * 0.06;
      smoothOffsetY += (targetY - smoothOffsetY) * 0.06;

      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const drawX = ((p.x + smoothOffsetX * p.depth) % width + width) % width;
        const drawY = ((p.y + smoothOffsetY * p.depth) % height + height) % height;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isEmber
          ? `rgba(245, 194, 107, ${p.alpha})`
          : `rgba(210, 224, 245, ${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}