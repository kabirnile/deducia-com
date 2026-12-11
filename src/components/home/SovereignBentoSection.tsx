"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AppleBlurReveal } from "@/components/motion/AppleBlurReveal";
import {
  ArrowRightIcon,
  CheckIcon,
  GlobeIcon,
  ShieldIcon,
  WindowsStoreIcon,
} from "@/components/icons/DeduciaIcons";

const STACK_NODES = [
  "Windows MSIX",
  "Tauri / Rust",
  "llama.cpp",
  "OpenCode",
  "Next.js",
  "Docker",
  "PostgreSQL",
  "Caddy Auto-TLS",
  "Cloudflare",
  "GitHub",
  "Vercel Edge",
  "UPI / Razorpay",
];

const DISTRIBUTION_BADGES = [
  { label: "Deducia AI · 9MVZZMK8XM7M", status: "Microsoft Store Live", href: "/products/deducia-ai" },
  { label: "DED Studio · 9P8V09H9G2SJ", status: "Store + GitHub v1.0.0", href: "/products/ded-studio" },
  { label: "Agent DED · 27103DeduciaInc.AgentDED", status: "10-Gate MSIX Track", href: "/products/agent-ded" },
  { label: "SHA256SUMS.txt Manifests", status: "Cryptographically Verified", href: "/security" },
  { label: "10 Live Interface Locales", status: "Including Arabic RTL", href: "/about" },
];

export function SovereignBentoSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#000000] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AppleBlurReveal className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            {t.bento.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            {t.bento.heading}
          </h2>
        </AppleBlurReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Glowing Cobalt-Glass Bento Card */}
          <AppleBlurReveal>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[32px] border border-blue-400/35 bg-gradient-to-br from-[#0A1E54]/60 via-[#040918] to-black p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl"
              />

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {t.bento.leftTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {t.bento.leftDesc}
                </p>
              </div>

              {/* Floating Glass Technology Nodes */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {STACK_NODES.map((node) => (
                  <span
                    key={node}
                    className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-blue-100 transition-colors hover:border-blue-400/60 hover:bg-blue-600/20"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    {node}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="font-mono-code text-xs text-blue-300">
                  Desktop + Containerized Web
                </span>
                <Link
                  href="/connectors"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-blue-300"
                >
                  <span>Explore Connectors</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </AppleBlurReveal>

          {/* Right Obsidian Global Distribution Bento Card */}
          <AppleBlurReveal delay={0.1}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[32px] border border-white/14 bg-gradient-to-br from-white/[0.05] via-[#060911] to-black p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-500/18 blur-3xl"
              />

              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
                  <GlobeIcon className="h-3.5 w-3.5 text-blue-400" />
                  <span>Microsoft Store &amp; Global Edge</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {t.bento.rightTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {t.bento.rightDesc}
                </p>
              </div>

              {/* Distribution Telemetry Pills */}
              <div className="mt-7 space-y-2.5">
                {DISTRIBUTION_BADGES.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-blue-400/45 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <WindowsStoreIcon className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                      <span className="truncate font-mono-code text-xs text-zinc-100">
                        {item.label}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-600/20 border border-blue-400/35 px-2.5 py-0.5 text-[11px] font-medium text-blue-200">
                      <CheckIcon className="h-3 w-3" />
                      {item.status}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <ShieldIcon className="h-4 w-4 text-blue-400" />
                  <span>Unified privacy posture across all Store listings</span>
                </span>
                <Link
                  href="/status"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-blue-300"
                >
                  <span>System Status</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </AppleBlurReveal>
        </div>
      </div>
    </section>
  );
}
