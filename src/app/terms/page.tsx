import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/config/products";

export const metadata: Metadata = {
  title: "Terms of Service & Software EULA",
  description:
    "Unified Terms of Service and End-User License Agreement for deducia.com and all Deducia, Inc. Windows desktop applications.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F5F5F7] pb-20">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-14 pb-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-[#1D1D1F]">
            Terms of Service &amp; Software EULA
          </h1>
          <p className="mt-3 text-[15px] text-[#6E6E73]">
            Effective Date: December 2026 · Governing <code className="font-mono-code text-[#0071E3]">deducia.com</code>, Deducia AI, DED Studio, Agent DED, and Deducia Builder.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-4xl px-4 sm:px-6 space-y-4">
        {[
          {
            title: "1. Acceptance of Terms",
            body: "By downloading, installing, or accessing software published by Deducia, Inc. (including via the Microsoft Store, GitHub Releases, or deducia.com), you agree to these Terms of Service and our unified Privacy Policy.",
          },
          {
            title: "2. Desktop Software License (EULA)",
            body: "Deducia, Inc. grants you a worldwide, non-exclusive, revocable license to install and run Deducia AI (9MVZZMK8XM7M), DED Studio (9P8V09H9G2SJ), and Agent DED (27103DeduciaInc.AgentDED) on compatible Windows workstations. Open-source components remain governed by their respective repository licenses on GitHub.",
          },
          {
            title: "3. Ownership of User Outputs",
            body: "You retain 100% ownership and copyright over all videos exported from DED Studio, conversations and outputs produced inside Deducia AI, code authored with Agent DED, and architectures generated via Deducia Builder.",
          },
          {
            title: "4. Third-Party Model Weights & BYOK Providers",
            body: "When loading open-weights .gguf files or connecting external API keys inside Deducia AI or Agent DED, you are solely responsible for complying with the license terms and acceptable use policies of those third-party model authors or API providers.",
          },
          {
            title: "5. Acceptable Use & Warranty Disclaimer",
            body: "Software is provided \"AS IS\" without implied warranties of merchantability or fitness for a particular purpose to the maximum extent permitted by applicable law. You agree not to reverse-engineer Store verification signatures or misrepresent Deducia trademarks.",
          },
          {
            title: "6. Contact & Governing Law",
            body: `These Terms are administered by ${COMPANY_INFO.legalName} (${COMPANY_INFO.locations}). For licensing or enterprise agreements, reach ${COMPANY_INFO.email}.`,
          },
        ].map((sec) => (
          <section key={sec.title} className="surface-white rounded-[20px] p-6 sm:p-7">
            <h2 className="font-display text-lg font-semibold text-[#1D1D1F]">{sec.title}</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">{sec.body}</p>
          </section>
        ))}

        <div className="surface-white rounded-[20px] p-5 text-[12.5px] text-[#6E6E73] flex flex-wrap items-center justify-between gap-3">
          <span>See also our Microsoft Store compliance disclosures:</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-[#0071E3] hover:underline">
              Unified Privacy Policy
            </Link>
            <Link href="/security" className="text-[#0071E3] hover:underline">
              Security &amp; Trust
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
