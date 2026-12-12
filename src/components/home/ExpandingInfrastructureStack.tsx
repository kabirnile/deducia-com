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
    <section className="bg-[#FFFFFF] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AppleBlurReveal className="max-w-2xl">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-[#86868B]">
            {t.stack.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
            {t.stack.heading}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#6E6E73]">
            {t.stack.subheading}
          </p>
        </AppleBlurReveal>

        {/* Desktop Horizontal Expanding Deck */}
        <div className="mt-10 hidden lg:flex h-[480px] w-full gap-2.5">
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
                className={`group relative overflow-hidden rounded-[22px] border transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  isActive
                    ? "border-black/[0.12] bg-[#16181D] shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
                    : "border-black/[0.08] bg-[#F5F5F7] hover:bg-[#EBEBF0]"
                }`}
              >
                {isActive && (
                  <>
                    <img
                      src={card.bgImage}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover opacity-50"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30"
                    />
                  </>
                )}

                <AnimatePresence mode="wait">
                  {isActive ? (
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10 flex h-full flex-col justify-between p-7"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-mono-code text-[11px] font-medium text-[#1D1D1F]">
                          <Icon className="h-3.5 w-3.5 text-[#0071E3]" />
                          <span>LAYER {card.num}</span>
                        </span>
                        <span className="font-mono-code text-[11px] text-white/75">
                          Select strip to inspect →
                        </span>
                      </div>

                      <div className="max-w-xl">
                        <h3 className="font-display text-2xl xl:text-3xl font-semibold tracking-tight text-white">
                          {card.title}
                        </h3>
                        <p className="mt-3 text-[14px] leading-relaxed text-white/85">
                          {card.description}
                        </p>

                        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/15 pt-4">
                          {card.metrics.map((m) => (
                            <div key={m.value}>
                              <div className="font-display text-[15px] font-semibold text-white">
                                {m.value}
                              </div>
                              <div className="mt-0.5 text-[11.5px] text-white/70">{m.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-5">
                          <GlassButton href={card.href} variant="cobalt" size="sm">
                            <span>{card.ctaLabel}</span>
                            <ArrowRightIcon className="h-3.5 w-3.5" />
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
                      className="relative z-10 flex h-full flex-col items-center justify-between py-5 px-2.5"
                    >
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white border border-black/[0.08] text-[#1D1D1F]">
                          <Icon className="h-4 w-4 text-[#0071E3]" />
                        </span>
                        <span className="font-mono-code text-[11px] text-[#86868B]">{card.num}</span>
                      </div>

                      <div className="flex h-48 items-end justify-center pb-1">
                        <span
                          className="whitespace-nowrap font-display text-[13px] font-semibold tracking-tight text-[#1D1D1F]"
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

        {/* Mobile Vertical Expanding Light Accordion */}
        <div className="mt-8 flex lg:hidden flex-col gap-2.5">
          {INFRA_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex;
            const Icon = card.icon;
            return (
              <div
                key={card.num}
                className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#F5F5F7]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white border border-black/[0.08] text-[#0071E3]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-code text-[10.5px] text-[#86868B]">
                        LAYER {card.num}
                      </div>
                      <div className="font-display text-[15px] font-semibold text-[#1D1D1F] truncate">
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
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-black/[0.07] bg-white"
                    >
                      <div className="p-4 space-y-3.5">
                        <div className="overflow-hidden rounded-xl border border-black/[0.08] aspect-[16/9]">
                          <img
                            src={card.bgImage}
                            alt={card.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-[13.5px] leading-relaxed text-[#6E6E73]">{card.description}</p>
                        <div className="grid grid-cols-3 gap-2 border-t border-black/[0.06] pt-3">
                          {card.metrics.map((m) => (
                            <div key={m.value}>
                              <div className="text-[12px] font-semibold text-[#1D1D1F]">{m.value}</div>
                              <div className="text-[11px] text-[#6E6E73]">{m.label}</div>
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
