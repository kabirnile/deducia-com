import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/config/products";
import { ShieldIcon } from "@/components/icons/DeduciaIcons";

export const metadata: Metadata = {
  title: "Unified Privacy Policy (Microsoft Store & Web)",
  description:
    "Official unified privacy policy for Deducia, Inc. covering Deducia AI (9MVZZMK8XM7M), DED Studio (9P8V09H9G2SJ), Agent DED (27103DeduciaInc.AgentDED), and deducia.com.",
};

const ANCHORS = [
  { id: "overview", label: "1. Unified Publisher Scope" },
  { id: "deducia-ai", label: "2. Deducia AI (9MVZZMK8XM7M)" },
  { id: "ded-studio", label: "3. DED Studio (9P8V09H9G2SJ)" },
  { id: "agent-ded", label: "4. Agent DED (27103DeduciaInc.AgentDED)" },
  { id: "deducia-web", label: "5. Deducia Web & Builder" },
  { id: "windows-capabilities", label: "6. Windows runFullTrust Justification" },
  { id: "data-rights", label: "7. DPDP, GDPR, CCPA & Retention" },
  { id: "contact", label: "8. Data Protection Officer" },
];

export default function UnifiedPrivacyPage() {
  return (
    <div className="bg-[#F5F5F7] pb-20">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-14 pb-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 font-mono-code text-[11.5px] text-[#0071E3]">
            <ShieldIcon className="h-3.5 w-3.5" />
            MICROSOFT PARTNER CENTER UNIFIED COMPLIANCE POLICY
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-[#1D1D1F]">
            Deducia, Inc. Privacy Policy
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#6E6E73]">
            Effective Date: December 2026 · Applies uniformly to <strong className="text-[#1D1D1F]">deducia.com</strong> and every Windows desktop application published by <strong className="text-[#1D1D1F]">Deducia, Inc.</strong> on the Microsoft Store and GitHub Releases.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="surface-white sticky top-16 rounded-[20px] p-4">
              <div className="px-2 font-mono-code text-[11px] uppercase tracking-wider text-[#86868B]">
                Policy Sections
              </div>
              <nav className="mt-3 space-y-1" aria-label="Privacy policy navigation">
                {ANCHORS.map((a) => (
                  <a
                    key={a.id}
                    href={`#${a.id}`}
                    className="block rounded-xl px-3 py-2 text-[12.5px] font-medium text-[#6E6E73] transition-colors hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
                  >
                    {a.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-5">
            <section id="overview" className="surface-white rounded-[20px] p-6 sm:p-7 scroll-mt-16">
              <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">
                1. Unified Publisher Scope
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                This unified Privacy Policy governs <strong className="text-[#1D1D1F]">Deducia, Inc.</strong> (
                <code className="font-mono-code text-[#0071E3]">https://deducia.com</code>) and all software applications published by <strong className="text-[#1D1D1F]">Deducia, Inc.</strong> across the Microsoft Store, Windows Package Manager, and official GitHub Releases—including{" "}
                <strong className="text-[#1D1D1F]">Deducia AI (Store ID: 9MVZZMK8XM7M)</strong>,{" "}
                <strong className="text-[#1D1D1F]">DED Studio (Store ID: 9P8V09H9G2SJ)</strong>,{" "}
                <strong className="text-[#1D1D1F]">Agent DED (Package ID: 27103DeduciaInc.AgentDED)</strong>, and subsequent Windows applications issued under publisher Deducia, Inc.
              </p>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                Our engineering principle is local-first sovereignty: we do not sell personal data, inject advertising trackers, or covertly transmit user files, prompts, screen recordings, or source code to Deducia servers.
              </p>
            </section>

            <section id="deducia-ai" className="surface-white rounded-[20px] p-6 sm:p-7 scroll-mt-16">
              <div className="font-mono-code text-[11.5px] text-[#0071E3]">
                MICROSOFT STORE ID: 9MVZZMK8XM7M
              </div>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-[#1D1D1F]">
                2. Deducia AI Privacy Disclosure
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                <strong className="text-[#1D1D1F]">Deducia AI</strong> is a local-first Windows desktop AI studio powered by <code className="font-mono-code text-[#0071E3]">llama.cpp</code> (Vulkan GPU and CPU execution). All downloaded <code className="font-mono-code text-[#0071E3]">.gguf</code> model weights, conversation histories, prompt contexts, and local vector search indexes reside strictly on the user&apos;s own storage drive.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-[13.5px] text-[#6E6E73]">
                <li>Deducia, Inc. does <strong className="text-[#1D1D1F]">not</strong> harvest, read, store, or train models on your local chat sessions or indexed documents.</li>
                <li>Optional Bring-Your-Own-Key (BYOK) credentials for OpenAI, Google Gemini, Anthropic Claude, Groq, or OpenRouter are saved strictly in local user storage and transmitted solely to the third-party provider endpoint explicitly chosen by you when sending a cloud prompt.</li>
                <li>Zero background behavioral analytics or ad-network SDKs are bundled in Deducia AI.</li>
              </ul>
            </section>

            <section id="ded-studio" className="surface-white rounded-[20px] p-6 sm:p-7 scroll-mt-16">
              <div className="font-mono-code text-[11.5px] text-[#0071E3]">
                MICROSOFT STORE ID: 9P8V09H9G2SJ
              </div>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-[#1D1D1F]">
                3. DED Studio Privacy Disclosure
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                <strong className="text-[#1D1D1F]">DED Studio</strong> is a local Windows 10 and Windows 11 screen recorder, webcam composer, and motion video editor. All captured display frames, window streams, camera feeds, microphone audio, WASAPI loopback system audio, non-destructive <code className="font-mono-code text-[#0071E3]">.deducia</code> project files, and exported 4K MP4/GIF videos remain exclusively on your local device.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-[13.5px] text-[#6E6E73]">
                <li>Deducia, Inc. never uploads, buffers, inspects, or archives your screen recordings, microphone inputs, or webcam streams.</li>
                <li>Camera and microphone permissions are activated exclusively during user-initiated recording sessions and stop immediately when capture ends.</li>
                <li>Optional support or payment actions open solely when explicitly initiated by the user on external checkout pages without attaching any screen or audio media.</li>
              </ul>
            </section>

            <section id="agent-ded" className="surface-white rounded-[20px] p-6 sm:p-7 scroll-mt-16">
              <div className="font-mono-code text-[11.5px] text-[#0071E3]">
                PACKAGE ID: 27103DeduciaInc.AgentDED
              </div>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-[#1D1D1F]">
                4. Agent DED Privacy Disclosure
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                <strong className="text-[#1D1D1F]">Agent DED</strong> is a Windows desktop autonomous software engineering client built on OpenCode primitives. Agent DED operates strictly within project directories explicitly selected by the user and runs local developer toolchains under user supervision.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-[13.5px] text-[#6E6E73]">
                <li>Your local source code, environment files, and git history remain on your workstation unless you explicitly push to a remote Git host or send prompts to a user-configured inference provider API.</li>
                <li>Deducia, Inc. never transmits proprietary repository contents to Deducia servers.</li>
              </ul>
            </section>

            <section id="deducia-web" className="surface-white rounded-[20px] p-6 sm:p-7 scroll-mt-16">
              <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">
                5. Deducia Web Platform &amp; Local Storage
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                When browsing <code className="font-mono-code text-[#0071E3]">deducia.com</code>, we use essential browser storage solely to remember your chosen display language (<code className="font-mono-code text-[#0071E3]">deducia_lang</code> among 10 supported locales) and optional cookie preferences on{" "}
                <Link href="/cookies" className="text-[#0071E3] hover:underline">
                  deducia.com/cookies
                </Link>
                . Standard web hosting access logs (IP timestamp, requested route, HTTP status) are retained briefly by edge infrastructure solely for security and DDoS mitigation.
              </p>
            </section>

            <section id="windows-capabilities" className="surface-white rounded-[20px] border-[#0071E3]/30 p-6 sm:p-7 scroll-mt-16">
              <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">
                6. Windows <code className="font-mono-code text-[#0071E3]">runFullTrust</code> &amp; OS Capability Justification
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                Native Deducia desktop packages declare Windows <code className="font-mono-code text-[#0071E3]">runFullTrust</code> and targeted OS device capabilities solely to deliver core desktop features that browser sandboxes cannot execute:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-[13.5px] text-[#6E6E73]">
                <li><strong className="text-[#1D1D1F]">Local Inference &amp; Hardware Compute:</strong> Spawning native <code className="font-mono-code text-[#0071E3]">llama.cpp</code> worker processes with direct Vulkan GPU acceleration and reading user-selected <code className="font-mono-code text-[#0071E3]">.gguf</code> model files from local SSD storage.</li>
                <li><strong className="text-[#1D1D1F]">Low-Overhead Screen &amp; Audio Production:</strong> Accessing Windows Graphics Capture APIs, WASAPI system-audio loopback, microphone inputs, and local hardware video encoders in DED Studio.</li>
                <li><strong className="text-[#1D1D1F]">Developer Workstation Toolchains:</strong> Running user-authorized build commands, compilers, Git workflows, and project-scoped edits inside Agent DED.</li>
              </ul>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                No capability is ever used for covert surveillance, background keylogging, or unauthorized data transmission.
              </p>
            </section>

            <section id="data-rights" className="surface-white rounded-[20px] p-6 sm:p-7 scroll-mt-16">
              <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">
                7. Global Rights (DPDP Act, GDPR, CCPA/CPRA &amp; COPPA)
              </h2>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-[13.5px] text-[#6E6E73]">
                <li><strong className="text-[#1D1D1F]">India Digital Personal Data Protection Act (DPDP):</strong> Users may request access, correction, erasure, or withdrawal of consent for any voluntarily submitted email correspondence.</li>
                <li><strong className="text-[#1D1D1F]">EU &amp; UK GDPR:</strong> Residents hold rights to access, rectification, portability, restriction, and erasure of any personal data processed upon direct inquiry.</li>
                <li><strong className="text-[#1D1D1F]">California CCPA/CPRA:</strong> Deducia, Inc. does not sell or share personal information for cross-context behavioral advertising.</li>
                <li><strong className="text-[#1D1D1F]">Children&apos;s Privacy (COPPA):</strong> Deducia software and builder tools are intended for general developer/creator audiences aged 13+ (or the applicable age of digital consent) and do not knowingly collect data from children under 13.</li>
              </ul>
            </section>

            <section id="contact" className="surface-white rounded-[20px] p-6 sm:p-7 scroll-mt-16">
              <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">
                8. Data Protection Officer &amp; Policy Updates
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                We may update this unified policy periodically to reflect new Microsoft Store releases or regulatory updates, revising the Effective Date above. For privacy inquiries, Store compliance audits, or data deletion requests, contact:
              </p>
              <div className="mt-4 rounded-xl border border-black/[0.06] bg-[#F5F5F7] p-4 text-[13.5px] text-[#1D1D1F] space-y-1">
                <div><strong>Publisher:</strong> {COMPANY_INFO.legalName}</div>
                <div><strong>Attention:</strong> {COMPANY_INFO.founder} ({COMPANY_INFO.founderTitle})</div>
                <div>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#0071E3] hover:underline">
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div><strong>Offices:</strong> {COMPANY_INFO.locations}</div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
