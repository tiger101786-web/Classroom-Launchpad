const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { gzipSync } = require("node:zlib");

// Build the gzip representations ahead of the first classroom visit.
const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const files = new Set(["index.html"]);
for (const match of html.matchAll(/"([\w./-]+\.(?:css|js))(?:\?[^"]*)?"/g)) files.add(match[1]);

const entries = [];
for (const name of files) {
  const source = fs.readFileSync(path.join(root, name));
  if (source.length < 1024) continue;
  entries.push({
    name,
    sha256: createHash("sha256").update(source).digest("hex"),
    gzip: gzipSync(source, { level: 6 }).toString("base64")
  });
}
const manifest = path.join(__dirname, "startup-gzip.generated.json");
fs.writeFileSync(manifest + ".tmp", JSON.stringify(entries));
fs.renameSync(manifest + ".tmp", manifest);
console.log("Precompressed " + entries.length + " Launchpad startup assets.");
