import type { Metadata } from "next";
import React from "react";
import { STORE_PRODUCTS } from "@/config/products";
import { ProductDetailView } from "@/components/products/ProductDetailView";

const product = STORE_PRODUCTS[2];

export const metadata: Metadata = {
  title: `${product.name} (${product.storeId})`,
  description: product.shortDesc,
};

const AGENT_DED_GATES = {
  title: "10-Gate Microsoft Store MSIX Certification Pipeline",
  items: [
    "Gate 01 — Deterministic OpenCode workspace isolation & AST validation",
    "Gate 02 — Windows 11 x64 native Rust/Tauri host lifecycle verification",
    "Gate 03 — Strict capability declarations & minimal permission scope",
    "Gate 04 — Code signing & publisher identity binding (Deducia, Inc.)",
    "Gate 05 — AppxManifest visual asset & high-DPI scale plate verification",
    "Gate 06 — Zero hidden telemetry & outbound endpoint transparency audit",
    "Gate 07 — Clean uninstall & zero-orphan registry/AppData validation",
    "Gate 08 — Windows App Certification Kit (WACK) structural pass",
    "Gate 09 — Unified Privacy Policy link alignment (deducia.com/privacy#agent-ded)",
    "Gate 10 — Signed .msixupload SHA-256 verification before submission",
  ],
};

export default function AgentDedPage() {
  return <ProductDetailView product={product} extraChecklist={AGENT_DED_GATES} />;
}
