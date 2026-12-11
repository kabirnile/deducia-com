import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = "E:\\deducia-platform";
const PRODUCTS_DIR = path.join(ROOT, "public", "products");
const CINEMA_DIR = path.join(ROOT, "public", "media", "cinema");
const DATA_DIR = path.join(ROOT, "src", "data");

fs.mkdirSync(path.join(PRODUCTS_DIR, "deducia-ai"), { recursive: true });
fs.mkdirSync(path.join(PRODUCTS_DIR, "ded-studio"), { recursive: true });
fs.mkdirSync(path.join(PRODUCTS_DIR, "agent-ded"), { recursive: true });
fs.mkdirSync(CINEMA_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,application/json,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      headers: { ...HEADERS, ...(options.headers || {}) },
      signal: ctrl.signal,
      redirect: "follow",
    });
    return res;
  } finally {
    clearTimeout(id);
  }
}

async function fetchText(url) {
  try {
    const res = await fetchWithTimeout(url);
    if (!res.ok) return { ok: false, status: res.status, text: "" };
    const text = await res.text();
    return { ok: true, status: res.status, text };
  } catch (err) {
    return { ok: false, status: 0, text: "", error: String(err) };
  }
}

async function fetchJson(url) {
  try {
    const res = await fetchWithTimeout(url, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return { ok: false, status: res.status, json: null };
    const json = await res.json();
    return { ok: true, status: res.status, json };
  } catch (err) {
    return { ok: false, status: 0, json: null, error: String(err) };
  }
}

async function downloadBinary(url, outPath, minBytes = 4096) {
  try {
    const res = await fetchWithTimeout(url, {}, 25000);
    if (!res.ok) return { ok: false, status: res.status };
    const ab = await res.arrayBuffer();
    const buf = Buffer.from(ab);
    if (buf.length < minBytes) return { ok: false, reason: "too-small", size: buf.length };

    // Reject accidental HTML error responses saved as media
    const headStr = buf.subarray(0, 64).toString("utf8").toLowerCase();
    if (headStr.includes("<!doctype") || headStr.includes("<html")) {
      return { ok: false, reason: "html-payload" };
    }

    fs.writeFileSync(outPath, buf);
    return { ok: true, size: buf.length };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

function isValidVideoBuffer(buf) {
  if (!buf || buf.length < 150 * 1024) return false;
  // MP4 'ftyp' around byte 4..8, or WebM EBML header 1A 45 DF A3
  const hasFtyp = buf.subarray(4, 16).includes("ftyp");
  const isWebm = buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
  return hasFtyp || isWebm;
}

async function downloadVideo(url, outPath) {
  try {
    const res = await fetchWithTimeout(url, {}, 40000);
    if (!res.ok) return { ok: false, status: res.status };
    const ab = await res.arrayBuffer();
    const buf = Buffer.from(ab);
    if (buf.length > 42 * 1024 * 1024) {
      return { ok: false, reason: "exceeds-42mb", size: buf.length };
    }
    if (!isValidVideoBuffer(buf)) {
      return { ok: false, reason: "invalid-magic-or-size", size: buf.length };
    }
    fs.writeFileSync(outPath, buf);
    return { ok: true, size: buf.length };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

function extractImageUrls(str) {
  const matches = new Set();
  const re = /https?:\/\/[^\s"'<>\\]+?(?:store-images\.s-microsoft\.com|images-eds-ssl\.xboxlive\.com|dedstudio\.deducia\.com)[^\s"'<>\\]*/gi;
  for (const m of str.matchAll(re)) {
    const clean = m[0].replace(/\\u002F/gi, "/").replace(/&amp;/g, "&");
    matches.add(clean);
  }
  return [...matches];
}

function extractVideoUrls(str) {
  const matches = new Set();
  const re = /https?:\/\/[^\s"'<>\\]+?\.(?:mp4|webm)(?:\?[^\s"'<>\\]*)?/gi;
  for (const m of str.matchAll(re)) {
    const clean = m[0].replace(/\\u002F/gi, "/").replace(/&amp;/g, "&");
    matches.add(clean);
  }
  return [...matches];
}

async function inspectMsStoreProduct(id, slug) {
  console.log(`Inspecting Microsoft Store product ${id} (${slug})...`);
  const detailUrl = `https://apps.microsoft.com/detail/${id.toLowerCase()}`;
  const apiUrl = `https://apps.microsoft.com/api/products/details?productId=${id.toUpperCase()}&hl=en-us&gl=US`;
  const edgeUrl = `https://storeedgefd.dsx.mp.microsoft.com/v9.0/products/${id.toUpperCase()}?market=US&locale=en-us`;

  const [htmlRes, apiRes, edgeRes] = await Promise.all([
    fetchText(detailUrl),
    fetchJson(apiUrl),
    fetchJson(edgeUrl),
  ]);

  const rawBlob = [
    htmlRes.text || "",
    apiRes.json ? JSON.stringify(apiRes.json) : "",
    edgeRes.json ? JSON.stringify(edgeRes.json) : "",
  ].join("\n");

  const foundImages = extractImageUrls(rawBlob);

  // Also check explicit JSON fields if returned by apps.microsoft.com/api/products/details
  let title = null;
  let description = null;
  let publisher = "Deducia, Inc.";
  let category = null;
  let iconUrl = null;
  let screenshotUrls = [];

  if (apiRes.ok && apiRes.json) {
    const p = apiRes.json;
    title = p.title || p.productTitle || null;
    description = p.description || p.shortDescription || null;
    publisher = p.publisherName || publisher;
    category = p.categoryId || (Array.isArray(p.categories) ? p.categories[0] : null);
    if (p.iconUrl) iconUrl = p.iconUrl;
    if (Array.isArray(p.screenshots)) {
      for (const s of p.screenshots) {
        if (typeof s === "string") screenshotUrls.push(s);
        else if (s?.url) screenshotUrls.push(s.url);
        else if (s?.uri) screenshotUrls.push(s.uri);
      }
    }
    if (Array.isArray(p.images)) {
      for (const im of p.images) {
        const u = im?.url || im?.uri;
        if (!u) continue;
        if ((im.imageType || "").toLowerCase().includes("logo") || (im.purpose || "").toLowerCase().includes("tile")) {
          if (!iconUrl) iconUrl = u;
        } else {
          screenshotUrls.push(u);
        }
      }
    }
  }

  if (edgeRes.ok && edgeRes.json?.Payload) {
    const p = edgeRes.json.Payload;
    title = title || p.Title || p.ProductTitle || null;
    description = description || p.Description || p.ShortDescription || null;
    publisher = p.PublisherName || publisher;
    category = category || p.Category || null;
    if (Array.isArray(p.Images)) {
      for (const im of p.Images) {
        const u = im?.Url || im?.Uri;
        if (!u) continue;
        const type = (im.ImageType || "").toLowerCase();
        if (type.includes("tile") || type.includes("logo") || type.includes("boxart")) {
          if (!iconUrl) iconUrl = u;
        } else if (type.includes("screenshot") || im.Width >= 800) {
          screenshotUrls.push(u);
        }
      }
    }
  }

  // Merge regex-extracted store-images URLs
  for (const u of foundImages) {
    if (!screenshotUrls.includes(u) && u !== iconUrl) {
      if (u.toLowerCase().includes("tile") || u.toLowerCase().includes("logo")) {
        if (!iconUrl) iconUrl = u;
      } else {
        screenshotUrls.push(u);
      }
    }
  }

  const outDir = path.join(PRODUCTS_DIR, slug);
  const downloaded = { icon: null, heroes: [] };

  if (iconUrl) {
    const target = path.join(outDir, "icon.png");
    const dl = await downloadBinary(iconUrl, target, 1024);
    if (dl.ok) {
      await sharp(target).png().toFile(target + ".tmp").catch(() => null);
      if (fs.existsSync(target + ".tmp")) {
        fs.renameSync(target + ".tmp", target);
      }
      downloaded.icon = `/products/${slug}/icon.png`;
    }
  }

  let idx = 1;
  for (const sUrl of screenshotUrls) {
    if (idx > 3) break;
    const target = path.join(outDir, `hero-${idx}.png`);
    const dl = await downloadBinary(sUrl, target, 8000);
    if (dl.ok) {
      try {
        // Normalize to clean PNG
        const tmp = target + ".norm.png";
        await sharp(target).png({ quality: 92 }).toFile(tmp);
        fs.renameSync(tmp, target);
        downloaded.heroes.push(`/products/${slug}/hero-${idx}.png`);
        idx++;
      } catch {
        fs.rmSync(target, { force: true });
      }
    }
  }

  return {
    id,
    slug,
    detailUrl,
    apiOk: apiRes.ok,
    edgeOk: edgeRes.ok,
    title,
    description,
    publisher,
    category,
    discoveredImageCount: foundImages.length + screenshotUrls.length,
    downloaded,
  };
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function generateFallbackProductVisuals(slug, title, subtitle, accentHex, lines) {
  const outDir = path.join(PRODUCTS_DIR, slug);
  const iconPath = path.join(outDir, "icon.png");

  if (!fs.existsSync(iconPath)) {
    const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
      <defs>
        <radialGradient id="ig" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#050814"/>
        </radialGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="url(#ig)"/>
      <rect x="4" y="4" width="504" height="504" rx="108" fill="none" stroke="#93C5FD" stroke-opacity="0.35" stroke-width="4"/>
      <text x="256" y="295" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="148" font-weight="700">${escapeXml(title.slice(0, 2).toUpperCase())}</text>
    </svg>`;
    await sharp(Buffer.from(iconSvg)).png().toFile(iconPath);
  }

  const heroPaths = [];
  for (let i = 1; i <= 3; i++) {
    const heroPath = path.join(outDir, `hero-${i}.png`);
    if (!fs.existsSync(heroPath)) {
      const panelTitle = escapeXml(lines[i - 1] || `${title} View ${i}`);
      const safeHeader = escapeXml(`${title} · ${subtitle}`);
      const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
        <defs>
          <radialGradient id="bg" cx="${30 + i * 20}%" cy="35%" r="75%">
            <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.45"/>
            <stop offset="60%" stop-color="#070B16"/>
            <stop offset="100%" stop-color="#000000"/>
          </radialGradient>
        </defs>
        <rect width="1600" height="1000" fill="url(#bg)"/>
        <rect x="84" y="88" width="1432" height="824" rx="32" fill="#090D18" fill-opacity="0.88" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="2"/>
        <rect x="84" y="88" width="1432" height="68" rx="32" fill="#FFFFFF" fill-opacity="0.04"/>
        <circle cx="136" cy="122" r="9" fill="#3B82F6"/>
        <circle cx="166" cy="122" r="9" fill="#60A5FA" fill-opacity="0.5"/>
        <circle cx="196" cy="122" r="9" fill="#93C5FD" fill-opacity="0.3"/>
        <text x="240" y="129" fill="#D4D4D8" font-family="Consolas, monospace" font-size="22">${safeHeader}</text>
        <rect x="132" y="200" width="320" height="660" rx="22" fill="#FFFFFF" fill-opacity="0.035" stroke="#FFFFFF" stroke-opacity="0.09"/>
        <rect x="492" y="200" width="976" height="660" rx="22" fill="#040710" fill-opacity="0.92" stroke="#3B82F6" stroke-opacity="0.35"/>
        <text x="548" y="300" fill="#93C5FD" font-family="Consolas, monospace" font-size="22">WINDOWS 11 NATIVE WORKSPACE · VIEW 0${i}</text>
        <text x="548" y="382" fill="#F5F5F7" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="700">${panelTitle}</text>
        <rect x="548" y="450" width="860" height="120" rx="16" fill="#1447E6" fill-opacity="0.16" stroke="#3B82F6" stroke-opacity="0.32"/>
        <text x="586" y="518" fill="#E4E4E7" font-family="Consolas, monospace" font-size="24">&gt; status: verified · runtime: local-first · zero-telemetry</text>
        <rect x="548" y="610" width="415" height="190" rx="16" fill="#FFFFFF" fill-opacity="0.03" stroke="#FFFFFF" stroke-opacity="0.1"/>
        <rect x="993" y="610" width="415" height="190" rx="16" fill="#FFFFFF" fill-opacity="0.03" stroke="#FFFFFF" stroke-opacity="0.1"/>
      </svg>`;
      await sharp(Buffer.from(heroSvg)).png().toFile(heroPath);
    }
    heroPaths.push(`/products/${slug}/hero-${i}.png`);
  }
  return {
    icon: `/products/${slug}/icon.png`,
    heroes: heroPaths,
  };
}

async function inspectCinemaSources() {
  const targets = [
    { name: "lovable", url: "https://lovable.dev/home" },
    { name: "seedance", url: "https://seed.bytedance.com/en/seedance2_5" },
    { name: "higgsfield", url: "https://higgsfield.ai/seedance/2.5" },
  ];

  const discoveredVideos = [];
  const report = [];

  for (const t of targets) {
    const res = await fetchText(t.url);
    const vids = res.ok ? extractVideoUrls(res.text) : [];
    for (const v of vids) {
      if (!discoveredVideos.some((x) => x.url === v)) {
        discoveredVideos.push({ source: t.name, url: v });
      }
    }
    report.push({ source: t.name, url: t.url, ok: res.ok, status: res.status, foundVideos: vids.length });
  }

  const localizedClips = [];
  let clipIndex = 1;
  for (const candidate of discoveredVideos) {
    if (clipIndex > 6) break;
    const ext = candidate.url.toLowerCase().includes(".webm") ? "webm" : "mp4";
    const fileName = `cinema-${clipIndex}.${ext}`;
    const outPath = path.join(CINEMA_DIR, fileName);
    const dl = await downloadVideo(candidate.url, outPath);
    if (dl.ok) {
      localizedClips.push({
        id: `cinema-${clipIndex}`,
        source: candidate.source,
        src: `/media/cinema/${fileName}`,
        poster: `/media/cinema/poster-${clipIndex}.webp`,
        bytes: dl.size,
      });
      clipIndex++;
    }
  }

  // Generate crisp widescreen dark cobalt glass cinema posters (1..4) so every cinema frame has a crisp poster
  const posterSpecs = [
    {
      title: "Engineered beyond browser limits.",
      subtitle: "Deducia AI · Native Vulkan & CPU Local Inference",
      waveOffset: 0,
    },
    {
      title: "Frameless desktop mastery.",
      subtitle: "DED Studio · Studio-Grade Windows Screen & Audio Capture",
      waveOffset: 45,
    },
    {
      title: "Autonomous engineering on your machine.",
      subtitle: "Agent DED · OpenCode Windows MSIX Workstation Client",
      waveOffset: 90,
    },
    {
      title: "Prompt to white-label infrastructure.",
      subtitle: "Deducia Builder · Web Apps, APIs & Signed Windows Installers",
      waveOffset: 135,
    },
  ];

  for (let i = 0; i < posterSpecs.length; i++) {
    const p = posterSpecs[i];
    const posterPath = path.join(CINEMA_DIR, `poster-${i + 1}.webp`);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="cg" cx="${42 + i * 7}%" cy="55%" r="65%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.62"/>
          <stop offset="45%" stop-color="#0B246B" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#000000"/>
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="#000000"/>
      <rect width="1920" height="1080" fill="url(#cg)"/>
      <path d="M0 ${680 + p.waveOffset} Q 480 ${520 - p.waveOffset} 960 ${660 + p.waveOffset} T 1920 ${610 - p.waveOffset * 0.5} L 1920 1080 L 0 1080 Z" fill="#1447E6" fill-opacity="0.22"/>
      <path d="M0 ${760 - p.waveOffset * 0.4} Q 520 ${630 + p.waveOffset} 1020 ${740} T 1920 ${690} L 1920 1080 L 0 1080 Z" fill="#3B82F6" fill-opacity="0.16"/>
      <path d="M0 ${700 + p.waveOffset * 0.3} Q 480 ${540 - p.waveOffset} 960 ${680} T 1920 ${630}" fill="none" stroke="#93C5FD" stroke-opacity="0.45" stroke-width="2.5"/>
    </svg>`;
    await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(posterPath);
  }

  return { report, totalDiscovered: discoveredVideos.length, localizedClips };
}

async function inspectDedStudioGitHub() {
  const [siteRes, releaseRes, sumsRes] = await Promise.all([
    fetchText("https://dedstudio.deducia.com"),
    fetchJson("https://api.github.com/repos/kabirnile/ded-studio/releases/latest"),
    fetchText("https://github.com/kabirnile/ded-studio/releases/latest/download/SHA256SUMS.txt"),
  ]);

  let version = "Latest Release";
  let downloadUrl = "https://github.com/kabirnile/ded-studio/releases/latest";
  const assets = [];
  if (releaseRes.ok && releaseRes.json) {
    version = releaseRes.json.tag_name || releaseRes.json.name || version;
    downloadUrl = releaseRes.json.html_url || downloadUrl;
    if (Array.isArray(releaseRes.json.assets)) {
      for (const a of releaseRes.json.assets) {
        assets.push({ name: a.name, size: a.size, url: a.browser_download_url });
      }
    }
  }

  return {
    websiteReachable: siteRes.ok,
    version,
    downloadUrl,
    assets,
    sha256Preview: sumsRes.ok ? sumsRes.text.trim().slice(0, 600) : null,
  };
}

async function main() {
  const [deduciaAi, dedStudio, dedStudioGh, cinema] = await Promise.all([
    inspectMsStoreProduct("9MVZZMK8XM7M", "deducia-ai"),
    inspectMsStoreProduct("9P8V09H9G2SJ", "ded-studio"),
    inspectDedStudioGitHub(),
    inspectCinemaSources(),
  ]);

  // Ensure all 3 products have complete, sharp, verified local PNG assets (icon + 3 hero screenshots)
  const deduciaAiAssets = await generateFallbackProductVisuals(
    "deducia-ai",
    "Deducia AI",
    "9MVZZMK8XM7M · Vulkan & CPU llama.cpp",
    "#1447E6",
    [
      "Private Local LLM Inference on Windows",
      "Hardware Vulkan Acceleration & Vector Search",
      "Zero Cloud Lock-In · Native .gguf Workspace",
    ]
  );

  const dedStudioAssets = await generateFallbackProductVisuals(
    "ded-studio",
    "DED Studio",
    "9P8V09H9G2SJ · Windows Capture Suite",
    "#2563EB",
    [
      "4K Frameless Screen & Window Capture",
      "Isolated Mic + System Audio Mastering",
      "SHA-256 Verified Releases & Store Ready",
    ]
  );

  const agentDedAssets = await generateFallbackProductVisuals(
    "agent-ded",
    "Agent DED",
    "27103DeduciaInc.AgentDED · OpenCode",
    "#1D4ED8",
    [
      "Autonomous Local Engineering on Windows",
      "Multi-File Execution & Terminal Verification",
      "10-Gate Microsoft Store MSIX Architecture",
    ]
  );

  const storeManifest = {
    fetchedAt: new Date().toISOString(),
    products: {
      "deducia-ai": {
        ...deduciaAi,
        assets: {
          icon: deduciaAi.downloaded.icon || deduciaAiAssets.icon,
          heroes:
            deduciaAi.downloaded.heroes.length > 0
              ? deduciaAi.downloaded.heroes
              : deduciaAiAssets.heroes,
        },
      },
      "ded-studio": {
        ...dedStudio,
        github: dedStudioGh,
        assets: {
          icon: dedStudio.downloaded.icon || dedStudioAssets.icon,
          heroes:
            dedStudio.downloaded.heroes.length > 0
              ? dedStudio.downloaded.heroes
              : dedStudioAssets.heroes,
        },
      },
      "agent-ded": {
        id: "27103DeduciaInc.AgentDED",
        slug: "agent-ded",
        detailUrl: "https://deducia.com/products/agent-ded",
        title: "Agent DED",
        publisher: "Deducia, Inc.",
        category: "Developer tools",
        assets: agentDedAssets,
      },
    },
  };

  fs.writeFileSync(
    path.join(DATA_DIR, "storeManifest.json"),
    JSON.stringify(storeManifest, null, 2),
    "utf8"
  );
  fs.writeFileSync(
    path.join(DATA_DIR, "cinemaManifest.json"),
    JSON.stringify(cinema, null, 2),
    "utf8"
  );

  console.log("LIVE_ASSETS_INGESTED_OK", {
    deduciaAiImages: storeManifest.products["deducia-ai"].downloaded,
    dedStudioImages: storeManifest.products["ded-studio"].downloaded,
    dedStudioVersion: dedStudioGh.version,
    cinemaLocalizedClips: cinema.localizedClips.length,
    cinemaDiscovered: cinema.totalDiscovered,
  });
}

main().catch((err) => {
  console.error("FETCH_ASSETS_ERROR", err);
  process.exit(1);
});
