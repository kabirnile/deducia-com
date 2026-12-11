"use client";

import React from "react";
import Link from "next/link";
import { STORE_PRODUCTS } from "@/config/products";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AppleBlurReveal, AppleStaggerGroup, AppleStaggerItem } from "@/components/motion/AppleBlurReveal";
import { GlassButton } from "@/components/ui/GlassButton";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ShieldIcon,
  WindowsStoreIcon,
} from "@/components/icons/DeduciaIcons";

export function MicrosoftStoreShowcase() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#000000] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AppleBlurReveal className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            {t.storeShowcase.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            {t.storeShowcase.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
            {t.storeShowcase.subheading}
          </p>
        </AppleBlurReveal>

        <AppleStaggerGroup className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {STORE_PRODUCTS.map((product) => {
            const isExternalStore = product.storeUrl.startsWith("http");
            return (
              <AppleStaggerItem key={product.slug}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-b from-white/[0.05] to-black/95 p-6 transition-all duration-300 hover:border-blue-400/50 hover:shadow-[0_24px_80px_rgba(20,71,230,0.18)]">
                  <div>
                    {/* App Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black p-1 shadow-[0_0_24px_rgba(37,99,235,0.22)]">
                          <img
                            src={product.icon}
                            alt={`${product.name} icon`}
                            className="h-full w-full rounded-xl object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-semibold text-white">
                            {product.name}
                          </h3>
                          <p className="text-xs text-blue-300">{product.tagline}</p>
                        </div>
                      </div>
                    </div>

                    {/* Store ID Badge */}
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-600/15 px-3 py-1 font-mono-code text-[11px] text-blue-200">
                      <WindowsStoreIcon className="h-3 w-3" />
                      <span>{product.storeBadge}</span>
                    </div>

                    {/* Official Product Screenshot */}
                    <Link
                      href={product.route}
                      className="mt-5 block overflow-hidden rounded-2xl border border-white/12 bg-black aspect-[16/10]"
                    >
                      <img
                        src={product.screenshots[0]}
                        alt={`${product.name} official interface preview`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                      {product.shortDesc}
                    </p>

                    {/* Specs Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.runtimeStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2.5">
                      {isExternalStore ? (
                        <GlassButton
                          href={product.storeUrl}
                          external
                          variant="cobalt"
                          size="sm"
                          className="flex-1"
                        >
                          <WindowsStoreIcon className="h-3.5 w-3.5" />
                          <span>{t.storeShowcase.getOnStore}</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </GlassButton>
                      ) : (
                        <GlassButton href={product.route} variant="cobalt" size="sm" className="flex-1">
                          <span>MSIX Release Track</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </GlassButton>
                      )}

                      <GlassButton href={product.route} variant="frosted" size="sm">
                        <span>{t.storeShowcase.exploreApp}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </GlassButton>
                    </div>

                    <Link
                      href={product.privacyAnchor}
                      className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-blue-300"
                    >
                      <ShieldIcon className="h-3.5 w-3.5 text-blue-400" />
                      <span>Microsoft Store Privacy Disclosure ({product.privacyAnchor})</span>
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
