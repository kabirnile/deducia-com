"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { buildBlueprintFromPrompt, TargetRuntime } from "@/lib/builderEngine";
import { GlassButton } from "@/components/ui/GlassButton";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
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
    <div className="relative min-h-screen bg-[#000000] pb-20">
      <section className="relative overflow-hidden border-b border-white/10 pt-14 pb-12">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-75" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-code text-xs text-blue-200">
                <TerminalIcon className="h-3.5 w-3.5 text-blue-400" />
                Deducia Core Engine · Autonomous Orchestration Preview
              </span>
              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                Deducia Autonomous Builder Studio
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-zinc-300">
                Synthesize deployable web stacks, white-label tenant portals, and signed Windows 11 MSIX binaries from natural-language specifications.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <GlassButton href="/templates" variant="frosted" size="sm">
                Browse Templates
              </GlassButton>
              <GlassButton href="/enterprise" variant="cobalt" size="sm">
                Request White-Label Engine Access
              </GlassButton>
            </div>
          </div>

          {/* Prompt Editor Bar */}
          <form
            onSubmit={handleSynthesize}
            className="glass-surface-strong mt-8 rounded-[26px] p-4"
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <input
                type="text"
                value={draftPrompt}
                onChange={(e) => setDraftPrompt(e.target.value)}
                aria-label="Architecture prompt"
                className="flex-1 bg-transparent px-3 py-2 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:outline-none"
                placeholder="Describe the web platform, white-label stack, or Windows app to blueprint..."
              />

              <div className="flex flex-wrap items-center gap-2">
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
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      target === opt.id
                        ? "bg-blue-600/35 border border-blue-400/60 text-white"
                        : "border border-white/12 bg-white/[0.04] text-zinc-300 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}

                <button
                  type="submit"
                  className="glass-cobalt inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <span>Generate Plan</span>
                  <ArrowUpIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
              {QUICK_SCENARIOS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setDraftPrompt(s.prompt);
                    setActivePrompt(s.prompt);
                    setTarget(s.target);
                  }}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-300 hover:border-blue-400/45 hover:text-white"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </form>
        </div>
      </section>

      {/* Interactive Blueprint Workspace */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Panel: Synthesis Summary & White-Label Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-surface-strong rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs text-blue-300">SYNTHESIZED TARGET</span>
                <span className="rounded-full border border-blue-400/40 bg-blue-600/20 px-2.5 py-0.5 font-mono-code text-[11px] text-blue-200">
                  {blueprint.target}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                {blueprint.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{blueprint.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {blueprint.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-surface rounded-3xl p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <LayersIcon className="h-4 w-4 text-blue-400" />
                <span>White-Label Custom Domain &amp; TLS Preview</span>
              </div>
              <label className="mt-3 block text-xs text-zinc-400">
                Tenant Domain (Caddy Auto-TLS)
                <input
                  type="text"
                  value={whiteLabelDomain}
                  onChange={(e) => setWhiteLabelDomain(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2 font-mono-code text-xs text-blue-200 focus:border-blue-400 focus:outline-none"
                />
              </label>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {blueprint.securityChecklist.map((check) => (
                  <div key={check} className="flex items-start gap-2 text-xs text-zinc-300">
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span>{check}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive File Tree, Architecture & CLI Execution Plan */}
          <div className="lg:col-span-7">
            <div className="glass-surface-strong h-full rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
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
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          activeTab === tab.id
                            ? "bg-blue-600 text-white"
                            : "bg-white/[0.05] text-zinc-300 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono-code text-[11px] text-zinc-400">
                    https://{whiteLabelDomain}
                  </span>
                </div>

                {activeTab === "architecture" && (
                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 bg-black/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                          <ServerIcon className="h-4 w-4" />
                          <span>Execution Layer</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                          {target === "windows-msix"
                            ? "Compiles native Rust/Tauri binaries paired with local Vulkan llama.cpp workers and strict MSIX capability scoping."
                            : "Provisions stateless Next.js App Router pods fronted by Cloudflare/Vercel Edge and Caddy wildcard TLS."}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-black/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                          <CodeIcon className="h-4 w-4" />
                          <span>Engine Adapter Hook</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                          Modular <code className="font-mono-code text-blue-200">src/lib/builderEngine.ts</code> contract ready for live Agent DED / Antigravity runtime streaming.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-blue-400/25 bg-blue-950/20 p-5">
                      <div className="font-mono-code text-xs text-blue-300">
                        LIVE TENANT PREVIEW HEADER
                      </div>
                      <div className="mt-3 flex items-center justify-between rounded-xl border border-white/12 bg-black/80 px-4 py-3">
                        <span className="font-display text-sm font-semibold text-white">
                          {whiteLabelDomain}
                        </span>
                        <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 font-mono-code text-[11px] text-emerald-300">
                          TLS 1.3 READY
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "files" && (
                  <div className="mt-6 space-y-2.5">
                    {blueprint.directories.map((dir) => (
                      <div
                        key={dir.path}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/60 px-4 py-3"
                      >
                        <code className="font-mono-code text-xs text-blue-300">{dir.path}</code>
                        <span className="text-xs text-zinc-400">{dir.purpose}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "commands" && (
                  <div className="mt-6">
                    <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/80 p-5 font-mono-code text-xs text-blue-200 leading-loose">
                      {blueprint.commands.join("\n")}
                    </pre>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-xs text-zinc-400">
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
