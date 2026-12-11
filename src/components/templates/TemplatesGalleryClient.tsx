"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TargetRuntime } from "@/lib/builderEngine";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon } from "@/components/icons/DeduciaIcons";

interface TemplateItem {
  id: string;
  category: "All" | "SaaS" | "Commerce" | "CRM" | "LMS" | "Windows";
  title: string;
  desc: string;
  target: TargetRuntime;
  stack: string[];
  preview: string;
  prompt: string;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "saas-whitelabel",
    category: "SaaS",
    title: "Multi-Tenant White-Label SaaS Core",
    desc: "Isolated PostgreSQL schemas, custom-domain Caddy Auto-TLS, team RBAC, and dark glass UI.",
    target: "white-label",
    stack: ["Next.js", "PostgreSQL", "Caddy TLS"],
    preview: "/media/cinema/poster-4.webp",
    prompt: "Build a white-label multi-tenant SaaS with PostgreSQL, custom domain Auto-TLS, and role permissions.",
  },
  {
    id: "upi-commerce",
    category: "Commerce",
    title: "Sovereign Commerce & UPI Checkout",
    desc: "Fast storefront with UPI Intent, Razorpay, and Cashfree payment orchestration plus inventory.",
    target: "white-label",
    stack: ["Next.js", "UPI Intent", "Razorpay"],
    preview: "/media/cinema/poster-1.webp",
    prompt: "Deploy an AI-powered e-commerce platform with UPI Intent, Razorpay, and Cashfree integration.",
  },
  {
    id: "b2b-crm",
    category: "CRM",
    title: "Self-Hosted Enterprise CRM",
    desc: "Pipeline kanban, client workspace portals, audit logs, and containerized Docker deployment.",
    target: "white-label",
    stack: ["Docker", "PostgreSQL", "TypeScript"],
    preview: "/media/cinema/poster-2.webp",
    prompt: "Spin up a self-hosted B2B CRM platform with client portals, audit logging, and custom domain.",
  },
  {
    id: "video-lms",
    category: "LMS",
    title: "Creator Video LMS Academy",
    desc: "Chaptered 4K course delivery paired cleanly with DED Studio walkthroughs and certificates.",
    target: "web",
    stack: ["Next.js", "Edge CDN", "Analytics"],
    preview: "/products/ded-studio/hero-1.png",
    prompt: "Create an interactive video LMS academy with cohort analytics, chapters, and certification tracking.",
  },
  {
    id: "win-ai-client",
    category: "Windows",
    title: "Windows 11 Local LLM Client (MSIX)",
    desc: "Tauri/Rust desktop shell executing local .gguf weights over Vulkan llama.cpp with Store signing.",
    target: "windows-msix",
    stack: ["Tauri / Rust", "llama.cpp", "MSIX"],
    preview: "/products/deducia-ai/hero-1.png",
    prompt: "Package a native Windows 11 desktop AI assistant on Tauri + Vulkan llama.cpp with MSIX signing.",
  },
  {
    id: "win-opencode-agent",
    category: "Windows",
    title: "Autonomous Repo Coding Workstation",
    desc: "OpenCode-driven local refactoring agent with 10-gate Windows App Certification compliance.",
    target: "windows-msix",
    stack: ["OpenCode", "Windows 11", "10-Gate MSIX"],
    preview: "/products/agent-ded/hero-1.png",
    prompt: "Build an OpenCode-powered Windows autonomous coding client packaged via 10-gate MSIX pipeline.",
  },
];

const CATEGORIES: TemplateItem["category"][] = ["All", "SaaS", "Commerce", "CRM", "LMS", "Windows"];

export function TemplatesGalleryClient() {
  const [cat, setCat] = useState<TemplateItem["category"]>("All");

  const filtered = cat === "All" ? TEMPLATES : TEMPLATES.filter((t) => t.category === cat);

  return (
    <div className="bg-[#000000] pb-24">
      <section className="relative overflow-hidden border-b border-white/10 pt-20 pb-14 text-center">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-80" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-white">
            Production Starter Templates.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300">
            Select any verified blueprint below to pre-load its architecture, directory tree, and build commands directly inside Deducia Builder.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  cat === c
                    ? "glass-cobalt text-white"
                    : "glass-surface text-zinc-300 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tpl) => (
            <div
              key={tpl.id}
              className="glass-surface-strong flex h-full flex-col justify-between rounded-[28px] p-5 transition-colors hover:border-blue-400/50"
            >
              <div>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black aspect-[16/10]">
                  <img
                    src={tpl.preview}
                    alt={tpl.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="rounded-full border border-blue-400/35 bg-blue-600/15 px-2.5 py-0.5 font-mono-code text-[11px] text-blue-200">
                    {tpl.category}
                  </span>
                  <span className="font-mono-code text-[11px] text-zinc-400">{tpl.target}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-semibold text-white">{tpl.title}</h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-400">{tpl.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tpl.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <GlassButton
                  href={`/builder?prompt=${encodeURIComponent(tpl.prompt)}&target=${tpl.target}`}
                  variant="cobalt"
                  size="sm"
                  className="w-full"
                >
                  <span>Load into Builder Studio</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </GlassButton>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center text-xs text-zinc-400">
          Need a custom enterprise blueprint?{" "}
          <Link href="/contact" className="text-blue-300 hover:underline">
            Contact Deducia Engineering
          </Link>
        </div>
      </section>
    </div>
  );
}
