"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AppleBlurReveal } from "@/components/motion/AppleBlurReveal";
import { GlassButton } from "@/components/ui/GlassButton";
import {
  ArrowRightIcon,
  CpuIcon,
  LayersIcon,
  ServerIcon,
  TerminalIcon,
  VideoIcon,
} from "@/components/icons/DeduciaIcons";

interface InfraCard {
  num: string;
  shortLabel: string;
  title: string;
  description: string;
  bgImage: string;
  href: string;
  ctaLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  metrics: { value: string; label: string }[];
}

const INFRA_CARDS: InfraCard[] = [
  {
    num: "01",
    shortLabel: "Autonomous Builder",
    title: "Deducia Autonomous Builder Engine",
    description:
      "White-label prompt-to-production orchestration turning natural language into self-hosted open-source apps, web platforms, and packaged Windows .exe / MSIX deliverables.",
    bgImage: "/media/cinema/poster-4.webp",
    href: "/builder",
    ctaLabel: "Open Builder Studio",
    icon: LayersIcon,
    metrics: [
      { value: "3 Targets", label: "Web · MSIX · White-Label" },
      { value: "Auto-TLS", label: "Custom Domain Caddy" },
      { value: "0 Lock-In", label: "Self-Hostable Output" },
    ],
  },
  {
    num: "02",
    shortLabel: "Deducia AI · Vulkan",
    title: "Native Windows MSIX & Local Inference",
    description:
      "Hardware-accelerated Vulkan & CPU llama.cpp execution (Deducia AI, Store ID 9MVZZMK8XM7M) running private .gguf weights and local vector search directly on Windows 11.",
    bgImage: "/products/deducia-ai/hero-1.png",
    href: "/products/deducia-ai",
    ctaLabel: "Explore Deducia AI",
    icon: CpuIcon,
    metrics: [
      { value: "9MVZZMK8XM7M", label: "Microsoft Store Verified" },
      { value: "Vulkan + CPU", label: "Hardware llama.cpp" },
      { value: "100% Local", label: "Zero Prompt Harvesting" },
    ],
  },
  {
    num: "03",
    shortLabel: "DED Studio · 4K",
    title: "Studio-Grade Desktop Media Pipeline",
    description:
      "Frameless Windows screen capture and production mastering (DED Studio, Store ID 9P8V09H9G2SJ) with cryptographically auditable SHA-256 releases on Store and GitHub.",
    bgImage: "/products/ded-studio/hero-1.png",
    href: "/products/ded-studio",
    ctaLabel: "Explore DED Studio",
    icon: VideoIcon,
    metrics: [
      { value: "9P8V09H9G2SJ", label: "Microsoft Store Verified" },
      { value: "WASAPI", label: "Isolated Loopback Audio" },
      { value: "SHA-256", label: "Auditable Binary Hashes" },
    ],
  },
  {
    num: "04",
    shortLabel: "Agent DED · OpenCode",
    title: "Autonomous Local Engineering Agents",
    description:
      "OpenCode-powered workstation execution (Agent DED, Package ID 27103DeduciaInc.AgentDED) engineered through a strict 10-gate Microsoft Store .msixupload certification pipeline.",
    bgImage: "/products/agent-ded/hero-1.png",
    href: "/products/agent-ded",
    ctaLabel: "Explore Agent DED",
    icon: TerminalIcon,
    metrics: [
      { value: "OpenCode", label: "Autonomous Runtime" },
      { value: "10-Gate", label: "MSIX Release Pipeline" },
      { value: "Local Disk", label: "User-Scoped Repo Boundaries" },
    ],
  },
  {
    num: "05",
    shortLabel: "Sovereign Edge Stack",
    title: "Sovereign Edge & Multi-Tenant Cloud",
    description:
      "Containerized Linux orchestration (Docker, Caddy Auto-TLS, PostgreSQL, Cloudflare, Vercel Edge) paired natively with Indian & global payment rails including UPI Intent, Razorpay, and Cashfree.",
    bgImage: "/media/cinema/poster-3.webp",
    href: "/architecture",
    ctaLabel: "Inspect Architecture",
    icon: ServerIcon,
    metrics: [
      { value: "Docker + TLS", label: "Container Orchestration" },
      { value: "UPI + Global", label: "Razorpay & Cashfree Ready" },
      { value: "10 Locales", label: "Live RTL & Multi-Script" },
    ],
  },
];

export function ExpandingInfrastructureStack() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative bg-[#000000] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AppleBlurReveal className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            {t.stack.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            {t.stack.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
            {t.stack.subheading}
          </p>
        </AppleBlurReveal>

        {/* Desktop Horizontal Expanding Deck (Exact Lovable Card-Stack Motion) */}
        <div className="mt-12 hidden lg:flex h-[540px] w-full gap-3">
          {INFRA_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            const Icon = card.icon;
            return (
              <motion.div
                key={card.num}
                layout
                onClick={() => setActiveIndex(idx)}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                style={{ flex: isActive ? 4.3 : 0.72 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-expanded={isActive}
                aria-label={`${card.num} ${card.title}`}
                className={`group relative overflow-hidden rounded-[28px] border transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isActive
                    ? "border-blue-400/50 bg-[#050914] shadow-[0_24px_80px_rgba(20,71,230,0.22)]"
                    : "border-white/12 bg-[#07090F] hover:border-blue-400/40"
                }`}
              >
                {/* Background Artwork */}
                <img
                  src={card.bgImage}
                  alt=""
                  aria-hidden="true"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    isActive ? "opacity-45 scale-100" : "opacity-20 scale-110 group-hover:opacity-35"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-black via-black/70 to-black/35"
                      : "bg-gradient-to-t from-black via-black/80 to-black/65"
                  }`}
                />

                {/* Active Expanded Content */}
                <AnimatePresence mode="wait">
                  {isActive ? (
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0, filter: "blur(6px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.32 }}
                      className="relative z-10 flex h-full flex-col justify-between p-8"
                    >
                      <div className="flex items-center justify-between">
                        <span className="glass-cobalt inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-code text-xs text-blue-100">
                          <Icon className="h-3.5 w-3.5" />
                          <span>LAYER {card.num}</span>
                        </span>
                        <span className="font-mono-code text-xs text-zinc-400">
                          Click another strip to switch →
                        </span>
                      </div>

                      <div className="max-w-2xl">
                        <h3 className="font-display text-3xl xl:text-4xl font-semibold tracking-tight text-white">
                          {card.title}
                        </h3>
                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-200">
                          {card.description}
                        </p>

                        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
                          {card.metrics.map((m) => (
                            <div key={m.value}>
                              <div className="font-display text-lg font-semibold text-blue-300">
                                {m.value}
                              </div>
                              <div className="mt-0.5 text-xs text-zinc-400">{m.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-6">
                          <GlassButton href={card.href} variant="frosted" size="md">
                            <span>{card.ctaLabel}</span>
                            <ArrowRightIcon className="h-4 w-4" />
                          </GlassButton>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative z-10 flex h-full flex-col items-center justify-between py-6 px-3"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-xl text-blue-300 group-hover:border-blue-400/50">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono-code text-[11px] text-zinc-400">{card.num}</span>
                      </div>

                      <div className="flex h-52 items-end justify-center pb-2">
                        <span
                          className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-zinc-200 group-hover:text-white"
                          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                        >
                          {card.shortLabel}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Expanding Glass Accordion */}
        <div className="mt-10 flex lg:hidden flex-col gap-3">
          {INFRA_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            const Icon = card.icon;
            return (
              <div
                key={card.num}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isActive
                    ? "border-blue-400/50 bg-[#060A16]"
                    : "border-white/12 bg-white/[0.03]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="glass-surface inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-blue-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-code text-[11px] text-blue-300">
                        LAYER {card.num}
                      </div>
                      <div className="font-display text-base font-semibold text-white truncate">
                        {card.title}
                      </div>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden border-t border-white/10"
                    >
                      <div className="p-4 space-y-4">
                        <div className="overflow-hidden rounded-xl border border-white/10 aspect-[16/9]">
                          <img
                            src={card.bgImage}
                            alt={card.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-sm leading-relaxed text-zinc-300">{card.description}</p>
                        <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                          {card.metrics.map((m) => (
                            <div key={m.value}>
                              <div className="text-xs font-semibold text-blue-300">{m.value}</div>
                              <div className="text-[11px] text-zinc-400">{m.label}</div>
                            </div>
                          ))}
                        </div>
                        <GlassButton href={card.href} variant="cobalt" size="sm" className="w-full">
                          <span>{card.ctaLabel}</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </GlassButton>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
