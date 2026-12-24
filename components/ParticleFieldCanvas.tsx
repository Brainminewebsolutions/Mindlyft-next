"use client";

import React, { useEffect, useRef } from "react";

interface SpherePoint {
  nx: number;
  ny: number;
  nz: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
}

interface AmbientDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
  phase: number;
}

interface ScreenNode {
  x: number;
  y: number;
  color: string;
}

const LEFT_HEMISPHERE_COLORS = ["#C4B5FD", "#A78BFA", "#8B5CF6", "#7C3AED"];
const RIGHT_HEMISPHERE_COLORS = ["#BAE6FD", "#7DD3FC", "#38BDF8", "#3B82F6"];
const AMBIENT_COLORS = ["#E2E8F0", "#C4B5FD", "#8B5CF6", "#60A5FA", "#38BDF8"];

/**
 * Interactive 3D dual-hemisphere Fibonacci neural sphere inspired by MindLyft's
 * violet-to-azure brain emblem, featuring mouse spotlight excitation,
 * synaptic constellation pulses, and tilted orbital telemetry rings.
 */
interface ParticleFieldCanvasProps {
  pulseKey?: number;
}

export default function ParticleFieldCanvas({
  pulseKey = 0,
}: ParticleFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pulseImpulseRef = useRef(0);

  useEffect(() => {
    pulseImpulseRef.current = 1;
  }, [pulseKey]);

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
    let dpr = 1;
    let rafId = 0;

    const isMobile = window.innerWidth < 768;
    // Build dual-hemisphere Fibonacci sphere distribution
    const sphereCount = isMobile ? 420 : 920;
    const spherePoints: SpherePoint[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < sphereCount; i++) {
      const y = 1 - (i / (sphereCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const nx = Math.cos(theta) * radiusAtY;
      const nz = Math.sin(theta) * radiusAtY;

      const shellJitter = 0.88 + 0.18 * Math.abs(Math.sin(i * 12.9898));
      const palette =
        nx < 0 ? LEFT_HEMISPHERE_COLORS : RIGHT_HEMISPHERE_COLORS;

      spherePoints.push({
        nx: nx * shellJitter,
        ny: y * shellJitter,
        nz: nz * shellJitter,
        size: 1.05 + (i % 5) * 0.34,
        color: palette[i % palette.length],
        alpha: 0.48 + ((i * 7) % 10) * 0.052,
        phase: (i * 0.37) % (Math.PI * 2),
      });
    }

    // Build drifting ambient cosmic stardust across the hero
    const ambientCount = isMobile ? 60 : 130;
    const ambientDots: AmbientDot[] = Array.from(
      { length: ambientCount },
      (_, i) => ({
        x: ((i * 73) % 1000) / 1000,
        y: ((i * 197) % 1000) / 1000,
        vx: Math.sin(i * 1.7) * 0.00016 || 0.00008,
        vy: -0.00011 - (i % 4) * 0.000035,
        r: 0.85 + (i % 4) * 0.45,
        color: AMBIENT_COLORS[(i + 1) % AMBIENT_COLORS.length],
        alpha: 0.22 + (i % 5) * 0.085,
        phase: i * 0.5,
      })
    );

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      px: -9999,
      py: -9999,
      active: false,
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      pointer.px = relX;
      pointer.py = relY;
      pointer.active =
        relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height;
      pointer.targetX = (relX / rect.width) * 2 - 1;
      pointer.targetY = (relY / rect.height) * 2 - 1;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      pointer.active = false;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    canvas.addEventListener("pointerleave", handlePointerLeave);

    const startTime = performance.now();
    const frontNodes: ScreenNode[] = [];

    const drawOrbitRing = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      tilt: number,
      stroke: string,
      satelliteColor: string,
      satelliteSpeed: number,
      elapsed: number
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.1;
      ctx.setLineDash([5, 10]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Orbiting satellite pulse node
      ctx.setLineDash([]);
      const angle = elapsed * satelliteSpeed;
      const sx = Math.cos(angle) * rx;
      const sy = Math.sin(angle) * ry;

      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 14);
      glow.addColorStop(0, satelliteColor);
      glow.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const draw = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      pulseImpulseRef.current *= 0.94;
      const impulse = pulseImpulseRef.current;

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const isWide = width >= 1024;
      const cx = width * (isWide ? 0.72 : 0.5) + pointer.x * 18;
      const cy = height * 0.5 + pointer.y * 14;
      const baseRadius =
        Math.min(width * 0.4, height * 0.48, 370) * (1 + impulse * 0.045);

      // Dual-tone cosmic neural core aura (violet left -> cyan right)
      const halo = ctx.createRadialGradient(
        cx - baseRadius * 0.12,
        cy,
        baseRadius * 0.08,
        cx + baseRadius * 0.12,
        cy,
        baseRadius * 1.65
      );
      halo.addColorStop(0, "rgba(139, 92, 246, 0.24)");
      halo.addColorStop(0.45, "rgba(56, 189, 248, 0.14)");
      halo.addColorStop(1, "rgba(7, 9, 26, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.65, 0, Math.PI * 2);
      ctx.fill();

      // Subtle interactive cursor glow field
      if (pointer.active) {
        const cursorGlow = ctx.createRadialGradient(
          pointer.px,
          pointer.py,
          0,
          pointer.px,
          pointer.py,
          170
        );
        cursorGlow.addColorStop(0, "rgba(56, 189, 248, 0.14)");
        cursorGlow.addColorStop(0.55, "rgba(139, 92, 246, 0.06)");
        cursorGlow.addColorStop(1, "rgba(7, 9, 26, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.beginPath();
        ctx.arc(pointer.px, pointer.py, 170, 0, Math.PI * 2);
        ctx.fill();
      }

      // Tilted orbital telemetry rings with luminous orbiting satellites
      drawOrbitRing(
        cx,
        cy,
        baseRadius * 1.24,
        baseRadius * 0.46,
        -0.38 + Math.sin(elapsed * 0.2) * 0.05,
        "rgba(167, 139, 250, 0.24)",
        "rgba(167, 139, 250, 0.8)",
        0.55,
        elapsed
      );
      drawOrbitRing(
        cx,
        cy,
        baseRadius * 1.36,
        baseRadius * 0.52,
        0.44 + Math.cos(elapsed * 0.18) * 0.05,
        "rgba(56, 189, 248, 0.22)",
        "rgba(56, 189, 248, 0.85)",
        -0.42,
        elapsed
      );

      // Ambient drifting particles across hero
      for (let i = 0; i < ambientDots.length; i++) {
        const d = ambientDots[i];
        if (!prefersReducedMotion) {
          d.x = (d.x + d.vx + 1) % 1;
          d.y = (d.y + d.vy + 1) % 1;
        }
        const px = d.x * width + pointer.x * (8 + (i % 3) * 4);
        const py = d.y * height + pointer.y * (8 + (i % 3) * 4);
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * 2.0 + d.phase);
        ctx.globalAlpha = d.alpha * twinkle;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D rotated sphere dots
      const rotY = elapsed * 0.28 + pointer.x * 0.45;
      const rotX = Math.sin(elapsed * 0.32) * 0.24 + pointer.y * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      frontNodes.length = 0;

      for (let i = 0; i < spherePoints.length; i++) {
        const p = spherePoints[i];
        const pulse =
          1 + 0.05 * Math.sin(elapsed * 1.9 + p.phase + p.ny * 3.2);

        const x0 = p.nx * baseRadius * pulse;
        const y0 = p.ny * baseRadius * pulse;
        const z0 = p.nz * baseRadius * pulse;

        const x1 = x0 * cosY - z0 * sinY;
        const z1 = z0 * cosY + x0 * sinY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = z1 * cosX + y0 * sinX;

        const fov = 820;
        const perspective = fov / (fov + z2 + baseRadius * 0.38);
        const screenX = cx + x1 * perspective;
        const screenY = cy + y2 * perspective;

        const depthNorm = Math.max(
          0,
          Math.min(1, (z2 + baseRadius) / (baseRadius * 2))
        );

        let proximityBoost = 0;
        if (pointer.active) {
          const dx = screenX - pointer.px;
          const dy = screenY - pointer.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000) {
            proximityBoost = 1 - distSq / 18000;
          }
        }

        const dotRadius = Math.max(
          0.7,
          p.size *
            perspective *
            (0.55 + (1 - depthNorm) * 0.95 + proximityBoost * 0.9)
        );
        const alpha =
          p.alpha * (0.22 + (1 - depthNorm) * 0.85) + proximityBoost * 0.45;

        if (i % 12 === 0 && depthNorm < 0.42) {
          frontNodes.push({
            x: screenX,
            y: screenY,
            color: proximityBoost > 0.35 ? "#38BDF8" : p.color,
          });
        }

        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillStyle = proximityBoost > 0.45 ? "#E0F2FE" : p.color;
        ctx.beginPath();
        ctx.arc(screenX, screenY, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw crisp neural synaptic links + flowing signal packets between sampled front nodes
      ctx.lineWidth = 0.8;
      for (let i = 0; i < frontNodes.length; i++) {
        const a = frontNodes[i];
        for (let j = i + 1; j < frontNodes.length; j++) {
          const b = frontNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 6800) {
            const strength = 1 - distSq / 6800;
            ctx.strokeStyle = i % 2 === 0 ? "#A78BFA" : "#38BDF8";
            ctx.globalAlpha = strength * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Traveling synaptic pulse on select edges
            if (!prefersReducedMotion && (i + j) % 7 === 0 && strength > 0.35) {
              const t = (elapsed * 0.65 + (i * 0.17 + j * 0.11)) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.globalAlpha = Math.sin(t * Math.PI) * 0.9;
              ctx.fillStyle = "#E0F2FE";
              ctx.beginPath();
              ctx.arc(px, py, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-auto absolute inset-0 h-full w-full"
    />
  );
}
