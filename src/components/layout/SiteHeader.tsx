"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { STORE_PRODUCTS } from "@/config/products";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SUPPORTED_LOCALES } from "@/i18n/dictionaries";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  DownloadIcon,
  GlobeIcon,
  LayersIcon,
  WindowsStoreIcon,
} from "@/components/icons/DeduciaIcons";

type MenuKey = "products" | "solutions" | "resources" | null;

const SOLUTIONS_WHO = [
  { label: "For Developers", desc: "Local AI, OpenCode automation & zero-latency tools", href: "/solutions/developers" },
  { label: "For Enterprises", desc: "Sovereign deployments, MSIX packaging & air-gapped inference", href: "/solutions/enterprise" },
  { label: "For Creators", desc: "Frameless 4K software walkthroughs via DED Studio", href: "/solutions/creators" },
  { label: "For Founders", desc: "Prompt-to-product white-label launches in days", href: "/solutions/founders" },
  { label: "For Teams", desc: "Unified desktop + cloud engineering workflows", href: "/solutions/teams" },
];

const SOLUTIONS_CASES = [
  { label: "AI App Builder", desc: "Autonomous full-stack + Windows binary architecture", href: "/solutions/ai-builder" },
  { label: "Local AI Workspaces", desc: "Private .gguf models & Vulkan acceleration", href: "/solutions/local-ai" },
  { label: "Screen Production", desc: "Lossless display + WASAPI audio mastering", href: "/solutions/screen-studio" },
  { label: "White-Label Infrastructure", desc: "Multi-tenant SaaS with custom-domain TLS", href: "/solutions/white-label" },
];

const RESOURCES_ITEMS = [
  { label: "Documentation", desc: "Installation, Vulkan setup, .gguf loading & MSIX guides", href: "/docs" },
  { label: "Templates", desc: "Filterable SaaS, CRM, LMS & desktop starter blueprints", href: "/templates" },
  { label: "Architecture", desc: "Sovereign Tauri/MSIX, Docker, Caddy & Edge blueprint", href: "/architecture" },
  { label: "Changelog", desc: "Chronological releases across every Deducia product", href: "/changelog" },
  { label: "Security & Trust", desc: "SHA-256 verification & zero-telemetry pledge", href: "/security" },
  { label: "Support", desc: "Technical guidance, FAQs & engineering contact", href: "/support" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { t, locale, setLocale } = useLanguage();
  const [menuState, setMenuState] = useState<{ path: string; menu: MenuKey }>({
    path: pathname,
    menu: null,
  });
  const [mobileState, setMobileState] = useState<{ path: string; open: boolean }>({
    path: pathname,
    open: false,
  });
  const [mobileSection, setMobileSection] = useState<MenuKey>("products");

  const openMenu: MenuKey = menuState.path === pathname ? menuState.menu : null;
  const mobileOpen = mobileState.path === pathname ? mobileState.open : false;

  const setOpenMenu = (menu: MenuKey) => setMenuState({ path: pathname, menu });
  const setMobileOpen = (open: boolean) => setMobileState({ path: pathname, open });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuState((prev) => ({ ...prev, menu: null }));
        setMobileState((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      onMouseLeave={() => setOpenMenu(null)}
      className="sticky top-0 z-50 h-12 w-full bg-white/85 backdrop-blur-xl border-b border-black/[0.08]"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left Brand */}
        <Link href="/" className="group flex items-center gap-2 focus:outline-none">
          <img
            src="/brand/deducia-logo.png"
            alt="Deducia Inc."
            className="h-5 w-5 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#1D1D1F]">
            Deducia
          </span>
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          <button
            type="button"
            onMouseEnter={() => setOpenMenu("products")}
            onClick={() => setOpenMenu(openMenu === "products" ? null : "products")}
            aria-expanded={openMenu === "products"}
            className={`inline-flex items-center gap-1 text-[12.5px] font-normal transition-colors cursor-pointer ${
              openMenu === "products"
                ? "text-[#1D1D1F] font-medium"
                : "text-[#1D1D1F]/80 hover:text-[#1D1D1F]"
            }`}
          >
            <span>{t.nav.products}</span>
            <ChevronDownIcon
              className={`h-3 w-3 transition-transform duration-200 ${
                openMenu === "products" ? "rotate-180 text-[#0071E3]" : "opacity-60"
              }`}
            />
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu("solutions")}
            onClick={() => setOpenMenu(openMenu === "solutions" ? null : "solutions")}
            aria-expanded={openMenu === "solutions"}
            className={`inline-flex items-center gap-1 text-[12.5px] font-normal transition-colors cursor-pointer ${
              openMenu === "solutions"
                ? "text-[#1D1D1F] font-medium"
                : "text-[#1D1D1F]/80 hover:text-[#1D1D1F]"
            }`}
          >
            <span>{t.nav.solutions}</span>
            <ChevronDownIcon
              className={`h-3 w-3 transition-transform duration-200 ${
                openMenu === "solutions" ? "rotate-180 text-[#0071E3]" : "opacity-60"
              }`}
            />
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu("resources")}
            onClick={() => setOpenMenu(openMenu === "resources" ? null : "resources")}
            aria-expanded={openMenu === "resources"}
            className={`inline-flex items-center gap-1 text-[12.5px] font-normal transition-colors cursor-pointer ${
              openMenu === "resources"
                ? "text-[#1D1D1F] font-medium"
                : "text-[#1D1D1F]/80 hover:text-[#1D1D1F]"
            }`}
          >
            <span>{t.nav.resources}</span>
            <ChevronDownIcon
              className={`h-3 w-3 transition-transform duration-200 ${
                openMenu === "resources" ? "rotate-180 text-[#0071E3]" : "opacity-60"
              }`}
            />
          </button>

          <Link
            href="/enterprise"
            onMouseEnter={() => setOpenMenu(null)}
            className="text-[12.5px] font-normal text-[#1D1D1F]/80 transition-colors hover:text-[#1D1D1F]"
          >
            {t.nav.enterprise}
          </Link>
          <Link
            href="/pricing"
            onMouseEnter={() => setOpenMenu(null)}
            className="text-[12.5px] font-normal text-[#1D1D1F]/80 transition-colors hover:text-[#1D1D1F]"
          >
            {t.nav.pricing}
          </Link>
          <Link
            href="/security"
            onMouseEnter={() => setOpenMenu(null)}
            className="text-[12.5px] font-normal text-[#1D1D1F]/80 transition-colors hover:text-[#1D1D1F]"
          >
            {t.nav.security}
          </Link>
        </nav>

        {/* Right Ultra-Slim Actions */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-1.5">
            <Link
              href="/signin"
              className="inline-flex h-7 items-center rounded-full px-3 text-[12px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05]"
            >
              {t.nav.signIn}
            </Link>
            <Link
              href="/builder"
              className="inline-flex h-7 items-center rounded-full bg-[#18181B] px-3.5 text-[12px] font-medium text-white transition-colors hover:bg-[#27272A]"
            >
              {t.nav.startBuilding}
            </Link>
          </div>

          {/* Mobile Bar Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/builder"
              className="inline-flex h-7 items-center rounded-full bg-[#18181B] px-3 text-[12px] font-medium text-white"
            >
              {t.nav.startBuilding}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-black/[0.05]"
            >
              {mobileOpen ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M4 9h16M4 15h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop White Frosted Hover Mega-Dropdown Panels */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-12 px-6 pt-2"
          >
            <div className="mx-auto max-w-6xl rounded-2xl bg-white/95 backdrop-blur-2xl border border-black/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-5">
              {openMenu === "products" && (
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-9 grid grid-cols-3 gap-3.5">
                    {STORE_PRODUCTS.map((prod) => (
                      <div
                        key={prod.slug}
                        className="group flex flex-col justify-between rounded-xl border border-black/[0.07] bg-[#F5F5F7]/70 p-3.5 transition-colors hover:bg-[#F5F5F7] hover:border-black/[0.14]"
                      >
                        <div>
                          <div className="mb-2.5 flex items-center gap-2.5">
                            <img
                              src={prod.icon}
                              alt={prod.name}
                              className="h-8 w-8 rounded-lg border border-black/[0.08] object-cover bg-white"
                            />
                            <div className="min-w-0">
                              <div className="font-display text-[13.5px] font-semibold text-[#1D1D1F] truncate">
                                {prod.name}
                              </div>
                              <div className="font-mono-code text-[10.5px] text-[#0071E3] truncate">
                                {prod.storeId}
                              </div>
                            </div>
                          </div>

                          <p className="text-[12px] leading-relaxed text-[#6E6E73] line-clamp-2">
                            {prod.shortDesc}
                          </p>
                        </div>

                        <div className="mt-3.5 flex flex-col gap-1.5 border-t border-black/[0.07] pt-2.5">
                          <Link
                            href={prod.route}
                            className="inline-flex items-center justify-between text-[12px] font-medium text-[#1D1D1F] hover:text-[#0071E3]"
                          >
                            <span>{t.nav.viewDedicated}</span>
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </Link>
                          {prod.storeUrl.startsWith("http") ? (
                            <a
                              href={prod.storeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-between rounded-lg bg-white border border-black/[0.08] px-2.5 py-1.5 text-[11px] font-medium text-[#0071E3] hover:bg-[#0071E3] hover:text-white transition-colors"
                            >
                              <span className="inline-flex items-center gap-1.5">
                                <WindowsStoreIcon className="h-3 w-3" />
                                {t.nav.getStore}
                              </span>
                              <ArrowUpRightIcon className="h-3 w-3" />
                            </a>
                          ) : (
                            <Link
                              href={prod.route}
                              className="inline-flex items-center justify-between rounded-lg bg-white border border-black/[0.08] px-2.5 py-1.5 text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                            >
                              <span>MSIX Certification Track</span>
                              <ArrowRightIcon className="h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Sidebar inside Products Dropdown */}
                  <div className="col-span-3 flex flex-col justify-between rounded-xl border border-black/[0.07] bg-[#F5F5F7] p-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1D1F]">
                        <LayersIcon className="h-3 w-3 text-[#0071E3]" />
                        Platform Ecosystem
                      </span>
                      <h4 className="mt-2.5 font-display text-[14px] font-semibold text-[#1D1D1F]">
                        {t.nav.builderLink}
                      </h4>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#6E6E73]">
                        Prompt-driven white-label architecture outputting web stacks and signed Windows binaries.
                      </p>
                    </div>
                    <div className="mt-4 flex flex-col gap-1.5">
                      <Link
                        href="/builder"
                        className="inline-flex h-8 items-center justify-between rounded-full bg-[#0071E3] px-3.5 text-[12px] font-medium text-white hover:bg-[#0077ED]"
                      >
                        <span>{t.nav.builderLink}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/download"
                        className="inline-flex h-8 items-center justify-between rounded-full bg-white border border-black/[0.1] px-3.5 text-[12px] font-medium text-[#1D1D1F] hover:bg-[#EBEBF0]"
                      >
                        <span>{t.nav.downloadAll}</span>
                        <DownloadIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {openMenu === "solutions" && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-6 border-r border-black/[0.08] pr-6">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
                      {t.nav.whoIsItFor}
                    </div>
                    <div className="space-y-1">
                      {SOLUTIONS_WHO.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-center justify-between rounded-xl px-3 py-2 transition-colors hover:bg-[#F5F5F7]"
                        >
                          <div>
                            <div className="text-[13px] font-medium text-[#1D1D1F] group-hover:text-[#0071E3]">
                              {item.label}
                            </div>
                            <div className="text-[11.5px] text-[#6E6E73]">{item.desc}</div>
                          </div>
                          <ArrowRightIcon className="h-3.5 w-3.5 text-[#86868B] group-hover:text-[#0071E3]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-6">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
                      {t.nav.useCases}
                    </div>
                    <div className="space-y-1">
                      {SOLUTIONS_CASES.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-center justify-between rounded-xl px-3 py-2 transition-colors hover:bg-[#F5F5F7]"
                        >
                          <div>
                            <div className="text-[13px] font-medium text-[#1D1D1F] group-hover:text-[#0071E3]">
                              {item.label}
                            </div>
                            <div className="text-[11.5px] text-[#6E6E73]">{item.desc}</div>
                          </div>
                          <ArrowRightIcon className="h-3.5 w-3.5 text-[#86868B] group-hover:text-[#0071E3]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {openMenu === "resources" && (
                <div className="grid grid-cols-3 gap-3">
                  {RESOURCES_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group rounded-xl border border-black/[0.06] bg-[#F5F5F7]/65 p-3.5 transition-colors hover:bg-[#F5F5F7] hover:border-black/[0.14]"
                    >
                      <div className="flex items-center justify-between text-[13px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                        <span>{item.label}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5 text-[#86868B] group-hover:text-[#0071E3]" />
                      </div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-[#6E6E73]">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Pure-White Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-12 bottom-0 z-50 overflow-y-auto bg-[#FFFFFF] border-t border-black/[0.08] px-4 py-5"
          >
            <div className="mx-auto max-w-lg space-y-3">
              {/* Products Accordion */}
              <div className="rounded-2xl border border-black/[0.08] bg-[#F5F5F7] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "products" ? null : "products")}
                  className="flex w-full items-center justify-between px-4 py-3 text-[13.5px] font-semibold text-[#1D1D1F]"
                >
                  <span>{t.nav.products}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "products" ? "rotate-180 text-[#0071E3]" : ""
                    }`}
                  />
                </button>
                {mobileSection === "products" && (
                  <div className="border-t border-black/[0.07] bg-white p-3 space-y-2">
                    {STORE_PRODUCTS.map((prod) => (
                      <div
                        key={prod.slug}
                        className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.07] bg-[#F5F5F7]/70 p-2.5"
                      >
                        <Link href={prod.route} className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={prod.icon}
                            alt={prod.name}
                            className="h-9 w-9 shrink-0 rounded-lg border border-black/[0.08] object-cover bg-white"
                          />
                          <div className="min-w-0">
                            <div className="text-[13px] font-semibold text-[#1D1D1F] truncate">
                              {prod.name}
                            </div>
                            <div className="font-mono-code text-[11px] text-[#0071E3] truncate">
                              {prod.storeId}
                            </div>
                          </div>
                        </Link>
                        {prod.storeUrl.startsWith("http") ? (
                          <a
                            href={prod.storeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 rounded-full bg-[#0071E3] px-3 py-1 text-[11px] font-medium text-white"
                          >
                            Store ↗
                          </a>
                        ) : (
                          <Link
                            href={prod.route}
                            className="shrink-0 rounded-full border border-black/[0.12] bg-white px-3 py-1 text-[11px] font-medium text-[#1D1D1F]"
                          >
                            View
                          </Link>
                        )}
                      </div>
                    ))}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        href="/builder"
                        className="rounded-xl bg-[#0071E3] px-3 py-2 text-center text-[12px] font-medium text-white"
                      >
                        {t.nav.builderLink}
                      </Link>
                      <Link
                        href="/download"
                        className="rounded-xl border border-black/[0.1] bg-[#F5F5F7] px-3 py-2 text-center text-[12px] font-medium text-[#1D1D1F]"
                      >
                        {t.nav.downloadAll}
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Solutions Accordion */}
              <div className="rounded-2xl border border-black/[0.08] bg-[#F5F5F7] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "solutions" ? null : "solutions")}
                  className="flex w-full items-center justify-between px-4 py-3 text-[13.5px] font-semibold text-[#1D1D1F]"
                >
                  <span>{t.nav.solutions}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "solutions" ? "rotate-180 text-[#0071E3]" : ""
                    }`}
                  />
                </button>
                {mobileSection === "solutions" && (
                  <div className="border-t border-black/[0.07] bg-white p-2.5 grid grid-cols-1 gap-1">
                    {[...SOLUTIONS_WHO, ...SOLUTIONS_CASES].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-lg px-3 py-2 text-[13px] text-[#1D1D1F] hover:bg-[#F5F5F7]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Resources Accordion */}
              <div className="rounded-2xl border border-black/[0.08] bg-[#F5F5F7] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "resources" ? null : "resources")}
                  className="flex w-full items-center justify-between px-4 py-3 text-[13.5px] font-semibold text-[#1D1D1F]"
                >
                  <span>{t.nav.resources}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "resources" ? "rotate-180 text-[#0071E3]" : ""
                    }`}
                  />
                </button>
                {mobileSection === "resources" && (
                  <div className="border-t border-black/[0.07] bg-white p-2.5 grid grid-cols-2 gap-1">
                    {RESOURCES_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-lg px-3 py-2 text-[13px] text-[#1D1D1F] hover:bg-[#F5F5F7]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link href="/enterprise" className="rounded-xl border border-black/[0.08] bg-[#F5F5F7] px-3 py-2.5 text-center text-[13px] font-medium text-[#1D1D1F]">
                  {t.nav.enterprise}
                </Link>
                <Link href="/pricing" className="rounded-xl border border-black/[0.08] bg-[#F5F5F7] px-3 py-2.5 text-center text-[13px] font-medium text-[#1D1D1F]">
                  {t.nav.pricing}
                </Link>
                <Link href="/security" className="rounded-xl border border-black/[0.08] bg-[#F5F5F7] px-3 py-2.5 text-center text-[13px] font-medium text-[#1D1D1F]">
                  {t.nav.security}
                </Link>
                <Link href="/signin" className="rounded-xl border border-black/[0.08] bg-[#F5F5F7] px-3 py-2.5 text-center text-[13px] font-medium text-[#1D1D1F]">
                  {t.nav.signIn}
                </Link>
              </div>

              <div className="rounded-2xl border border-black/[0.08] bg-[#F5F5F7] p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-[11.5px] font-medium text-[#6E6E73]">
                  <GlobeIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>Language ({locale.toUpperCase()})</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {SUPPORTED_LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => setLocale(loc.code)}
                      className={`rounded-lg py-1.5 text-[11.5px] font-medium transition-colors ${
                        locale === loc.code
                          ? "bg-[#18181B] text-white"
                          : "bg-white border border-black/[0.08] text-[#1D1D1F] hover:bg-[#EBEBF0]"
                      }`}
                    >
                      {loc.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
