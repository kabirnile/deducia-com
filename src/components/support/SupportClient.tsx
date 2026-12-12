"use client";

import React, { useState } from "react";
import { COMPANY_INFO } from "@/config/products";
import { GlassButton } from "@/components/ui/GlassButton";
import { ChevronDownIcon, MailIcon } from "@/components/icons/DeduciaIcons";

const FAQS = [
  {
    q: "Where do Deducia AI and DED Studio store my prompts, .gguf files, and screen recordings?",
    a: "Everything stays strictly on your local Windows workstation. Deducia Inc. never harvests chat logs, model weights, or DED Studio screen/audio captures. See our unified policy at /privacy.",
  },
  {
    q: "How do I verify standalone GitHub downloads like DED-Studio-Setup-1.0.0-x64.exe?",
    a: "Run `Get-FileHash .\\DED-Studio-Setup-1.0.0-x64.exe -Algorithm SHA256` in Windows PowerShell and confirm it matches `SHA256SUMS.txt` from github.com/kabirnile/ded-studio/releases/latest.",
  },
  {
    q: "Can I use OpenAI, Google Gemini, Anthropic Claude, Groq, or OpenRouter inside Deducia AI?",
    a: "Yes. Deducia AI supports both 100% offline local .gguf models (via Vulkan GPU & CPU llama.cpp) and optional Bring-Your-Own-Key (BYOK) cloud routing.",
  },
  {
    q: "When will Agent DED (27103DeduciaInc.AgentDED) complete Microsoft Store certification?",
    a: "Agent DED is actively progressing through Deducia's 10-gate Windows MSIX certification pipeline. Follow updates on /products/agent-ded and /changelog.",
  },
];

export function SupportClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [subject, setSubject] = useState("Deducia AI (9MVZZMK8XM7M) Support");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const mailto = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.href = mailto;
  };

  return (
    <div className="bg-[#F5F5F7] pb-20">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-16 pb-12 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#1D1D1F]">
            Deducia Support Center.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#6E6E73]">
            Troubleshooting guides, Microsoft Store assistance, and direct founder engineering support.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-[#1D1D1F] mb-3">
            Frequently Asked Questions
          </h2>
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="surface-white rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14px] font-medium text-[#1D1D1F] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 shrink-0 text-[#0071E3] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-black/[0.06] px-5 py-3.5 text-[13.5px] leading-relaxed text-[#6E6E73]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <form onSubmit={handleCompose} className="surface-white rounded-[22px] p-6 space-y-4">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#1D1D1F]">
              <MailIcon className="h-4 w-4 text-[#0071E3]" />
              <span>Direct Engineering Ticket</span>
            </div>
            <label className="block text-[12px] text-[#6E6E73]">
              Topic / Product
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-black/[0.1] bg-[#F5F5F7] px-3 py-2 text-[13px] text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
              >
                <option>Deducia AI (9MVZZMK8XM7M) Support</option>
                <option>DED Studio (9P8V09H9G2SJ) Support</option>
                <option>Agent DED Certification &amp; Enterprise</option>
                <option>Deducia Builder White-Label Inquiry</option>
              </select>
            </label>
            <label className="block text-[12px] text-[#6E6E73]">
              Diagnostic Notes or Message
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Include Windows version, GPU/CPU details, or Store inquiry..."
                className="mt-1.5 w-full rounded-xl border border-black/[0.1] bg-[#F5F5F7] px-3 py-2 text-[13px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none"
              />
            </label>
            <GlassButton type="submit" variant="cobalt" size="md" className="w-full">
              Compose Email to {COMPANY_INFO.email}
            </GlassButton>
            {submitted && (
              <p className="text-[12px] text-[#0071E3]">
                Mail client opened for {COMPANY_INFO.email}. You can also email us directly anytime.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
