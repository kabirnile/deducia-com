import type { Metadata } from "next";
import React from "react";
import { MicrosoftStoreShowcase } from "@/components/home/MicrosoftStoreShowcase";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon, ShieldIcon } from "@/components/icons/DeduciaIcons";

export const metadata: Metadata = {
  title: "Microsoft Store Software Suite",
  description:
    "Explore Deducia AI (9MVZZMK8XM7M), DED Studio (9P8V09H9G2SJ), and Agent DED (27103DeduciaInc.AgentDED) for Windows 10 and Windows 11.",
};

export default function ProductsOverviewPage() {
  return (
    <div className="bg-[#FFFFFF]">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-16 pb-14 text-center md:pt-20 md:pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3.5 py-1 font-mono-code text-[12px] text-[#6E6E73]">
            Publisher: Deducia, Inc. · Microsoft Store
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#1D1D1F] leading-[1.08]">
            Native Windows software engineered for speed &amp; privacy.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-[#6E6E73]">
            Every Deducia application runs natively on your Windows workstation with hardware acceleration, reproducible installers, and unified zero-telemetry privacy standards.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            <GlassButton href="/download" variant="cobalt" size="lg">
              <span>Open Download Center</span>
              <ArrowRightIcon className="h-4 w-4" />
            </GlassButton>
            <GlassButton href="/privacy" variant="frosted" size="lg">
              <ShieldIcon className="h-4 w-4 text-[#0071E3]" />
              <span>Unified Store Privacy Policy</span>
            </GlassButton>
          </div>
        </div>
      </section>

      <MicrosoftStoreShowcase />
    </div>
  );
}
