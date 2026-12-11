export interface StoreProduct {
  slug: "deducia-ai" | "ded-studio" | "agent-ded";
  name: string;
  tagline: string;
  shortDesc: string;
  longDesc: string;
  publisher: string;
  storeId: string;
  storeUrl: string;
  storeBadge: string;
  category: string;
  route: string;
  privacyAnchor: string;
  icon: string;
  screenshots: string[];
  runtimeStack: string[];
  highlights: { label: string; value: string }[];
  capabilities: { title: string; detail: string }[];
  secondaryUrl?: { label: string; href: string };
  githubUrl?: string;
  sha256Url?: string;
}

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    slug: "deducia-ai",
    name: "Deducia AI",
    tagline: "Private Native Windows Desktop AI Studio",
    shortDesc:
      "Run open-weights local .gguf LLMs completely offline on Windows with Vulkan & CPU acceleration, or connect BYOK APIs with zero telemetry.",
    longDesc:
      "Deducia AI is a fast, private native Windows desktop AI studio. Run open-weights local LLMs completely offline on your PC with Vulkan GPU and CPU acceleration, or connect your own API keys (BYOK) for OpenAI, Google Gemini, Anthropic Claude, Groq, and OpenRouter—all in one minimalist interface with zero telemetry.",
    publisher: "Deducia, Inc.",
    storeId: "9MVZZMK8XM7M",
    storeUrl: "https://apps.microsoft.com/detail/9mvzzmk8xm7m",
    storeBadge: "Microsoft Store · 9MVZZMK8XM7M",
    category: "Productivity & AI",
    route: "/products/deducia-ai",
    privacyAnchor: "/privacy#deducia-ai",
    icon: "/products/deducia-ai/icon.png",
    screenshots: [
      "/products/deducia-ai/hero-1.png",
      "/products/deducia-ai/hero-2.png",
      "/products/deducia-ai/hero-3.png",
    ],
    runtimeStack: ["Windows 11 MSIX", "llama.cpp", "Vulkan & CPU", "Local .gguf", "BYOK Hybrid"],
    highlights: [
      { label: "Execution", value: "Vulkan & CPU" },
      { label: "Data Residency", value: "100% On-Device" },
      { label: "Store Listing", value: "9MVZZMK8XM7M" },
    ],
    capabilities: [
      {
        title: "Offline Local .gguf Inference",
        detail:
          "Execute state-of-the-art open-weights .gguf models completely offline on Radeon, NVIDIA, Intel Arc, or multi-core x64 CPUs via llama.cpp.",
      },
      {
        title: "Zero-Telemetry Private Knowledge",
        detail:
          "Keep conversation histories, prompt contexts, and local document indexes strictly on your local disk without harvesting or training.",
      },
      {
        title: "Optional BYOK Cloud Routing",
        detail:
          "Plug in your own API keys for OpenAI, Google Gemini, Anthropic Claude, Groq, and OpenRouter whenever you want cloud frontier models.",
      },
    ],
  },
  {
    slug: "ded-studio",
    name: "DED Studio",
    tagline: "Local-First Screen Recorder & Motion Video Editor",
    shortDesc:
      "Free Windows 10/11 screen recorder with automatic smooth zoom, silky cursor physics, .deducia projects, and watermark-free 4K 60fps export.",
    longDesc:
      "DED Studio by Deducia, Inc. is a free, local-first screen recorder and motion video editor built natively for Windows 10 and Windows 11. Turn raw screen recordings into polished product demos, tutorials, walkthroughs, and launch videos without manual keyframing—featuring Automatic Smooth Zoom, Silky Cursor Animation, Dynamic Webcam Bubble, Studio Framing, and watermark-free 4K 60fps MP4/GIF export.",
    publisher: "Deducia, Inc.",
    storeId: "9P8V09H9G2SJ",
    storeUrl: "https://apps.microsoft.com/detail/9p8v09h9g2sj",
    storeBadge: "Microsoft Store · 9P8V09H9G2SJ",
    category: "Photo & Video Production",
    route: "/products/ded-studio",
    privacyAnchor: "/privacy#ded-studio",
    icon: "/products/ded-studio/icon.png",
    screenshots: [
      "/products/ded-studio/hero-1.png",
      "/products/ded-studio/hero-2.png",
      "/products/ded-studio/hero-3.png",
    ],
    runtimeStack: ["Windows 10/11", "Auto Smooth Zoom", "4K 60fps Export", ".deducia Projects", "SHA-256"],
    highlights: [
      { label: "Export Quality", value: "4K 60fps Clean" },
      { label: "Verification", value: "SHA256SUMS.txt" },
      { label: "Store Listing", value: "9P8V09H9G2SJ" },
    ],
    capabilities: [
      {
        title: "Automatic Smooth Zoom & Silky Cursor",
        detail:
          "Camera pans and spring-interpolated zooms smoothly follow clicks and focus areas while eliminating jittery mouse paths.",
      },
      {
        title: "Dynamic Webcam & Non-Destructive Timeline",
        detail:
          "Add auto-resizing webcam bubbles, separate WASAPI system audio and mic tracks, studio backgrounds, and portable .deducia project saves.",
      },
      {
        title: "Watermark-Free 4K & SHA-256 Verified Releases",
        detail:
          "Export 16:9, 9:16, 1:1, or 4:3 MP4/GIF renders with zero watermarks and verify official GitHub v1.0.0 binaries via SHA256SUMS.txt.",
      },
    ],
    secondaryUrl: {
      label: "dedstudio.deducia.com",
      href: "https://dedstudio.deducia.com",
    },
    githubUrl: "https://github.com/kabirnile/ded-studio",
    sha256Url: "https://github.com/kabirnile/ded-studio/releases/latest/download/SHA256SUMS.txt",
  },
  {
    slug: "agent-ded",
    name: "Agent DED",
    tagline: "Autonomous OpenCode Workstation Client",
    shortDesc:
      "Local autonomous software engineering agent on Windows 11, engineered on OpenCode through a 10-gate MSIX pipeline.",
    longDesc:
      "Agent DED pairs deep workspace intelligence with disciplined local execution inside a native Windows desktop shell. Built on OpenCode orchestration primitives and packaged through Deducia's 10-gate Microsoft Store .msixupload certification architecture, it plans, edits, tests, and verifies repositories right on your machine.",
    publisher: "Deducia, Inc.",
    storeId: "27103DeduciaInc.AgentDED",
    storeUrl: "/products/agent-ded",
    storeBadge: "MSIX Track · 27103DeduciaInc.AgentDED",
    category: "Developer Tools",
    route: "/products/agent-ded",
    privacyAnchor: "/privacy#agent-ded",
    icon: "/products/agent-ded/icon.png",
    screenshots: [
      "/products/agent-ded/hero-1.png",
      "/products/agent-ded/hero-2.png",
      "/products/agent-ded/hero-3.png",
    ],
    runtimeStack: ["OpenCode Core", "Tauri / Rust", "MSIX 10-Gate", "Local Git & Terminal"],
    highlights: [
      { label: "Architecture", value: "OpenCode Engine" },
      { label: "Package ID", value: "27103DeduciaInc.AgentDED" },
      { label: "Release Track", value: "Store Certification" },
    ],
    capabilities: [
      {
        title: "Repository-Scale Context & Diffs",
        detail:
          "Reads workspace dependency graphs, edits multi-file architectures, and runs deterministic build & test suites locally.",
      },
      {
        title: "10-Gate MSIX Release Integrity",
        detail:
          "Engineered for enterprise Windows 11 signing, clean capability declarations, and Microsoft Partner Center certification.",
      },
      {
        title: "User-Governed Directory Boundaries",
        detail:
          "Operates strictly inside user-selected project folders; your source trees never leave your computer unless you push to Git.",
      },
    ],
  },
];

export const COMPANY_INFO = {
  legalName: "Deducia, Inc.",
  brandName: "Deducia",
  domain: "https://deducia.com",
  founder: "Kabir Hussain",
  founderTitle: "Founder & Chief Executive Officer",
  email: "kabirnile@gmail.com",
  locations: "Aligarh & New Delhi, India",
  github: "https://github.com/kabirnile",
  linkedin: "https://linkedin.com/in/kabir-deducia",
  copyrightYear: "2026",
};
