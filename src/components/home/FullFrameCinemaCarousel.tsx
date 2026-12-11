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
    <section className="relative w-full bg-[#000000] py-12 sm:py-16">
      <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <AppleBlurReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              {t.cinema.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              {t.cinema.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-400">
              {t.cinema.subheading}
            </p>
          </div>
          <GlassButton href="/videos" variant="frosted" size="md">
            <span>{t.cinema.exploreVideos}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </GlassButton>
        </AppleBlurReveal>
      </div>

      {/* Edge-to-Edge Full-Frame Cinema Viewport (Zero Mockup Frames) */}
      <div className="relative w-full overflow-hidden border-y border-white/10 bg-black aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.35, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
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

        {/* Optical Scrims for Razor-Sharp Floating Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/35"
        />

        {/* Floating Apple Editorial Overlay */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <span className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-code text-xs text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              {current.tag}
            </span>

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={paused ? "Play cinema reel" : "Pause cinema reel"}
              className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:border-blue-400/50"
            >
              {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                {current.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-200">
                {current.caption}
              </p>
              <div className="mt-5">
                <GlassButton href={current.href} variant="cobalt" size="sm">
                  <span>Inspect Product</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </GlassButton>
              </div>
            </div>

            {/* Slide Controls & Indicators */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {CINEMA_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Select showcase reel ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIdx ? "w-8 bg-blue-400" : "w-2 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous cinema slide"
                  className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:border-blue-400/50"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next cinema slide"
                  className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:border-blue-400/50"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
