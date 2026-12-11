import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = "E:\\deducia-platform";
const PRODUCTS_DIR = path.join(ROOT, "public", "products");
const CINEMA_DIR = path.join(ROOT, "public", "media", "cinema");

const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/134.0.0.0 Safari/537.36",
  Accept: "application/json,text/html,*/*",
};

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}

async function downloadAndSavePng(url, outPath) {
  const fullUrl = url.startsWith("//") ? "https:" + url : url;
  const res = await fetch(fullUrl, { headers: HEADERS });
  if (!res.ok) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1500) return false;
  await sharp(buf).png({ quality: 92 }).toFile(outPath);
  return true;
}

async function run() {
  // 1. Try Microsoft DisplayCatalog v7.0 API (official Windows Store catalog endpoint)
  const dcUrl =
    "https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9MVZZMK8XM7M,9P8V09H9G2SJ&market=US&languages=en-us&MS-CV=DGU1mcuYo0WMMp+F.1";
  const slugById = {
    "9MVZZMK8XM7M": "deducia-ai",
    "9P8V09H9G2SJ": "ded-studio",
  };

  const manifestPath = path.join(ROOT, "src", "data", "storeManifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  try {
    const dc = await fetchJson(dcUrl);
    const products = dc?.Products || [];
    console.log("DISPLAY_CATALOG_PRODUCTS_FOUND=", products.length);

    for (const p of products) {
      const id = String(p.ProductId || "").toUpperCase();
      const slug = slugById[id];
      if (!slug) continue;

      const lp = p.LocalizedProperties?.[0] || {};
      const title = lp.ProductTitle || null;
      const desc = lp.ShortDescription || lp.ProductDescription || null;
      const publisher = lp.PublisherName || "Deducia, Inc.";
      const images = lp.Images || [];

      let iconUri = null;
      const heroUris = [];

      for (const img of images) {
        const purpose = String(img.ImagePurpose || "").toLowerCase();
        const uri = img.Uri;
        if (!uri) continue;
        if (purpose.includes("logo") || purpose.includes("tile")) {
          if (!iconUri || purpose.includes("tile") || (img.Width && img.Width >= 300)) {
            iconUri = uri;
          }
        } else if (purpose.includes("screenshot") || (img.Width && img.Width >= 800)) {
          heroUris.push(uri);
        }
      }

      const outDir = path.join(PRODUCTS_DIR, slug);
      let savedIcon = false;
      const savedHeroes = [];

      if (iconUri) {
        savedIcon = await downloadAndSavePng(iconUri, path.join(outDir, "icon.png"));
      }
      let hIdx = 1;
      for (const hUri of heroUris) {
        if (hIdx > 3) break;
        const ok = await downloadAndSavePng(hUri, path.join(outDir, `hero-${hIdx}.png`));
        if (ok) {
          savedHeroes.push(`/products/${slug}/hero-${hIdx}.png`);
          hIdx++;
        }
      }

      manifest.products[slug].title = title;
      manifest.products[slug].description = desc;
      manifest.products[slug].publisher = publisher;
      manifest.products[slug].displayCatalogOk = true;
      manifest.products[slug].downloaded = {
        icon: savedIcon ? `/products/${slug}/icon.png` : manifest.products[slug].downloaded.icon,
        heroes: savedHeroes.length > 0 ? savedHeroes : manifest.products[slug].downloaded.heroes,
      };
      console.log(`STORE_${slug.toUpperCase()}_ASSETS=`, {
        title,
        savedIcon,
        savedHeroesCount: savedHeroes.length,
        totalCatalogImages: images.length,
      });
    }
  } catch (err) {
    console.warn("DISPLAY_CATALOG_WARN:", err.message);
  }

  // 2. Also inspect dedstudio.deducia.com for any official product images
  try {
    const html = await fetchText("https://dedstudio.deducia.com");
    const imgMatches = [...html.matchAll(/["'](https?:\/\/[^"']+\.(?:png|jpg|jpeg|webp)|\/[^"']+\.(?:png|jpg|jpeg|webp))["']/gi)].map((m) => m[1]);
    console.log("DEDSTUDIO_SITE_IMAGES=", imgMatches.slice(0, 10));
    if (manifest.products["ded-studio"].downloaded.heroes.length === 0 && imgMatches.length > 0) {
      let hIdx = 1;
      for (const relOrAbs of imgMatches) {
        if (hIdx > 3) break;
        const full = relOrAbs.startsWith("http") ? relOrAbs : `https://dedstudio.deducia.com${relOrAbs}`;
        if (full.includes("favicon") || full.includes("icon")) continue;
        const ok = await downloadAndSavePng(full, path.join(PRODUCTS_DIR, "ded-studio", `hero-${hIdx}.png`));
        if (ok) {
          manifest.products["ded-studio"].downloaded.heroes.push(`/products/ded-studio/hero-${hIdx}.png`);
          hIdx++;
        }
      }
    }
  } catch (err) {
    console.warn("DEDSTUDIO_SITE_WARN:", err.message);
  }

  // 3. Ensure poster-5.webp and poster-6.webp exist so all 6 cinema clips have crisp matching posters
  for (const idx of [5, 6]) {
    const pPath = path.join(CINEMA_DIR, `poster-${idx}.webp`);
    if (!fs.existsSync(pPath)) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="cg${idx}" cx="${idx === 5 ? 60 : 40}%" cy="52%" r="68%">
            <stop offset="0%" stop-color="#2563EB" stop-opacity="0.58"/>
            <stop offset="48%" stop-color="#0B246B" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#000000"/>
          </radialGradient>
        </defs>
        <rect width="1920" height="1080" fill="#000000"/>
        <rect width="1920" height="1080" fill="url(#cg${idx})"/>
        <path d="M0 690 Q 480 ${540 + idx * 15} 960 660 T 1920 620 L 1920 1080 L 0 1080 Z" fill="#1447E6" fill-opacity="0.22"/>
      </svg>`;
      await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(pPath);
    }
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");
}

run();
