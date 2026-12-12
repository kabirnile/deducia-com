"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassButton } from "@/components/ui/GlassButton";
import { CheckIcon } from "@/components/icons/DeduciaIcons";

export function PricingClient() {
  const [annual, setAnnual] = useState(true);

  const tiers = [
    {
      name: "Desktop Sovereign",
      badge: "Microsoft Store · Always Free Core",
      price: "$0",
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
    <div className="bg-[#FFFFFF]">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-16 pb-14 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#1D1D1F] leading-[1.08]">
            Transparent pricing for local &amp; cloud builders.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[16px] text-[#6E6E73]">
            Our core Windows desktop software on the Microsoft Store stays local-first and free. Upgrade only when scaling autonomous white-label infrastructure.
          </p>

          {/* Framer Motion Spring Billing Toggle */}
          <div className="mt-7 inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-[#F5F5F7] p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`relative rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                !annual ? "text-white" : "text-[#6E6E73]"
              }`}
            >
              {!annual && (
                <motion.span
                  layoutId="billingPill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#18181B]"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`relative rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                annual ? "text-white" : "text-[#6E6E73]"
              }`}
            >
              {annual && (
                <motion.span
                  layoutId="billingPill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#18181B]"
                />
              )}
              <span className="relative z-10">Annual (Save 17%)</span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F7] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex h-full flex-col justify-between rounded-[22px] bg-[#FFFFFF] p-6 md:p-7 ${
                  tier.featured
                    ? "border-2 border-[#0071E3] shadow-[0_14px_40px_rgba(0,113,227,0.10)]"
                    : "border border-black/[0.08]"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 font-mono-code text-[11px] font-medium ${
                      tier.featured
                        ? "bg-[#0071E3]/10 text-[#0071E3]"
                        : "bg-[#F5F5F7] text-[#6E6E73]"
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h2 className="mt-4 font-display text-xl font-semibold text-[#1D1D1F]">
                    {tier.name}
                  </h2>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-semibold text-[#1D1D1F]">
                      {tier.price}
                    </span>
                    <span className="text-[12px] text-[#6E6E73]">{tier.period}</span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#6E6E73]">{tier.desc}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-black/[0.07] pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-[13px] text-[#1D1D1F]">
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-3">
                  <GlassButton
                    href={tier.href}
                    variant={tier.featured ? "cobalt" : "dark"}
                    size="lg"
                    className="w-full"
                  >
                    {tier.cta}
                  </GlassButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
