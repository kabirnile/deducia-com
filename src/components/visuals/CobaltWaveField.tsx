"use client";

import React, { useEffect, useRef } from "react";

export type WaveVariant = "header" | "hero" | "section" | "footer";

interface CobaltWaveFieldProps {
  variant?: WaveVariant;
  className?: string;
}

interface RibbonConfig {
  ampRatio: number;
  freq: number;
  speed: number;
  phase: number;
  yOffsetRatio: number;
  topColor: string;
  bottomColor: string;
  strokeColor: string;
  strokeAlpha: number;
}

const VARIANT_CONFIGS: Record<WaveVariant, RibbonConfig[]> = {
  header: [
    {
      ampRatio: 0.22,
      freq: 2.1,
      speed: 0.65,
      phase: 0.4,
      yOffsetRatio: 0.64,
      topColor: "rgba(37, 99, 235, 0.16)",
      bottomColor: "rgba(7, 22, 56, 0.02)",
      strokeColor: "rgba(147, 197, 253, 0.34)",
      strokeAlpha: 0.32,
    },
    {
      ampRatio: 0.18,
      freq: 3.1,
      speed: -0.45,
      phase: 2.1,
      yOffsetRatio: 0.72,
      topColor: "rgba(59, 130, 246, 0.11)",
      bottomColor: "rgba(0, 0, 0, 0)",
      strokeColor: "rgba(59, 130, 246, 0.22)",
      strokeAlpha: 0.22,
    },
  ],
  hero: [
    {
      ampRatio: 0.085,
      freq: 1.5,
      speed: 0.42,
      phase: 0.0,
      yOffsetRatio: 0.56,
      topColor: "rgba(20, 71, 230, 0.34)",
      bottomColor: "rgba(7, 22, 56, 0.0)",
      strokeColor: "rgba(96, 165, 250, 0.48)",
      strokeAlpha: 0.48,
    },
    {
      ampRatio: 0.075,
      freq: 2.05,
      speed: -0.32,
      phase: 1.7,
      yOffsetRatio: 0.63,
      topColor: "rgba(37, 99, 235, 0.26)",
      bottomColor: "rgba(0, 0, 0, 0.0)",
      strokeColor: "rgba(147, 197, 253, 0.38)",
      strokeAlpha: 0.38,
    },
    {
      ampRatio: 0.06,
      freq: 2.75,
      speed: 0.55,
      phase: 3.3,
      yOffsetRatio: 0.71,
      topColor: "rgba(59, 130, 246, 0.22)",
      bottomColor: "rgba(0, 0, 0, 0.0)",
      strokeColor: "rgba(219, 234, 254, 0.28)",
      strokeAlpha: 0.28,
    },
    {
      ampRatio: 0.048,
      freq: 3.4,
      speed: -0.48,
      phase: 4.5,
      yOffsetRatio: 0.79,
      topColor: "rgba(11, 36, 107, 0.38)",
      bottomColor: "rgba(0, 0, 0, 0.0)",
      strokeColor: "rgba(59, 130, 246, 0.24)",
      strokeAlpha: 0.24,
    },
  ],
  section: [
    {
      ampRatio: 0.11,
      freq: 1.8,
      speed: 0.38,
      phase: 0.9,
      yOffsetRatio: 0.55,
      topColor: "rgba(20, 71, 230, 0.2)",
      bottomColor: "rgba(0, 0, 0, 0)",
      strokeColor: "rgba(96, 165, 250, 0.26)",
      strokeAlpha: 0.26,
    },
    {
      ampRatio: 0.09,
      freq: 2.6,
      speed: -0.3,
      phase: 2.8,
      yOffsetRatio: 0.68,
      topColor: "rgba(37, 99, 235, 0.16)",
      bottomColor: "rgba(0, 0, 0, 0)",
      strokeColor: "rgba(147, 197, 253, 0.2)",
      strokeAlpha: 0.2,
    },
  ],
  footer: [
    {
      ampRatio: 0.14,
      freq: 1.65,
      speed: 0.34,
      phase: 0.2,
      yOffsetRatio: 0.44,
      topColor: "rgba(20, 71, 230, 0.26)",
      bottomColor: "rgba(7, 22, 56, 0.06)",
      strokeColor: "rgba(96, 165, 250, 0.42)",
      strokeAlpha: 0.42,
    },
    {
      ampRatio: 0.11,
      freq: 2.35,
      speed: -0.28,
      phase: 2.2,
      yOffsetRatio: 0.56,
      topColor: "rgba(37, 99, 235, 0.2)",
      bottomColor: "rgba(0, 0, 0, 0)",
      strokeColor: "rgba(147, 197, 253, 0.3)",
      strokeAlpha: 0.3,
    },
    {
      ampRatio: 0.085,
      freq: 3.1,
      speed: 0.42,
      phase: 4.0,
      yOffsetRatio: 0.68,
      topColor: "rgba(59, 130, 246, 0.14)",
      bottomColor: "rgba(0, 0, 0, 0)",
      strokeColor: "rgba(219, 234, 254, 0.22)",
      strokeAlpha: 0.22,
    },
  ],
};

export function CobaltWaveField({ variant = "hero", className = "" }: CobaltWaveFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isVisible = true;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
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

    const ribbons = VARIANT_CONFIGS[variant];
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Base atmospheric cobalt radial bloom behind waves for hero/footer
      if (variant === "hero") {
        const g = ctx.createRadialGradient(
          width * 0.5,
          height * 0.62,
          width * 0.05,
          width * 0.5,
          height * 0.62,
          width * 0.72
        );
        g.addColorStop(0, "rgba(37, 99, 235, 0.24)");
        g.addColorStop(0.45, "rgba(11, 36, 107, 0.16)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      } else if (variant === "footer") {
        const g = ctx.createRadialGradient(
          width * 0.5,
          height * 0.92,
          width * 0.05,
          width * 0.5,
          height * 0.92,
          width * 0.7
        );
        g.addColorStop(0, "rgba(20, 71, 230, 0.26)");
        g.addColorStop(0.5, "rgba(7, 22, 56, 0.14)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      const steps = width < 640 ? 44 : 76;

      for (let r = 0; r < ribbons.length; r++) {
        const cfg = ribbons[r];
        const baseY = height * cfg.yOffsetRatio;
        const amp = height * cfg.ampRatio;

        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * width;
          const harmonic1 = Math.sin(u * Math.PI * 2 * cfg.freq + t * cfg.speed + cfg.phase);
          const harmonic2 =
            0.42 * Math.cos(u * Math.PI * 3.1 * cfg.freq - t * cfg.speed * 0.75 + cfg.phase * 1.4);
          const envelope = 0.55 + 0.45 * Math.sin(u * Math.PI);
          const y = baseY + (harmonic1 + harmonic2) * amp * envelope;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        // Stroke crisp glowing wave crest
        ctx.strokeStyle = cfg.strokeColor;
        ctx.lineWidth = variant === "header" ? 1 : 1.35;
        ctx.stroke();

        // Fill translucent liquid ribbon beneath crest
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - amp, 0, height);
        grad.addColorStop(0, cfg.topColor);
        grad.addColorStop(1, cfg.bottomColor);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      if (isVisible) {
        drawFrame(now);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    drawFrame(startTime);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
