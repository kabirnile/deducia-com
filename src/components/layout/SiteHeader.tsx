"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { STORE_PRODUCTS } from "@/config/products";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SUPPORTED_LOCALES } from "@/i18n/dictionaries";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { GlassButton } from "@/components/ui/GlassButton";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  DownloadIcon,
  GlobeIcon,
  LayersIcon,
  MenuIcon,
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
  const [scrolled, setScrolled] = useState(false);

  const openMenu: MenuKey = menuState.path === pathname ? menuState.menu : null;
  const mobileOpen = mobileState.path === pathname ? mobileState.open : false;

  const setOpenMenu = (menu: MenuKey) => setMenuState({ path: pathname, menu });
  const setMobileOpen = (open: boolean) => setMobileState({ path: pathname, open });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      className={`sticky top-0 z-50 h-[68px] w-full transition-colors duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-2xl border-b border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
          : "bg-black/55 backdrop-blur-xl border-b border-white/10"
      }`}
    >
      {/* Live Animated Cobalt Header Wave */}
      <CobaltWaveField variant="header" className="absolute inset-0 h-full w-full opacity-95" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Brand */}
        <Link href="/" className="group flex items-center gap-2.5 focus:outline-none">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/12 p-1.5 transition-transform duration-300 group-hover:scale-105 group-hover:border-blue-400/50">
            <img
              src="/brand/deducia-logo.png"
              alt="Deducia Inc."
              className="h-full w-full object-contain"
            />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-[#F5F5F7]">
            Deducia
          </span>
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {/* Products Mega-Menu Trigger */}
          <button
            type="button"
            onMouseEnter={() => setOpenMenu("products")}
            onClick={() => setOpenMenu(openMenu === "products" ? null : "products")}
            aria-expanded={openMenu === "products"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              openMenu === "products"
                ? "bg-white/10 text-white"
                : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <span>{t.nav.products}</span>
            <ChevronDownIcon
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                openMenu === "products" ? "rotate-180 text-blue-400" : ""
              }`}
            />
          </button>

          {/* Solutions Mega-Menu Trigger */}
          <button
            type="button"
            onMouseEnter={() => setOpenMenu("solutions")}
            onClick={() => setOpenMenu(openMenu === "solutions" ? null : "solutions")}
            aria-expanded={openMenu === "solutions"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              openMenu === "solutions"
                ? "bg-white/10 text-white"
                : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <span>{t.nav.solutions}</span>
            <ChevronDownIcon
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                openMenu === "solutions" ? "rotate-180 text-blue-400" : ""
              }`}
            />
          </button>

          {/* Resources Mega-Menu Trigger */}
          <button
            type="button"
            onMouseEnter={() => setOpenMenu("resources")}
            onClick={() => setOpenMenu(openMenu === "resources" ? null : "resources")}
            aria-expanded={openMenu === "resources"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              openMenu === "resources"
                ? "bg-white/10 text-white"
                : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <span>{t.nav.resources}</span>
            <ChevronDownIcon
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                openMenu === "resources" ? "rotate-180 text-blue-400" : ""
              }`}
            />
          </button>

          <Link
            href="/pricing"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            {t.nav.pricing}
          </Link>
          <Link
            href="/enterprise"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            {t.nav.enterprise}
          </Link>
          <Link
            href="/security"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            {t.nav.security}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <div className="hidden lg:flex items-center gap-2.5">
            <GlassButton href="/signin" variant="frosted" size="sm">
              {t.nav.signIn}
            </GlassButton>
            <GlassButton href="/builder" variant="cobalt" size="sm">
              {t.nav.startBuilding}
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </GlassButton>
          </div>

          {/* Mobile Bar Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <GlassButton href="/builder" variant="cobalt" size="sm">
              {t.nav.startBuilding}
            </GlassButton>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-100"
            >
              {mobileOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Hover Mega-Dropdown Panels */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -8, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-[68px] px-6 pt-3"
          >
            <div className="mx-auto max-w-6xl glass-surface-strong rounded-3xl p-6">
              {openMenu === "products" && (
                <div className="grid grid-cols-12 gap-5">
                  <div className="col-span-9 grid grid-cols-3 gap-4">
                    {STORE_PRODUCTS.map((prod) => (
                      <div
                        key={prod.slug}
                        className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-blue-400/45 hover:bg-white/[0.06]"
                      >
                        <div>
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={prod.icon}
                                alt={prod.name}
                                className="h-10 w-10 rounded-xl border border-white/15 object-cover bg-black"
                              />
                              <div>
                                <div className="font-display text-sm font-semibold text-white">
                                  {prod.name}
                                </div>
                                <div className="font-mono-code text-[11px] text-blue-300">
                                  {prod.storeId}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mb-3 overflow-hidden rounded-xl border border-white/10 bg-black aspect-[16/10]">
                            <img
                              src={prod.screenshots[0]}
                              alt={`${prod.name} preview`}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>

                          <p className="text-xs leading-relaxed text-zinc-400 line-clamp-2">
                            {prod.shortDesc}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-col gap-2 pt-3 border-t border-white/10">
                          <Link
                            href={prod.route}
                            className="inline-flex items-center justify-between text-xs font-medium text-zinc-100 hover:text-blue-300"
                          >
                            <span>{t.nav.viewDedicated}</span>
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </Link>
                          {prod.storeUrl.startsWith("http") ? (
                            <a
                              href={prod.storeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-between rounded-xl bg-blue-600/20 border border-blue-400/35 px-2.5 py-1.5 text-[11px] font-medium text-blue-200 hover:bg-blue-600/35"
                            >
                              <span className="inline-flex items-center gap-1.5">
                                <WindowsStoreIcon className="h-3 w-3" />
                                {t.nav.getStore}
                              </span>
                              <ArrowUpRightIcon className="h-3 w-3" />
                            </a>
                          ) : (
                            <Link
                              href={prod.storeUrl}
                              className="inline-flex items-center justify-between rounded-xl bg-blue-600/20 border border-blue-400/35 px-2.5 py-1.5 text-[11px] font-medium text-blue-200 hover:bg-blue-600/35"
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
                  <div className="col-span-3 flex flex-col justify-between rounded-2xl border border-blue-400/25 bg-gradient-to-b from-blue-600/20 to-black/60 p-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-2.5 py-1 text-[11px] font-medium text-blue-200">
                        <LayersIcon className="h-3 w-3" />
                        Platform Ecosystem
                      </span>
                      <h4 className="mt-3 font-display text-base font-semibold text-white">
                        {t.nav.builderLink}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                        Prompt-driven white-label architecture engine outputting full-stack apps and signed Windows binaries.
                      </p>
                    </div>
                    <div className="mt-5 flex flex-col gap-2.5">
                      <GlassButton href="/builder" variant="cobalt" size="sm" className="w-full justify-between">
                        <span>{t.nav.builderLink}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </GlassButton>
                      <GlassButton href="/download" variant="frosted" size="sm" className="w-full justify-between">
                        <span>{t.nav.downloadAll}</span>
                        <DownloadIcon className="h-3.5 w-3.5" />
                      </GlassButton>
                    </div>
                  </div>
                </div>
              )}

              {openMenu === "solutions" && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-6 border-r border-white/10 pr-6">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-300">
                      {t.nav.whoIsItFor}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {SOLUTIONS_WHO.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                        >
                          <div>
                            <div className="text-sm font-medium text-white group-hover:text-blue-300">
                              {item.label}
                            </div>
                            <div className="text-xs text-zinc-400">{item.desc}</div>
                          </div>
                          <ArrowRightIcon className="h-3.5 w-3.5 text-zinc-500 group-hover:text-blue-300" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-6">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-300">
                      {t.nav.useCases}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {SOLUTIONS_CASES.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                        >
                          <div>
                            <div className="text-sm font-medium text-white group-hover:text-blue-300">
                              {item.label}
                            </div>
                            <div className="text-xs text-zinc-400">{item.desc}</div>
                          </div>
                          <ArrowRightIcon className="h-3.5 w-3.5 text-zinc-500 group-hover:text-blue-300" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {openMenu === "resources" && (
                <div className="grid grid-cols-3 gap-4">
                  {RESOURCES_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-blue-400/40 hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center justify-between text-sm font-semibold text-white group-hover:text-blue-300">
                        <span>{item.label}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5 text-zinc-500 group-hover:text-blue-300" />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Apple Glass Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-2xl border-t border-white/10 px-4 py-6"
          >
            <div className="mx-auto max-w-lg space-y-4">
              {/* Mobile Products Accordion */}
              <div className="glass-surface rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "products" ? null : "products")}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-semibold text-white"
                >
                  <span>{t.nav.products}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "products" ? "rotate-180 text-blue-400" : ""
                    }`}
                  />
                </button>
                {mobileSection === "products" && (
                  <div className="border-t border-white/10 p-3 space-y-2.5">
                    {STORE_PRODUCTS.map((prod) => (
                      <div
                        key={prod.slug}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <Link href={prod.route} className="flex items-center gap-3 min-w-0">
                          <img
                            src={prod.icon}
                            alt={prod.name}
                            className="h-10 w-10 shrink-0 rounded-lg border border-white/15 object-cover"
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-white truncate">
                              {prod.name}
                            </div>
                            <div className="font-mono-code text-[11px] text-blue-300 truncate">
                              {prod.storeId}
                            </div>
                          </div>
                        </Link>
                        {prod.storeUrl.startsWith("http") ? (
                          <a
                            href={prod.storeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 rounded-full border border-blue-400/40 bg-blue-600/25 px-3 py-1.5 text-[11px] font-medium text-blue-100"
                          >
                            Store ↗
                          </a>
                        ) : (
                          <Link
                            href={prod.route}
                            className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-zinc-200"
                          >
                            View
                          </Link>
                        )}
                      </div>
                    ))}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        href="/builder"
                        className="rounded-xl border border-blue-400/35 bg-blue-600/20 px-3 py-2 text-center text-xs font-medium text-blue-100"
                      >
                        {t.nav.builderLink}
                      </Link>
                      <Link
                        href="/download"
                        className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-center text-xs font-medium text-zinc-200"
                      >
                        {t.nav.downloadAll}
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Solutions Accordion */}
              <div className="glass-surface rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "solutions" ? null : "solutions")}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-semibold text-white"
                >
                  <span>{t.nav.solutions}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "solutions" ? "rotate-180 text-blue-400" : ""
                    }`}
                  />
                </button>
                {mobileSection === "solutions" && (
                  <div className="border-t border-white/10 p-3 grid grid-cols-1 gap-1.5">
                    {[...SOLUTIONS_WHO, ...SOLUTIONS_CASES].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-xl px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Resources Accordion */}
              <div className="glass-surface rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === "resources" ? null : "resources")}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-semibold text-white"
                >
                  <span>{t.nav.resources}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "resources" ? "rotate-180 text-blue-400" : ""
                    }`}
                  />
                </button>
                {mobileSection === "resources" && (
                  <div className="border-t border-white/10 p-3 grid grid-cols-2 gap-1.5">
                    {RESOURCES_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-xl px-3 py-2 text-sm text-zinc-200 hover:bg-white/5"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct Links */}
              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/pricing" className="glass-surface rounded-xl px-4 py-3 text-sm font-medium text-white text-center">
                  {t.nav.pricing}
                </Link>
                <Link href="/enterprise" className="glass-surface rounded-xl px-4 py-3 text-sm font-medium text-white text-center">
                  {t.nav.enterprise}
                </Link>
                <Link href="/security" className="glass-surface rounded-xl px-4 py-3 text-sm font-medium text-white text-center">
                  {t.nav.security}
                </Link>
                <Link href="/signin" className="glass-surface rounded-xl px-4 py-3 text-sm font-medium text-white text-center">
                  {t.nav.signIn}
                </Link>
              </div>

              {/* Mobile Quick Language Selector */}
              <div className="glass-surface rounded-2xl p-4">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <GlobeIcon className="h-3.5 w-3.5 text-blue-400" />
                  <span>Language ({locale.toUpperCase()})</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {SUPPORTED_LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => setLocale(loc.code)}
                      className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                        locale === loc.code
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 text-zinc-300 hover:bg-white/10"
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
