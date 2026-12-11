import type { Metadata } from "next";
import React from "react";
import { EDITORIAL_PAGES } from "@/data/pagesContent";
import { EditorialPageLayout } from "@/components/layout/EditorialPageLayout";

const data = EDITORIAL_PAGES["solutions/white-label"];
export const metadata: Metadata = { title: "White-Label Infrastructure", description: data.subtitle };
export default function Page() {
  return <EditorialPageLayout data={data} />;
}
