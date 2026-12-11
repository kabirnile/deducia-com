"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { COMPANY_INFO } from "@/config/products";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SUPPORTED_LOCALES } from "@/i18n/dictionaries";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import {
  CheckIcon,
  ChevronDownIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  WindowsStoreIcon,
} from "@/components/icons/DeduciaIcons";

export function SiteFooter() {
  const { t, locale, meta, setLocale } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const columns = [
    {
      title: t.footer.cols.product,
      links: [
        { label: t.footer.links.deduciaAi, href: "/products/deducia-ai" },
        { label: t.footer.links.dedStudio, href: "/products/ded-studio" },
        { label: t.footer.links.agentDed, href: "/products/agent-ded" },
        { label: t.footer.links.aiBuilder, href: "/builder" },
        { label: t.footer.links.downloadApps, href: "/download" },
        { label: t.footer.links.pricing, href: "/pricing" },
      ],
    },
    {
      title: t.footer.cols.solutions,
      links: [
        { label: t.footer.links.forDevelopers, href: "/solutions/developers" },
        { label: t.footer.links.forCreators, href: "/solutions/creators" },
        { label: t.footer.links.forFounders, href: "/solutions/founders" },
        { label: t.footer.links.forTeams, href: "/solutions/teams" },
        { label: t.footer.links.localAi, href: "/solutions/local-ai" },
        { label: t.footer.links.whiteLabel, href: "/solutions/white-label" },
      ],
    },
    {
      title: t.footer.cols.resources,
      links: [
        { label: t.footer.links.documentation, href: "/docs" },
        { label: t.footer.links.templates, href: "/templates" },
        { label: t.footer.links.architecture, href: "/architecture" },
        { label: t.footer.links.connectors, href: "/connectors" },
        { label: t.footer.links.showcaseVideos, href: "/videos" },
        { label: t.footer.links.changelog, href: "/changelog" },
      ],
    },
    {
      title: t.footer.cols.community,
      links: [
        { label: t.footer.links.communityHub, href: "/community" },
        { label: t.footer.links.becomePartner, href: "/partners" },
        { label: t.footer.links.supportCenter, href: "/support" },
        { label: t.footer.links.systemStatus, href: "/status" },
        { label: t.footer.links.githubOpenSource, href: COMPANY_INFO.github, external: true },
      ],
    },
    {
      title: t.footer.cols.company,
      links: [
        { label: t.footer.links.aboutDeducia, href: "/about" },
        { label: t.footer.links.enterprise, href: "/enterprise" },
        { label: t.footer.links.securityTrust, href: "/security" },
        { label: t.footer.links.contact, href: "/contact" },
        { label: t.footer.links.privacyPolicy, href: "/privacy" },
        { label: t.footer.links.termsOfService, href: "/terms" },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#000000] pt-16 pb-10">
      {/* Animated Cobalt Footer Wave */}
      <CobaltWaveField
        variant="footer"
        className="absolute inset-x-0 bottom-0 h-[340px] w-full opacity-95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand + 5 Columns */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6 lg:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] p-1.5">
                <img
                  src="/brand/deducia-logo.png"
                  alt="Deducia Inc."
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                Deducia
              </span>
            </Link>
            <p className="mt-4 max-w-[220px] text-xs leading-relaxed text-zinc-400">
              Native Windows AI software, desktop media tools, and sovereign white-label platform infrastructure.
            </p>
            <p className="mt-3 font-mono-code text-[11px] text-blue-300/80">
              {COMPANY_INFO.locations}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.href + item.label}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-zinc-400 transition-colors hover:text-blue-300"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm text-zinc-400 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Utility Bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          {/* Left: Interactive 10-Language Glassmorphic Picker */}
          <div ref={pickerRef} className="relative inline-block">
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              aria-expanded={langOpen}
              aria-label="Select interface language"
              className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-zinc-100 hover:border-blue-400/50"
            >
              <GlobeIcon className="h-3.5 w-3.5 text-blue-400" />
              <span>{meta.label}</span>
              <span className="text-zinc-400">· {meta.nativeName}</span>
              <ChevronDownIcon
                className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="glass-surface-strong absolute bottom-12 left-0 z-50 w-64 rounded-2xl p-2"
                >
                  <div className="grid grid-cols-1 gap-0.5 max-h-72 overflow-y-auto">
                    {SUPPORTED_LOCALES.map((loc) => (
                      <button
                        key={loc.code}
                        type="button"
                        onClick={() => {
                          setLocale(loc.code);
                          setLangOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors ${
                          locale === loc.code
                            ? "bg-blue-600/25 text-white border border-blue-400/40"
                            : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono-code text-[11px] text-blue-300 w-6 text-left">
                            {loc.label}
                          </span>
                          <span>{loc.nativeName}</span>
                        </span>
                        {locale === loc.code && <CheckIcon className="h-3.5 w-3.5 text-blue-300" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center Legal Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
            <Link href="/privacy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              {t.footer.cookies}
            </Link>
            <Link href="/security" className="hover:text-white transition-colors">
              {t.footer.security}
            </Link>
            <span className="text-zinc-500">{t.footer.copyright}</span>
          </div>

          {/* Right Verified Social & Store Links */}
          <div className="flex items-center gap-2">
            <a
              href={COMPANY_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deducia GitHub"
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={COMPANY_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kabir Hussain LinkedIn"
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href="https://apps.microsoft.com/detail/9mvzzmk8xm7m"
              target="_blank"
              rel="noopener noreferrer"
              title="Deducia AI on Microsoft Store"
              aria-label="Deducia AI on Microsoft Store"
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-blue-400/50 hover:text-blue-300"
            >
              <WindowsStoreIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://apps.microsoft.com/detail/9p8v09h9g2sj"
              target="_blank"
              rel="noopener noreferrer"
              title="DED Studio on Microsoft Store"
              aria-label="DED Studio on Microsoft Store"
              className="glass-surface inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium text-zinc-300 transition-colors hover:border-blue-400/50 hover:text-blue-300"
            >
              <WindowsStoreIcon className="h-3 w-3" />
              <span>DED Studio</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              aria-label="Email Deducia Inc."
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
