'use client';

import { useEffect, useRef } from 'react';

export default function Constellations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ajustar tamanho do canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Configurações das estrelas
    const stars: Array<{
      x: number;
      y: number;
      radius: number;
      speed: number;
      opacity: number;
      trail: Array<{ x: number; y: number }>;
    }> = [];

    // Criar estrelas
    const createStars = () => {
      stars.length = 0;
      const starCount = 100;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 0.5,
          speed: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.5,
          trail: [],
        });
      }
    };

    createStars();

    // Função de animação
    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // Adicionar posição atual ao trail
        star.trail.push({ x: star.x, y: star.y });
        if (star.trail.length > 10) {
          star.trail.shift();
        }

        // Desenhar trail
        star.trail.forEach((point, index) => {
          const trailOpacity = (index / star.trail.length) * star.opacity * 0.3;
          ctx.beginPath();
          ctx.arc(point.x, point.y, star.radius * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${trailOpacity})`;
          ctx.fill();
        });

        // Mover estrela
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }

        // Desenhar estrela
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Brilho da estrela
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ background: 'linear-gradient(to bottom, #0a0a1a 0%, #1a1a2e 50%, #16213e 100%)' }}
    />
  );
}

