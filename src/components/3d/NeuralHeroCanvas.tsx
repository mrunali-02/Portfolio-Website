import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  radius: number;
  vx: number;
  vy: number;
  vz: number;
  baseColor: string;
  glowColor: string;
  alpha: number;
}

export const NeuralHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Mouse interactive target
    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Create particles array
    const particleCount = Math.min(80, Math.floor(width / 18));
    const particles: Particle[] = [];

    const colors = [
      { base: '#00f3ff', glow: 'rgba(0, 243, 255, 0.8)' },
      { base: '#9d4edd', glow: 'rgba(157, 78, 221, 0.8)' },
      { base: '#3a86ff', glow: 'rgba(58, 134, 255, 0.8)' },
      { base: '#f72585', glow: 'rgba(247, 37, 133, 0.8)' },
    ];

    for (let i = 0; i < particleCount; i++) {
      const colorObj = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 500 + 100,
        radius: Math.random() * 2.5 + 1.2,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        vz: (Math.random() - 0.5) * 0.5,
        baseColor: colorObj.base,
        glowColor: colorObj.glow,
        alpha: Math.random() * 0.7 + 0.3,
      });
    }

    // Floating glowing orb centers
    const orbs = [
      { x: width * 0.25, y: height * 0.3, radius: 180, color: 'rgba(0, 243, 255, 0.08)' },
      { x: width * 0.75, y: height * 0.6, radius: 240, color: 'rgba(157, 78, 221, 0.09)' },
      { x: width * 0.5, y: height * 0.8, radius: 200, color: 'rgba(58, 134, 255, 0.07)' },
    ];

    let time = 0;

    const render = () => {
      time += 0.01;

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Draw background ambient dark glow
      const bgGrad = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        10,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, 'rgba(11, 19, 43, 0.6)');
      bgGrad.addColorStop(0.5, 'rgba(3, 7, 18, 0.95)');
      bgGrad.addColorStop(1, '#030712');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Render glowing soft orbs
      orbs.forEach((orb, idx) => {
        const floatX = orb.x + Math.sin(time + idx) * 30;
        const floatY = orb.y + Math.cos(time * 0.8 + idx) * 20;
        const orbGrad = ctx.createRadialGradient(floatX, floatY, 0, floatX, floatY, orb.radius);
        orbGrad.addColorStop(0, orb.color);
        orbGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(floatX, floatY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Perspective grid floor line drawing at bottom
      const gridY = height * 0.75;
      ctx.strokeStyle = 'rgba(0, 243, 255, 0.04)';
      ctx.lineWidth = 1;

      const gridSpacing = 40;
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, gridY);
        ctx.lineTo((x - width / 2) * 2.5 + width / 2, height);
        ctx.stroke();
      }

      for (let y = gridY; y < height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and render neural particles & connection lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Move particle
        p1.x += p1.vx + Math.sin(time + i) * 0.2;
        p1.y += p1.vy + Math.cos(time + i) * 0.2;

        // Wrap edges
        if (p1.x < 0) p1.x = width;
        if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height;
        if (p1.y > height) p1.y = 0;

        // Mouse attraction / repulsion force
        const dx = mouse.x - p1.x;
        const dy = mouse.y - p1.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);
        if (distToMouse < 180) {
          const angle = Math.atan2(dy, dx);
          const force = (180 - distToMouse) / 180;
          p1.x -= Math.cos(angle) * force * 1.5;
          p1.y -= Math.sin(angle) * force * 1.5;
        }

        // Draw particle node
        ctx.shadowBlur = 12;
        ctx.shadowColor = p1.baseColor;
        ctx.fillStyle = p1.baseColor;
        ctx.globalAlpha = p1.alpha;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw connections between nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const distance = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          const maxDistance = 140;

          if (distance < maxDistance) {
            const lineAlpha = (1 - distance / maxDistance) * 0.35;
            ctx.strokeStyle = p1.baseColor;
            ctx.globalAlpha = lineAlpha;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 w-full h-full"
    />
  );
};
