"use client";

import React, { useState } from "react";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { ProceduralCinemaCanvas } from "@/components/visuals/ProceduralCinemaCanvas";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon } from "@/components/icons/DeduciaIcons";

const REELS = [
  {
    id: "reel-1",
    tag: "Platform Film · 01",
    title: "Liquid Cobalt & Sovereign Compute",
    desc: "Full-frame visual narrative introducing Deducia's native Windows and web platform.",
    videoSrc: "/media/cinema/cinema-2.mp4",
    posterSrc: "/media/cinema/poster-2.webp",
    href: "/products",
  },
  {
    id: "reel-2",
    tag: "Deducia AI · 9MVZZMK8XM7M",
    title: "Offline Vulkan & CPU Inference Motion",
    desc: "Private .gguf inference running completely offline on Windows 11 hardware.",
    videoSrc: "/media/cinema/cinema-5.mp4",
    posterSrc: "/media/cinema/poster-5.webp",
    href: "/products/deducia-ai",
  },
  {
    id: "reel-3",
    tag: "DED Studio · 9P8V09H9G2SJ",
    title: "Automatic Smooth Zoom & 4K Capture",
    desc: "See how DED Studio frames crisp software demos without manual timeline keyframes.",
    videoSrc: "/media/cinema/cinema-6.mp4",
    posterSrc: "/media/cinema/poster-6.webp",
    href: "/products/ded-studio",
  },
  {
    id: "reel-4",
    tag: "Agent DED · OpenCode Client",
    title: "Autonomous Engineering on Your Machine",
    desc: "Repository-wide execution wrapped inside a 10-gate Windows MSIX certification architecture.",
    videoSrc: "/media/cinema/cinema-1.mp4",
    posterSrc: "/media/cinema/poster-1.webp",
    href: "/products/agent-ded",
  },
  {
    id: "reel-5",
    tag: "Deducia Builder · Cloud & EXE",
    title: "Prompt to Multi-Tenant White-Label Infrastructure",
    desc: "Synthesize Next.js, PostgreSQL, Docker, and Caddy Auto-TLS stacks from plain language.",
    videoSrc: "/media/cinema/cinema-3.mp4",
    posterSrc: "/media/cinema/poster-3.webp",
    href: "/builder",
  },
  {
    id: "reel-6",
    tag: "Sovereign Edge · Global Delivery",
    title: "10 Languages & Immutable Edge Delivery",
    desc: "Sub-second global performance paired with live Arabic RTL and multi-script support.",
    videoSrc: "/media/cinema/cinema-4.mp4",
    posterSrc: "/media/cinema/poster-4.webp",
    href: "/architecture",
  },
];

export function VideosGalleryClient() {
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});

  return (
    <div className="bg-[#000000] pb-24">
      <section className="relative overflow-hidden border-b border-white/10 pt-20 pb-14 text-center">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-80" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-white">
            Full-Frame Showcase Cinema.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300">
            Edge-to-edge motion films showcasing Deducia&apos;s Windows Store ecosystem and autonomous infrastructure engine.
          </p>
        </div>
      </section>

      <section className="mt-12 space-y-14">
        {REELS.map((reel, idx) => (
          <div key={reel.id} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[32px] border border-white/12 bg-black aspect-[16/9]">
              {!failedMap[reel.id] ? (
                <video
                  src={reel.videoSrc}
                  poster={reel.posterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => setFailedMap((prev) => ({ ...prev, [reel.id]: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProceduralCinemaCanvas sceneIndex={idx} />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
                <span className="glass-surface w-fit rounded-full px-3.5 py-1 font-mono-code text-xs text-blue-200">
                  {reel.tag}
                </span>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-xl">
                    <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">
                      {reel.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-200">{reel.desc}</p>
                  </div>
                  <GlassButton href={reel.href} variant="cobalt" size="sm">
                    <span>Open Module</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </GlassButton>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
