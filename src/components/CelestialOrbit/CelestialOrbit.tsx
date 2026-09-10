'use client';

import { useEffect, useRef } from 'react';
import styles from './CelestialOrbit.module.css';

interface Satellite {
  ringIndex: number;
  theta: number;
  speed: number;
  radius: number;
  baseAlpha: number;
  pulseSpeed: number;
  pulsePhase: number;
  trailLength?: number;
}

interface RingConfig {
  rx: number;
  ry: number;
  rotation: number;
  strokeAlpha: number;
  dashed?: number[];
}

export default function CelestialOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse tracking for subtle 3D parallax tilt
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    let containerRect = { left: 0, top: 0, width: 0, height: 0 };

    const updateContainerRect = () => {
      if (!container) return;
      const r = container.getBoundingClientRect();
      containerRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRect.height <= 0 || containerRect.width <= 0) return;
      const normX = (e.clientX - containerRect.left) / containerRect.width - 0.5;
      const normY = (e.clientY - containerRect.top) / containerRect.height - 0.5;
      mouse.targetX = normX * 28; // Max 28px tilt
      mouse.targetY = normY * 22;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', updateContainerRect, { passive: true });

    // Orbital ring definitions (responsive scaling)
    let rings: RingConfig[] = [];
    let satellites: Satellite[] = [];

    const initGeometry = () => {
      const isMobile = width < 768;
      const scale = isMobile ? Math.min(width / 480, 0.8) : Math.min(width / 1440, 1.1);

      rings = [
        // Ring 0: Inner dense orbit
        {
          rx: 160 * scale,
          ry: 70 * scale,
          rotation: -0.38,
          strokeAlpha: 0.09,
        },
        // Ring 1: Mid primary orbital ring
        {
          rx: 290 * scale,
          ry: 125 * scale,
          rotation: -0.35,
          strokeAlpha: 0.08,
          dashed: [3, 9],
        },
        // Ring 2: Outer grand orbit
        {
          rx: 440 * scale,
          ry: 190 * scale,
          rotation: -0.32,
          strokeAlpha: 0.06,
        },
        // Ring 3: Tilted celestial counter-orbit (adds deep gyro aesthetic)
        {
          rx: 340 * scale,
          ry: 105 * scale,
          rotation: 0.52,
          strokeAlpha: 0.045,
          dashed: [2, 14],
        },
      ];

      // Satellites orbiting along the rings
      satellites = [
        // Ring 0 satellites
        { ringIndex: 0, theta: 0.2, speed: 0.007, radius: 1.6, baseAlpha: 0.7, pulseSpeed: 0.04, pulsePhase: 0, trailLength: 8 },
        { ringIndex: 0, theta: 2.4, speed: 0.0065, radius: 1.3, baseAlpha: 0.5, pulseSpeed: 0.03, pulsePhase: 1.2 },
        { ringIndex: 0, theta: 4.8, speed: 0.0072, radius: 1.4, baseAlpha: 0.6, pulseSpeed: 0.05, pulsePhase: 2.5 },

        // Ring 1 satellites (mid)
        { ringIndex: 1, theta: 0.8, speed: 0.0042, radius: 2.2, baseAlpha: 0.85, pulseSpeed: 0.03, pulsePhase: 0.4, trailLength: 12 },
        { ringIndex: 1, theta: 2.1, speed: 0.0038, radius: 1.4, baseAlpha: 0.45, pulseSpeed: 0.02, pulsePhase: 1.8 },
        { ringIndex: 1, theta: 3.7, speed: 0.0045, radius: 1.8, baseAlpha: 0.65, pulseSpeed: 0.04, pulsePhase: 3.1 },
        { ringIndex: 1, theta: 5.2, speed: 0.0039, radius: 1.3, baseAlpha: 0.4, pulseSpeed: 0.025, pulsePhase: 4.2 },

        // Ring 2 satellites (outer)
        { ringIndex: 2, theta: 0.4, speed: 0.0024, radius: 2.4, baseAlpha: 0.8, pulseSpeed: 0.025, pulsePhase: 0.8, trailLength: 15 },
        { ringIndex: 2, theta: 1.7, speed: 0.0028, radius: 1.5, baseAlpha: 0.4, pulseSpeed: 0.03, pulsePhase: 2.0 },
        { ringIndex: 2, theta: 2.9, speed: 0.0022, radius: 1.7, baseAlpha: 0.55, pulseSpeed: 0.02, pulsePhase: 3.5 },
        { ringIndex: 2, theta: 4.3, speed: 0.0026, radius: 1.9, baseAlpha: 0.6, pulseSpeed: 0.035, pulsePhase: 5.1 },
        { ringIndex: 2, theta: 5.6, speed: 0.0023, radius: 1.2, baseAlpha: 0.35, pulseSpeed: 0.02, pulsePhase: 1.0 },

        // Ring 3 satellites (counter-orbit)
        { ringIndex: 3, theta: 1.1, speed: -0.0032, radius: 2.0, baseAlpha: 0.7, pulseSpeed: 0.03, pulsePhase: 0.2, trailLength: 10 },
        { ringIndex: 3, theta: 3.4, speed: -0.0035, radius: 1.4, baseAlpha: 0.5, pulseSpeed: 0.025, pulsePhase: 2.7 },
        { ringIndex: 3, theta: 5.0, speed: -0.0029, radius: 1.6, baseAlpha: 0.55, pulseSpeed: 0.04, pulsePhase: 4.0 },
      ];
    };

    const handleResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      containerRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      initGeometry();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Calculate parametric point on tilted ellipse
    const getEllipsePoint = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      rotation: number,
      theta: number
    ) => {
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);
      const ex = rx * Math.cos(theta);
      const ey = ry * Math.sin(theta);
      return {
        x: cx + ex * cosR - ey * sinR,
        y: cy + ex * sinR + ey * cosR,
      };
    };

    // Render loop
    let tick = 0;

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Lerp mouse tilt
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Center focal point of the celestial system (offset to right-center to complement left text)
      const isMobile = width < 768;
      const baseCenterX = isMobile ? width * 0.5 : width * 0.62;
      const baseCenterY = isMobile ? height * 0.42 : height * 0.48;

      tick += 1;

      // Subtle autonomous floating drift so the cosmic canvas feels alive even when mouse is static
      const autoDriftX = Math.sin(tick * 0.012) * 12;
      const autoDriftY = Math.cos(tick * 0.009) * 8;

      const cx = baseCenterX + mouse.x + autoDriftX;
      const cy = baseCenterY + mouse.y + autoDriftY;

      // 1. Draw Central Subtle Core Glow
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
      coreGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.015)');
      coreGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 80, 0, Math.PI * 2);
      ctx.fill();

      // Core tiny anchor dot
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.beginPath();
      ctx.arc(cx, cy, 1.2, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Orbital Rings
      rings.forEach((ring, idx) => {
        ctx.save();
        ctx.beginPath();
        if (ring.dashed) {
          ctx.setLineDash(ring.dashed);
        } else {
          ctx.setLineDash([]);
        }

        const dynamicRotation = ring.rotation + (mouse.x * 0.0008 * (idx % 2 === 0 ? 1 : -1));
        ctx.ellipse(cx, cy, ring.rx, ring.ry, dynamicRotation, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${ring.strokeAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // 3. Draw Satellites & Trails
      satellites.forEach((sat) => {
        const ring = rings[sat.ringIndex];
        if (!ring) return;

        // Continually advance satellite along orbit
        sat.theta += sat.speed;

        const dynamicRotation = ring.rotation + (mouse.x * 0.0008 * (sat.ringIndex % 2 === 0 ? 1 : -1));
        const pos = getEllipsePoint(cx, cy, ring.rx, ring.ry, dynamicRotation, sat.theta);

        // Pulsing glow factor
        const pulse = Math.sin(tick * sat.pulseSpeed + sat.pulsePhase);
        const currentAlpha = Math.max(0.12, sat.baseAlpha + pulse * 0.25);

        // Draw faint trailing arc if defined
        if (sat.trailLength) {
          ctx.save();
          ctx.beginPath();
          const trailSteps = 6;
          for (let i = 1; i <= trailSteps; i++) {
            const trailTheta = sat.theta - sat.speed * (i * (sat.trailLength / trailSteps));
            const tPos = getEllipsePoint(cx, cy, ring.rx, ring.ry, dynamicRotation, trailTheta);
            const stepAlpha = (1 - i / trailSteps) * currentAlpha * 0.35;

            ctx.fillStyle = `rgba(255, 255, 255, ${stepAlpha})`;
            ctx.beginPath();
            ctx.arc(tPos.x, tPos.y, sat.radius * (1 - i / (trailSteps * 1.5)), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Draw satellite dot glow
        const glowGrad = ctx.createRadialGradient(
          pos.x,
          pos.y,
          0,
          pos.x,
          pos.y,
          sat.radius * 3.5
        );
        glowGrad.addColorStop(0, `rgba(255, 255, 255, ${currentAlpha * 0.9})`);
        glowGrad.addColorStop(0.4, `rgba(255, 255, 255, ${currentAlpha * 0.3})`);
        glowGrad.addColorStop(1, 'transparent');

        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, sat.radius * 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Solid satellite center dot
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, currentAlpha * 1.2)})`;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, sat.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    // Pause when offscreen via IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', updateContainerRect);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.orbitContainer} aria-hidden="true">
      <div className={styles.ambientGlow} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
