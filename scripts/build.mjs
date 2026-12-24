import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
const root = process.cwd();
const hash = createHash("sha256");
async function add(dir) {
  for (const entry of (await readdir(dir, { withFileTypes: true })).sort(
    (a, b) => a.name.localeCompare(b.name),
  )) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await add(file);
    else {
      hash.update(path.relative(root, file).split(path.sep).join("/"));
      hash.update((await readFile(file, "utf8")).replace(/\r\n/g, "\n"));
    }
  }
}
await add(path.join(root, "src"));
await add(path.join(root, "css"));
const version = hash.digest("hex").slice(0, 12);
const define = {
  __BUILD_VERSION__: JSON.stringify(version),
  "process.env.NODE_ENV": JSON.stringify("production"),
};
const cache = path.join(root, "node_modules", ".cache");
await mkdir(cache, { recursive: true });
await mkdir(path.join(root, "js"), { recursive: true });
await Promise.all([
  build({
    entryPoints: ["src/client.tsx"],
    bundle: true,
    minify: true,
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    outfile: "js/portfolio.js",
    define,
    jsx: "automatic",
    legalComments: "inline",
  }),
  build({
    entryPoints: ["src/render.tsx"],
    bundle: true,
    packages: "external",
    platform: "node",
    format: "cjs",
    target: "node18",
    outfile: path.join(cache, "portfolio-render.cjs"),
    define,
    jsx: "automatic",
  }),
]);
const require = createRequire(import.meta.url);
const { renderPages } = require(path.join(cache, "portfolio-render.cjs"));
for (const page of renderPages()) {
  const output = path.join(root, page.path);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, page.html, "utf8");
}
console.log("Built 8 React pages and shared client bundle: " + version);
