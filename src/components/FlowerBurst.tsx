import { useEffect, useRef } from 'react';

interface FlowerBurstProps {
  trigger: boolean;
  onComplete?: () => void;
}

export default function FlowerBurst({ trigger, onComplete }: FlowerBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!trigger) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const centerX = width / 2;
    const centerY = height / 2;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      rotation: number;
      vRotation: number;
      color: string;
      alpha: number;
      decay: number;
      type: 'petal' | 'heart' | 'star' | 'circle';
    }

    const particles: Particle[] = [];
    const colors = [
      '#ff80ab', // vibrant pink
      '#f50057', // deep rose
      '#82b1ff', // bright baby blue
      '#448aff', // royal baby blue
      '#b388ff', // pastel purple
      '#7c4dff', // bts purple
      '#fff176', // cute pastel yellow spark
    ];

    // Draw helper functions
    const drawPetal = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      // Create a teardrop petal shape
      ctx.bezierCurveTo(-size * 1.5, -size * 1.5, -size * 1.5, size * 0.5, 0, size * 1.5);
      ctx.bezierCurveTo(size * 1.5, size * 0.5, size * 1.5, -size * 1.5, 0, 0);
      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;

      ctx.beginPath();
      ctx.moveTo(0, size * 0.3);
      ctx.bezierCurveTo(-size / 2, -size / 2, -size, 0, 0, size);
      ctx.bezierCurveTo(size, 0, size / 2, -size / 2, 0, size * 0.3);
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;

      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(Math.cos(((18 + i * 72) * Math.PI) / 180) * size, -Math.sin(((18 + i * 72) * Math.PI) / 180) * size);
        ctx.lineTo(Math.cos(((54 + i * 72) * Math.PI) / 180) * (size / 2), -Math.sin(((54 + i * 72) * Math.PI) / 180) * (size / 2));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    // Spawn burst particles (200 particles for high density visual impact!)
    const particleCount = 200;
    const types: ('petal' | 'heart' | 'star' | 'circle')[] = ['petal', 'heart', 'star', 'circle'];

    for (let i = 0; i < particleCount; i++) {
      // Angle and speed
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 6; // High outward speed for "byur" effect!
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2, // Slight upward boost
        size: Math.random() * 8 + 6,
        rotation: Math.random() * Math.PI * 2,
        vRotation: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        decay: Math.random() * 0.015 + 0.008,
        type: types[Math.floor(Math.random() * types.length)],
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      let aliveCount = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.alpha <= 0) continue;

        aliveCount++;

        // Draw particle based on type
        if (p.type === 'petal') {
          drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
        } else if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
        } else if (p.type === 'star') {
          drawStar(ctx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
        } else {
          // Circle
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Apply physics
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15; // Gravity
        p.vx *= 0.98; // Friction
        p.vy *= 0.98;
        p.rotation += p.vRotation;
        p.alpha -= p.decay;
      }

      if (aliveCount > 0) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        if (onComplete) {
          onComplete();
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [trigger, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-50 block"
    />
  );
}
