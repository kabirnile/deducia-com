import type { Metadata } from "next";
import React from "react";
import { EDITORIAL_PAGES } from "@/data/pagesContent";
import { EditorialPageLayout } from "@/components/layout/EditorialPageLayout";

const data = EDITORIAL_PAGES.connectors;
export const metadata: Metadata = { title: "Connectors", description: data.subtitle };
export default function Page() {
  return <EditorialPageLayout data={data} />;
}
