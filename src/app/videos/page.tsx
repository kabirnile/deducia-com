import type { Metadata } from "next";
import React from "react";
import { VideosGalleryClient } from "@/components/videos/VideosGalleryClient";

export const metadata: Metadata = {
  title: "Showcase Videos",
  description:
    "Full-frame motion films across Deducia AI, DED Studio, Agent DED, and Deducia Autonomous Builder.",
};

export default function VideosPage() {
  return <VideosGalleryClient />;
}
