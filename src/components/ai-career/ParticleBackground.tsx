"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  opacitySpeed: number;
  baseOpacity: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getScrollProgress = useCallback(() => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return 0;
    return Math.min(1, window.scrollY / docHeight);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    let currentScrollProgress = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleScroll = () => {
      currentScrollProgress = getScrollProgress();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const maxParticleCount = Math.min(100, Math.floor(window.innerWidth / 16));
    const baseCount = Math.min(50, Math.floor(window.innerWidth / 22));

    const createParticle = (): Particle => ({
      x: Math.random() * (canvas?.width || window.innerWidth),
      y: Math.random() * (canvas?.height || window.innerHeight),
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
      opacitySpeed: (Math.random() - 0.5) * 0.005,
      baseOpacity: Math.random() * 0.4 + 0.1,
    });

    for (let i = 0; i < baseCount; i++) {
      particles.push(createParticle());
    }

    // Dynamic particle count based on scroll
    const adjustParticleCount = () => {
      const targetCount = Math.floor(baseCount + (maxParticleCount - baseCount) * currentScrollProgress);
      while (particles.length < targetCount) {
        particles.push(createParticle());
      }
      while (particles.length > targetCount) {
        particles.pop();
      }
    };

    const drawLine = (p1: Particle, p2: Particle, progress: number) => {
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 130 + progress * 30;
      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * (0.1 + progress * 0.06);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        // Shift color from blue to slightly more indigo/vibrant as user scrolls
        const r = Math.floor(14 + progress * 30);
        const g = Math.floor(165 - progress * 30);
        const b = 233;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    };

    const drawGradientBg = (progress: number) => {
      // Transition from midnight navy to slightly more vibrant indigo
      const r1 = Math.floor(6 + progress * 8);
      const g1 = Math.floor(11 + progress * 4);
      const b1 = Math.floor(24 + progress * 12);

      const r2 = Math.floor(10 + progress * 10);
      const g2 = Math.floor(22 + progress * 5);
      const b2 = Math.floor(40 + progress * 18);

      const r3 = Math.floor(13 + progress * 12);
      const g3 = Math.floor(31 + progress * 3);
      const b3 = Math.floor(60 + progress * 15);

      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, `rgb(${r1}, ${g1}, ${b1})`);
      grad.addColorStop(0.35, `rgb(${r2}, ${g2}, ${b2})`);
      grad.addColorStop(0.65, `rgb(${r3}, ${g3}, ${b3})`);
      grad.addColorStop(1, `rgb(${r1}, ${g1}, ${b1})`);

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    // Grid overlay for "floating data-grid" effect
    const drawGrid = (progress: number) => {
      const gridOpacity = 0.02 + progress * 0.02;
      const gridSize = 60;
      const offsetX = (Date.now() / 100) % gridSize;
      const offsetY = (Date.now() / 120) % gridSize;

      ctx.strokeStyle = `rgba(14, 165, 233, ${gridOpacity})`;
      ctx.lineWidth = 0.3;

      // Vertical lines
      for (let x = -gridSize + offsetX; x < canvas.width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      // Horizontal lines
      for (let y = -gridSize + offsetY; y < canvas.height + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const animate = () => {
      const progress = getScrollProgress();
      drawGradientBg(progress);
      drawGrid(progress);

      adjustParticleCount();

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.opacity += p.opacitySpeed;

        if (p.opacity <= 0.06 || p.opacity >= 0.6) {
          p.opacitySpeed *= -1;
        }

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Shift particle color towards indigo with scroll
        const r = Math.floor(14 + progress * 40);
        const g = Math.floor(165 - progress * 40);
        const b = 233;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.opacity})`;
        ctx.fill();
      }

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          drawLine(particles[i], particles[j], progress);
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [getScrollProgress]);

  return <canvas ref={canvasRef} className="particles-canvas" />;
}