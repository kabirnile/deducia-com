"use client";

import React, { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AppleBlurReveal } from "@/components/motion/AppleBlurReveal";
import { GlassButton } from "@/components/ui/GlassButton";
import { ProceduralCinemaCanvas } from "@/components/visuals/ProceduralCinemaCanvas";
import { ArrowRightIcon, WindowsStoreIcon } from "@/components/icons/DeduciaIcons";

export function SecondaryCinemaAndCta() {
  const { t } = useLanguage();
  const [fallbackCanvas, setFallbackCanvas] = useState(false);

  return (
    <>
      {/* Section 7: Full-Frame Secondary Cinema Feature */}
      <section className="relative w-full overflow-hidden border-y border-white/10 bg-[#000000]">
        <div className="relative min-h-[460px] sm:min-h-[540px] flex items-center">
          <div className="absolute inset-0">
            {!fallbackCanvas ? (
              <video
                src="/media/cinema/cinema-3.mp4"
                poster="/media/cinema/poster-4.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                onError={() => setFallbackCanvas(true)}
                className="h-full w-full object-cover opacity-55"
              />
            ) : (
              <ProceduralCinemaCanvas sceneIndex={3} />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/45"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <AppleBlurReveal className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                {t.secondaryCinema.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                {t.secondaryCinema.heading}
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-200">
                {t.secondaryCinema.subheading}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <GlassButton href="/builder" variant="cobalt" size="lg">
                  <span>{t.secondaryCinema.ctaPrimary}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </GlassButton>
                <GlassButton href="/enterprise" variant="frosted" size="lg">
                  <span>{t.secondaryCinema.ctaSecondary}</span>
                </GlassButton>
              </div>
            </AppleBlurReveal>
          </div>
        </div>
      </section>

      {/* Section 8: Pre-Footer Final CTA Banner */}
      <section className="relative overflow-hidden bg-[#000000] py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-72 w-[720px] rounded-full bg-blue-600/20 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <AppleBlurReveal>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-white leading-[1.06]">
              {t.preFooter.heading}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-zinc-300">
              {t.preFooter.subheading}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <GlassButton href="/builder" variant="cobalt" size="lg">
                <span>{t.preFooter.ctaPrimary}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </GlassButton>
              <GlassButton href="/products" variant="frosted" size="lg">
                <WindowsStoreIcon className="h-4 w-4 text-blue-300" />
                <span>{t.preFooter.ctaSecondary}</span>
              </GlassButton>
            </div>
          </AppleBlurReveal>
        </div>
      </section>
    </>
  );
}
