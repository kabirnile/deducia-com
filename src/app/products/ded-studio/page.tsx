import type { Metadata } from "next";
import React from "react";
import { STORE_PRODUCTS } from "@/config/products";
import { ProductDetailView } from "@/components/products/ProductDetailView";

const product = STORE_PRODUCTS[1];

export const metadata: Metadata = {
  title: `${product.name} (${product.storeId})`,
  description: product.shortDesc,
};

const DED_STUDIO_HASHES = [
  {
    artifact: "DED-Studio-Setup-1.0.0-x64.exe",
    size: "222.89 MB (233,712,963 bytes)",
    sha256: "edc0a090f7fad297f43d4b4cfb6b6e40f966fee5e9f689e9a40a21197faa4ec5",
  },
  {
    artifact: "DED-Studio-1.0.0-x64.msix",
    size: "Signed MSIX Package",
    sha256: "5e4ead7d2928b05268c7826a61993edb191cc7d0b77b954eb6ff3d5788c99d04",
  },
  {
    artifact: "DED-Studio-1.0.0-x64.msixupload",
    size: "Microsoft Partner Center Bundle",
    sha256: "a7cecb258683a35c4481fb25bbbaac3050b79bf2f9d951fa7d9c87d2047f8b63",
  },
];

export default function DedStudioPage() {
  return <ProductDetailView product={product} sha256Hashes={DED_STUDIO_HASHES} />;
}
