"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/config/products";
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
    <div className="flex min-h-[calc(100vh-48px)] items-center justify-center bg-[#F5F5F7] px-4 py-14">
      <div className="w-full max-w-md surface-white rounded-[24px] p-7 sm:p-8 shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-2.5">
          <img
            src="/brand/deducia-logo.png"
            alt="Deducia Inc."
            className="h-8 w-8 rounded-lg border border-black/[0.08] bg-[#F5F5F7] p-1 object-contain"
          />
          <div>
            <div className="font-display text-[17px] font-semibold text-[#1D1D1F]">Deducia Account</div>
            <div className="text-[12px] text-[#6E6E73]">Builder Cloud &amp; Enterprise Portal</div>
          </div>
        </div>

        <p className="mt-4 text-[13px] leading-relaxed text-[#6E6E73]">
          Desktop Windows apps (<Link href="/products/deducia-ai" className="text-[#0071E3] hover:underline">Deducia AI</Link> &amp; <Link href="/products/ded-studio" className="text-[#0071E3] hover:underline">DED Studio</Link>) work 100% free with zero sign-in. Sign in or request workspace access for Deducia Autonomous Builder below.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-1 rounded-full border border-black/[0.08] bg-[#F5F5F7] p-1">
          <button
            type="button"
            onClick={() => setMode("builder")}
            className={`rounded-full py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
              mode === "builder" ? "bg-[#18181B] text-white" : "text-[#6E6E73]"
            }`}
          >
            Builder Access
          </button>
          <button
            type="button"
            onClick={() => setMode("enterprise")}
            className={`rounded-full py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
              mode === "enterprise" ? "bg-[#18181B] text-white" : "text-[#6E6E73]"
            }`}
          >
            Enterprise SSO
          </button>
        </div>

        {!requested ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block text-[12px] text-[#6E6E73]">
              Work or Developer Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-black/[0.1] bg-[#F5F5F7] px-3.5 py-2.5 text-[13.5px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none"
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
          <div className="mt-5 rounded-2xl border border-[#0071E3]/25 bg-[#F5F5F7] p-5 text-[13px] text-[#1D1D1F] space-y-2">
            <div className="flex items-center gap-2 font-semibold text-[#0071E3]">
              <CheckIcon className="h-4 w-4" />
              <span>Workspace Provisioning Logged</span>
            </div>
            <p className="text-[12.5px] leading-relaxed text-[#6E6E73]">
              Access confirmation queued for <strong className="text-[#1D1D1F]">{email}</strong>. Need immediate enterprise onboarding? Email{" "}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#0071E3] hover:underline">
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
