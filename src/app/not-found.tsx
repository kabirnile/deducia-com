import React from "react";
import { GlassButton } from "@/components/ui/GlassButton";
import { ArrowRightIcon } from "@/components/icons/DeduciaIcons";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-48px)] flex-col items-center justify-center bg-[#FFFFFF] px-4 text-center">
      <div className="max-w-md surface-studio rounded-[24px] p-8">
        <div className="font-mono-code text-[11.5px] uppercase tracking-widest text-[#0071E3]">
          HTTP 404 · Route Not Found
        </div>
        <h1 className="mt-2.5 font-display text-3xl font-semibold text-[#1D1D1F]">
          Page not found.
        </h1>
        <p className="mt-2.5 text-[14px] text-[#6E6E73]">
          The page you requested does not exist on deducia.com. Return home or explore our Microsoft Store software suite.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <GlassButton href="/" variant="dark" size="md">
            <span>Return Home</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </GlassButton>
          <GlassButton href="/products" variant="frosted" size="md">
            Browse Products
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
