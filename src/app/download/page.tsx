import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { STORE_PRODUCTS } from "@/config/products";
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
    <div className="bg-[#FFFFFF]">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-16 pb-14 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1 font-mono-code text-[12px] text-[#6E6E73]">
            <DownloadIcon className="h-3.5 w-3.5 text-[#0071E3]" />
            Windows 10 &amp; Windows 11 (x64) · Signed Releases
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#1D1D1F] leading-[1.08]">
            Download Deducia Software.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] text-[#6E6E73]">
            Install directly via Microsoft Store for automatic updates, or verify standalone executables cryptographically against official SHA256SUMS.txt manifests.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F5F7] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-4">
          {STORE_PRODUCTS.map((prod) => {
            const isStore = prod.storeUrl.startsWith("http");
            return (
              <div
                key={prod.slug}
                className="surface-white rounded-[20px] p-5 md:p-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex items-start gap-4 max-w-2xl">
                  <img
                    src={prod.icon}
                    alt={prod.name}
                    className="h-14 w-14 shrink-0 rounded-xl border border-black/[0.08] object-cover bg-[#F5F5F7]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">{prod.name}</h2>
                      <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 font-mono-code text-[11px] text-[#0071E3]">
                        {prod.storeId}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6E6E73]">
                      {prod.shortDesc}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12px] text-[#86868B]">
                      <span>Windows 10 / 11 (64-bit)</span>
                      <span>·</span>
                      <span>Publisher: Deducia, Inc.</span>
                      <span>·</span>
                      <Link href={prod.privacyAnchor} className="text-[#0071E3] hover:underline">
                        Privacy Disclosure
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {isStore ? (
                    <GlassButton href={prod.storeUrl} external variant="cobalt" size="sm">
                      <WindowsStoreIcon className="h-3.5 w-3.5" />
                      <span>Microsoft Store</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </GlassButton>
                  ) : (
                    <GlassButton href={prod.route} variant="cobalt" size="sm">
                      <span>MSIX Track Details</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </GlassButton>
                  )}

                  {prod.githubUrl && (
                    <GlassButton href={prod.githubUrl} external variant="frosted" size="sm">
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub v1.0.0 (.exe)</span>
                    </GlassButton>
                  )}

                  <GlassButton href={prod.route} variant="subtle" size="sm">
                    <span>Specs</span>
                  </GlassButton>
                </div>
              </div>
            );
          })}

          {/* PowerShell SHA-256 Verification Snippet */}
          <div className="surface-white rounded-[20px] p-6 sm:p-7 mt-6">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#1D1D1F]">
              <ShieldIcon className="h-4 w-4 text-[#0071E3]" />
              <span>Verify Installer Integrity on Windows (PowerShell)</span>
            </div>
            <p className="mt-1.5 text-[12.5px] text-[#6E6E73]">
              Confirm any standalone GitHub download matches the official SHA-256 hash published in{" "}
              <code className="font-mono-code text-[#0071E3]">SHA256SUMS.txt</code>:
            </p>
            <pre className="mt-3.5 overflow-x-auto rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-4 font-mono-code text-[12px] text-[#1D1D1F] leading-relaxed">
{`Get-FileHash .\\DED-Studio-Setup-1.0.0-x64.exe -Algorithm SHA256
# Expected: EDC0A090F7FAD297F43D4B4CFB6B6E40F966FEE5E9F689E9A40A21197FAA4EC5`}
            </pre>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-[12.5px] text-[#6E6E73]">
              {[
                "Zero bundled adware or background updaters",
                "Microsoft Partner Center Store-certified signatures",
                "Strict local-first file & model residency",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
