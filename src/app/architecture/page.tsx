import type { Metadata } from "next";
import React from "react";
import { EDITORIAL_PAGES } from "@/data/pagesContent";
import { EditorialPageLayout } from "@/components/layout/EditorialPageLayout";

const data = EDITORIAL_PAGES.architecture;
export const metadata: Metadata = { title: "Architecture", description: data.subtitle };
export default function Page() {
  return <EditorialPageLayout data={data} />;
}
