"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/config/products";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { GlassButton } from "@/components/ui/GlassButton";
import { CheckIcon, LockIcon } from "@/components/icons/DeduciaIcons";

export function SignInClient() {
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState<"builder" | "enterprise">("builder");
  const [requested, setRequested] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setRequested(true);
  };

  return (
    <div className="relative flex min-h-[calc(100vh-68px)] items-center justify-center overflow-hidden bg-[#000000] px-4 py-16">
      <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-80" />

      <div className="relative z-10 w-full max-w-md glass-surface-strong rounded-[32px] p-7 sm:p-9">
        <div className="flex items-center gap-3">
          <img
            src="/brand/deducia-logo.png"
            alt="Deducia Inc."
            className="h-10 w-10 rounded-xl border border-white/15 bg-black p-1.5 object-contain"
          />
          <div>
            <div className="font-display text-lg font-semibold text-white">Deducia Account</div>
            <div className="text-xs text-zinc-400">Builder Cloud &amp; Enterprise Portal</div>
          </div>
        </div>

        <p className="mt-5 text-xs sm:text-sm leading-relaxed text-zinc-300">
          Desktop Windows apps (<Link href="/products/deducia-ai" className="text-blue-300 hover:underline">Deducia AI</Link> &amp; <Link href="/products/ded-studio" className="text-blue-300 hover:underline">DED Studio</Link>) work 100% free with zero sign-in. Sign in or request workspace access for Deducia Autonomous Builder below.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-full border border-white/12 bg-black/50 p-1">
          <button
            type="button"
            onClick={() => setMode("builder")}
            className={`rounded-full py-1.5 text-xs font-medium transition-colors ${
              mode === "builder" ? "bg-blue-600 text-white" : "text-zinc-400"
            }`}
          >
            Builder Access
          </button>
          <button
            type="button"
            onClick={() => setMode("enterprise")}
            className={`rounded-full py-1.5 text-xs font-medium transition-colors ${
              mode === "enterprise" ? "bg-blue-600 text-white" : "text-zinc-400"
            }`}
          >
            Enterprise SSO
          </button>
        </div>

        {!requested ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-xs text-zinc-400">
              Work or Developer Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/70 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
              />
            </label>
            <GlassButton type="submit" variant="cobalt" size="lg" className="w-full">
              <LockIcon className="h-4 w-4" />
              <span>
                {mode === "builder" ? "Continue / Request Access" : "Verify Organization Domain"}
              </span>
            </GlassButton>
          </form>
        ) : (
          <div className="mt-6 rounded-2xl border border-blue-400/35 bg-blue-950/30 p-5 text-sm text-zinc-200 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-blue-200">
              <CheckIcon className="h-4 w-4 text-blue-400" />
              <span>Workspace Provisioning Logged</span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-300">
              Access confirmation queued for <strong className="text-white">{email}</strong>. Need immediate enterprise onboarding? Email{" "}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-blue-300 hover:underline">
                {COMPANY_INFO.email}
              </a>
              .
            </p>
            <div className="pt-2">
              <GlassButton href="/builder" variant="frosted" size="sm" className="w-full">
                Continue to Builder Preview
              </GlassButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
