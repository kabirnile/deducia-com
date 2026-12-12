"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { COMPANY_INFO } from "@/config/products";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SUPPORTED_LOCALES } from "@/i18n/dictionaries";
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
    <footer className="border-t border-black/[0.08] bg-[#F5F5F7] pt-14 pb-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Row: Compact Deducia Mark + 5 Clean Columns */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <img
                src="/brand/deducia-logo.png"
                alt="Deducia Inc."
                className="h-5 w-5 object-contain"
              />
              <span className="font-display text-[15px] font-semibold tracking-tight text-[#1D1D1F]">
                Deducia
              </span>
            </Link>
            <p className="mt-3 max-w-[200px] text-[12px] leading-relaxed text-[#6E6E73]">
              Native Windows AI software, desktop media tools, and sovereign white-label platform infrastructure.
            </p>
            <p className="mt-2.5 font-mono-code text-[11px] text-[#86868B]">
              {COMPANY_INFO.locations}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="col-span-1">
              <h3 className="text-[12px] font-semibold text-[#1D1D1F]">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((item) => (
                  <li key={item.href + item.label}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12.5px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-[12.5px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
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
        <div className="mt-12 flex flex-col gap-4 border-t border-black/[0.08] pt-6 md:flex-row md:items-center md:justify-between">
          {/* Left: Clean White 10-Language Selector Pill */}
          <div ref={pickerRef} className="relative inline-block">
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              aria-expanded={langOpen}
              aria-label="Select interface language"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#FFFFFF] border border-black/[0.10] px-3 text-[12px] font-medium text-[#1D1D1F] shadow-xs hover:border-black/[0.2] cursor-pointer"
            >
              <GlobeIcon className="h-3.5 w-3.5 text-[#0071E3]" />
              <span>{meta.label}</span>
              <span className="text-[#6E6E73]">· {meta.nativeName}</span>
              <ChevronDownIcon
                className={`h-3.5 w-3.5 text-[#86868B] transition-transform ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute bottom-10 left-0 z-50 w-60 rounded-2xl bg-[#FFFFFF] border border-black/[0.09] shadow-[0_16px_40px_rgba(0,0,0,0.12)] p-1.5"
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
                        className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-[12px] transition-colors cursor-pointer ${
                          locale === loc.code
                            ? "bg-[#F5F5F7] font-medium text-[#1D1D1F]"
                            : "text-[#6E6E73] hover:bg-[#F5F5F7]/70 hover:text-[#1D1D1F]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono-code text-[11px] text-[#0071E3] w-6 text-left">
                            {loc.label}
                          </span>
                          <span>{loc.nativeName}</span>
                        </span>
                        {locale === loc.code && <CheckIcon className="h-3.5 w-3.5 text-[#0071E3]" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center Legal Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#6E6E73]">
            <Link href="/privacy" className="hover:text-[#1D1D1F] transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-[#1D1D1F] transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/cookies" className="hover:text-[#1D1D1F] transition-colors">
              {t.footer.cookies}
            </Link>
            <Link href="/security" className="hover:text-[#1D1D1F] transition-colors">
              {t.footer.security}
            </Link>
            <span className="text-[#86868B]">{t.footer.copyright}</span>
          </div>

          {/* Right Verified Social & Store Links */}
          <div className="flex items-center gap-1.5">
            <a
              href={COMPANY_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deducia GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] border border-black/[0.08] text-[#6E6E73] transition-colors hover:border-black/[0.2] hover:text-[#1D1D1F]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={COMPANY_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kabir Hussain LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] border border-black/[0.08] text-[#6E6E73] transition-colors hover:border-black/[0.2] hover:text-[#1D1D1F]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://apps.microsoft.com/detail/9mvzzmk8xm7m"
              target="_blank"
              rel="noopener noreferrer"
              title="Deducia AI on Microsoft Store"
              aria-label="Deducia AI on Microsoft Store"
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[#FFFFFF] border border-black/[0.08] px-2.5 text-[11px] font-medium text-[#6E6E73] transition-colors hover:border-[#0071E3] hover:text-[#0071E3]"
            >
              <WindowsStoreIcon className="h-3 w-3" />
              <span>Deducia AI</span>
            </a>
            <a
              href="https://apps.microsoft.com/detail/9p8v09h9g2sj"
              target="_blank"
              rel="noopener noreferrer"
              title="DED Studio on Microsoft Store"
              aria-label="DED Studio on Microsoft Store"
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[#FFFFFF] border border-black/[0.08] px-2.5 text-[11px] font-medium text-[#6E6E73] transition-colors hover:border-[#0071E3] hover:text-[#0071E3]"
            >
              <WindowsStoreIcon className="h-3 w-3" />
              <span>DED Studio</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              aria-label="Email Deducia Inc."
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] border border-black/[0.08] text-[#6E6E73] transition-colors hover:border-black/[0.2] hover:text-[#1D1D1F]"
            >
              <MailIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
