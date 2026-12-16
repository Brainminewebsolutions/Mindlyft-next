"use client";

import React, { useEffect, useRef } from "react";

/**
 * Course-specific animated aurora wave & subtle star-mesh backdrop.
 * Visually distinct from the homepage 3D Fibonacci sphere and the workshop
 * orthogonal circuit-pulse grid, while respecting prefers-reduced-motion.
 */
export default function CourseHeroBackdrop() {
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
    let t = 0;
    const mouse = { x: 0.5, y: 0.5 };

    const stars = Array.from({ length: 44 }, (_, i) => ({
      x: ((i * 137) % 1000) / 1000,
      y: ((i * 293) % 1000) / 1000,
      r: 0.9 + (i % 3) * 0.55,
      phase: i * 0.7,
    }));

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const parent = canvas.parentElement;
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
    };

    parent?.addEventListener("mousemove", onMouseMove);

    const waves = [
      {
        amp: 34,
        freq: 0.0045,
        speed: 0.014,
        yRatio: 0.38,
        color: "rgba(167, 139, 250, 0.22)",
        lineWidth: 1.8,
      },
      {
        amp: 46,
        freq: 0.0034,
        speed: -0.011,
        yRatio: 0.52,
        color: "rgba(96, 165, 250, 0.20)",
        lineWidth: 2,
      },
      {
        amp: 26,
        freq: 0.0058,
        speed: 0.018,
        yRatio: 0.66,
        color: "rgba(196, 181, 253, 0.16)",
        lineWidth: 1.4,
      },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft twinkling star-points
      for (const s of stars) {
        const pulse = prefersReducedMotion
          ? 0.45
          : 0.22 + 0.38 * (0.5 + 0.5 * Math.sin(t * 0.03 + s.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${pulse})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flowing harmonic neural waves
      const mouseShift = (mouse.y - 0.5) * 24;
      for (const w of waves) {
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.lineWidth;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 12) {
          const y =
            height * w.yRatio +
            mouseShift +
            Math.sin(x * w.freq + t * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.5 - t * w.speed * 0.7) * (w.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        t += 1;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMouseMove);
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
