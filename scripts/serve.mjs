import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
const root = process.cwd();
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon",
};
const server = createServer(async (req, res) => {
  try {
    const loc = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    let file = path.resolve(root, "." + loc);
    if (file !== root && !file.startsWith(root + path.sep))
      throw Error("invalid path");
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
    const type = mime[path.extname(file)];
    if (!type) throw Error("unsupported");
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});
server.listen(5500, "127.0.0.1", () =>
  console.log("Portfolio: http://localhost:5500/"),
);
