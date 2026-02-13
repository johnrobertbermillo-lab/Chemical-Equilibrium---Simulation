
import React, { useRef, useEffect } from 'react';
import { BeakerState } from '../types';

interface SimulationCanvasProps {
  beaker: BeakerState;
  isSwirling: boolean;
  pouringReagent: {name: string, color: string} | null;
}

const SimulationCanvas: React.FC<SimulationCanvasProps> = ({ beaker, isSwirling, pouringReagent }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<{x: number, y: number, vx: number, vy: number, size: number}[]>([]);

  // Initialize particles for precipitate
  useEffect(() => {
    const pCount = beaker.precipitateAmount > 0 ? 100 : 0;
    particles.current = Array.from({ length: pCount }).map(() => ({
      x: 30 + Math.random() * 90,
      y: 120 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 2,
      size: 2 + Math.random() * 4
    }));
  }, [beaker.precipitateAmount, beaker.id]);

  useEffect(() => {
    let frameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = 150;
      const h = 200;
      let x = 0;
      let y = 50; 

      // Swirl Shaking Effect
      if (isSwirling) {
        x += Math.sin(Date.now() / 20) * 3;
        y += Math.cos(Date.now() / 30) * 2;
      }

      // Beaker Outline
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 15, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + h - 15);
      ctx.quadraticCurveTo(x, y + h, x + 15, y + h);
      ctx.lineTo(x + w - 15, y + h);
      ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 15);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w - 15, y);
      ctx.stroke();

      // Liquid logic
      const liquidHeight = Math.min(h - 20, (beaker.volume / 80) * (h - 20));
      const startY = y + h - liquidHeight;

      // Solution base color
      ctx.fillStyle = beaker.baseColor;
      ctx.beginPath();
      ctx.rect(x + 4, startY, w - 8, liquidHeight - 4);
      ctx.fill();

      // Swirl turbulence overlay
      if (isSwirling) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        const vortexH = Math.sin(Date.now() / 100) * 10;
        ctx.moveTo(x + 4, startY);
        ctx.bezierCurveTo(x + w/4, startY + vortexH, x + 3*w/4, startY - vortexH, x + w - 4, startY);
        ctx.lineTo(x + w - 4, y + h - 4);
        ctx.lineTo(x + 4, y + h - 4);
        ctx.fill();
      }

      // Meniscus
      ctx.strokeStyle = beaker.baseColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 4, startY);
      ctx.quadraticCurveTo(x + w / 2, startY + 8, x + w - 4, startY);
      ctx.stroke();

      // Cloudiness
      if (beaker.turbidity > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${beaker.turbidity * (0.4 + Math.sin(Date.now() / 300) * 0.1)})`;
        ctx.fillRect(x + 4, startY, w - 8, liquidHeight - 4);
      }

      // Precipitate Rendering
      if (beaker.precipitateAmount > 0) {
        ctx.fillStyle = beaker.precipitateColor;
        
        if (!isSwirling) {
          ctx.beginPath();
          const pLayerH = beaker.precipitateAmount * 25;
          ctx.rect(x + 12, y + h - pLayerH, w - 24, pLayerH);
          ctx.fill();
        }

        particles.current.forEach(p => {
          if (isSwirling) {
            const centerX = x + w / 2;
            const centerY = startY + liquidHeight / 2;
            const dx = p.x - centerX;
            const dy = p.y - centerY;
            const dist = Math.sqrt(dx*dx + dy*dy) || 1;
            const speed = 0.15 + (dist / 1000);
            const angle = Math.atan2(dy, dx) + speed;
            p.x = centerX + Math.cos(angle) * dist;
            p.y = centerY + Math.sin(angle) * dist;
            
            // Random jitter
            p.x += (Math.random() - 0.5) * 3;
            p.y += (Math.random() - 0.5) * 3;
          } else {
            if (p.y < y + h - 12) p.y += 1.2;
            p.x += (Math.random() - 0.5) * 0.5;
          }

          if (p.x < x + 10) p.x = x + 10;
          if (p.x > x + w - 10) p.x = x + w - 10;
          if (p.y < startY) p.y = startY;
          if (p.y > y + h - 5) p.y = y + h - 5;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Pouring Stream
      if (pouringReagent) {
        ctx.strokeStyle = pouringReagent.color;
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const streamX = x + w / 2;
        const streamYStart = 0;
        const streamYEnd = startY + 10;
        ctx.moveTo(streamX, streamYStart);
        ctx.lineTo(streamX, streamYEnd);
        ctx.stroke();

        ctx.save();
        ctx.translate(streamX + 50, streamYStart + 10);
        ctx.rotate(-Math.PI / 2.5);
        ctx.strokeStyle = '#334155';
        ctx.fillStyle = pouringReagent.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-20, -40);
        ctx.lineTo(20, -40);
        ctx.lineTo(20, -10);
        ctx.lineTo(40, 30);
        ctx.lineTo(-40, 30);
        ctx.lineTo(-20, -10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      frameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(frameId);
  }, [beaker, isSwirling, pouringReagent]);

  return <canvas ref={canvasRef} width={150} height={250} className="w-[150px] h-[250px]" />;
};

export default SimulationCanvas;
