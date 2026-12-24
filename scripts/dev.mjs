import { spawn } from "node:child_process";
import { watch } from "node:fs";
const run = () =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["scripts/build.mjs"], {
      stdio: "inherit",
    });
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(Error("Build failed")),
    );
  });
await run();
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  stdio: "inherit",
});
let timer;
let busy = false;
let dirty = false;
const rebuild = () => {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (busy) {
      dirty = true;
      return;
    }
    busy = true;
    try {
      await run();
    } catch (e) {
      console.error(e.message);
    } finally {
      busy = false;
      if (dirty) {
        dirty = false;
        rebuild();
      }
    }
  }, 200);
};
const watches = ["src", "css"].map((dir) =>
  watch(dir, { recursive: true }, rebuild),
);
function stop() {
  watches.forEach((w) => w.close());
  server.kill();
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
