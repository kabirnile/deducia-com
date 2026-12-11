import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { STORE_PRODUCTS } from "@/config/products";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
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

export const metadata: Metadata = {
  title: "Windows Download Center",
  description:
    "Download official Windows 10 and Windows 11 applications by Deducia, Inc. from the Microsoft Store and verified SHA-256 GitHub Releases.",
};

export default function DownloadCenterPage() {
  return (
    <div className="bg-[#000000]">
      <section className="relative overflow-hidden border-b border-white/10 pt-20 pb-16">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-80" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono-code text-xs text-blue-200">
            <DownloadIcon className="h-3.5 w-3.5 text-blue-400" />
            Windows 10 &amp; Windows 11 (x64) · Signed Releases
          </span>
          <h1 className="mt-6 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-white">
            Download Deducia Software.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-zinc-300">
            Install directly via Microsoft Store for automatic updates, or verify standalone executables cryptographically against official SHA256SUMS.txt manifests.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-6">
        {STORE_PRODUCTS.map((prod) => {
          const isStore = prod.storeUrl.startsWith("http");
          return (
            <div
              key={prod.slug}
              className="glass-surface-strong rounded-[28px] p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex items-start gap-4 max-w-2xl">
                <img
                  src={prod.icon}
                  alt={prod.name}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-white/15 object-cover bg-black"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-2xl font-semibold text-white">{prod.name}</h2>
                    <span className="rounded-full border border-blue-400/35 bg-blue-600/20 px-2.5 py-0.5 font-mono-code text-[11px] text-blue-200">
                      {prod.storeId}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{prod.shortDesc}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                    <span>Windows 10 / 11 (64-bit)</span>
                    <span>·</span>
                    <span>Publisher: Deducia, Inc.</span>
                    <span>·</span>
                    <Link href={prod.privacyAnchor} className="text-blue-300 hover:underline">
                      Privacy Disclosure
                    </Link>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                {isStore ? (
                  <GlassButton href={prod.storeUrl} external variant="cobalt" size="md">
                    <WindowsStoreIcon className="h-4 w-4" />
                    <span>Microsoft Store</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </GlassButton>
                ) : (
                  <GlassButton href={prod.route} variant="cobalt" size="md">
                    <span>MSIX Track Details</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </GlassButton>
                )}

                {prod.githubUrl && (
                  <GlassButton href={prod.githubUrl} external variant="frosted" size="md">
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub v1.0.0 (.exe)</span>
                  </GlassButton>
                )}

                <GlassButton href={prod.route} variant="subtle" size="md">
                  <span>Specs</span>
                </GlassButton>
              </div>
            </div>
          );
        })}

        {/* PowerShell SHA-256 Verification Snippet */}
        <div className="glass-surface rounded-[28px] p-6 sm:p-8 mt-10">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
            <ShieldIcon className="h-5 w-5 text-blue-400" />
            <span>Verify Installer Integrity on Windows (PowerShell)</span>
          </div>
          <p className="mt-2 text-xs text-zinc-400">
            Confirm any standalone GitHub download matches the official SHA-256 hash published in{" "}
            <code className="font-mono-code text-blue-300">SHA256SUMS.txt</code>:
          </p>
          <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-black/80 p-4 font-mono-code text-xs text-blue-200 leading-relaxed">
{`Get-FileHash .\\DED-Studio-Setup-1.0.0-x64.exe -Algorithm SHA256
# Expected: EDC0A090F7FAD297F43D4B4CFB6B6E40F966FEE5E9F689E9A40A21197FAA4EC5`}
          </pre>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs text-zinc-300">
            {[
              "Zero bundled adware or background updaters",
              "Microsoft Partner Center Store-certified signatures",
              "Strict local-first file & model residency",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
