import type { Metadata } from "next";
import React from "react";
import { STORE_PRODUCTS } from "@/config/products";
import { ProductDetailView } from "@/components/products/ProductDetailView";

const product = STORE_PRODUCTS[0];

export const metadata: Metadata = {
  title: `${product.name} (${product.storeId})`,
  description: product.shortDesc,
};

export default function DeduciaAiPage() {
  return <ProductDetailView product={product} />;
}
