"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StoreProduct } from "@/config/products";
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
    <div className="bg-[#FFFFFF]">
      {/* Hero Banner */}
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-black/[0.08] bg-[#F5F5F7] p-2 pr-4">
                <img
                  src={product.icon}
                  alt={`${product.name} official icon`}
                  className="h-10 w-10 rounded-xl border border-black/[0.08] object-cover bg-white"
                />
                <div>
                  <div className="font-mono-code text-[11.5px] font-medium text-[#0071E3]">
                    {product.storeBadge}
                  </div>
                  <div className="text-[11.5px] text-[#6E6E73]">
                    Publisher: {product.publisher}
                  </div>
                </div>
              </div>

              <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
                {product.name}
              </h1>
              <p className="mt-2.5 text-lg font-medium text-[#0071E3]">{product.tagline}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#6E6E73]">
                {product.longDesc}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {product.runtimeStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#F5F5F7] border border-black/[0.06] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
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
                  className="inline-flex items-center gap-1.5 text-[12px] text-[#6E6E73] hover:text-[#0071E3]"
                >
                  <ShieldIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>Read {product.name} Privacy Disclosure ({product.privacyAnchor})</span>
                </Link>
              </div>
            </div>

            {/* Interactive Screenshot Gallery */}
            <div className="lg:col-span-6">
              <div className="surface-elevated overflow-hidden rounded-[22px] p-3">
                <div className="overflow-hidden rounded-xl border border-black/[0.06] bg-[#F5F5F7] aspect-[16/10]">
                  <img
                    src={product.screenshots[selectedShot]}
                    alt={`${product.name} screenshot ${selectedShot + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {product.screenshots.map((shot, i) => (
                    <button
                      key={shot}
                      type="button"
                      onClick={() => setSelectedShot(i)}
                      className={`overflow-hidden rounded-lg border aspect-[16/10] transition-all cursor-pointer ${
                        selectedShot === i
                          ? "border-[#0071E3] ring-2 ring-[#0071E3]/25"
                          : "border-black/[0.08] opacity-70 hover:opacity-100"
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
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {product.highlights.map((h) => (
              <div key={h.label} className="surface-studio rounded-2xl p-5">
                <div className="text-[11.5px] uppercase tracking-wider text-[#86868B]">{h.label}</div>
                <div className="mt-1.5 font-display text-xl font-semibold text-[#1D1D1F]">
                  {h.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="bg-[#F5F5F7] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AppleBlurReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F]">
              Core Engineering Architecture
            </h2>
          </AppleBlurReveal>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {product.capabilities.map((cap, idx) => (
              <AppleBlurReveal key={cap.title} delay={idx * 0.06}>
                <div className="surface-white h-full rounded-[20px] p-6">
                  <div className="font-mono-code text-[12px] font-semibold text-[#0071E3]">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#1D1D1F]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">{cap.detail}</p>
                </div>
              </AppleBlurReveal>
            ))}
          </div>

          {/* Optional SHA-256 Verification Manifest */}
          {sha256Hashes && sha256Hashes.length > 0 && (
            <AppleBlurReveal className="mt-10">
              <div className="surface-white rounded-[22px] p-6 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="font-mono-code text-[11.5px] uppercase tracking-wider text-[#0071E3]">
                      Cryptographic Release Verification · v1.0.0
                    </div>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#1D1D1F]">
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

                <div className="mt-5 space-y-2.5">
                  {sha256Hashes.map((row) => (
                    <div
                      key={row.artifact}
                      className="rounded-xl border border-black/[0.07] bg-[#F5F5F7] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code text-[13px] font-semibold text-[#1D1D1F]">
                          {row.artifact}
                        </span>
                        {row.size && (
                          <span className="font-mono-code text-[11.5px] text-[#0071E3]">
                            {row.size}
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 break-all font-mono-code text-[11.5px] text-[#6E6E73]">
                        SHA-256: {row.sha256}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AppleBlurReveal>
          )}

          {/* Optional Extra Checklist */}
          {extraChecklist && (
            <AppleBlurReveal className="mt-10">
              <div className="surface-white rounded-[22px] p-6 sm:p-7">
                <h3 className="font-display text-xl font-semibold text-[#1D1D1F]">
                  {extraChecklist.title}
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {extraChecklist.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-black/[0.06] bg-[#F5F5F7] p-3.5"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0071E3]/15 text-[#0071E3]">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className="text-[13.5px] text-[#1D1D1F]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AppleBlurReveal>
          )}

          {/* Bottom Cross-Navigation */}
          <div className="mt-10 surface-white rounded-[20px] p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="font-display text-[17px] font-semibold text-[#1D1D1F]">
                Explore the rest of Deducia&apos;s Microsoft Store Suite
              </h4>
              <p className="mt-0.5 text-[13.5px] text-[#6E6E73]">
                Inspect all three official Windows applications or jump into Deducia Builder.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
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
