import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(root, "src");
const manifestPath = path.join(sourceRoot, "assets", "asset-manifest.json");

const bannedPatterns = [
  { name: "HTML canvas", pattern: /<canvas\b/i },
  { name: "inline SVG", pattern: /<svg\b/i },
  { name: "CSS linear gradient", pattern: /linear-gradient\s*\(/i },
  { name: "CSS radial gradient", pattern: /radial-gradient\s*\(/i },
  { name: "CSS conic gradient", pattern: /conic-gradient\s*\(/i },
  { name: "embedded Base64 image", pattern: /data:image\//i },
  {
    name: "remote raster asset",
    pattern: /https?:\/\/[^\s"'`]+\.(?:png|jpe?g|webp|gif)/i
  }
];

const sourceExtensions = new Set([".ts", ".tsx", ".css", ".html"]);
const failures = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(filePath);
      continue;
    }

    if (!sourceExtensions.has(path.extname(entry.name))) {
      continue;
    }

    const content = fs.readFileSync(filePath, "utf8");
    for (const banned of bannedPatterns) {
      if (banned.pattern.test(content)) {
        failures.push(
          `${path.relative(root, filePath)} contains banned ${banned.name}.`
        );
      }
    }
  }
}

walk(sourceRoot);

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
for (const [assetId, definition] of Object.entries(manifest.assets ?? {})) {
  if (
    typeof definition.path !== "string" ||
    !definition.path.startsWith("/assets/")
  ) {
    failures.push(
      `Asset "${assetId}" must use a local path beginning with /assets/.`
    );
  }
}

if (failures.length > 0) {
  console.error("Asset audit failed:\n");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Asset audit passed.");
