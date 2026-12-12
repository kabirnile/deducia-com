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
      {/* Secondary Cinema Feature on Studio Gray Band */}
      <section className="bg-[#F5F5F7] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[24px] border border-black/[0.08] bg-[#14161B] min-h-[380px] sm:min-h-[440px] flex items-center">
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
                  className="h-full w-full object-cover opacity-65"
                />
              ) : (
                <ProceduralCinemaCanvas sceneIndex={3} />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent"
              />
            </div>

            <div className="relative z-10 w-full p-7 sm:p-12">
              <AppleBlurReveal className="max-w-xl">
                <div className="text-[11.5px] font-semibold uppercase tracking-wider text-white/75">
                  {t.secondaryCinema.eyebrow}
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {t.secondaryCinema.heading}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-white/85">
                  {t.secondaryCinema.subheading}
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <GlassButton href="/builder" variant="cobalt" size="md">
                    <span>{t.secondaryCinema.ctaPrimary}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </GlassButton>
                  <GlassButton href="/enterprise" variant="frosted" size="md">
                    <span>{t.secondaryCinema.ctaSecondary}</span>
                  </GlassButton>
                </div>
              </AppleBlurReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Footer Pure White CTA Banner */}
      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <AppleBlurReveal>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
              {t.preFooter.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] sm:text-[17px] text-[#6E6E73]">
              {t.preFooter.subheading}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <GlassButton href="/builder" variant="dark" size="lg">
                <span>{t.preFooter.ctaPrimary}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </GlassButton>
              <GlassButton href="/products" variant="outline" size="lg">
                <WindowsStoreIcon className="h-3.5 w-3.5" />
                <span>{t.preFooter.ctaSecondary}</span>
              </GlassButton>
            </div>
          </AppleBlurReveal>
        </div>
      </section>
    </>
  );
}
