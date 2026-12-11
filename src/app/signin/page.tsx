import type { Metadata } from "next";
import React from "react";
import { SignInClient } from "@/components/auth/SignInClient";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Access Deducia Builder Cloud & Enterprise Portal.",
};

export default function SignInPage() {
  return <SignInClient />;
}
