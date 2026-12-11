import type { Metadata } from "next";
import React from "react";
import { CookieSettingsClient } from "@/components/legal/CookieSettingsClient";

export const metadata: Metadata = {
  title: "Cookie Settings",
  description:
    "Manage essential browser storage and language preferences on deducia.com.",
};

export default function CookiesPage() {
  return <CookieSettingsClient />;
}
