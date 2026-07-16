import { useEffect, useRef } from 'react';

interface RainBackgroundProps {
  intensity?: number;
}

export default function RainBackground({ intensity = 40 }: RainBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle structure
    interface Drop {
      x: number;
      y: number;
      length: number;
      speed: number;
      color: string;
      width: number;
      opacity: number;
    }

    const colors = [
      'rgba(244, 180, 196, 0.6)', // Pastel pink
      'rgba(186, 220, 245, 0.6)', // Baby blue
      'rgba(214, 187, 242, 0.6)', // Soft purple (BTS vibe)
    ];

    const drops: Drop[] = [];

    // Initialize drops
    for (let i = 0; i < intensity; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        length: Math.random() * 15 + 10,
        speed: Math.random() * 4 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        width: Math.random() * 1.5 + 0.8,
        opacity: Math.random() * 0.5 + 0.3,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // We can add a very faint pastel gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#fce4ec'); // ultra soft pink
      gradient.addColorStop(1, '#e3f2fd'); // ultra soft blue
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Render rain drops
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];

        ctx.beginPath();
        ctx.strokeStyle = d.color;
        ctx.lineWidth = d.width;
        ctx.lineCap = 'round';
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y + d.length);
        ctx.stroke();

        // Add a tiny splash at the bottom
        if (d.y + d.length >= height - 5 && Math.random() > 0.8) {
          ctx.beginPath();
          ctx.arc(d.x, height - 2, Math.random() * 3 + 1, 0, Math.PI, true);
          ctx.strokeStyle = d.color;
          ctx.stroke();
        }

        // Move drop
        d.y += d.speed;

        // Reset if offscreen
        if (d.y > height) {
          d.y = -d.length;
          d.x = Math.random() * width;
          d.speed = Math.random() * 4 + 3;
          d.opacity = Math.random() * 0.5 + 0.3;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 block"
    />
  );
}
