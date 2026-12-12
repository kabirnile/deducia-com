"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { buildBlueprintFromPrompt, TargetRuntime } from "@/lib/builderEngine";
import { GlassButton } from "@/components/ui/GlassButton";
import {
  ArrowUpIcon,
  CheckIcon,
  CodeIcon,
  LayersIcon,
  ServerIcon,
  TerminalIcon,
} from "@/components/icons/DeduciaIcons";

const QUICK_SCENARIOS = [
  {
    label: "White-Label Multi-Tenant SaaS",
    target: "white-label" as TargetRuntime,
    prompt: "Build a white-label multi-tenant SaaS with PostgreSQL, custom domain Auto-TLS, and UPI checkout.",
  },
  {
    label: "Native Windows 11 MSIX Client",
    target: "windows-msix" as TargetRuntime,
    prompt: "Package a native Windows 11 desktop AI assistant on Tauri + Vulkan llama.cpp with MSIX signing.",
  },
  {
    label: "Self-Hosted CRM Stack",
    target: "white-label" as TargetRuntime,
    prompt: "Deploy a self-hosted B2B CRM platform with role permissions, audit logs, and custom brand portal.",
  },
  {
    label: "Interactive Video LMS Web App",
    target: "web" as TargetRuntime,
    prompt: "Create an interactive video LMS academy with cohort analytics, chapters, and certification tracking.",
  },
];

export function BuilderStudioClient() {
  const params = useSearchParams();
  const initialPrompt =
    params.get("prompt") ||
    "Build a white-label multi-tenant SaaS with PostgreSQL, custom domain Auto-TLS, and UPI checkout.";
  const paramTarget = params.get("target") as TargetRuntime | null;
  const validTarget: TargetRuntime =
    paramTarget === "web" || paramTarget === "windows-msix" || paramTarget === "white-label"
      ? paramTarget
      : "white-label";

  const [draftPrompt, setDraftPrompt] = useState(initialPrompt);
  const [activePrompt, setActivePrompt] = useState(initialPrompt);
  const [target, setTarget] = useState<TargetRuntime>(validTarget);
  const [whiteLabelDomain, setWhiteLabelDomain] = useState("app.yourbrand.com");
  const [activeTab, setActiveTab] = useState<"architecture" | "files" | "commands">("architecture");

  const blueprint = useMemo(
    () => buildBlueprintFromPrompt(activePrompt, target),
    [activePrompt, target]
  );

  const handleSynthesize = (e: React.FormEvent) => {
    e.preventDefault();
    setActivePrompt(draftPrompt);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] pb-20">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-12 pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 font-mono-code text-[11.5px] text-[#6E6E73]">
                <TerminalIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                Deducia Core Engine · Autonomous Orchestration Preview
              </span>
              <h1 className="mt-3.5 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F]">
                Deducia Autonomous Builder Studio
              </h1>
              <p className="mt-1.5 max-w-2xl text-[15px] text-[#6E6E73]">
                Synthesize deployable web stacks, white-label tenant portals, and signed Windows 11 MSIX binaries from natural-language specifications.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <GlassButton href="/templates" variant="frosted" size="sm">
                Browse Templates
              </GlassButton>
              <GlassButton href="/enterprise" variant="cobalt" size="sm">
                White-Label Access
              </GlassButton>
            </div>
          </div>

          {/* Slim White Agent Prompt Editor Bar */}
          <form
            onSubmit={handleSynthesize}
            className="mt-6 rounded-[20px] bg-[#FFFFFF] border border-black/[0.11] shadow-[0_6px_24px_rgba(0,0,0,0.05)] p-3.5"
          >
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
              <input
                type="text"
                value={draftPrompt}
                onChange={(e) => setDraftPrompt(e.target.value)}
                aria-label="Architecture prompt"
                className="flex-1 bg-transparent px-2 py-1.5 text-[14px] text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none"
                placeholder="Describe the web platform, white-label stack, or Windows app to blueprint..."
              />

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "white-label", label: "White-Label Stack" },
                    { id: "windows-msix", label: "Windows .exe + MSIX" },
                    { id: "web", label: "Web App" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTarget(opt.id)}
                    className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                      target === opt.id
                        ? "bg-[#18181B] text-white"
                        : "bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}

                <button
                  type="submit"
                  aria-label="Generate blueprint"
                  className="inline-flex h-8 items-center gap-1 rounded-full bg-[#0071E3] px-3.5 text-[12px] font-medium text-white hover:bg-[#0077ED] cursor-pointer"
                >
                  <span>Generate</span>
                  <ArrowUpIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-black/[0.06] pt-2.5">
              {QUICK_SCENARIOS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setDraftPrompt(s.prompt);
                    setActivePrompt(s.prompt);
                    setTarget(s.target);
                  }}
                  className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[11.5px] text-[#6E6E73] hover:bg-[#EBEBF0] hover:text-[#1D1D1F] cursor-pointer"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </form>
        </div>
      </section>

      {/* Interactive Blueprint Workspace */}
      <section className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="surface-white rounded-[20px] p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-semibold text-[#0071E3]">
                  SYNTHESIZED TARGET
                </span>
                <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 font-mono-code text-[11px] text-[#1D1D1F]">
                  {blueprint.target}
                </span>
              </div>
              <h2 className="mt-2.5 font-display text-xl font-semibold text-[#1D1D1F]">
                {blueprint.title}
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#6E6E73]">{blueprint.summary}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {blueprint.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11.5px] font-medium text-[#1D1D1F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-white rounded-[20px] p-6">
              <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#1D1D1F]">
                <LayersIcon className="h-4 w-4 text-[#0071E3]" />
                <span>White-Label Custom Domain &amp; TLS Preview</span>
              </div>
              <label className="mt-3 block text-[12px] text-[#6E6E73]">
                Tenant Domain (Caddy Auto-TLS)
                <input
                  type="text"
                  value={whiteLabelDomain}
                  onChange={(e) => setWhiteLabelDomain(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-black/[0.1] bg-[#F5F5F7] px-3 py-2 font-mono-code text-[12px] text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </label>

              <div className="mt-4 space-y-2 border-t border-black/[0.06] pt-4">
                {blueprint.securityChecklist.map((check) => (
                  <div key={check} className="flex items-start gap-2 text-[12px] text-[#6E6E73]">
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
                    <span>{check}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-7">
            <div className="surface-white h-full rounded-[20px] p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.07] pb-3.5">
                  <div className="flex gap-1.5">
                    {(
                      [
                        { id: "architecture", label: "Architecture" },
                        { id: "files", label: "File Tree" },
                        { id: "commands", label: "Build Commands" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-full px-3.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                          activeTab === tab.id
                            ? "bg-[#18181B] text-white"
                            : "bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono-code text-[11px] text-[#86868B]">
                    https://{whiteLabelDomain}
                  </span>
                </div>

                {activeTab === "architecture" && (
                  <div className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-black/[0.06] bg-[#F5F5F7] p-4">
                        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#1D1D1F]">
                          <ServerIcon className="h-4 w-4 text-[#0071E3]" />
                          <span>Execution Layer</span>
                        </div>
                        <p className="mt-2 text-[12.5px] leading-relaxed text-[#6E6E73]">
                          {target === "windows-msix"
                            ? "Compiles native Rust/Tauri binaries paired with local Vulkan llama.cpp workers and strict MSIX capability scoping."
                            : "Provisions stateless Next.js App Router pods fronted by Cloudflare/Vercel Edge and Caddy wildcard TLS."}
                        </p>
                      </div>
                      <div className="rounded-xl border border-black/[0.06] bg-[#F5F5F7] p-4">
                        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#1D1D1F]">
                          <CodeIcon className="h-4 w-4 text-[#0071E3]" />
                          <span>Engine Adapter Hook</span>
                        </div>
                        <p className="mt-2 text-[12.5px] leading-relaxed text-[#6E6E73]">
                          Modular <code className="font-mono-code text-[#0071E3]">src/lib/builderEngine.ts</code> contract ready for live Agent DED orchestration streaming.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-black/[0.07] bg-[#F5F5F7] p-4">
                      <div className="font-mono-code text-[11px] text-[#86868B]">
                        LIVE TENANT PREVIEW HEADER
                      </div>
                      <div className="mt-2.5 flex items-center justify-between rounded-lg border border-black/[0.07] bg-[#FFFFFF] px-4 py-2.5">
                        <span className="font-display text-[13.5px] font-semibold text-[#1D1D1F]">
                          {whiteLabelDomain}
                        </span>
                        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono-code text-[11px] text-emerald-700">
                          TLS 1.3 READY
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "files" && (
                  <div className="mt-5 space-y-2">
                    {blueprint.directories.map((dir) => (
                      <div
                        key={dir.path}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-[#F5F5F7] px-4 py-2.5"
                      >
                        <code className="font-mono-code text-[12px] text-[#0071E3]">{dir.path}</code>
                        <span className="text-[12px] text-[#6E6E73]">{dir.purpose}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "commands" && (
                  <div className="mt-5">
                    <pre className="overflow-x-auto rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-4 font-mono-code text-[12px] text-[#1D1D1F] leading-loose">
                      {blueprint.commands.join("\n")}
                    </pre>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                <span className="text-[12px] text-[#86868B]">
                  Run locally inside Agent DED or deploy via Docker / Vercel.
                </span>
                <GlassButton href="/products/agent-ded" variant="frosted" size="sm">
                  Inspect Agent DED Runtime
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
