import type { Metadata } from "next";
import React from "react";
import { PricingClient } from "@/components/pricing/PricingClient";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Free local Windows desktop applications alongside Pro and White-Label Enterprise plans from Deducia, Inc.",
};

export default function PricingPage() {
  return <PricingClient />;
}
