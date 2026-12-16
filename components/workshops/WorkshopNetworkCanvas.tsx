"use client";

import React, { useEffect, useRef } from "react";

interface SignalPulse {
  x: number;
  y: number;
  horizontal: boolean;
  speed: number;
  length: number;
  color: string;
  alpha: number;
}

const GRID_STEP = 64;
const PULSE_COLORS = ["#A78BFA", "#60A5FA", "#C4B5FD", "#38BDF8"];

/**
 * Workshop-specific animated circuit-grid & flowing data-stream backdrop.
 * Draws a subtle architectural blueprint grid with glowing light pulses
 * traveling along orthogonal circuit traces and responding gently to pointer
 * proximity, while respecting prefers-reduced-motion.
 */
export default function WorkshopNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let pulses: SignalPulse[] = [];
    const mouse = { x: -999, y: -999 };

    const initPulses = () => {
      const cols = Math.max(4, Math.floor(width / GRID_STEP));
      const rows = Math.max(4, Math.floor(height / GRID_STEP));
      pulses = Array.from({ length: 18 }, (_, i) => {
        const horizontal = i % 2 === 0;
        return {
          x: horizontal
            ? Math.random() * width
            : (Math.floor(Math.random() * cols) + 0.5) * GRID_STEP,
          y: horizontal
            ? (Math.floor(Math.random() * rows) + 0.5) * GRID_STEP
            : Math.random() * height,
          horizontal,
          speed: (1.1 + (i % 4) * 0.45) * (i % 3 === 0 ? -1 : 1),
          length: 70 + (i % 5) * 28,
          color: PULSE_COLORS[i % PULSE_COLORS.length],
          alpha: 0.35 + (i % 3) * 0.16,
        };
      });
    };

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      initPulses();
    };

    resize();
    window.addEventListener("resize", resize);

    const parent = canvas.parentElement;
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    parent?.addEventListener("mousemove", onMouseMove);
    parent?.addEventListener("mouseleave", onMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle orthogonal blueprint grid
      ctx.strokeStyle = "rgba(196, 181, 253, 0.06)";
      ctx.lineWidth = 1;
      for (let x = GRID_STEP * 0.5; x < width; x += GRID_STEP) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = GRID_STEP * 0.5; y < height; y += GRID_STEP) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Highlight grid intersections near pointer
      if (mouse.x > 0 && mouse.y > 0) {
        const nearX =
          Math.round((mouse.x - GRID_STEP * 0.5) / GRID_STEP) * GRID_STEP +
          GRID_STEP * 0.5;
        const nearY =
          Math.round((mouse.y - GRID_STEP * 0.5) / GRID_STEP) * GRID_STEP +
          GRID_STEP * 0.5;
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          220
        );
        grad.addColorStop(0, "rgba(96, 165, 250, 0.14)");
        grad.addColorStop(1, "rgba(96, 165, 250, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "rgba(196, 181, 253, 0.25)";
        ctx.beginPath();
        ctx.moveTo(nearX - 10, nearY);
        ctx.lineTo(nearX + 10, nearY);
        ctx.moveTo(nearX, nearY - 10);
        ctx.lineTo(nearX, nearY + 10);
        ctx.stroke();
      }

      // Flowing circuit light streaks
      for (const p of pulses) {
        if (!prefersReducedMotion) {
          if (p.horizontal) {
            p.x += p.speed;
            if (p.x > width + p.length) p.x = -p.length;
            if (p.x < -p.length) p.x = width + p.length;
          } else {
            p.y += p.speed;
            if (p.y > height + p.length) p.y = -p.length;
            if (p.y < -p.length) p.y = height + p.length;
          }
        }

        const x2 = p.horizontal ? p.x + p.length : p.x;
        const y2 = p.horizontal ? p.y : p.y + p.length;
        const g = ctx.createLinearGradient(p.x, p.y, x2, y2);
        if (p.speed > 0) {
          g.addColorStop(0, "rgba(167, 139, 250, 0)");
          g.addColorStop(1, p.color);
        } else {
          g.addColorStop(0, p.color);
          g.addColorStop(1, "rgba(167, 139, 250, 0)");
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMouseMove);
      parent?.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
