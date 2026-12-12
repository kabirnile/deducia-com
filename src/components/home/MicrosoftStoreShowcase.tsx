"use client";

import React from "react";
import Link from "next/link";
import { STORE_PRODUCTS } from "@/config/products";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AppleBlurReveal, AppleStaggerGroup, AppleStaggerItem } from "@/components/motion/AppleBlurReveal";
import { GlassButton } from "@/components/ui/GlassButton";
import {
  ArrowUpRightIcon,
  ShieldIcon,
  WindowsStoreIcon,
} from "@/components/icons/DeduciaIcons";

export function MicrosoftStoreShowcase() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F5F5F7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AppleBlurReveal className="max-w-2xl">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-[#86868B]">
            {t.storeShowcase.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
            {t.storeShowcase.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">
            {t.storeShowcase.subheading}
          </p>
        </AppleBlurReveal>

        <AppleStaggerGroup className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {STORE_PRODUCTS.map((product) => {
            const isExternalStore = product.storeUrl.startsWith("http");
            return (
              <AppleStaggerItem key={product.slug}>
                <article className="group flex h-full flex-col justify-between rounded-[20px] bg-[#FFFFFF] border border-black/[0.06] p-5 md:p-6 transition-all duration-300 hover:border-black/[0.14] hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)]">
                  <div>
                    {/* App Header */}
                    <div className="flex items-center gap-3">
                      <img
                        src={product.icon}
                        alt={`${product.name} icon`}
                        className="h-11 w-11 shrink-0 rounded-xl border border-black/[0.08] object-cover bg-[#F5F5F7]"
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-semibold text-[#1D1D1F] truncate">
                          {product.name}
                        </h3>
                        <p className="text-[12px] text-[#6E6E73] truncate">{product.tagline}</p>
                      </div>
                    </div>

                    {/* Store ID Badge */}
                    <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-2.5 py-1 font-mono-code text-[11px] text-[#6E6E73]">
                      <WindowsStoreIcon className="h-3 w-3 text-[#0071E3]" />
                      <span>{product.storeBadge}</span>
                    </div>

                    <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#6E6E73]">
                      {product.shortDesc}
                    </p>

                    {/* Apple Slim Pills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <GlassButton href={product.route} variant="cobalt" size="sm">
                        <span>{t.storeShowcase.exploreApp}</span>
                      </GlassButton>

                      {isExternalStore ? (
                        <GlassButton href={product.storeUrl} external variant="outline" size="sm">
                          <WindowsStoreIcon className="h-3 w-3" />
                          <span>Microsoft Store</span>
                          <ArrowUpRightIcon className="h-3 w-3" />
                        </GlassButton>
                      ) : (
                        <GlassButton href={product.route} variant="outline" size="sm">
                          <span>MSIX Track</span>
                        </GlassButton>
                      )}
                    </div>

                    {/* Official Product Screenshot */}
                    <Link
                      href={product.route}
                      className="mt-5 block overflow-hidden rounded-xl border border-black/[0.06] bg-[#F5F5F7] aspect-[16/10]"
                    >
                      <img
                        src={product.screenshots[0]}
                        alt={`${product.name} official interface preview`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/[0.06]">
                    <Link
                      href={product.privacyAnchor}
                      className="inline-flex items-center gap-1.5 text-[11.5px] text-[#86868B] hover:text-[#0071E3]"
                    >
                      <ShieldIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                      <span>Privacy disclosure ({product.privacyAnchor})</span>
                    </Link>
                  </div>
                </article>
              </AppleStaggerItem>
            );
          })}
        </AppleStaggerGroup>
      </div>
    </section>
  );
}
