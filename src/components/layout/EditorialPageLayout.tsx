import React from "react";
import Link from "next/link";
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
    <div className="bg-[#F5F5F7] pb-20">
      <section className="border-b border-black/[0.08] bg-[#FFFFFF] pt-16 pb-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full bg-[#F5F5F7] px-3 py-1 font-mono-code text-[11.5px] uppercase tracking-wider text-[#0071E3]">
            {data.category}
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.08]">
            {data.title}
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#6E6E73]">
            {data.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <GlassButton href={data.primaryCta.href} variant="cobalt" size="lg">
              <span>{data.primaryCta.label}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </GlassButton>
            <GlassButton href={data.secondaryCta.href} variant="frosted" size="lg">
              <span>{data.secondaryCta.label}</span>
            </GlassButton>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {data.metrics.map((m) => (
              <div key={m.label} className="surface-studio rounded-2xl p-5">
                <div className="font-display text-xl font-semibold text-[#1D1D1F]">{m.value}</div>
                <div className="mt-1 text-[12px] text-[#6E6E73]">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 space-y-6">
        {data.sections.map((sec, idx) => (
          <AppleBlurReveal key={sec.heading} delay={idx * 0.04}>
            <div className="surface-white rounded-[22px] p-6 sm:p-8">
              {sec.eyebrow && (
                <div className="font-mono-code text-[11.5px] uppercase tracking-wider text-[#0071E3]">
                  {sec.eyebrow}
                </div>
              )}
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#1D1D1F]">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#6E6E73]">{sec.body}</p>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[13.5px] text-[#1D1D1F]">
                      <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.codeBlock && (
                <pre className="mt-4 overflow-x-auto rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-4 font-mono-code text-[12px] text-[#1D1D1F] leading-relaxed">
                  {sec.codeBlock}
                </pre>
              )}
            </div>
          </AppleBlurReveal>
        ))}

        {/* Highlights Grid */}
        <AppleBlurReveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {data.highlights.map((h) => (
              <div key={h.title} className="surface-white rounded-[20px] p-5">
                <h3 className="font-display text-[16px] font-semibold text-[#1D1D1F]">{h.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#6E6E73]">{h.detail}</p>
              </div>
            ))}
          </div>
        </AppleBlurReveal>

        {/* Related Routes */}
        <div className="surface-white rounded-[20px] p-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#86868B]">
            Related Deducia Modules
          </span>
          <div className="flex flex-wrap gap-2">
            {data.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] hover:bg-[#EBEBF0] hover:text-[#0071E3]"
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
