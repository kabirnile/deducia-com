import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/config/products";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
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
    <div className="bg-[#000000] pb-24">
      <section className="relative overflow-hidden border-b border-white/10 pt-16 pb-14">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-75" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-blue-600/15 px-3.5 py-1.5 font-mono-code text-xs text-blue-200">
            <ShieldIcon className="h-3.5 w-3.5 text-blue-400" />
            MICROSOFT PARTNER CENTER UNIFIED COMPLIANCE POLICY
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Deducia, Inc. Privacy Policy
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-300">
            Effective Date: December 2026 · Applies uniformly to <strong className="text-white">deducia.com</strong> and every Windows desktop application published by <strong className="text-white">Deducia, Inc.</strong> on the Microsoft Store and GitHub Releases.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky Anchor Navigation */}
          <aside className="lg:col-span-4">
            <div className="glass-surface sticky top-24 rounded-3xl p-5">
              <div className="font-mono-code text-xs uppercase tracking-wider text-blue-300">
                Policy Sections
              </div>
              <nav className="mt-4 space-y-1.5" aria-label="Privacy policy navigation">
                {ANCHORS.map((a) => (
                  <a
                    key={a.id}
                    href={`#${a.id}`}
                    className="block rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    {a.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Policy Content */}
          <div className="lg:col-span-8 space-y-8">
            <section id="overview" className="glass-surface-strong rounded-3xl p-7 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold text-white">
                1. Unified Publisher Scope
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                This unified Privacy Policy governs <strong>Deducia, Inc.</strong> (
                <code className="font-mono-code text-blue-300">https://deducia.com</code>) and all software applications published by <strong>Deducia, Inc.</strong> across the Microsoft Store, Windows Package Manager, and official GitHub Releases—including{" "}
                <strong>Deducia AI (Store ID: 9MVZZMK8XM7M)</strong>,{" "}
                <strong>DED Studio (Store ID: 9P8V09H9G2SJ)</strong>,{" "}
                <strong>Agent DED (Package ID: 27103DeduciaInc.AgentDED)</strong>, and subsequent Windows applications issued under publisher Deducia, Inc.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Our engineering principle is local-first sovereignty: we do not sell personal data, inject advertising trackers, or covertly transmit user files, prompts, screen recordings, or source code to Deducia servers.
              </p>
            </section>

            <section id="deducia-ai" className="glass-surface rounded-3xl p-7 sm:p-8 scroll-mt-24">
              <div className="font-mono-code text-xs text-blue-300">
                MICROSOFT STORE ID: 9MVZZMK8XM7M
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                2. Deducia AI Privacy Disclosure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                <strong>Deducia AI</strong> is a local-first Windows desktop AI studio powered by <code className="font-mono-code text-blue-200">llama.cpp</code> (Vulkan GPU and CPU execution). All downloaded <code className="font-mono-code text-blue-200">.gguf</code> model weights, conversation histories, prompt contexts, and local vector search indexes reside strictly on the user&apos;s own storage drive.
              </p>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-zinc-300">
                <li>Deducia, Inc. does <strong>not</strong> harvest, read, store, or train models on your local chat sessions or indexed documents.</li>
                <li>Optional Bring-Your-Own-Key (BYOK) credentials for OpenAI, Google Gemini, Anthropic Claude, Groq, or OpenRouter are saved strictly in local user storage and transmitted solely to the third-party provider endpoint explicitly chosen by you when sending a cloud prompt.</li>
                <li>Zero background behavioral analytics or ad-network SDKs are bundled in Deducia AI.</li>
              </ul>
            </section>

            <section id="ded-studio" className="glass-surface rounded-3xl p-7 sm:p-8 scroll-mt-24">
              <div className="font-mono-code text-xs text-blue-300">
                MICROSOFT STORE ID: 9P8V09H9G2SJ
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                3. DED Studio Privacy Disclosure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                <strong>DED Studio</strong> is a local Windows 10 and Windows 11 screen recorder, webcam composer, and motion video editor. All captured display frames, window streams, camera feeds, microphone audio, WASAPI loopback system audio, non-destructive <code className="font-mono-code text-blue-200">.deducia</code> project files, and exported 4K MP4/GIF videos remain exclusively on your local device.
              </p>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-zinc-300">
                <li>Deducia, Inc. never uploads, buffers, inspects, or archives your screen recordings, microphone inputs, or webcam streams.</li>
                <li>Camera and microphone permissions are activated exclusively during user-initiated recording sessions and stop immediately when capture ends.</li>
                <li>Optional support or payment actions open solely when explicitly initiated by the user on external checkout pages without attaching any screen or audio media.</li>
              </ul>
            </section>

            <section id="agent-ded" className="glass-surface rounded-3xl p-7 sm:p-8 scroll-mt-24">
              <div className="font-mono-code text-xs text-blue-300">
                PACKAGE ID: 27103DeduciaInc.AgentDED
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                4. Agent DED Privacy Disclosure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                <strong>Agent DED</strong> is a Windows desktop autonomous software engineering client built on OpenCode primitives. Agent DED operates strictly within project directories explicitly selected by the user and runs local developer toolchains under user supervision.
              </p>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-zinc-300">
                <li>Your local source code, environment files, and git history remain on your workstation unless you explicitly push to a remote Git host or send prompts to a user-configured inference provider API.</li>
                <li>Deducia, Inc. never transmits proprietary repository contents to Deducia servers.</li>
              </ul>
            </section>

            <section id="deducia-web" className="glass-surface rounded-3xl p-7 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold text-white">
                5. Deducia Web Platform &amp; Local Storage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                When browsing <code className="font-mono-code text-blue-300">deducia.com</code>, we use essential browser storage solely to remember your chosen display language (<code className="font-mono-code text-blue-200">deducia_lang</code> among 10 supported locales) and optional cookie preferences on{" "}
                <Link href="/cookies" className="text-blue-300 hover:underline">
                  deducia.com/cookies
                </Link>
                . Standard web hosting access logs (IP timestamp, requested route, HTTP status) are retained briefly by edge infrastructure solely for security and DDoS mitigation.
              </p>
            </section>

            <section id="windows-capabilities" className="glass-surface-strong rounded-3xl p-7 sm:p-8 scroll-mt-24 border-blue-400/35">
              <h2 className="font-display text-2xl font-semibold text-white">
                6. Windows <code className="font-mono-code text-blue-300">runFullTrust</code> &amp; OS Capability Justification
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Native Deducia desktop packages declare Windows <code className="font-mono-code text-blue-200">runFullTrust</code> and targeted OS device capabilities solely to deliver core desktop features that browser sandboxes cannot execute:
              </p>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-zinc-300">
                <li><strong>Local Inference &amp; Hardware Compute:</strong> Spawning native <code className="font-mono-code text-blue-200">llama.cpp</code> worker processes with direct Vulkan GPU acceleration and reading user-selected <code className="font-mono-code text-blue-200">.gguf</code> model files from local SSD storage.</li>
                <li><strong>Low-Overhead Screen &amp; Audio Production:</strong> Accessing Windows Graphics Capture APIs, WASAPI system-audio loopback, microphone inputs, and local hardware video encoders in DED Studio.</li>
                <li><strong>Developer Workstation Toolchains:</strong> Running user-authorized build commands, compilers, Git workflows, and project-scoped edits inside Agent DED.</li>
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                No capability is ever used for covert surveillance, background keylogging, or unauthorized data transmission.
              </p>
            </section>

            <section id="data-rights" className="glass-surface rounded-3xl p-7 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold text-white">
                7. Global Rights (DPDP Act, GDPR, CCPA/CPRA &amp; COPPA)
              </h2>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-zinc-300">
                <li><strong>India Digital Personal Data Protection Act (DPDP):</strong> Users may request access, correction, erasure, or withdrawal of consent for any voluntarily submitted email correspondence.</li>
                <li><strong>EU &amp; UK GDPR:</strong> Residents hold rights to access, rectification, portability, restriction, and erasure of any personal data processed upon direct inquiry.</li>
                <li><strong>California CCPA/CPRA:</strong> Deducia, Inc. does not sell or share personal information for cross-context behavioral advertising.</li>
                <li><strong>Children&apos;s Privacy (COPPA):</strong> Deducia software and builder tools are intended for general developer/creator audiences aged 13+ (or the applicable age of digital consent) and do not knowingly collect data from children under 13.</li>
              </ul>
            </section>

            <section id="contact" className="glass-surface rounded-3xl p-7 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold text-white">
                8. Data Protection Officer &amp; Policy Updates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                We may update this unified policy periodically to reflect new Microsoft Store releases or regulatory updates, revising the Effective Date above. For privacy inquiries, Store compliance audits, or data deletion requests, contact:
              </p>
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/60 p-4 text-sm text-zinc-200 space-y-1">
                <div><strong>Publisher:</strong> {COMPANY_INFO.legalName}</div>
                <div><strong>Attention:</strong> {COMPANY_INFO.founder} ({COMPANY_INFO.founderTitle})</div>
                <div>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-blue-300 hover:underline">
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
