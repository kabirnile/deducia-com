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
  { label: "SHA256SUMS.txt Manifests", status: "Verified Checksums", href: "/security" },
  { label: "10 Live Interface Locales", status: "Including Arabic RTL", href: "/about" },
];

export function SovereignBentoSection() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-black/[0.06] bg-[#FFFFFF] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AppleBlurReveal className="max-w-2xl">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-[#86868B]">
            {t.bento.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
            {t.bento.heading}
          </h2>
        </AppleBlurReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Left Light Studio Bento Card */}
          <AppleBlurReveal>
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#F5F5F7] border border-black/[0.06] p-6 md:p-8">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  {t.bento.leftTitle}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#6E6E73]">
                  {t.bento.leftDesc}
                </p>
              </div>

              {/* Crisp Circular/Pill White App-Stack Nodes */}
              <div className="mt-7 flex flex-wrap gap-2">
                {STACK_NODES.map((node) => (
                  <span
                    key={node}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] border border-black/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] shadow-xs"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0071E3]" />
                    {node}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-black/[0.07] pt-4">
                <span className="font-mono-code text-[11.5px] text-[#86868B]">
                  Desktop + Containerized Web
                </span>
                <Link
                  href="/connectors"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] hover:underline"
                >
                  <span>Explore Connectors</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </AppleBlurReveal>

          {/* Right Light Studio Global Distribution Bento Card */}
          <AppleBlurReveal delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#F5F5F7] border border-black/[0.06] p-6 md:p-8">
              <div>
                <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] border border-black/[0.06] px-3 py-1 text-[11.5px] font-medium text-[#6E6E73]">
                  <GlobeIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>Microsoft Store &amp; Global Edge</span>
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  {t.bento.rightTitle}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#6E6E73]">
                  {t.bento.rightDesc}
                </p>
              </div>

              <div className="mt-6 space-y-2">
                {DISTRIBUTION_BADGES.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-xl bg-[#FFFFFF] border border-black/[0.06] px-3.5 py-2.5 transition-colors hover:border-black/[0.15]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <WindowsStoreIcon className="h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
                      <span className="truncate font-mono-code text-[12px] text-[#1D1D1F]">
                        {item.label}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#0071E3]">
                      <CheckIcon className="h-3 w-3" />
                      {item.status}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/[0.07] pt-4">
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6E6E73]">
                  <ShieldIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>Unified privacy across all Store listings</span>
                </span>
                <Link
                  href="/status"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] hover:underline"
                >
                  <span>System Status</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </AppleBlurReveal>
        </div>
      </div>
    </section>
  );
}
