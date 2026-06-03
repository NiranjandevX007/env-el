'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  parallaxFactor: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  baseAlpha: number;
  alpha: number;
  parallaxFactor: number;
}

interface LightRay {
  x: number;
  width: number;
  speed: number;
  alpha: number;
  angle: number;
}

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    let particles: Particle[] = [];
    let lightRays: LightRay[] = [];

    // Mouse coordinates and smooth parallax state
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const parallax = { x: 0, y: 0 };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initBackground();
    };

    const initBackground = () => {
      const w = canvas.width;
      const h = canvas.height;

      // Twinkling stars
      stars = [];
      const starCount = Math.floor((w * h) / 4000);
      for (let i = 0; i < Math.min(300, starCount); i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: Math.random() * 1.5 + 0.5,
          alpha: Math.random(),
          twinkleSpeed: 0.005 + Math.random() * 0.015,
          phase: Math.random() * Math.PI * 2,
          parallaxFactor: 0.05 + Math.random() * 0.08, // stars move slower (deeper background)
        });
      }

      // Gas molecules/atmospheric particles
      particles = [];
      const particleDensity = Math.floor((w * h) / 15000);
      const particleCount = Math.min(80, Math.max(30, particleDensity));
      for (let i = 0; i < particleCount; i++) {
        const rand = Math.random();
        let color = '6, 182, 212'; // Cyan default
        if (rand < 0.4) {
          color = '16, 185, 129'; // Emerald Green
        } else if (rand < 0.7) {
          color = '6, 182, 212'; // Cyan
        } else if (rand < 0.9) {
          color = '249, 115, 22'; // Orange
        } else {
          color = '239, 68, 68'; // Red
        }

        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          radius: Math.random() * 5 + 2,
          color,
          baseAlpha: Math.random() * 0.25 + 0.1,
          alpha: 0,
          parallaxFactor: 0.15 + Math.random() * 0.15, // mid-ground
        });
      }

      // Ambient light rays
      lightRays = [
        { x: w * 0.2, width: w * 0.15, speed: 0.0003, alpha: 0.04, angle: -0.15 },
        { x: w * 0.6, width: w * 0.25, speed: -0.0002, alpha: 0.03, angle: 0.1 },
        { x: w * 0.8, width: w * 0.2, speed: 0.0004, alpha: 0.05, angle: -0.05 }
      ];
    };

    const animate = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // 1. Smoothly interpolate parallax offsets (Lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      
      parallax.x = (mouse.x - w / 2) * -1;
      parallax.y = (mouse.y - h / 2) * -1;

      // 2. Draw Twinkling Stars
      stars.forEach(star => {
        star.phase += star.twinkleSpeed;
        const currentAlpha = Math.max(0.1, Math.min(1.0, star.alpha + Math.sin(star.phase) * 0.4));
        
        // Apply parallax offset with wrapping
        let sx = star.x + parallax.x * star.parallaxFactor;
        let sy = star.y + parallax.y * star.parallaxFactor;
        
        if (sx < 0) sx += w;
        if (sx > w) sx -= w;
        if (sy < 0) sy += h;
        if (sy > h) sy -= h;

        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw Soft Aurora Light Rays
      lightRays.forEach(ray => {
        ray.x += ray.speed * w;
        if (ray.x < -ray.width) ray.x = w + ray.width;
        if (ray.x > w + ray.width) ray.x = -ray.width;

        const grad = ctx.createLinearGradient(ray.x, 0, ray.x + Math.sin(ray.angle) * h, h);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(0.3, `rgba(16, 185, 129, ${ray.alpha * 0.8})`);
        grad.addColorStop(0.7, `rgba(6, 182, 212, ${ray.alpha})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(ray.x, 0);
        ctx.lineTo(ray.x + ray.width, 0);
        ctx.lineTo(ray.x + ray.width + Math.sin(ray.angle) * h, h);
        ctx.lineTo(ray.x + Math.sin(ray.angle) * h, h);
        ctx.closePath();
        ctx.fill();
      });

      // 4. Draw Connective Web lines for particles if close
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const pi = particles[i];
          const pj = particles[j];

          const pix = pi.x + parallax.x * pi.parallaxFactor;
          const piy = pi.y + parallax.y * pi.parallaxFactor;
          const pjx = pj.x + parallax.x * pj.parallaxFactor;
          const pjy = pj.y + parallax.y * pj.parallaxFactor;

          const dist = Math.hypot(pix - pjx, piy - pjy);
          if (dist < 110) {
            const lineAlpha = (1 - dist / 110) * 0.08;
            ctx.strokeStyle = `rgba(6, 182, 212, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(pix, piy);
            ctx.lineTo(pjx, pjy);
            ctx.stroke();
          }
        }
      }

      // 5. Draw Gas Molecule Particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;

        const px = p.x + parallax.x * p.parallaxFactor;
        const py = p.y + parallax.y * p.parallaxFactor;

        // Mouse push away force calculation
        const dx = mouse.x - px;
        const dy = mouse.y - py;
        const dist = Math.hypot(dx, dy);
        const repelRadius = 140;

        if (dist < repelRadius) {
          const force = (repelRadius - dist) / repelRadius;
          const angle = Math.atan2(dy, dx);
          // Gently push particle away
          p.x -= Math.cos(angle) * force * 1.5;
          p.y -= Math.sin(angle) * force * 1.5;
          p.alpha += (Math.min(0.7, p.baseAlpha + force * 0.45) - p.alpha) * 0.1;
        } else {
          p.alpha += (p.baseAlpha - p.alpha) * 0.05;
        }

        // Draw particle gradient glow
        ctx.beginPath();
        ctx.arc(px, py, p.radius * 2, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 2);
        grad.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
        grad.addColorStop(0.5, `rgba(${p.color}, ${p.alpha * 0.3})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);
        
        ctx.fillStyle = grad;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      // Return mouse pointer targets to center to gently reset parallax
      mouse.targetX = canvas.width / 2;
      mouse.targetY = canvas.height / 2;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Initial state
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    mouse.x = canvas.width / 2;
    mouse.y = canvas.height / 2;
    mouse.targetX = canvas.width / 2;
    mouse.targetY = canvas.height / 2;

    initBackground();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};
