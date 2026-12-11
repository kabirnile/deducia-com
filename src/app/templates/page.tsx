import type { Metadata } from "next";
import React from "react";
import { TemplatesGalleryClient } from "@/components/templates/TemplatesGalleryClient";

export const metadata: Metadata = {
  title: "Templates Gallery",
  description:
    "Pre-architected SaaS, Commerce, CRM, LMS, and native Windows MSIX templates for Deducia Autonomous Builder.",
};

export default function TemplatesPage() {
  return <TemplatesGalleryClient />;
}
