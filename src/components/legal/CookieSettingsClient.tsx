"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { GlassButton } from "@/components/ui/GlassButton";
import { CheckIcon, ShieldIcon } from "@/components/icons/DeduciaIcons";

const CONSENT_KEY = "deducia_cookie_consent";
const CONSENT_EVENT = "deducia:consent-change";

function subscribeConsent(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CONSENT_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CONSENT_EVENT, cb);
  };
}

function readConsentSnapshot(): string {
  try {
    return window.localStorage.getItem(CONSENT_KEY) || "";
  } catch {
    return "";
  }
}

export function CookieSettingsClient() {
  const storedRaw = useSyncExternalStore(subscribeConsent, readConsentSnapshot, () => "");
  const [draft, setDraft] = useState<{ preferences?: boolean; diagnostics?: boolean }>({});
  const [savedBanner, setSavedBanner] = useState(false);

  let storedPrefs = true;
  let storedDiag = false;
  if (storedRaw) {
    try {
      const parsed = JSON.parse(storedRaw);
      if (typeof parsed.preferences === "boolean") storedPrefs = parsed.preferences;
      if (typeof parsed.diagnostics === "boolean") storedDiag = parsed.diagnostics;
    } catch {
      // Ignore invalid JSON
    }
  }

  const preferences = draft.preferences ?? storedPrefs;
  const diagnostics = draft.diagnostics ?? storedDiag;

  const savePrefs = (nextPrefs = preferences, nextDiag = diagnostics) => {
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({
          essential: true,
          preferences: nextPrefs,
          diagnostics: nextDiag,
          updatedAt: new Date().toISOString(),
        })
      );
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage failures
    }
    setDraft({});
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <div className="bg-[#F5F5F7] pb-20">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-16 pb-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 font-mono-code text-[11.5px] text-[#0071E3]">
            <ShieldIcon className="h-3.5 w-3.5" />
            Zero Ad-Tracking Cookies
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-[#1D1D1F]">
            Cookie &amp; Local Storage Settings
          </h1>
          <p className="mt-2.5 text-[15px] text-[#6E6E73]">
            Deducia never embeds third-party advertising cookies. Manage how deducia.com uses local browser storage below.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-3xl px-4 sm:px-6 space-y-4">
        <div className="surface-white rounded-[20px] p-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[16px] font-semibold text-[#1D1D1F]">
              Strictly Essential Storage
            </h2>
            <p className="mt-1 text-[13px] text-[#6E6E73]">
              Preserves session routing integrity and security flags. Always active.
            </p>
          </div>
          <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[11.5px] font-medium text-[#0071E3]">
            Always On
          </span>
        </div>

        <div className="surface-white rounded-[20px] p-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[16px] font-semibold text-[#1D1D1F]">
              Language &amp; Interface Preferences
            </h2>
            <p className="mt-1 text-[13px] text-[#6E6E73]">
              Stores your chosen interface language (<code className="font-mono-code text-[#0071E3]">deducia_lang</code>) across 10 locales including RTL Arabic.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences}
            onClick={() => setDraft((prev) => ({ ...prev, preferences: !preferences }))}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${
              preferences ? "bg-[#0071E3]" : "bg-black/20"
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                preferences ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="surface-white rounded-[20px] p-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[16px] font-semibold text-[#1D1D1F]">
              Optional Web Performance Diagnostics
            </h2>
            <p className="mt-1 text-[13px] text-[#6E6E73]">
              Allows anonymized web route timing feedback. Disabled by default.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={diagnostics}
            onClick={() => setDraft((prev) => ({ ...prev, diagnostics: !diagnostics }))}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${
              diagnostics ? "bg-[#0071E3]" : "bg-black/20"
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                diagnostics ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <div className="flex gap-2">
            <GlassButton onClick={() => savePrefs()} variant="cobalt" size="md">
              Save Preferences
            </GlassButton>
            <GlassButton onClick={() => savePrefs(false, false)} variant="frosted" size="md">
              Essential Only
            </GlassButton>
          </div>
          <Link href="/privacy" className="text-[12.5px] text-[#0071E3] hover:underline">
            View Unified Privacy Policy →
          </Link>
        </div>

        {savedBanner && (
          <div className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-4 py-2 text-[12px] text-white">
            <CheckIcon className="h-3.5 w-3.5 text-[#0071E3]" />
            <span>Preferences saved locally in browser storage.</span>
          </div>
        )}
      </div>
    </div>
  );
}
