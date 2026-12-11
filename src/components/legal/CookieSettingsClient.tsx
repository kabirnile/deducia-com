"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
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
    <div className="bg-[#000000] pb-24">
      <section className="relative overflow-hidden border-b border-white/10 pt-20 pb-14">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-75" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-blue-600/15 px-3.5 py-1 font-mono-code text-xs text-blue-200">
            <ShieldIcon className="h-3.5 w-3.5 text-blue-400" />
            Zero Ad-Tracking Cookies
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold text-white">
            Cookie &amp; Local Storage Settings
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-300">
            Deducia never embeds third-party advertising cookies. Manage how deducia.com uses local browser storage below.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-12 max-w-3xl px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="glass-surface-strong rounded-3xl p-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">Strictly Essential Storage</h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Preserves session routing integrity and security flags. Always active.
            </p>
          </div>
          <span className="rounded-full bg-blue-600/25 border border-blue-400/40 px-3 py-1 text-xs font-medium text-blue-200">
            Always On
          </span>
        </div>

        <div className="glass-surface rounded-3xl p-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Language &amp; Interface Preferences
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Stores your chosen interface language (<code className="font-mono-code text-blue-300">deducia_lang</code>) across 10 locales including RTL Arabic.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences}
            onClick={() => setDraft((prev) => ({ ...prev, preferences: !preferences }))}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              preferences ? "bg-blue-600" : "bg-zinc-700"
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                preferences ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="glass-surface rounded-3xl p-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Optional Web Performance Diagnostics
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Allows anonymized web route timing feedback. Disabled by default.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={diagnostics}
            onClick={() => setDraft((prev) => ({ ...prev, diagnostics: !diagnostics }))}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              diagnostics ? "bg-blue-600" : "bg-zinc-700"
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                diagnostics ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex gap-3">
            <GlassButton onClick={() => savePrefs()} variant="cobalt" size="md">
              Save Preferences
            </GlassButton>
            <GlassButton
              onClick={() => savePrefs(false, false)}
              variant="frosted"
              size="md"
            >
              Essential Only
            </GlassButton>
          </div>
          <Link href="/privacy" className="text-xs text-blue-300 hover:underline">
            View Unified Privacy Policy →
          </Link>
        </div>

        {savedBanner && (
          <div className="glass-cobalt inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white">
            <CheckIcon className="h-3.5 w-3.5" />
            <span>Preferences saved locally in browser storage.</span>
          </div>
        )}
      </div>
    </div>
  );
}
