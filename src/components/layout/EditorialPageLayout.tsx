import React from "react";
import Link from "next/link";
import { CobaltWaveField } from "@/components/visuals/CobaltWaveField";
import { AppleBlurReveal } from "@/components/motion/AppleBlurReveal";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/DeduciaIcons";

export interface EditorialSection {
  eyebrow?: string;
  heading: string;
  body: string;
  bullets?: string[];
  codeBlock?: string;
}

export interface EditorialPageData {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  metrics: { value: string; label: string }[];
  sections: EditorialSection[];
  highlights: { title: string; detail: string }[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  relatedLinks: { label: string; href: string }[];
}

export function EditorialPageLayout({ data }: { data: EditorialPageData }) {
  return (
    <div className="bg-[#000000] pb-24">
      <section className="relative overflow-hidden border-b border-white/10 pt-20 pb-16">
        <CobaltWaveField variant="hero" className="absolute inset-0 h-full w-full opacity-80" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-code text-xs uppercase tracking-wider text-blue-200">
            {data.category}
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-white leading-[1.06]">
            {data.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-zinc-300">
            {data.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <GlassButton href={data.primaryCta.href} variant="cobalt" size="lg">
              <span>{data.primaryCta.label}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </GlassButton>
            <GlassButton href={data.secondaryCta.href} variant="frosted" size="lg">
              <span>{data.secondaryCta.label}</span>
            </GlassButton>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {data.metrics.map((m) => (
              <div key={m.label} className="glass-surface rounded-2xl p-5">
                <div className="font-display text-2xl font-semibold text-blue-300">{m.value}</div>
                <div className="mt-1 text-xs text-zinc-400">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        {data.sections.map((sec, idx) => (
          <AppleBlurReveal key={sec.heading} delay={idx * 0.05}>
            <div className="glass-surface-strong rounded-[28px] p-7 sm:p-9">
              {sec.eyebrow && (
                <div className="font-mono-code text-xs uppercase tracking-wider text-blue-300">
                  {sec.eyebrow}
                </div>
              )}
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                {sec.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">{sec.body}</p>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.codeBlock && (
                <pre className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-black/80 p-4 font-mono-code text-xs text-blue-200 leading-relaxed">
                  {sec.codeBlock}
                </pre>
              )}
            </div>
          </AppleBlurReveal>
        ))}

        {/* Highlights Grid */}
        <AppleBlurReveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {data.highlights.map((h) => (
              <div key={h.title} className="glass-surface rounded-3xl p-6">
                <h3 className="font-display text-lg font-semibold text-white">{h.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-400">{h.detail}</p>
              </div>
            ))}
          </div>
        </AppleBlurReveal>

        {/* Related Routes */}
        <div className="glass-surface rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Related Deducia Modules
          </span>
          <div className="flex flex-wrap gap-2.5">
            {data.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-blue-400/50 hover:text-white"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
