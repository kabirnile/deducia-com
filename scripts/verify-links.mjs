import fs from "node:fs";
import path from "node:path";

const ROOT = "E:\\deducia-platform";
const APP_DIR = path.join(ROOT, "src", "app");

function collectAppRoutes(dir, base = "") {
  const routes = new Set();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      routesForDir(path.join(dir, entry.name), `${base}/${entry.name}`, routes);
    } else if (entry.name === "page.tsx") {
      routes.add(base || "/");
    }
  }
  return routes;
}

function routesForDir(dir, routePath, routes) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      routesForDir(path.join(dir, entry.name), `${routePath}/${entry.name}`, routes);
    } else if (entry.name === "page.tsx") {
      routes.add(routePath);
    }
  }
}

const existingRoutes = collectAppRoutes(APP_DIR);

// Scan all ts/tsx files under src for internal href="/..." literals
function scanFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scanFiles(full, out);
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) out.push(full);
  }
  return out;
}

const files = scanFiles(path.join(ROOT, "src"));
const broken = [];

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const matches = content.matchAll(/href\s*[:=]\s*["'](\/[^"'`#?]*)/g);
  for (const m of matches) {
    const rawRoute = m[1];
    if (rawRoute.startsWith("/brand/") || rawRoute.startsWith("/products/") && rawRoute.endsWith(".png")) {
      continue;
    }
    const cleanRoute = rawRoute === "/" ? "/" : rawRoute.replace(/\/+$/, "");
    if (!existingRoutes.has(cleanRoute)) {
      broken.push({ file: path.relative(ROOT, file), route: cleanRoute });
    }
  }
}

if (broken.length > 0) {
  console.error("BROKEN_INTERNAL_LINKS=", broken);
  process.exit(1);
}

console.log(`ALL_INTERNAL_ROUTES_VERIFIED_OK (${existingRoutes.size} compiled routes)`);
