"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ProceduralCinemaCanvas } from "@/components/visuals/ProceduralCinemaCanvas";
import { GlassButton } from "@/components/ui/GlassButton";
import { AppleBlurReveal } from "@/components/motion/AppleBlurReveal";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "@/components/icons/DeduciaIcons";

export interface CinemaSlide {
  id: string;
  tag: string;
  title: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
  href: string;
}

export const CINEMA_SLIDES: CinemaSlide[] = [
  {
    id: "reel-1",
    tag: "Deducia Platform 2026",
    title: "Engineered beyond browser limits.",
    caption: "Native Vulkan inference, zero-latency desktop capture, and autonomous engineering pipelines.",
    videoSrc: "/media/cinema/cinema-2.mp4",
    posterSrc: "/media/cinema/poster-2.webp",
    href: "/products/deducia-ai",
  },
  {
    id: "reel-2",
    tag: "Deducia AI · 9MVZZMK8XM7M",
    title: "Private intelligence on your silicon.",
    caption: "Execute quantized .gguf language models and local vector embeddings directly on Windows 11.",
    videoSrc: "/media/cinema/cinema-5.mp4",
    posterSrc: "/media/cinema/poster-5.webp",
    href: "/products/deducia-ai",
  },
  {
    id: "reel-3",
    tag: "DED Studio · 9P8V09H9G2SJ",
    title: "Frameless desktop screen mastery.",
    caption: "Capture 4K Windows graphics frames and isolated WASAPI loopback audio with zero cloud upload.",
    videoSrc: "/media/cinema/cinema-6.mp4",
    posterSrc: "/media/cinema/poster-6.webp",
    href: "/products/ded-studio",
  },
  {
    id: "reel-4",
    tag: "Agent DED · OpenCode Client",
    title: "Autonomous software shipping.",
    caption: "Multi-file edits, build verification, and 10-gate Microsoft Store MSIX packaging.",
    videoSrc: "/media/cinema/cinema-1.mp4",
    posterSrc: "/media/cinema/poster-1.webp",
    href: "/products/agent-ded",
  },
];

export function FullFrameCinemaCarousel() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const current = CINEMA_SLIDES[activeIdx];

  const handlePrev = () => setActiveIdx((i) => (i - 1 + CINEMA_SLIDES.length) % CINEMA_SLIDES.length);
  const handleNext = () => setActiveIdx((i) => (i + 1) % CINEMA_SLIDES.length);

  const togglePlayback = () => {
    const next = !paused;
    setPaused(next);
    if (videoRef.current) {
      if (next) videoRef.current.pause();
      else videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section className="bg-[#FFFFFF] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AppleBlurReveal className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#86868B]">
              {t.cinema.eyebrow}
            </div>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
              {t.cinema.heading}
            </h2>
            <p className="mt-2.5 max-w-xl text-[15px] text-[#6E6E73]">
              {t.cinema.subheading}
            </p>
          </div>
          <GlassButton href="/videos" variant="frosted" size="sm">
            <span>{t.cinema.exploreVideos}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </GlassButton>
        </AppleBlurReveal>

        {/* Rounded Widescreen Cinema Frame */}
        <div className="relative w-full overflow-hidden rounded-[24px] border border-black/[0.08] bg-[#111318] aspect-[4/5] sm:aspect-[16/9]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.45 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full"
            >
              {!videoFailed[current.id] ? (
                <video
                  ref={videoRef}
                  key={current.videoSrc}
                  src={current.videoSrc}
                  poster={current.posterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => setVideoFailed((prev) => ({ ...prev, [current.id]: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProceduralCinemaCanvas sceneIndex={activeIdx} paused={paused} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Subtle Bottom Scrim Solely Behind Caption Text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md px-3 py-1 font-mono-code text-[11px] font-medium text-[#1D1D1F]">
                {current.tag}
              </span>

              <button
                type="button"
                onClick={togglePlayback}
                aria-label={paused ? "Play cinema reel" : "Pause cinema reel"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#1D1D1F] shadow-sm hover:bg-white cursor-pointer"
              >
                {paused ? <PlayIcon className="h-3.5 w-3.5" /> : <PauseIcon className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] sm:text-[15px] text-white/85">
                  {current.caption}
                </p>
                <div className="mt-4">
                  <GlassButton href={current.href} variant="cobalt" size="sm">
                    <span>Inspect Product</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </GlassButton>
                </div>
              </div>

              {/* Light-Glass Prev/Next Controls */}
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  {CINEMA_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Select showcase reel ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIdx ? "w-7 bg-white" : "w-1.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous cinema slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#1D1D1F] hover:bg-white cursor-pointer"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next cinema slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#1D1D1F] hover:bg-white cursor-pointer"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
