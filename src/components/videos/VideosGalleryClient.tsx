"use client";

import React, { useState } from "react";
import { ProceduralCinemaCanvas } from "@/components/visuals/ProceduralCinemaCanvas";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon } from "@/components/icons/DeduciaIcons";

const REELS = [
  {
    id: "reel-1",
    tag: "Platform Film · 01",
    title: "Liquid Silicon & Sovereign Compute",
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
    <div className="bg-[#F5F5F7] pb-20">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-16 pb-12 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#1D1D1F]">
            Full-Frame Showcase Cinema.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#6E6E73]">
            Edge-to-edge motion films showcasing Deducia&apos;s Windows Store ecosystem and autonomous infrastructure engine.
          </p>
        </div>
      </section>

      <section className="mt-10 space-y-10">
        {REELS.map((reel, idx) => (
          <div key={reel.id} className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-[24px] border border-black/[0.08] bg-[#14161B] aspect-[16/9]">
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
                <span className="w-fit rounded-full bg-white/85 backdrop-blur-md px-3 py-1 font-mono-code text-[11px] font-medium text-[#1D1D1F]">
                  {reel.tag}
                </span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-xl">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {reel.title}
                    </h2>
                    <p className="mt-1.5 text-[13px] sm:text-[14.5px] text-white/85">{reel.desc}</p>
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
