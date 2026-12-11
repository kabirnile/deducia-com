import type { Metadata } from "next";
import React from "react";
import { MicrosoftStoreShowcase } from "@/components/home/MicrosoftStoreShowcase";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon, ShieldIcon } from "@/components/icons/DeduciaIcons";

export const metadata: Metadata = {
  title: "Microsoft Store Software Suite",
  description:
    "Explore Deducia AI (9MVZZMK8XM7M), DED Studio (9P8V09H9G2SJ), and Agent DED (27103DeduciaInc.AgentDED) for Windows 10 and Windows 11.",
};

export default function ProductsOverviewPage() {
  return (
    <div className="bg-[#000000]">
      <section className="relative overflow-hidden border-b border-white/10 pt-20 pb-16 text-center">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-85" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono-code text-xs text-blue-200">
            Publisher: Deducia, Inc. · Microsoft Store
          </span>
          <h1 className="mt-6 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-white">
            Native Windows software engineered for speed &amp; privacy.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-zinc-300">
            Every Deducia application runs natively on your Windows workstation with hardware acceleration, reproducible installers, and unified zero-telemetry privacy standards.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GlassButton href="/download" variant="cobalt" size="lg">
              <span>Open Download Center</span>
              <ArrowRightIcon className="h-4 w-4" />
            </GlassButton>
            <GlassButton href="/privacy" variant="frosted" size="lg">
              <ShieldIcon className="h-4 w-4 text-blue-300" />
              <span>Unified Store Privacy Policy</span>
            </GlassButton>
          </div>
        </div>
      </section>

      <MicrosoftStoreShowcase />
    </div>
  );
}
