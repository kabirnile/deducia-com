import type { Metadata } from "next";
import React, { Suspense } from "react";
import { BuilderStudioClient } from "@/components/builder/BuilderStudioClient";

export const metadata: Metadata = {
  title: "Deducia Autonomous Builder",
  description:
    "Interactive prompt-to-architecture workspace outputting full-stack white-label web applications and Windows 11 MSIX binaries.",
};

export default function BuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-sm text-[#6E6E73]">
          Initializing Deducia Builder Workspace...
        </div>
      }
    >
      <BuilderStudioClient />
    </Suspense>
  );
}
