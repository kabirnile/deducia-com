"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StoreProduct } from "@/config/products";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { AppleBlurReveal } from "@/components/motion/AppleBlurReveal";
import { GlassButton } from "@/components/ui/GlassButton";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  DownloadIcon,
  GitHubIcon,
  ShieldIcon,
  WindowsStoreIcon,
} from "@/components/icons/DeduciaIcons";

interface ProductDetailViewProps {
  product: StoreProduct;
  extraChecklist?: { title: string; items: string[] };
  sha256Hashes?: { artifact: string; sha256: string; size?: string }[];
}

export function ProductDetailView({
  product,
  extraChecklist,
  sha256Hashes,
}: ProductDetailViewProps) {
  const [selectedShot, setSelectedShot] = useState(0);
  const isExternalStore = product.storeUrl.startsWith("http");

  return (
    <div className="bg-[#000000]">
      {/* Hero Banner with Live Cobalt Wave */}
      <section className="relative overflow-hidden border-b border-white/10 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-90" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] p-2 pr-4 backdrop-blur-xl">
                <img
                  src={product.icon}
                  alt={`${product.name} official icon`}
                  className="h-12 w-12 rounded-xl border border-white/15 object-cover bg-black"
                />
                <div>
                  <div className="font-mono-code text-xs text-blue-300">{product.storeBadge}</div>
                  <div className="text-xs text-zinc-400">Publisher: {product.publisher}</div>
                </div>
              </div>

              <h1 className="mt-6 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-white leading-[1.04]">
                {product.name}
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-medium text-blue-300">
                {product.tagline}
              </p>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-300">
                {product.longDesc}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {product.runtimeStack.map((item) => (
                  <span
                    key={item}
                    className="glass-surface rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {isExternalStore ? (
                  <GlassButton href={product.storeUrl} external variant="cobalt" size="lg">
                    <WindowsStoreIcon className="h-4 w-4" />
                    <span>Get on Microsoft Store</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </GlassButton>
                ) : (
                  <GlassButton href="/download" variant="cobalt" size="lg">
                    <DownloadIcon className="h-4 w-4" />
                    <span>MSIX Certification Release Track</span>
                  </GlassButton>
                )}

                {product.secondaryUrl && (
                  <GlassButton href={product.secondaryUrl.href} external variant="frosted" size="lg">
                    <span>{product.secondaryUrl.label}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </GlassButton>
                )}

                {product.githubUrl && (
                  <GlassButton href={product.githubUrl} external variant="frosted" size="lg">
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Releases</span>
                  </GlassButton>
                )}
              </div>

              <div className="mt-5">
                <Link
                  href={product.privacyAnchor}
                  className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-blue-300"
                >
                  <ShieldIcon className="h-4 w-4 text-blue-400" />
                  <span>Read {product.name} Privacy Disclosure ({product.privacyAnchor})</span>
                </Link>
              </div>
            </div>

            {/* Interactive Screenshot Gallery */}
            <div className="lg:col-span-6">
              <div className="glass-surface-strong overflow-hidden rounded-[28px] p-3">
                <div className="overflow-hidden rounded-2xl border border-white/12 bg-black aspect-[16/10]">
                  <img
                    src={product.screenshots[selectedShot]}
                    alt={`${product.name} screenshot ${selectedShot + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {product.screenshots.map((shot, i) => (
                    <button
                      key={shot}
                      type="button"
                      onClick={() => setSelectedShot(i)}
                      className={`overflow-hidden rounded-xl border aspect-[16/10] transition-all ${
                        selectedShot === i
                          ? "border-blue-400 ring-2 ring-blue-500/35"
                          : "border-white/12 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={shot}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Verified Metrics Row */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {product.highlights.map((h) => (
              <div key={h.label} className="glass-surface rounded-2xl p-6">
                <div className="text-xs uppercase tracking-wider text-zinc-400">{h.label}</div>
                <div className="mt-2 font-display text-2xl font-semibold text-blue-300">
                  {h.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AppleBlurReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Core Engineering Architecture
            </h2>
          </AppleBlurReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {product.capabilities.map((cap, idx) => (
              <AppleBlurReveal key={cap.title} delay={idx * 0.08}>
                <div className="glass-surface h-full rounded-3xl p-7">
                  <div className="font-mono-code text-xs text-blue-400">0{idx + 1}</div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{cap.detail}</p>
                </div>
              </AppleBlurReveal>
            ))}
          </div>

          {/* Optional SHA-256 Verification Manifest (DED Studio) */}
          {sha256Hashes && sha256Hashes.length > 0 && (
            <AppleBlurReveal className="mt-12">
              <div className="glass-surface-strong rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="font-mono-code text-xs uppercase tracking-wider text-blue-300">
                      Cryptographic Release Verification · v1.0.0
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                      Verified SHA256SUMS.txt Manifest
                    </h3>
                  </div>
                  {product.sha256Url && (
                    <GlassButton href={product.sha256Url} external variant="frosted" size="sm">
                      <span>Raw SHA256SUMS.txt</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </GlassButton>
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  {sha256Hashes.map((row) => (
                    <div
                      key={row.artifact}
                      className="rounded-2xl border border-white/10 bg-black/60 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code text-sm font-semibold text-white">
                          {row.artifact}
                        </span>
                        {row.size && (
                          <span className="font-mono-code text-xs text-blue-300">{row.size}</span>
                        )}
                      </div>
                      <div className="mt-2 break-all font-mono-code text-xs text-zinc-400">
                        SHA-256: {row.sha256}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AppleBlurReveal>
          )}

          {/* Optional Extra Checklist (Agent DED 10-Gate MSIX Certification Architecture) */}
          {extraChecklist && (
            <AppleBlurReveal className="mt-12">
              <div className="glass-surface-strong rounded-3xl p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {extraChecklist.title}
                </h3>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {extraChecklist.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/25 text-blue-300">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm text-zinc-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AppleBlurReveal>
          )}

          {/* Bottom Cross-Navigation */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/12 bg-white/[0.03] p-6">
            <div>
              <h4 className="font-display text-lg font-semibold text-white">
                Explore the rest of Deducia&apos;s Microsoft Store Suite
              </h4>
              <p className="mt-1 text-sm text-zinc-400">
                Inspect all three official Windows applications or jump into Deducia Builder.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <GlassButton href="/products" variant="frosted" size="sm">
                <span>All Store Products</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </GlassButton>
              <GlassButton href="/download" variant="cobalt" size="sm">
                <span>Download Center</span>
                <DownloadIcon className="h-3.5 w-3.5" />
              </GlassButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
