import type { Metadata } from "next";
import React from "react";
import { SupportClient } from "@/components/support/SupportClient";

export const metadata: Metadata = {
  title: "Support Center",
  description:
    "Technical troubleshooting and direct engineering support for Deducia AI, DED Studio, Agent DED, and Deducia Builder.",
};

export default function SupportPage() {
  return <SupportClient />;
}
