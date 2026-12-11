"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { TargetRuntime } from "@/lib/builderEngine";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import {
  ArrowUpIcon,
  ChevronDownIcon,
  LayersIcon,
  PlusIcon,
  TerminalIcon,
} from "@/components/icons/DeduciaIcons";

const STARTER_PROMPTS = [
  {
    chipKey: 0,
    target: "white-label" as TargetRuntime,
    prompt: "Build a white-label multi-tenant SaaS with PostgreSQL, custom domain Auto-TLS, and UPI checkout.",
  },
  {
    chipKey: 1,
    target: "white-label" as TargetRuntime,
    prompt: "Deploy a self-hosted B2B CRM platform with role permissions, audit logs, and custom brand portal.",
  },
  {
    chipKey: 2,
    target: "web" as TargetRuntime,
    prompt: "Create an interactive video LMS academy with cohort analytics, chapters, and certification tracking.",
  },
  {
    chipKey: 3,
    target: "windows-msix" as TargetRuntime,
    prompt: "Package a native Windows 11 desktop AI assistant on Tauri + Vulkan llama.cpp with MSIX signing.",
  },
  {
    chipKey: 4,
    target: "web" as TargetRuntime,
    prompt: "Design a frameless obsidian glass SaaS product launch site with live motion reels and 10 languages.",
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
  const [focused, setFocused] = useState(false);

  // Smooth rotating typewriter placeholder when input is empty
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
    <section className="relative flex min-h-[calc(100vh-68px)] flex-col items-center justify-center overflow-hidden bg-[#000000] px-4 py-16 sm:px-6 lg:px-8">
      {/* Live Animated Bluish Waving Background */}
      <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full" />

      {/* Top/Bottom subtle optical vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Top Glass Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-blue-200"
        >
          <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_#3B82F6]" />
          <span>{t.hero.badge}</span>
        </motion.div>

        {/* Giant Apple-Tight Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold tracking-[-0.04em] text-[#F5F5F7] leading-[1.03]"
          style={{ fontSize: "clamp(2.55rem, 6.2vw, 5.2rem)" }}
        >
          {t.hero.titlePrefix}
          <span className="cobalt-shimmer-text">{t.hero.titleAccent}</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Lovable-Style Liquid Glass Prompt Composer */}
        <motion.form
          initial={{ opacity: 0, y: 26, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={(e) => {
            e.preventDefault();
            submitPrompt();
          }}
          className={`relative mt-10 w-full max-w-3xl rounded-[28px] p-3 sm:p-4 text-left transition-all duration-300 ${
            focused
              ? "glass-surface-strong border-blue-400/55 shadow-[0_0_60px_rgba(37,99,235,0.28),0_28px_80px_rgba(0,0,0,0.92)]"
              : "glass-surface-strong hover:border-white/25"
          }`}
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitPrompt();
              }
            }}
            rows={3}
            placeholder={typedPlaceholder || t.hero.placeholders[0]}
            aria-label="Describe what you want to build with Deducia"
            className="w-full min-h-[84px] sm:min-h-[96px] resize-none bg-transparent px-3 py-2 text-base sm:text-[17px] leading-relaxed text-white placeholder:text-zinc-400 focus:outline-none"
          />

          {/* Composer Bottom Toolbar */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-3 px-1">
            {/* Left Controls: + Starter Picker & Runtime Selector */}
            <div className="relative flex flex-wrap items-center gap-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setTemplateMenuOpen(!templateMenuOpen);
                    setRuntimeMenuOpen(false);
                  }}
                  aria-label="Choose blueprint starter"
                  className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 hover:border-blue-400/45 hover:text-white"
                >
                  <PlusIcon className="h-4 w-4" />
                </button>
                <AnimatePresence>
                  {templateMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      className="glass-surface-strong absolute left-0 bottom-12 z-30 w-72 rounded-2xl p-2"
                    >
                      <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-300">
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
                          className="w-full rounded-xl px-2.5 py-2 text-left text-xs text-zinc-200 hover:bg-white/[0.07] hover:text-white"
                        >
                          <div className="font-medium text-white">
                            {t.hero.chips[item.chipKey]}
                          </div>
                          <div className="mt-0.5 text-[11px] text-zinc-400 line-clamp-1">
                            {item.prompt}
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Target Runtime Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setRuntimeMenuOpen(!runtimeMenuOpen);
                    setTemplateMenuOpen(false);
                  }}
                  className="glass-surface inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-blue-400/45 hover:text-white"
                >
                  <LayersIcon className="h-3.5 w-3.5 text-blue-400" />
                  <span>{targetLabel}</span>
                  <ChevronDownIcon className="h-3.5 w-3.5 text-zinc-400" />
                </button>
                <AnimatePresence>
                  {runtimeMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      className="glass-surface-strong absolute left-0 bottom-12 z-30 w-60 rounded-2xl p-1.5"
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
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                            target === opt.id
                              ? "bg-blue-600/25 text-white border border-blue-400/40"
                              : "text-zinc-300 hover:bg-white/[0.06]"
                          }`}
                        >
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Controls: Core Engine Tag & Build Submit */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300">
                <TerminalIcon className="h-3.5 w-3.5 text-blue-400" />
                <span>{t.hero.engineLabel}</span>
              </span>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="glass-cobalt inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                <span>{t.hero.buildBtn}</span>
                <ArrowUpIcon className="h-3.5 w-3.5" />
              </motion.button>
            </div>
          </div>
        </motion.form>

        {/* Quick Prompt Suggestion Chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
        >
          {STARTER_PROMPTS.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => submitPrompt(chip.prompt, chip.target)}
              className="glass-surface rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-all hover:border-blue-400/50 hover:bg-blue-600/15 hover:text-white"
            >
              {t.hero.chips[chip.chipKey]}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
