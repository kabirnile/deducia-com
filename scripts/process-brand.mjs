import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = "E:\\deducia-platform";
const SRC_LOGO = path.join(ROOT, "public", "brand", "deducia-logo-source.jpg");
const OUT_LOGO = path.join(ROOT, "public", "brand", "deducia-logo.png");
const OUT_LOGO_WHITE = path.join(ROOT, "public", "brand", "deducia-logo-white.png");
const OUT_LOGO_SVG = path.join(ROOT, "public", "brand", "deducia-logo.svg");
const OUT_ICON = path.join(ROOT, "src", "app", "icon.png");
const OUT_APPLE_ICON = path.join(ROOT, "src", "app", "apple-icon.png");
const OUT_OG = path.join(ROOT, "public", "brand", "og-deducia-2026.png");

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

async function main() {
  fs.mkdirSync(path.dirname(OUT_LOGO), { recursive: true });
  fs.mkdirSync(path.dirname(OUT_ICON), { recursive: true });

  if (!fs.existsSync(SRC_LOGO)) {
    throw new Error(`Missing source logo at ${SRC_LOGO}`);
  }

  const { data, info } = await sharp(SRC_LOGO)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = Buffer.alloc(data.length);
  const whiteRgba = Buffer.alloc(data.length);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC - minC;

    // White background pixels have very high minC and low chroma saturation.
    let alpha = 1;
    if (minC >= 244 && sat <= 16) {
      alpha = 0;
    } else if (minC > 130 && sat < 140) {
      // Smooth edge matte calculation against white background
      const distFromWhite = (255 - minC) + sat * 0.65;
      alpha = clamp((distFromWhite - 14) / 105, 0, 1);
    }

    let outR = r;
    let outG = g;
    let outB = b;
    if (alpha > 0 && alpha < 0.99) {
      // Un-premultiply color from white (#FFFFFF) background to prevent white fringe on #000000
      const inv = 1 - alpha;
      outR = Math.round(clamp((r - inv * 255) / alpha, 0, 255));
      outG = Math.round(clamp((g - inv * 255) / alpha, 0, 255));
      outB = Math.round(clamp((b - inv * 255) / alpha, 0, 255));
    }

    const outA = Math.round(alpha * 255);
    rgba[i] = outR;
    rgba[i + 1] = outG;
    rgba[i + 2] = outB;
    rgba[i + 3] = outA;

    // Monochrome white mark preserving light vs dark blue wing depth via alpha
    const isLightFold = outR > 50 && outG > 110;
    whiteRgba[i] = 255;
    whiteRgba[i + 1] = 255;
    whiteRgba[i + 2] = 255;
    whiteRgba[i + 3] = isLightFold ? Math.round(outA * 0.62) : outA;
  }

  // Trim excess white margins and resize cleanly into 512x512 square canvas
  const trimmedColor = await sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 4 })
    .resize(440, 440, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: 36,
      bottom: 36,
      left: 36,
      right: 36,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  fs.writeFileSync(OUT_LOGO, trimmedColor);

  const trimmedWhite = await sharp(whiteRgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 4 })
    .resize(440, 440, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: 36,
      bottom: 36,
      left: 36,
      right: 36,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  fs.writeFileSync(OUT_LOGO_WHITE, trimmedWhite);

  // Create crisp geometric SVG representation of the Deducia folded-wing butterfly
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <defs>
    <linearGradient id="cobaltMain" x1="80" y1="90" x2="430" y2="390" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0452F0"/>
      <stop offset="100%" stop-color="#0342CC"/>
    </linearGradient>
    <linearGradient id="cobaltFold" x1="160" y1="270" x2="360" y2="440" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#76A8FF"/>
      <stop offset="100%" stop-color="#5B93FB"/>
    </linearGradient>
  </defs>
  <!-- Left Wing -->
  <path d="M244 268C244 212 222 156 178 134C128 109 64 134 58 192C52 248 106 274 166 266C188 263 206 276 206 298C206 334 150 356 146 394C142 426 170 446 202 440C234 434 244 396 244 344V268Z" fill="url(#cobaltMain)"/>
  <path d="M206 294C202 326 150 352 146 394C142 426 170 446 202 440C226 435 239 412 243 376C236 336 220 310 206 294Z" fill="url(#cobaltFold)"/>
  <!-- Right Wing (slightly taller heroic sweep) -->
  <path d="M266 264C266 196 300 120 362 94C414 72 464 112 458 174C452 238 394 268 342 262C318 259 304 274 304 296C304 334 362 356 366 396C370 428 342 446 310 440C278 434 266 396 266 344V264Z" fill="url(#cobaltMain)"/>
  <path d="M304 294C308 326 362 354 366 396C370 428 342 446 310 440C284 435 271 410 267 374C274 334 290 310 304 294Z" fill="url(#cobaltFold)"/>
</svg>`;
  fs.writeFileSync(OUT_LOGO_SVG, logoSvg, "utf8");

  // Create dark rounded squircle app icon for browser favicons & apple-icon
  const badgeBg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <radialGradient id="g" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stop-color="#14398C" stop-opacity="0.58"/>
        <stop offset="65%" stop-color="#050B18" stop-opacity="0.96"/>
        <stop offset="100%" stop-color="#020307" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="512" height="512" rx="116" fill="url(#g)"/>
    <rect x="2" y="2" width="508" height="508" rx="114" fill="none" stroke="#3B82F6" stroke-opacity="0.35" stroke-width="4"/>
  </svg>`);

  const resizedLogoForIcon = await sharp(trimmedColor)
    .resize(360, 360, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const icon512 = await sharp(badgeBg)
    .composite([{ input: resizedLogoForIcon, gravity: "center" }])
    .png()
    .toBuffer();

  fs.writeFileSync(OUT_ICON, icon512);

  await sharp(icon512).resize(180, 180).png().toFile(OUT_APPLE_ICON);

  // Generate Open Graph 1200x630 Banner
  const ogBg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <radialGradient id="ogGlow" cx="50%" cy="62%" r="68%">
        <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.55"/>
        <stop offset="45%" stop-color="#0A1D54" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="1"/>
      </radialGradient>
      <linearGradient id="waveLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1447E6" stop-opacity="0"/>
        <stop offset="35%" stop-color="#3B82F6" stop-opacity="0.75"/>
        <stop offset="70%" stop-color="#93C5FD" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#1447E6" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="#000000"/>
    <rect width="1200" height="630" fill="url(#ogGlow)"/>
    <path d="M0 470 Q 300 390 600 465 T 1200 440 L 1200 630 L 0 630 Z" fill="#1447E6" fill-opacity="0.16"/>
    <path d="M0 515 Q 320 445 640 510 T 1200 485" fill="none" stroke="url(#waveLine)" stroke-width="2.5"/>
    <rect x="64" y="64" width="1072" height="502" rx="32" fill="#06080F" fill-opacity="0.45" stroke="#FFFFFF" stroke-opacity="0.14"/>
    <text x="220" y="138" fill="#93C5FD" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="2">DEDUCIA INC. · MICROSOFT STORE &amp; AUTONOMOUS PLATFORM</text>
    <text x="108" y="310" fill="#F5F5F7" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="700">Build something with Deducia.</text>
    <text x="108" y="378" fill="#A1A1AA" font-family="Segoe UI, Arial, sans-serif" font-size="29">Deducia AI · DED Studio · Agent DED · Autonomous App Engine</text>
    <text x="108" y="492" fill="#60A5FA" font-family="Consolas, monospace" font-size="22">deducia.com · 9MVZZMK8XM7M · 9P8V09H9G2SJ · 27103DeduciaInc.AgentDED</text>
  </svg>`);

  const ogLogo = await sharp(trimmedColor)
    .resize(96, 96, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp(ogBg)
    .composite([{ input: ogLogo, top: 82, left: 104 }])
    .png()
    .toFile(OUT_OG);

  console.log("BRAND_PROCESSED_OK", {
    logoBytes: fs.statSync(OUT_LOGO).size,
    whiteBytes: fs.statSync(OUT_LOGO_WHITE).size,
    iconBytes: fs.statSync(OUT_ICON).size,
    ogBytes: fs.statSync(OUT_OG).size,
  });
}

main().catch((err) => {
  console.error("BRAND_PROCESS_ERROR", err);
  process.exit(1);
});
