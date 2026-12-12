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
    offsetClass: "lg:mt-8",
  },
  {
    promptPill: "Orchestrate a full-stack repo locally",
    title: "Agent DED on OpenCode",
    subtitle: "Autonomous multi-file refactoring and terminal verification on Windows 11.",
    href: "/products/agent-ded",
    previewImg: "/products/agent-ded/hero-1.png",
    icon: TerminalIcon,
    offsetClass: "lg:mt-3",
  },
  {
    promptPill: "Deploy white-label SaaS with custom domain",
    title: "Self-Hosted Docker & Caddy",
    subtitle: "Instant multi-tenant PostgreSQL stacks with automatic custom-domain TLS.",
    href: "/builder?prompt=Deploy+white-label+SaaS+with+custom+domain+and+Auto-TLS&target=white-label",
    previewImg: "/media/cinema/poster-4.webp",
    icon: ServerIcon,
    offsetClass: "lg:-mt-3",
  },
  {
    promptPill: "Ship signed Windows MSIX packages",
    title: "10-Gate Store Certification",
    subtitle: "Reproducible SHA-256 releases engineered for Microsoft Partner Center.",
    href: "/architecture",
    previewImg: "/products/agent-ded/hero-2.png",
    icon: LayersIcon,
    offsetClass: "lg:mt-5",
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
    <section className="bg-[#F5F5F7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AppleBlurReveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#86868B]">
              {t.mosaic.eyebrow}
            </div>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
              {t.mosaic.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#6E6E73]">
              {t.mosaic.subheading}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <GlassButton href="/templates" variant="frosted" size="sm">
              {t.mosaic.viewTemplates}
            </GlassButton>
            <GlassButton href="/builder" variant="dark" size="sm">
              <span>{t.mosaic.startBuilding}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </GlassButton>
          </div>
        </AppleBlurReveal>

        <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MOSAIC_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <AppleBlurReveal key={card.title} delay={idx * 0.04} className={card.offsetClass}>
                <Link href={card.href} className="group block h-full">
                  <div className="mb-2.5 inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#FFFFFF] border border-black/[0.08] px-3 py-1 text-[12px] text-[#1D1D1F] shadow-xs">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
                    <span className="truncate">{card.promptPill}</span>
                  </div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 340, damping: 28 }}
                    className="overflow-hidden rounded-[20px] bg-[#FFFFFF] border border-black/[0.06] p-4 transition-all duration-300 group-hover:border-black/[0.15] group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                  >
                    <div className="overflow-hidden rounded-xl border border-black/[0.06] bg-[#F5F5F7] aspect-[16/10]">
                      <img
                        src={card.previewImg}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3.5 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#6E6E73]">
                          {card.subtitle}
                        </p>
                      </div>
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] group-hover:bg-[#0071E3] group-hover:text-white transition-colors">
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
