"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { GlassButton } from "@/components/ui/GlassButton";
import { CheckIcon } from "@/components/icons/DeduciaIcons";

export function PricingClient() {
  const [annual, setAnnual] = useState(true);

  const tiers = [
    {
      name: "Desktop Sovereign",
      badge: "Microsoft Store · Always Free Core",
      price: annual ? "$0" : "$0",
      period: "forever on your Windows PC",
      desc: "Official Microsoft Store Windows applications running privately on your own hardware.",
      cta: "Download Windows Suite",
      href: "/download",
      featured: false,
      features: [
        "Deducia AI (9MVZZMK8XM7M) — Offline Vulkan & CPU .gguf inference",
        "DED Studio (9P8V09H9G2SJ) — Watermark-free 4K 60fps capture & edit",
        "Bring Your Own API Keys (OpenAI, Gemini, Claude, Groq, OpenRouter)",
        "Zero forced cloud sign-in & zero telemetry harvesting",
        "SHA-256 verifiable GitHub & Store packages",
      ],
    },
    {
      name: "Deducia Pro & Builder",
      badge: "Most Popular for Founders",
      price: annual ? "$24" : "$29",
      period: "/ month per builder seat",
      desc: "Unlock autonomous prompt-to-architecture synthesis, managed previews, and Agent DED pro workflows.",
      cta: "Launch Deducia Builder",
      href: "/builder",
      featured: true,
      features: [
        "Everything in Desktop Sovereign",
        "Deducia Autonomous Builder cloud & MSIX blueprint generation",
        "Agent DED (27103DeduciaInc.AgentDED) early Windows certification access",
        "Automated Docker + Caddy Auto-TLS custom-domain templates",
        "UPI Intent, Razorpay, Cashfree & global connector starters",
      ],
    },
    {
      name: "White-Label & Enterprise",
      badge: "Agencies & Organizations",
      price: annual ? "$149" : "$179",
      period: "/ month · Custom SLA available",
      desc: "Deploy your own branded autonomous builder, air-gapped local LLM fleets, and dedicated MSIX pipelines.",
      cta: "Talk to Engineering",
      href: "/contact",
      featured: false,
      features: [
        "Full white-label domain, brand kit & multi-tenant isolation",
        "Private organizational Windows MSIX signing & deployment kits",
        "Air-gapped Deducia AI & Agent DED enterprise policies",
        "Dedicated founder engineering channel with Kabir Hussain",
        "Custom procurement & Indian/global invoicing support",
      ],
    },
  ];

  return (
    <div className="bg-[#000000] pb-24">
      <section className="relative overflow-hidden border-b border-white/10 pt-20 pb-16 text-center">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-80" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-white">
            Transparent pricing for local &amp; cloud builders.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-zinc-300">
            Our core Windows desktop software on the Microsoft Store stays local-first and free. Upgrade only when scaling autonomous white-label infrastructure.
          </p>

          {/* Framer Motion Spring Billing Toggle */}
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] p-1.5 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                !annual ? "text-white" : "text-zinc-400"
              }`}
            >
              {!annual && (
                <motion.span
                  layoutId="billingPill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-blue-600"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                annual ? "text-white" : "text-zinc-400"
              }`}
            >
              {annual && (
                <motion.span
                  layoutId="billingPill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-blue-600"
                />
              )}
              <span className="relative z-10">Annual (Save 17%)</span>
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex h-full flex-col justify-between rounded-[30px] border p-8 ${
                tier.featured
                  ? "border-blue-400/60 bg-gradient-to-b from-blue-950/45 via-[#060B18] to-black shadow-[0_24px_80px_rgba(37,99,235,0.22)]"
                  : "glass-surface"
              }`}
            >
              <div>
                <span className="inline-block rounded-full border border-blue-400/35 bg-blue-600/15 px-3 py-1 font-mono-code text-[11px] text-blue-200">
                  {tier.badge}
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                  {tier.name}
                </h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold text-white">
                    {tier.price}
                  </span>
                  <span className="text-xs text-zinc-400">{tier.period}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">{tier.desc}</p>

                <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <GlassButton
                  href={tier.href}
                  variant={tier.featured ? "cobalt" : "frosted"}
                  size="lg"
                  className="w-full"
                >
                  {tier.cta}
                </GlassButton>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
