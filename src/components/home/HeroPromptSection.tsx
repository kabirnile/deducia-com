"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { TargetRuntime } from "@/lib/builderEngine";
import {
  ArrowUpIcon,
  ChevronDownIcon,
  PlusIcon,
} from "@/components/icons/DeduciaIcons";

const STARTER_PROMPTS = [
  {
    chipKey: 0,
    target: "windows-msix" as TargetRuntime,
    prompt: "Package a native Windows 11 desktop AI assistant on Tauri + Vulkan llama.cpp with MSIX signing.",
  },
  {
    chipKey: 1,
    target: "windows-msix" as TargetRuntime,
    prompt: "Build a local-first Windows screen recording studio with smooth auto zoom and 4K 60fps MP4 export.",
  },
  {
    chipKey: 2,
    target: "white-label" as TargetRuntime,
    prompt: "Build a white-label multi-tenant SaaS with PostgreSQL, custom domain Auto-TLS, and UPI checkout.",
  },
  {
    chipKey: 3,
    target: "windows-msix" as TargetRuntime,
    prompt: "Build an OpenCode-powered Windows autonomous coding client packaged via 10-gate MSIX pipeline.",
  },
  {
    chipKey: 4,
    target: "web" as TargetRuntime,
    prompt: "Deploy an AI-powered e-commerce platform with UPI Intent, Razorpay, and Cashfree integration.",
  },
];

export function HeroPromptSection() {
  const router = useRouter();
  const { t } = useLanguage();
  const [prompt, setPrompt] = useState("");
  const [target, setTarget] = useState<TargetRuntime>("white-label");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [typedPlaceholder, setTypedPlaceholder] = useState("");
  const [templateMenuOpen, setTemplateMenuOpen] = useState(false);
  const [runtimeMenuOpen, setRuntimeMenuOpen] = useState(false);

  useEffect(() => {
    const phrases = t.hero.placeholders;
    const current = phrases[placeholderIndex % phrases.length] || phrases[0];
    let charIdx = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;

    const interval = setInterval(() => {
      charIdx++;
      setTypedPlaceholder(current.slice(0, charIdx));
      if (charIdx >= current.length) {
        clearInterval(interval);
        holdTimer = setTimeout(() => {
          setPlaceholderIndex((i) => (i + 1) % phrases.length);
        }, 2200);
      }
    }, 28);

    return () => {
      clearInterval(interval);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [placeholderIndex, t.hero.placeholders]);

  const submitPrompt = (overridePrompt?: string, overrideTarget?: TargetRuntime) => {
    const finalPrompt = (overridePrompt ?? prompt).trim() || t.hero.placeholders[0];
    const finalTarget = overrideTarget ?? target;
    router.push(
      `/builder?prompt=${encodeURIComponent(finalPrompt)}&target=${encodeURIComponent(finalTarget)}`
    );
  };

  const targetLabel =
    target === "web"
      ? t.hero.runtimeWeb
      : target === "windows-msix"
        ? t.hero.runtimeWindows
        : t.hero.runtimeWhiteLabel;

  return (
    <section className="relative bg-[#FFFFFF] px-4 pt-14 pb-16 sm:px-6 md:pt-20 md:pb-24">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Minimal Apple Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#6E6E73]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#0071E3]" />
          <span>{t.hero.badge}</span>
        </motion.div>

        {/* Crisp Tight Apple Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold tracking-[-0.04em] text-[#1D1D1F] leading-[1.08]"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
        >
          {t.hero.titlePrefix}
          <span className="text-[#0071E3]">{t.hero.titleAccent}</span>
        </motion.h1>

        {/* Concise Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-3.5 max-w-xl text-[16px] md:text-[18px] leading-relaxed text-[#6E6E73]"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Ultra-Slim Lovable Agent Composer Bar */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={(e) => {
            e.preventDefault();
            submitPrompt();
          }}
          className="relative mt-8 w-full max-w-[680px] mx-auto rounded-[22px] bg-[#FFFFFF] border border-black/[0.11] shadow-[0_8px_32px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] focus-within:border-[#0071E3]/50 focus-within:shadow-[0_12px_40px_rgba(0,113,227,0.10)] transition-all text-left"
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitPrompt();
              }
            }}
            rows={2}
            placeholder={typedPlaceholder || t.hero.placeholders[0]}
            aria-label="Describe what you want to build with Deducia"
            className="w-full resize-none bg-transparent px-4 pt-3.5 pb-2 text-[14px] leading-relaxed text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none"
          />

          {/* Slim Bottom Toolbar */}
          <div className="px-3 pb-2.5 flex items-center justify-between gap-2">
            {/* Left: Ultra-slim 28px circular + starter picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setTemplateMenuOpen(!templateMenuOpen);
                  setRuntimeMenuOpen(false);
                }}
                aria-label="Choose blueprint starter"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/[0.10] text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {templateMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    className="absolute left-0 bottom-9 z-30 w-72 rounded-2xl bg-[#FFFFFF] border border-black/[0.09] shadow-[0_16px_40px_rgba(0,0,0,0.10)] p-1.5"
                  >
                    <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
                      Quick Blueprint Starters
                    </div>
                    {STARTER_PROMPTS.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setPrompt(item.prompt);
                          setTarget(item.target);
                          setTemplateMenuOpen(false);
                        }}
                        className="w-full rounded-xl px-2.5 py-2 text-left text-[12px] text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
                      >
                        <div className="font-medium">{t.hero.chips[item.chipKey]}</div>
                        <div className="mt-0.5 text-[11px] text-[#6E6E73] line-clamp-1">
                          {item.prompt}
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Slim Runtime Dropdown + 28px Submit Arrow */}
            <div className="flex items-center gap-1.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setRuntimeMenuOpen(!runtimeMenuOpen);
                    setTemplateMenuOpen(false);
                  }}
                  className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[12px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
                >
                  <span>{targetLabel}</span>
                  <ChevronDownIcon className="h-3 w-3 opacity-70" />
                </button>

                <AnimatePresence>
                  {runtimeMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      className="absolute right-0 bottom-9 z-30 w-52 rounded-2xl bg-[#FFFFFF] border border-black/[0.09] shadow-[0_16px_40px_rgba(0,0,0,0.10)] p-1.5"
                    >
                      {(
                        [
                          { id: "white-label", label: t.hero.runtimeWhiteLabel },
                          { id: "windows-msix", label: t.hero.runtimeWindows },
                          { id: "web", label: t.hero.runtimeWeb },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setTarget(opt.id);
                            setRuntimeMenuOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-[12px] transition-colors cursor-pointer ${
                            target === opt.id
                              ? "bg-[#F5F5F7] font-medium text-[#1D1D1F]"
                              : "text-[#6E6E73] hover:bg-[#F5F5F7]/70 hover:text-[#1D1D1F]"
                          }`}
                        >
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="submit"
                aria-label={t.hero.buildBtn}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#18181B] text-white transition-colors hover:bg-[#0071E3] cursor-pointer"
              >
                <ArrowUpIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.form>

        {/* Ultra-Slim Quick-Prompt Chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3.5 flex flex-wrap justify-center gap-1.5"
        >
          {STARTER_PROMPTS.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => submitPrompt(chip.prompt, chip.target)}
              className="inline-flex h-7 items-center rounded-full bg-[#F5F5F7] px-3 text-[12px] text-[#6E6E73] transition-colors hover:bg-[#EBEBF0] hover:text-[#1D1D1F] cursor-pointer"
            >
              {t.hero.chips[chip.chipKey]}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
