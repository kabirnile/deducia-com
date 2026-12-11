"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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

const MOSAIC_CARDS = [
  {
    promptPill: "Run local .gguf models privately on Vulkan",
    title: "Deducia AI Local Engine",
    subtitle: "Sub-second token streaming on local Radeon, NVIDIA, or Arc silicon.",
    href: "/products/deducia-ai",
    previewImg: "/products/deducia-ai/hero-1.png",
    icon: CpuIcon,
    offsetClass: "lg:mt-0",
  },
  {
    promptPill: "Record a 4K frameless software demo",
    title: "DED Studio Production",
    subtitle: "Lossless Windows Graphics Capture paired with isolated WASAPI loopback.",
    href: "/products/ded-studio",
    previewImg: "/products/ded-studio/hero-1.png",
    icon: VideoIcon,
    offsetClass: "lg:mt-10",
  },
  {
    promptPill: "Orchestrate a full-stack repo locally",
    title: "Agent DED on OpenCode",
    subtitle: "Autonomous multi-file refactoring and terminal verification on Windows 11.",
    href: "/products/agent-ded",
    previewImg: "/products/agent-ded/hero-1.png",
    icon: TerminalIcon,
    offsetClass: "lg:mt-4",
  },
  {
    promptPill: "Deploy white-label SaaS with custom domain",
    title: "Self-Hosted Docker & Caddy",
    subtitle: "Instant multi-tenant PostgreSQL stacks with automatic custom-domain TLS.",
    href: "/builder?prompt=Deploy+white-label+SaaS+with+custom+domain+and+Auto-TLS&target=white-label",
    previewImg: "/media/cinema/poster-4.webp",
    icon: ServerIcon,
    offsetClass: "lg:-mt-4",
  },
  {
    promptPill: "Ship signed Windows MSIX packages",
    title: "10-Gate Store Certification",
    subtitle: "Reproducible SHA-256 releases engineered for Microsoft Partner Center.",
    href: "/architecture",
    previewImg: "/products/agent-ded/hero-2.png",
    icon: LayersIcon,
    offsetClass: "lg:mt-6",
  },
  {
    promptPill: "Launch localized e-commerce with UPI",
    title: "Sovereign Commerce Blueprint",
    subtitle: "Regional Razorpay, Cashfree, and UPI Intent rails built into every starter.",
    href: "/builder?prompt=Launch+localized+e-commerce+platform+with+UPI+Intent+and+Razorpay&target=white-label",
    previewImg: "/media/cinema/poster-1.webp",
    icon: LayersIcon,
    offsetClass: "lg:mt-0",
  },
];

export function StaggeredPossibilitiesMosaic() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#000000] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AppleBlurReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              {t.mosaic.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {t.mosaic.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
              {t.mosaic.subheading}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <GlassButton href="/templates" variant="frosted" size="md">
              {t.mosaic.viewTemplates}
            </GlassButton>
            <GlassButton href="/builder" variant="cobalt" size="md">
              <span>{t.mosaic.startBuilding}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </GlassButton>
          </div>
        </AppleBlurReveal>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {MOSAIC_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <AppleBlurReveal key={card.title} delay={idx * 0.06} className={card.offsetClass}>
                <Link href={card.href} className="group block h-full">
                  <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-blue-400/30 bg-blue-950/35 px-3.5 py-1.5 text-xs text-blue-100 backdrop-blur-xl">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span className="truncate">{card.promptPill}</span>
                  </div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="overflow-hidden rounded-[26px] border border-white/12 bg-gradient-to-b from-white/[0.05] to-black/95 p-4 transition-colors duration-300 group-hover:border-blue-400/45"
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black aspect-[16/10]">
                      <img
                        src={card.previewImg}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-3 px-1 pb-1">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white group-hover:text-blue-200 transition-colors">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {card.subtitle}
                        </p>
                      </div>
                      <span className="glass-surface mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-300 group-hover:border-blue-400/50 group-hover:text-white">
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </motion.div>
                </Link>
              </AppleBlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
