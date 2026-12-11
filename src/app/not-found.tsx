import React from "react";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon } from "@/components/icons/DeduciaIcons";

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[calc(100vh-68px)] flex-col items-center justify-center overflow-hidden bg-[#000000] px-4 text-center">
      <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-80" />
      <div className="relative z-10 max-w-lg glass-surface-strong rounded-[32px] p-8 sm:p-10">
        <div className="font-mono-code text-xs uppercase tracking-widest text-blue-300">
          HTTP 404 · Route Not Found
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold text-white">
          Off the mapped grid.
        </h1>
        <p className="mt-3 text-sm text-zinc-300">
          The page you requested does not exist on deducia.com. Return home or browse our Microsoft Store Windows software suite.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <GlassButton href="/" variant="cobalt" size="md">
            <span>Return Home</span>
            <ArrowRightIcon className="h-4 w-4" />
          </GlassButton>
          <GlassButton href="/products" variant="frosted" size="md">
            Browse Products
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
