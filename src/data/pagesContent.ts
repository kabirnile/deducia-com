import { EditorialPageData } from "@/components/layout/EditorialPageLayout";

export const EDITORIAL_PAGES: Record<string, EditorialPageData> = {
  "solutions/developers": {
    slug: "solutions/developers",
    category: "Solutions · Who It Is For",
    title: "Built for developers who refuse cloud lock-in.",
    subtitle:
      "Run private open-weights models locally in Deducia AI, automate repository refactors inside Agent DED, and export crisp product walkthroughs with DED Studio.",
    metrics: [
      { value: "Vulkan + CPU", label: "Hardware llama.cpp Execution" },
      { value: "OpenCode", label: "Local Autonomous Editing" },
      { value: "0 Telemetry", label: "Source Code Stays Local" },
    ],
    sections: [
      {
        eyebrow: "LOCAL WORKFLOWS",
        heading: "Private AI inference & coding loops right on Windows 11",
        body: "Stop pasting proprietary repository trees into shared web tabs. Deducia AI (9MVZZMK8XM7M) runs local .gguf weights alongside optional BYOK cloud endpoints, while Agent DED (27103DeduciaInc.AgentDED) executes verifiable build and lint pipelines directly inside your chosen local folder.",
        bullets: [
          "Native Vulkan GPU acceleration on AMD Radeon, NVIDIA GeForce/RTX, and Intel Arc",
          "Multi-file AST inspection, TypeScript checking, and automated build gate verification",
          "Cryptographically auditable SHA256SUMS.txt GitHub Releases",
        ],
      },
      {
        eyebrow: "INFRASTRUCTURE TARGETS",
        heading: "Ship full-stack web apps or signed Windows MSIX packages",
        body: "Use Deducia Builder to scaffold Next.js + PostgreSQL + Docker + Caddy Auto-TLS architectures or native Tauri/Rust MSIX packages from a single specification.",
        codeBlock:
          "deducia init --target windows-msix --engine opencode\nGet-FileHash .\\DED-Studio-Setup-1.0.0-x64.exe -Algorithm SHA256",
      },
    ],
    highlights: [
      { title: "Deducia AI Studio", detail: "Offline .gguf inference + BYOK hybrid routing." },
      { title: "Agent DED Runtime", detail: "Deterministic OpenCode workstation orchestration." },
      { title: "GitHub Integration", detail: "Clean releases synced with Microsoft Store pipelines." },
    ],
    primaryCta: { label: "Explore Agent DED", href: "/products/agent-ded" },
    secondaryCta: { label: "Read Documentation", href: "/docs" },
    relatedLinks: [
      { label: "Deducia AI", href: "/products/deducia-ai" },
      { label: "Local AI Workspaces", href: "/solutions/local-ai" },
      { label: "Architecture Blueprint", href: "/architecture" },
    ],
  },
  "solutions/enterprise": {
    slug: "solutions/enterprise",
    category: "Solutions · Enterprise",
    title: "Sovereign desktop & multi-tenant infrastructure at scale.",
    subtitle:
      "Deploy verified Microsoft Store MSIX software across corporate fleets with zero covert exfiltration, air-gapped LLM execution, and strict privacy compliance.",
    metrics: [
      { value: "10-Gate", label: "MSIX Release Integrity" },
      { value: "Air-Gapped", label: "Offline .gguf Mode" },
      { value: "Unified Policy", label: "DPDP, GDPR & CCPA Ready" },
    ],
    sections: [
      {
        eyebrow: "COMPLIANCE & GOVERNANCE",
        heading: "Transparent Windows capabilities built for IT security audits",
        body: "Every Windows product published by Deducia, Inc. maps directly to our unified Privacy Policy at deducia.com/privacy, providing explicit capability rationale for runFullTrust, local Vulkan compute, and scoped project directories.",
        bullets: [
          "Zero behavioral analytics, zero third-party ad SDKs, and zero background uploaders",
          "Clean MSIX installation and uninstall footprints for Intune and Winget fleets",
          "Dedicated enterprise white-label deployments with isolated PostgreSQL tenants",
        ],
      },
    ],
    highlights: [
      { title: "Air-Gapped Inference", detail: "Run private compliance workloads offline via Deducia AI." },
      { title: "MSIX Fleet Deployment", detail: "Predictable Store IDs and cryptographically verified installers." },
      { title: "Direct Engineering SLA", detail: "Work directly with Deducia founder leadership." },
    ],
    primaryCta: { label: "View Enterprise Program", href: "/enterprise" },
    secondaryCta: { label: "Security & Trust Center", href: "/security" },
    relatedLinks: [
      { label: "Unified Privacy Policy", href: "/privacy" },
      { label: "White-Label Stack", href: "/solutions/white-label" },
      { label: "Contact Deducia", href: "/contact" },
    ],
  },
  "solutions/creators": {
    slug: "solutions/creators",
    category: "Solutions · Creators",
    title: "Turn raw software demos into cinema-grade launch films.",
    subtitle:
      "DED Studio gives product creators, educators, and indie founders automatic smooth zooms, physics-smoothed cursor animations, and watermark-free 4K 60fps exports—completely free.",
    metrics: [
      { value: "4K 60fps", label: "Watermark-Free Export" },
      { value: "Auto Zoom", label: "Zero Manual Keyframing" },
      { value: "9P8V09H9G2SJ", label: "Microsoft Store Verified" },
    ],
    sections: [
      {
        eyebrow: "DED STUDIO ENGINE",
        heading: "Frameless product storytelling without bloated editors",
        body: "Record full displays or individual application windows with Windows Graphics Capture, add an auto-resizing webcam bubble, apply studio framing in 16:9, 9:16, 1:1, or 4:3 ratios, and save portable .deducia project timelines on your local disk.",
        bullets: [
          "Silky cursor path smoothing and subtle click highlight ripples",
          "Separate microphone and WASAPI system loopback audio tracks",
          "Zero forced account logins and zero cloud rendering queues",
        ],
      },
    ],
    highlights: [
      { title: "Dynamic Webcam Bubble", detail: "Automatically shifts and scales so UI stays clear." },
      { title: "Studio Wallpapers", detail: "Curated obsidian, cobalt, and subtle shadow framing." },
      { title: "Portable Projects", detail: "Reopen and re-cut .deducia timelines non-destructively." },
    ],
    primaryCta: { label: "Explore DED Studio", href: "/products/ded-studio" },
    secondaryCta: { label: "Get on Microsoft Store", href: "/download" },
    relatedLinks: [
      { label: "Screen Production", href: "/solutions/screen-studio" },
      { label: "Showcase Videos", href: "/videos" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  "solutions/founders": {
    slug: "solutions/founders",
    category: "Solutions · Founders",
    title: "Go from natural-language concept to shipped product & demo.",
    subtitle:
      "Combine Deducia Autonomous Builder for white-label cloud stacks, Agent DED for local coding velocity, and DED Studio for investor-ready launch films.",
    metrics: [
      { value: "1 Platform", label: "Build, Ship & Record" },
      { value: "UPI + Global", label: "Regional Payment Rails" },
      { value: "100% Owned", label: "Your Code, Your Domain" },
    ],
    sections: [
      {
        eyebrow: "FOUNDER VELOCITY",
        heading: "Eliminate fragmented tool chains and vendor lock-in",
        body: "Founders shouldn't juggle five disconnected platforms just to launch a software business. Prototype full-stack SaaS, CRM, or e-commerce blueprints in Deducia Builder, run local models privately in Deducia AI, and publish clean Store-grade Windows companions.",
      },
    ],
    highlights: [
      { title: "Custom Domain Auto-TLS", detail: "White-label tenant portals ready via Caddy & Docker." },
      { title: "Regional Checkout Ready", detail: "UPI Intent, Razorpay, and Cashfree integration blueprints." },
      { title: "Zero-Cost Demo Suite", detail: "Launch films crafted free in DED Studio." },
    ],
    primaryCta: { label: "Launch Deducia Builder", href: "/builder" },
    secondaryCta: { label: "Browse Templates", href: "/templates" },
    relatedLinks: [
      { label: "White-Label Infrastructure", href: "/solutions/white-label" },
      { label: "About Deducia Inc.", href: "/about" },
      { label: "Partner Program", href: "/partners" },
    ],
  },
  "solutions/teams": {
    slug: "solutions/teams",
    category: "Solutions · Engineering Teams",
    title: "Consistent Windows tooling and reproducible stacks for every engineer.",
    subtitle:
      "Standardize private AI assistance, asynchronous technical walkthroughs, and local autonomous execution across distributed engineering organizations.",
    metrics: [
      { value: "MSIX + EXE", label: "Predictable Rollouts" },
      { value: "SHA-256", label: "Reproducible Verification" },
      { value: "Docker + Next", label: "Unified Cloud Target" },
    ],
    sections: [
      {
        eyebrow: "TEAM ALIGNMENT",
        heading: "Private code assistants paired with instant walkthrough recordings",
        body: "Replace lengthy status calls with 90-second 4K DED Studio recordings while keeping engineering prompts inside Deducia AI and Agent DED with deterministic repository rules.",
      },
    ],
    highlights: [
      { title: "Standardized Templates", detail: "Start every internal tool from vetted team blueprints." },
      { title: "BYOK Cost Governance", detail: "Combine zero-cost local models with centralized API keys." },
      { title: "10 Interface Languages", detail: "Collaborate smoothly across global teams including RTL Arabic." },
    ],
    primaryCta: { label: "View Team Pricing", href: "/pricing" },
    secondaryCta: { label: "Download Windows Suite", href: "/download" },
    relatedLinks: [
      { label: "For Developers", href: "/solutions/developers" },
      { label: "Connectors", href: "/connectors" },
      { label: "Support Center", href: "/support" },
    ],
  },
  "solutions/ai-builder": {
    slug: "solutions/ai-builder",
    category: "Solutions · Use Cases",
    title: "AI App Builder engineered for self-hosted & desktop sovereignty.",
    subtitle:
      "Transform product briefs into clean Next.js + PostgreSQL codebases, Docker Compose bundles, and Tauri Windows MSIX deliverables without black-box hosting traps.",
    metrics: [
      { value: "3 Runtimes", label: "Web · MSIX · White-Label" },
      { value: "Clean Code", label: "TypeScript & Rust Output" },
      { value: "Zero Lock-In", label: "Deploy Anywhere" },
    ],
    sections: [
      {
        eyebrow: "AUTONOMOUS SYNTHESIS",
        heading: "Architecture-first code generation",
        body: "Instead of throwing unmaintainable single-file demos over the wall, Deducia Builder separates tenant routing, Caddy TLS ingress, database schemas, and Windows capability manifests cleanly.",
      },
    ],
    highlights: [
      { title: "Interactive Prompt Studio", detail: "Inspect file trees and CLI plans before deploying." },
      { title: "Template Pre-Loading", detail: "Launch SaaS, CRM, LMS, and desktop starters in one click." },
      { title: "Agent DED Hook", detail: "Designed for seamless handoff into local Agent DED workflows." },
    ],
    primaryCta: { label: "Open Deducia Builder", href: "/builder" },
    secondaryCta: { label: "View Templates", href: "/templates" },
    relatedLinks: [
      { label: "Architecture", href: "/architecture" },
      { label: "Agent DED", href: "/products/agent-ded" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  "solutions/local-ai": {
    slug: "solutions/local-ai",
    category: "Solutions · Use Cases",
    title: "Local-First Private AI Workspaces on Windows.",
    subtitle:
      "Harness Vulkan GPU acceleration and quantized .gguf weights inside Deducia AI to keep sensitive prompts, contracts, and source code 100% offline.",
    metrics: [
      { value: "llama.cpp", label: "Native Vulkan & CPU" },
      { value: ".gguf", label: "Open-Weights Standard" },
      { value: "BYOK", label: "Optional Cloud Providers" },
    ],
    sections: [
      {
        eyebrow: "PRIVATE SILICON EXECUTION",
        heading: "Zero cloud round-trips, zero rate limits, zero prompt training",
        body: "Deducia AI brings desktop-native local inference to Windows 10 and Windows 11. Switch smoothly between fully offline open-weights models and user-supplied API keys for OpenAI, Google Gemini, Anthropic Claude, Groq, or OpenRouter.",
      },
    ],
    highlights: [
      { title: "Hardware Agnostic", detail: "Runs smoothly across Vulkan GPUs and multi-core CPUs." },
      { title: "Local Vector Search", detail: "Index workspace docs strictly on your SSD." },
      { title: "Store Certified", detail: "Verified on Microsoft Store under ID 9MVZZMK8XM7M." },
    ],
    primaryCta: { label: "Explore Deducia AI", href: "/products/deducia-ai" },
    secondaryCta: { label: "Privacy Disclosure", href: "/privacy#deducia-ai" },
    relatedLinks: [
      { label: "Download Center", href: "/download" },
      { label: "Documentation", href: "/docs" },
      { label: "Security", href: "/security" },
    ],
  },
  "solutions/screen-studio": {
    slug: "solutions/screen-studio",
    category: "Solutions · Use Cases",
    title: "Desktop Screen Production & Product Walkthrough Engineering.",
    subtitle:
      "Capture crisp Windows interfaces, smooth mouse trajectories, and studio-balanced audio inside DED Studio—without watermarks or subscriptions.",
    metrics: [
      { value: "Windows 10/11", label: "Graphics Capture API" },
      { value: "4 Formats", label: "16:9 · 9:16 · 1:1 · 4:3" },
      { value: ".deducia", label: "Portable Project Saves" },
    ],
    sections: [
      {
        eyebrow: "PRODUCTION PIPELINE",
        heading: "Automatic framing that elevates every demo",
        body: "DED Studio turns raw developer captures into sleek launch films automatically—complete with click ripples, smooth spring-interpolated camera pans, dynamic webcam resizing, and dual-track WASAPI audio.",
      },
    ],
    highlights: [
      { title: "Zero Watermarks", detail: "Export clean 4K 60fps MP4 or GIF deliverables free." },
      { title: "SHA-256 Verified", detail: "Audit standalone installers directly against GitHub checksums." },
      { title: "100% Local Files", detail: "No raw recordings ever leave your workstation." },
    ],
    primaryCta: { label: "Explore DED Studio", href: "/products/ded-studio" },
    secondaryCta: { label: "Showcase Videos", href: "/videos" },
    relatedLinks: [
      { label: "For Creators", href: "/solutions/creators" },
      { label: "Download Center", href: "/download" },
      { label: "Privacy Policy", href: "/privacy#ded-studio" },
    ],
  },
  "solutions/white-label": {
    slug: "solutions/white-label",
    category: "Solutions · Use Cases",
    title: "White-Label SaaS & Windows Binary Infrastructure.",
    subtitle:
      "Ship sovereign customer-branded web platforms and signed desktop applications backed by Docker, Caddy Auto-TLS, PostgreSQL, Cloudflare, and regional payment rails.",
    metrics: [
      { value: "Auto-TLS", label: "Wildcard Custom Domains" },
      { value: "PostgreSQL", label: "Multi-Tenant Isolation" },
      { value: "MSIX + Web", label: "Dual Delivery Target" },
    ],
    sections: [
      {
        eyebrow: "SOVEREIGN MULTI-TENANCY",
        heading: "Own your distribution, domains, and billing rails",
        body: "Deducia's white-label stack empowers software agencies and platform founders to spin up branded tenant environments under custom client domains while retaining full source and container portability.",
      },
    ],
    highlights: [
      { title: "Caddy Ingress", detail: "Automated SSL certificates for every custom domain." },
      { title: "Payment Connectors", detail: "Native support for UPI Intent, Razorpay, Cashfree, and global gateways." },
      { title: "Desktop Companions", detail: "Bundle branded Windows installers via MSIX pipelines." },
    ],
    primaryCta: { label: "Try Builder Studio", href: "/builder" },
    secondaryCta: { label: "Partner Program", href: "/partners" },
    relatedLinks: [
      { label: "Architecture", href: "/architecture" },
      { label: "Connectors", href: "/connectors" },
      { label: "Enterprise", href: "/enterprise" },
    ],
  },
  docs: {
    slug: "docs",
    category: "Resources · Documentation",
    title: "Deducia Documentation Hub.",
    subtitle:
      "Technical guides for installing Microsoft Store builds, running offline Vulkan .gguf models, verifying SHA-256 checksums, and deploying white-label containers.",
    metrics: [
      { value: "3 Apps", label: "Windows 10/11 Docs" },
      { value: "SHA-256", label: "Checksum Guides" },
      { value: "Caddy + Docker", label: "Deployment Reference" },
    ],
    sections: [
      {
        eyebrow: "01 · INSTALLING & VERIFYING WINDOWS BUILDS",
        heading: "Microsoft Store vs. Verified Standalone Releases",
        body: "For automatic background updates, install Deducia AI (9MVZZMK8XM7M) and DED Studio (9P8V09H9G2SJ) directly from the Microsoft Store. For air-gapped or enterprise staging, download signed releases from GitHub and verify SHA-256 checksums in PowerShell:",
        codeBlock:
          "Get-FileHash .\\DED-Studio-Setup-1.0.0-x64.exe -Algorithm SHA256\n# Match against https://github.com/kabirnile/ded-studio/releases/latest/download/SHA256SUMS.txt",
      },
      {
        eyebrow: "02 · VULKAN GPU & .GGUF MODEL SETUP IN DEDUCIA AI",
        heading: "Configuring local hardware acceleration",
        body: "Place quantized .gguf model files into your chosen local models folder and toggle Vulkan backend acceleration inside Deducia AI settings. For hybrid workloads, optionally supply API keys for OpenAI, Google Gemini, Anthropic Claude, Groq, or OpenRouter—stored solely on your machine.",
      },
    ],
    highlights: [
      { title: "MSIX Packaging Guide", detail: "How Agent DED passes Deducia's 10-gate Store review." },
      { title: ".deducia Project Schema", detail: "Non-destructive zoom and audio track layout in DED Studio." },
      { title: "Privacy & Capabilities", detail: "Full breakdown of runFullTrust scopes at /privacy." },
    ],
    primaryCta: { label: "Explore Architecture", href: "/architecture" },
    secondaryCta: { label: "Open Download Center", href: "/download" },
    relatedLinks: [
      { label: "Security & Trust", href: "/security" },
      { label: "Support Center", href: "/support" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  architecture: {
    slug: "architecture",
    category: "Resources · Architecture",
    title: "The Deducia Sovereign Architecture Blueprint.",
    subtitle:
      "How native Rust/Tauri Windows executables, Vulkan llama.cpp workers, OpenCode agents, Docker containers, and Caddy Auto-TLS converge into one coherent platform.",
    metrics: [
      { value: "Rust + Web", label: "Zero-Bloat Desktop Shells" },
      { value: "Edge + Docker", label: "Hybrid Cloud Targets" },
      { value: "60 FPS UI", label: "GPU-Composited Motion" },
    ],
    sections: [
      {
        eyebrow: "DESKTOP CORE",
        heading: "Native Windows Graphics, Audio & Compute Pipelines",
        body: "Browser sandboxes cannot tap Vulkan compute buffers, low-overhead Windows Graphics Capture, WASAPI loopback audio, or local filesystem compilers cleanly. Deducia pairs lean native Rust/C++ backends with clean local interfaces for instant startup and minimal memory overhead.",
      },
      {
        eyebrow: "CLOUD & WHITE-LABEL FABRIC",
        heading: "Containerized Multi-Tenant Orchestration",
        body: "On the server side, Deducia Builder provisions stateless Next.js App Router applications connected to PostgreSQL databases, fronted by Cloudflare/Vercel Edge or self-hosted Docker + Caddy Auto-TLS for instant custom-domain SSL.",
      },
    ],
    highlights: [
      { title: "10-Gate MSIX Track", detail: "Reproducible signing & capability audits before release." },
      { title: "Modular Engine Hook", detail: "Clean contract bridging UI prompts to Agent DED." },
      { title: "10-Locale RTL Support", detail: "Instant client-side localization including Arabic RTL." },
    ],
    primaryCta: { label: "Try Deducia Builder", href: "/builder" },
    secondaryCta: { label: "Explore Connectors", href: "/connectors" },
    relatedLinks: [
      { label: "Documentation", href: "/docs" },
      { label: "Security", href: "/security" },
      { label: "Agent DED", href: "/products/agent-ded" },
    ],
  },
  connectors: {
    slug: "connectors",
    category: "Resources · Connectors",
    title: "Connectors, Runtimes & Regional Payment Rails.",
    subtitle:
      "Integrate seamlessly across local inference backends, BYOK frontier model endpoints, container hosts, version control, and Indian + global checkout systems.",
    metrics: [
      { value: "5 BYOK APIs", label: "OpenAI · Gemini · Claude · Groq · OpenRouter" },
      { value: "3 Gateways", label: "UPI Intent · Razorpay · Cashfree" },
      { value: "4 Infra Hosts", label: "Docker · Caddy · Cloudflare · Vercel" },
    ],
    sections: [
      {
        eyebrow: "AI & COMPUTE CONNECTORS",
        heading: "Local llama.cpp + Bring-Your-Own-Key Cloud Providers",
        body: "Switch effortlessly between offline .gguf weights executed via Vulkan/CPU and user-supplied API keys across OpenAI, Google Gemini, Anthropic Claude, Groq, and OpenRouter inside Deducia AI and Agent DED.",
      },
      {
        eyebrow: "DEPLOYMENT & COMMERCE",
        heading: "Container Orchestration & Global/Indian Checkout",
        body: "Builder blueprints connect cleanly to GitHub repositories, PostgreSQL instances, Docker + Caddy wildcard TLS routers, Cloudflare Edge, Vercel, and verified UPI Intent / Razorpay / Cashfree billing adapters.",
      },
    ],
    highlights: [
      { title: "GitHub Releases", detail: "Automated artifact publishing & SHA256SUMS.txt manifests." },
      { title: "Microsoft Store", detail: "Direct Partner Center MSIX distribution channels." },
      { title: "Zero Vendor Traps", detail: "Export clean standard TypeScript & Docker configurations." },
    ],
    primaryCta: { label: "Launch Builder", href: "/builder" },
    secondaryCta: { label: "View Templates", href: "/templates" },
    relatedLinks: [
      { label: "Deducia AI", href: "/products/deducia-ai" },
      { label: "White-Label", href: "/solutions/white-label" },
      { label: "Architecture", href: "/architecture" },
    ],
  },
  changelog: {
    slug: "changelog",
    category: "Resources · Release Log",
    title: "Deducia Product & Platform Changelog.",
    subtitle:
      "Every milestone shipped across Deducia AI, DED Studio, Agent DED, and the 2026 Deducia Web Platform.",
    metrics: [
      { value: "v1.0.0", label: "DED Studio Verified" },
      { value: "Store Live", label: "Deducia AI & DED Studio" },
      { value: "2026 Platform", label: "35+ Routes · 10 Locales" },
    ],
    sections: [
      {
        eyebrow: "DECEMBER 2026 · PLATFORM LAUNCH",
        heading: "Deducia Web Platform 2026 — Liquid Glass & Prompt Builder",
        body: "Launched the completely rebuilt solid-black & animated cobalt wave platform at deducia.com featuring live 10-language switching (including Arabic RTL), unified Microsoft Store privacy compliance, interactive Blueprint Builder, and full-frame showcase reels.",
      },
      {
        eyebrow: "DED STUDIO v1.0.0 · MICROSOFT STORE & GITHUB",
        heading: "Watermark-Free 4K 60fps Capture & SHA256SUMS.txt Verification",
        body: "Released DED Studio (9P8V09H9G2SJ) with Automatic Smooth Zoom, Silky Cursor Animation, Dynamic Webcam Bubble, .deducia non-destructive projects, and cryptographically signed GitHub v1.0.0 setup and MSIX packages.",
      },
      {
        eyebrow: "DEDUCIA AI · MICROSOFT STORE (9MVZZMK8XM7M)",
        heading: "Native Vulkan + CPU llama.cpp & BYOK Hybrid Studio",
        body: "Shipped offline .gguf execution alongside optional BYOK routing for OpenAI, Gemini, Claude, Groq, and OpenRouter with zero telemetry.",
      },
      {
        eyebrow: "AGENT DED · 27103DeduciaInc.AgentDED",
        heading: "10-Gate Microsoft Store MSIX Certification Architecture",
        body: "Engineered local OpenCode workstation orchestration wrapped inside a strict 10-gate MSIX certification pipeline.",
      },
    ],
    highlights: [
      { title: "Auditable Releases", detail: "Every major binary paired with SHA-256 verification." },
      { title: "Zero-Downtime Edge", detail: "Deployed via immutable caching headers on Vercel." },
      { title: "Continuous Store Sync", detail: "Aligned directly with Microsoft Partner Center metadata." },
    ],
    primaryCta: { label: "Download Latest Builds", href: "/download" },
    secondaryCta: { label: "System Status", href: "/status" },
    relatedLinks: [
      { label: "Deducia AI", href: "/products/deducia-ai" },
      { label: "DED Studio", href: "/products/ded-studio" },
      { label: "Agent DED", href: "/products/agent-ded" },
    ],
  },
  status: {
    slug: "status",
    category: "Resources · System Status",
    title: "System, Store Listing & CDN Operational Status.",
    subtitle:
      "Real-time operational posture across Deducia Inc.'s Microsoft Store channels, GitHub Releases, showcase media CDN, and web edge infrastructure.",
    metrics: [
      { value: "Operational", label: "deducia.com Web & Edge" },
      { value: "Verified", label: "9MVZZMK8XM7M & 9P8V09H9G2SJ" },
      { value: "Certification", label: "Agent DED MSIX Track" },
    ],
    sections: [
      {
        eyebrow: "DISTRIBUTION CHANNELS",
        heading: "All Primary Store & Download Endpoints Active",
        body: "Both flagship Microsoft Store listings—Deducia AI (9MVZZMK8XM7M) and DED Studio (9P8V09H9G2SJ)—alongside dedstudio.deducia.com and GitHub Releases v1.0.0 SHA256SUMS.txt are fully live and verified.",
        bullets: [
          "Deducia AI (Microsoft Store 9MVZZMK8XM7M): Operational — Public listing & assets active",
          "DED Studio (Microsoft Store 9P8V09H9G2SJ): Operational — Store + GitHub v1.0.0 active",
          "Agent DED (27103DeduciaInc.AgentDED): Certification Track — 10-Gate MSIX pipeline active",
          "deducia.com Edge & 10-Locale Shell: Operational — 100% static/SSR routes verified",
        ],
      },
    ],
    highlights: [
      { title: "Zero Incidents", detail: "All public Store links and SHA-256 mirrors verified." },
      { title: "Local Resilience", detail: "Desktop apps continue operating 100% offline regardless of cloud status." },
      { title: "Direct Escalation", detail: "Report availability anomalies directly to kabirnile@gmail.com." },
    ],
    primaryCta: { label: "Open Download Center", href: "/download" },
    secondaryCta: { label: "Contact Support", href: "/support" },
    relatedLinks: [
      { label: "Changelog", href: "/changelog" },
      { label: "Security & Trust", href: "/security" },
      { label: "Products Overview", href: "/products" },
    ],
  },
  security: {
    slug: "security",
    category: "Trust · Security",
    title: "Zero-Telemetry Engineering & Cryptographic Verification.",
    subtitle:
      "Security is not an afterthought at Deducia, Inc. Every desktop app keeps user models, recordings, and code local by default while publishing transparent capability disclosures.",
    metrics: [
      { value: "SHA-256", label: "Signed & Hashed Binaries" },
      { value: "0 Trackers", label: "No Ad or Analytics SDKs" },
      { value: "TLS 1.3", label: "Auto-TLS & Hardened Headers" },
    ],
    sections: [
      {
        eyebrow: "DESKTOP BINARY INTEGRITY",
        heading: "Verifiable releases and strict Windows capability boundaries",
        body: "Standalone executables published on GitHub carry matching SHA256SUMS.txt files, while Microsoft Store MSIX packages undergo Microsoft signature validation. Our unified Privacy Policy explains every requested runFullTrust hardware/file capability clearly.",
        bullets: [
          "No covert data harvesting, background upload daemons, or silent updaters",
          "Strict local-first storage for Deducia AI .gguf weights, DED Studio captures, and Agent DED codebases",
          "Hardened HTTP security headers (nosniff, SAMEORIGIN, strict-origin-when-cross-origin) across deducia.com",
        ],
      },
      {
        eyebrow: "COORDINATED DISCLOSURE",
        heading: "Report a security finding directly to engineering",
        body: "If you discover a potential vulnerability in any Deducia desktop application or web service, email kabirnile@gmail.com with steps to reproduce. We acknowledge all legitimate security reports promptly.",
      },
    ],
    highlights: [
      { title: "Unified Privacy Policy", detail: "Single certification-ready policy covering every Store app." },
      { title: "User-Controlled Keys", detail: "BYOK API keys stay strictly inside local device storage." },
      { title: "Clean Uninstall", detail: "MSIX containers isolate runtime state cleanly." },
    ],
    primaryCta: { label: "Read Unified Privacy Policy", href: "/privacy" },
    secondaryCta: { label: "Verify Releases", href: "/download" },
    relatedLinks: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Agent DED 10-Gate", href: "/products/agent-ded" },
      { label: "Contact Security", href: "/contact" },
    ],
  },
  about: {
    slug: "about",
    category: "Company · Manifesto",
    title: "Software should belong to the person running it.",
    subtitle:
      "Founded by Kabir Hussain across Aligarh & New Delhi, Deducia, Inc. builds high-craft native Windows AI software and sovereign autonomous infrastructure.",
    metrics: [
      { value: "Kabir Hussain", label: "Founder & Chief Executive Officer" },
      { value: "Aligarh & New Delhi", label: "Engineering & Operations Hubs" },
      { value: "3 Windows Apps", label: "Deducia AI · DED Studio · Agent DED" },
    ],
    sections: [
      {
        eyebrow: "OUR PHILOSOPHY",
        heading: "Apple-grade craft meets open-weights & Windows sovereignty",
        body: "Modern software pushed users into browser tabs gated by recurring cloud rents, opaque telemetry, and watermarks. Deducia flips that model: compute belongs on your silicon, creative recordings belong on your disk, and white-label cloud apps belong under your own custom domain.",
      },
      {
        eyebrow: "LEADERSHIP",
        heading: "Founded and engineered with uncompromising product discipline",
        body: "Under Kabir Hussain's leadership, Deducia, Inc. ships both Microsoft Store desktop software—Deducia AI (9MVZZMK8XM7M), DED Studio (9P8V09H9G2SJ), and Agent DED (27103DeduciaInc.AgentDED)—and next-generation autonomous software creation tooling.",
      },
    ],
    highlights: [
      { title: "Zero-Bloat Craft", detail: "Obsidian clarity, native GPU paths, and fluid 60 FPS motion." },
      { title: "Global Reach", detail: "Designed in India for builders across 10 languages worldwide." },
      { title: "Verifiable Trust", detail: "Open checksums, honest privacy guarantees, zero hype." },
    ],
    primaryCta: { label: "Explore Store Suite", href: "/products" },
    secondaryCta: { label: "Contact Kabir & Team", href: "/contact" },
    relatedLinks: [
      { label: "Enterprise", href: "/enterprise" },
      { label: "Partner Program", href: "/partners" },
      { label: "GitHub Profile", href: "/community" },
    ],
  },
  enterprise: {
    slug: "enterprise",
    category: "Company · Enterprise",
    title: "Enterprise licensing, custom MSIX fleets & white-label clouds.",
    subtitle:
      "Partner directly with Deducia, Inc. to deploy private offline AI workstations, standardized screen-recording toolchains, and bespoke white-label app factories.",
    metrics: [
      { value: "Air-Gapped", label: "Zero Outbound Telemetry" },
      { value: "Custom Brand", label: "White-Label Builder Engine" },
      { value: "Direct SLA", label: "Founder Engineering Channel" },
    ],
    sections: [
      {
        eyebrow: "ENTERPRISE CAPABILITIES",
        heading: "Tailored rollouts for regulated industries & software agencies",
        body: "Whether equipping 500 Windows engineering workstations with air-gapped Deducia AI + Agent DED or launching a white-label multi-tenant SaaS builder under your agency domain, Deducia provides custom packaging, compliance artifacts, and direct technical onboarding.",
        bullets: [
          "Private Windows MSIX deployment kits with explicit Intune / Winget manifests",
          "Custom Caddy Auto-TLS multi-tenant Docker clusters and PostgreSQL isolation",
          "Unified privacy and capability audit documentation ready for security review",
        ],
      },
    ],
    highlights: [
      { title: "White-Label Engine", detail: "Brand every portal, domain, and desktop deliverable as your own." },
      { title: "Private Model Governance", detail: "Lock Deducia AI strictly to approved internal .gguf weights." },
      { title: "Direct Engineering Access", detail: "Reach kabirnile@gmail.com for architectural scoping." },
    ],
    primaryCta: { label: "Schedule Engineering Briefing", href: "/contact" },
    secondaryCta: { label: "Review Security Posture", href: "/security" },
    relatedLinks: [
      { label: "For Enterprises", href: "/solutions/enterprise" },
      { label: "White-Label Stack", href: "/solutions/white-label" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  partners: {
    slug: "partners",
    category: "Company · Partners",
    title: "Agency, Reseller & White-Label Partner Program.",
    subtitle:
      "Build recurring SaaS & custom software businesses powered by Deducia's white-label infrastructure, regional billing rails, and verified Windows desktop stack.",
    metrics: [
      { value: "Custom Domain", label: "100% Agency Branded" },
      { value: "UPI + Global", label: "Built-In Checkout Blueprints" },
      { value: "Co-Engineering", label: "Direct Architecture Support" },
    ],
    sections: [
      {
        eyebrow: "PARTNER ADVANTAGE",
        heading: "Deliver client portals and native Windows companions faster",
        body: "Digital agencies and technology consultancies use Deducia Builder templates and white-label infrastructure to launch client CRMs, learning portals, e-commerce stacks, and Windows utilities without rebuilding boilerplate from scratch.",
      },
    ],
    highlights: [
      { title: "Full Brand Control", detail: "Your logo, custom domain, and TLS certificates everywhere." },
      { title: "Self-Hostable Code", detail: "Deploy onto client servers or managed edge clouds cleanly." },
      { title: "Partner Onboarding", detail: "Direct onboarding from Aligarh & New Delhi engineering." },
    ],
    primaryCta: { label: "Apply via Contact", href: "/contact" },
    secondaryCta: { label: "Preview Builder Studio", href: "/builder" },
    relatedLinks: [
      { label: "White-Label Solution", href: "/solutions/white-label" },
      { label: "Templates Gallery", href: "/templates" },
      { label: "Enterprise", href: "/enterprise" },
    ],
  },
  community: {
    slug: "community",
    category: "Community · Open Source",
    title: "The Deducia Builder & Open-Source Ecosystem.",
    subtitle:
      "Inspect reproducible SHA-256 release manifests on GitHub, share DED Studio launch workflows, and collaborate with engineers building local-first Windows software.",
    metrics: [
      { value: "github.com/kabirnile", label: "Official Release Repositories" },
      { value: "10 Locales", label: "Global Multilingual Interface" },
      { value: "Open Checksums", label: "Public SHA256SUMS.txt" },
    ],
    sections: [
      {
        eyebrow: "OPEN ECOSYSTEM",
        heading: "Built transparently with verifiable GitHub releases",
        body: "From DED Studio v1.0.0 release assets and SHA-256 checksum verification to modular builder templates, Deducia collaborates openly with developers, creators, and Windows power users worldwide.",
        bullets: [
          "Star and verify public repositories at github.com/kabirnile",
          "Submit feature requests and bug reports directly through GitHub Issues or Support",
          "Join founders building localized Indian & global software on Deducia stacks",
        ],
      },
    ],
    highlights: [
      { title: "DED Studio Releases", detail: "Inspect release notes, assets, and hashes on GitHub." },
      { title: "Template Library", detail: "Remix community-ready SaaS and desktop starters." },
      { title: "Founder Updates", detail: "Follow Kabir Hussain on LinkedIn for milestone notes." },
    ],
    primaryCta: { label: "Open Support Center", href: "/support" },
    secondaryCta: { label: "Browse Templates", href: "/templates" },
    relatedLinks: [
      { label: "Changelog", href: "/changelog" },
      { label: "DED Studio", href: "/products/ded-studio" },
      { label: "About Deducia", href: "/about" },
    ],
  },
  contact: {
    slug: "contact",
    category: "Company · Contact",
    title: "Connect directly with Deducia, Inc.",
    subtitle:
      "Reach Kabir Hussain and the Deducia engineering team for Microsoft Store inquiries, enterprise licensing, white-label partnerships, or security disclosures.",
    metrics: [
      { value: "kabirnile@gmail.com", label: "Direct Engineering & Legal Email" },
      { value: "Aligarh & New Delhi", label: "India Operations" },
      { value: "24–48 hrs", label: "Target Response Window" },
    ],
    sections: [
      {
        eyebrow: "VERIFIED CONTACT CHANNELS",
        heading: "Direct founder & engineering communication",
        body: "Skip generic call-center queues. Whether you are auditing a Microsoft Store capability manifest, licensing Agent DED for an engineering team, or exploring a white-label partnership, send an email directly to kabirnile@gmail.com or connect via LinkedIn and GitHub.",
        bullets: [
          "Founder & CEO: Kabir Hussain — kabirnile@gmail.com",
          "GitHub Engineering: https://github.com/kabirnile",
          "LinkedIn Executive Profile: https://linkedin.com/in/kabir-deducia",
          "Offices: Aligarh & New Delhi, India",
        ],
      },
    ],
    highlights: [
      { title: "Store Compliance", detail: "Prompt responses for Microsoft Partner Center inquiries." },
      { title: "Enterprise Scoping", detail: "Custom architectural reviews for white-label deployments." },
      { title: "Technical Support", detail: "Dedicated help for Deducia AI, DED Studio, and Agent DED." },
    ],
    primaryCta: { label: "Open Support Terminal", href: "/support" },
    secondaryCta: { label: "Unified Privacy Policy", href: "/privacy" },
    relatedLinks: [
      { label: "About Deducia", href: "/about" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Security", href: "/security" },
    ],
  },
};
