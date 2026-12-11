"use client";

import React, { useEffect, useRef } from "react";

interface ProceduralCinemaCanvasProps {
  sceneIndex: number;
  paused?: boolean;
  className?: string;
}

export function ProceduralCinemaCanvas({
  sceneIndex,
  paused = false,
  className = "",
}: ProceduralCinemaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isVisible = true;
    let rafId = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const start = performance.now();

    const draw = (now: number) => {
      const t = reducedMotion || paused ? sceneIndex * 1.9 : (now - start) * 0.0008 + sceneIndex * 1.7;

      // Solid black foundation
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      // Sweeping optical cobalt spotlights
      const cx1 = w * (0.35 + 0.18 * Math.sin(t * 0.55));
      const cy1 = h * (0.45 + 0.12 * Math.cos(t * 0.42));
      const g1 = ctx.createRadialGradient(cx1, cy1, 10, cx1, cy1, Math.max(w, h) * 0.58);
      g1.addColorStop(0, "rgba(37, 99, 235, 0.48)");
      g1.addColorStop(0.4, "rgba(20, 71, 230, 0.24)");
      g1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const cx2 = w * (0.68 - 0.16 * Math.cos(t * 0.48));
      const cy2 = h * (0.58 + 0.14 * Math.sin(t * 0.62));
      const g2 = ctx.createRadialGradient(cx2, cy2, 10, cx2, cy2, Math.max(w, h) * 0.48);
      g2.addColorStop(0, "rgba(147, 197, 253, 0.26)");
      g2.addColorStop(0.45, "rgba(11, 36, 107, 0.22)");
      g2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Architectural sweeping glass wave ribbons
      const layers = 6;
      for (let l = 0; l < layers; l++) {
        const yBase = h * (0.28 + l * 0.1);
        const amp = h * (0.065 + (l % 3) * 0.025);
        const freq = 1.2 + l * 0.35 + (sceneIndex % 3) * 0.25;
        const speed = (l % 2 === 0 ? 1 : -1) * (0.55 + l * 0.12);

        ctx.beginPath();
        const segs = 68;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const x = u * w;
          const wave =
            Math.sin(u * Math.PI * 2 * freq + t * speed + l) +
            0.45 * Math.cos(u * Math.PI * 3.2 - t * speed * 0.7 + sceneIndex);
          const y = yBase + wave * amp * (0.4 + 0.6 * Math.sin(u * Math.PI));
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          l % 2 === 0
            ? `rgba(147, 197, 253, ${0.14 + l * 0.04})`
            : `rgba(59, 130, 246, ${0.18 + l * 0.03})`;
        ctx.lineWidth = l === 2 ? 2 : 1.2;
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (isVisible && !paused) draw(now);
      if (!reducedMotion && !paused) rafId = window.requestAnimationFrame(tick);
    };

    draw(start);
    if (!reducedMotion && !paused) rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [sceneIndex, paused]);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden bg-black ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
