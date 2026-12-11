export type TargetRuntime = "web" | "windows-msix" | "white-label";

export interface GeneratedBlueprint {
  title: string;
  summary: string;
  target: TargetRuntime;
  stack: string[];
  directories: { path: string; purpose: string }[];
  commands: string[];
  securityChecklist: string[];
}

export function buildBlueprintFromPrompt(
  rawPrompt: string,
  target: TargetRuntime = "white-label"
): GeneratedBlueprint {
  const prompt = rawPrompt.trim() || "Autonomous white-label SaaS & Windows desktop suite";
  const lower = prompt.toLowerCase();

  const isCommerce =
    lower.includes("commerce") ||
    lower.includes("store") ||
    lower.includes("shop") ||
    lower.includes("checkout") ||
    lower.includes("upi");
  const isCrm = lower.includes("crm") || lower.includes("client") || lower.includes("sales");
  const isLms = lower.includes("lms") || lower.includes("course") || lower.includes("academy");
  const isDesktop =
    target === "windows-msix" ||
    lower.includes(".exe") ||
    lower.includes("msix") ||
    lower.includes("windows") ||
    lower.includes("desktop") ||
    lower.includes("gguf");

  const domainTag = isCommerce
    ? "Commerce & Payment Rail"
    : isCrm
      ? "Multi-Tenant CRM Engine"
      : isLms
        ? "Interactive Learning Platform"
        : isDesktop
          ? "Native Windows MSIX Suite"
          : "Full-Stack White-Label Platform";

  const stack = isDesktop
    ? ["Tauri v2 / Rust", "llama.cpp Vulkan", "Windows 11 MSIX", "SHA-256 Manifest", "Next.js Companion"]
    : [
        "Next.js App Router",
        "PostgreSQL + Drizzle",
        "Docker Compose",
        "Caddy Auto-TLS",
        isCommerce ? "UPI / Razorpay / Cashfree" : "Cloudflare Edge",
      ];

  const directories = isDesktop
    ? [
        { path: "src-tauri/src/main.rs", purpose: "Native Windows 11 host lifecycle & IPC bridge" },
        { path: "src-tauri/capabilities/default.json", purpose: "Strict Store-safe capability boundaries" },
        { path: "packages/runtime/vulkan-worker.ts", purpose: "Local hardware-accelerated inference worker" },
        { path: "packaging/msix/AppxManifest.xml", purpose: "Microsoft Partner Center 10-gate MSIX manifest" },
        { path: "scripts/verify-sha256.ps1", purpose: "Reproducible release signing & SHA256SUMS generator" },
      ]
    : [
        { path: "src/app/layout.tsx", purpose: "Tenant theme tokens, fonts & i18n shell" },
        { path: "src/app/api/health/route.ts", purpose: "Zero-downtime container & edge readiness probe" },
        { path: "src/db/schema.ts", purpose: "Row-isolated multi-tenant PostgreSQL schema" },
        { path: "infra/Caddyfile", purpose: "Automated wildcard custom-domain TLS termination" },
        { path: "infra/docker-compose.yml", purpose: "Self-hosted reproducible deployment orchestration" },
      ];

  const commands = isDesktop
    ? [
        "deducia init --target windows-msix --engine opencode",
        "cargo tauri build --target x86_64-pc-windows-msvc",
        "pwsh ./scripts/verify-sha256.ps1 -EmitUploadPackage",
      ]
    : [
        "deducia init --target white-label-stack --tls caddy",
        "docker compose up -d postgres app caddy",
        "deducia deploy --edge vercel --verify-routes",
      ];

  return {
    title: domainTag,
    summary: `Orchestration blueprint synthesized for: "${prompt}". Ready to connect directly to Deducia Core Engine & Agent DED runtime hooks.`,
    target,
    stack,
    directories,
    commands,
    securityChecklist: [
      "Zero external telemetry or covert data exfiltration",
      "Strict custom-domain TLS & security response headers",
      isDesktop
        ? "Microsoft Store Partner Center capability justification"
        : "Row-level tenant isolation & encrypted credential vault",
    ],
  };
}
